---
title: Google Ads
description: How to connect Google Ads, which data Palitra loads, what the agent can do, and how ad links are tagged.
editions: [saas, byoc]
sources:
  - palitra-backend/src/connectors/google/vendor_manifest.yaml
  - palitra-backend/src/connectors/google/google_ads/manifest.yaml
  - palitra-backend/src/connectors/google/google_ads/extractor.py
  - palitra-backend/src/connectors/google/google_ads/_sync.py
  - palitra-backend/src/connectors/google/google_ads/_statistics.py
  - palitra-backend/src/connectors/google/google_ads/transformer.py
  - palitra-backend/src/connectors/google/google_ads/change_tracking.py
  - palitra-backend/src/connectors/google/google_ads/_write.py
  - palitra-backend/src/connectors/google/google_ads/_guardrails.py
  - palitra-backend/src/connectors/google/google_ads/_deletes.py
  - palitra-backend/src/connectors/google/google_ads/_opaque_writes.py
  - palitra-backend/src/connectors/google/google_ads/_linker.py
  - palitra-backend/src/connectors/google/google_ads/_personal.py
  - palitra-backend/src/connectors/google/google_ads/tagger.py
  - palitra-backend/src/connectors/google/google_ads/error_mapping.py
  - palitra-backend/src/connectors/google/google_ads/tools/create_campaign.py
  - palitra-backend/src/connectors/google/google_ads/tools/create_responsive_search_ads.py
  - palitra-frontend/components/connector-setup/wizard.en.messages.json
  - palitra-frontend/components/connector-setup/steps/auth-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/select-account-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/tool-permissions-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/guardrails-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/auto-tagging-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/review-step.en.messages.json
  - palitra-frontend/components/connectors/catalog-connector-card.en.messages.json
  - palitra-frontend/components/connectors/connected-connector-card.en.messages.json
  - palitra-frontend/components/connectors/connector-issue-icon.en.messages.json
  - palitra-frontend/components/connectors/use-connector-copy.en.messages.json
  - palitra-frontend/components/connectors/credentials-list.en.messages.json
---

The Google Ads connector loads your ad account's statistics into Palitra and gives the agent
access to the account: it can look at campaigns, ads and keywords and, with your approval, change
them. Ad links are tagged automatically so visits are attributed to the ads that drove them.

## Connecting

You need a Google account with access to the Google Ads account, either directly or through a
manager account (MCC). Read-only access is not enough for the agent to make changes or for Palitra
to tag links.

1. In the sidebar open "Connectors" and go to the "Marketplace" tab. Google Ads is in the "Ad
   platform" category.
2. Click "Connect" on its card.
3. **"Auth".** Click "Connect with OAuth" and sign in to Google in the pop-up window. On the
   consent screen, tick the Google Ads permission: the connector cannot be connected without it.
   Your email address is used to show which account is signed in.
   Google is still verifying Palitra, so it may warn you at sign-in that the app is not verified.
   To continue, open the advanced options on that screen and go on to Palitra.
4. **"Select account".** Choose the Google Ads account. Its number, like 123-456-7890, is shown
   next to the name.
5. **"Permissions".** For each agent tool, choose "Always Allow", "Needs Approval" or "Blocked".
6. **"Guardrails".** Set limits for the agent's actions; see [below](#guardrails).
7. **"Auto-tagging".** Turn automatic link tagging on or off; see [below](#auto-tagging).
8. **"Review".** Check the settings and click "Finish".

The general wizard steps are described in the [connectors overview](/connectors/overview/).

### Manager account

Sign in to Google with an account that has access to the manager account: the list then shows the
client accounts under it. The manager account itself cannot be connected, since it holds no ads.

One connector works with one Google Ads account, which does not change after connecting. For each
further account, connect another connector.

## What data is loaded

Palitra loads:

- campaigns, ad groups, ads and keywords;
- daily impressions, clicks and cost by campaign, ad group and ad, by keyword, by country and by
  device.

The first sync loads 90 days, then a sync runs every 6 hours. Each sync checks the last 30 days
and re-reads those whose totals changed, because Google adjusts data after the fact. Statistics
are kept for 400 days.

When you compare the figures with Google Ads:

- days follow the Google Ads account's time zone, and amounts are in its currency;
- cost that Google does not assign to a particular ad, such as a whole Performance Max campaign,
  is shown at campaign level, so no cost is lost from the total;
- sums by keyword and by country can be lower than the total cost: Google does not provide that
  breakdown for every impression;
- there is no breakdown by region or city, only by country.

Palitra finds changes made in Google Ads itself by comparing the account between syncs. It does not
show who made such a change.

## What the agent can do

The agent works with Google Ads through tools. You see the list and the permissions at the
"Permissions" step.

**Reading.** Always allowed by default. For example: "List campaigns", "List ads", "List
keywords", "List budgets", "Conversion actions", "Performance report", "Search terms", "Change
history", "List recommendations". For anything else there is "GAQL query", a free-form query in
the Google Ads query language.

**Changes.** Need your approval by default. For example: "Create campaign", "Create ad groups",
"Create responsive search ads", "Add keywords", "Add negative keywords", "Change campaign
budgets", "Change keyword bids", "Set campaign locations", "Stop campaign".

- "Create campaign" creates a Search or a Display campaign.
- Campaigns and responsive search ads created with these tools are paused until you start them.
- Google checks most changes before the approval card appears. If Google or the connector's
  guardrails reject a change, there is no card and the agent explains why.
- The card shows what will change: old and new budgets and bids, and what will be deleted.

**Deletion.** "Delete campaigns, ads or keywords" and other deletions work only if "Allow
deletion" is on in the guardrails. It is off by default. Removing a negative keyword or a location
counts as a deletion too.

**Keyword research.** The agent finds new keywords, shows their search volume, competition and
bids, and forecasts clicks and cost with data from Google's Keyword Planner.

**Not available yet.** Audience insights and reach forecasts need a separate permission from Google
that Palitra does not have yet. These tools are in the list, but Google rejects their requests.

**Personal data.** The agent does not receive contacts from lead forms, users' names and email
addresses, or call recordings: Palitra removes them from Google's answers.

## Guardrails

The "Guardrails" step sets safe limits for the agent's actions. Amounts are in the account's
currency:

- "Change limits": how much one action can change a budget, a bid and a bid modifier:
  from 0 to 1000%, and an empty field removes the limit. Palitra adds up
  the changes made through it in the last 24 hours, so several small steps cannot get around the limit;
- "Budget bounds": the minimum and maximum daily budget;
- "Bid caps": "Maximum bid" and "Maximum bid modifier";
- "Destructive actions": "Allow deletion".

By default deletion is off and the other limits are not set.

If the effect on spend cannot be worked out in advance and a limit that would bound it is set, the
agent does not carry out the action. For example, with a maximum bid set it does not create a
campaign with an automated strategy that has neither a maximum cost per click nor a target cost
per conversion.

## Auto-tagging

Palitra adds its own tag to ad links to attribute clicks and conversions to the ads that drove
them. The tag goes into the "Final URL suffix" field and does not change the page address itself.

Google uses only the suffix of the lowest level that has one and does not merge levels. So Palitra
adds the tag:

- to the account's suffix, which applies to everything without its own;
- to every suffix set on a campaign, ad group, ad, keyword, asset group or asset, such as a
  sitelink.

Your own parameters, such as UTM tags, are kept, and the tag is added after them. If a campaign or
an ad has no suffix of its own, Palitra does not create one.

With "Enable automatic tagging" on, links are tagged after every sync. When the agent changes a
suffix, the tag is kept.

### Tag by hand

1. At the "Auto-tagging" step, turn "Enable automatic tagging" off and click "Copy template".
2. In Google Ads, paste the template into the "Final URL suffix" field in the account settings. Do
   not confuse it with the "Tracking template" field: that one takes a full address, and the tag
   does not work there.
3. If the field already holds parameters, add the template at the end after an `&`.
4. If a campaign, ad group or ad has its own suffix, add the template there too.

## Common problems

If something is wrong with the connector, an icon appears on its card in the "Connectors" section.
Hover over it to see what happened and what to do.

**The account you need is not in the list.** Palitra shows only active client accounts this Google
account has access to. Check the access in Google Ads or sign in with another account.

**Google did not grant access to Google Ads.** The Google Ads permission was not ticked on the
consent screen. Authorize again and tick it.

**"This sign-in does not give … the access it needs."** You picked a Google sign-in saved for another
connector, such as Google Analytics 4, and access to Google Ads was not requested then. Click "Allow
access" and confirm it in the Google window.

**"Sign-in has expired."** In "Connectors", open the "Credentials" tab, click the three dots on
the Google credential's row, choose "Reconnect" and sign in to Google again.

**"The connector has no access to this account."** Access to the account was revoked, or its link
with the manager account changed. Restore the access in Google Ads and reconnect the connector.

**"The last sync failed."** Palitra retries on the next sync. If it keeps failing, click "Sync
now" on the connector card or contact support.

**"Some ads could not be tagged with the Palitra link."** Google rejected the change, for example
because your Google account has read-only access, or the suffix contains a `#`. Fix the cause and
Palitra tags the links again after the next sync, or [tag them by hand](#tag-by-hand).

**The pop-up window did not open.** Your browser blocked it. Click the link under the button to
open the authorization page in a new tab, or allow pop-ups for Palitra.
