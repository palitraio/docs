---
title: Yandex.Direct
description: How to connect Yandex.Direct, what data Palitra loads, and what the agent can do.
editions: [saas, byoc]
sources:
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/_limit_checked_tool.py
  - palitra-backend/src/modules/skills/domain/models/availability.py
  - palitra-backend/src/connectors/yandex/vendor_manifest.yaml
  - palitra-backend/src/connectors/yandex/yandex_direct/manifest.yaml
  - palitra-backend/src/connectors/yandex/yandex_direct/extractor.py
  - palitra-backend/src/connectors/yandex/yandex_direct/error_mapping.py
  - palitra-backend/src/connectors/yandex/yandex_direct/_list_ops.py
  - palitra-backend/src/connectors/yandex/yandex_direct/_campaign_fields.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/_ad_batch.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/_report_only_campaigns.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/create_ads.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/set_account_daily_budget.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/set_budget.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/update_ads.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/search_audience_interests.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/add_retargeting_list.py
  - palitra-backend/src/modules/chat/application/services/auto_approval_service.py
  - palitra-frontend/components/onboarding/connect-dialog.tsx
  - palitra-frontend/components/onboarding/connect-dialog.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-connectors.en.messages.json
  - palitra-frontend/lib/stores/connector-wizard-store.ts
  - palitra-frontend/components/connector-setup/wizard.tsx
  - palitra-frontend/components/connector-setup/wizard.en.messages.json
  - palitra-frontend/components/connector-setup/oauth-popup.en.messages.json
  - palitra-frontend/components/connector-setup/oauth-error-client.en.messages.json
  - palitra-frontend/components/connector-setup/steps/auth-step.tsx
  - palitra-frontend/components/connector-setup/steps/auth-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/auth-step-reuse-picker.tsx
  - palitra-frontend/components/connector-setup/steps/select-account-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/tool-permissions-step.tsx
  - palitra-frontend/components/connector-setup/steps/tool-permissions-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/guardrails-step.tsx
  - palitra-frontend/components/connector-setup/steps/guardrails-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/auto-tagging-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/review-step.en.messages.json
  - palitra-frontend/components/connectors/connectors-tabs.en.messages.json
  - palitra-frontend/components/connectors/catalog-connector-card.en.messages.json
  - palitra-frontend/components/connectors/connected-connector-card.en.messages.json
  - palitra-frontend/components/connectors/connector-issue-icon.tsx
  - palitra-frontend/components/connectors/connector-issue-icon.en.messages.json
  - palitra-frontend/components/connectors/use-connector-copy.en.messages.json
  - palitra-frontend/lib/connectors/tool-title.ts
  - palitra-frontend/components/connectors/credentials-list.en.messages.json
  - palitra-backend/src/connectors/_base/guardrails.py
---

The Yandex.Direct connector loads your campaign statistics into Palitra and gives the agent
access to your ad account: it can look at campaigns, ads and keywords and, with your approval,
change them. Ad links are tagged automatically so visits are attributed to the ads that drove
them.

## Connect in the setup wizard

If you are going through the setup wizard after signing up:

1. On the "Connect your platforms" step, find the "Yandex.Direct" card and click "Connect".
2. In the "Connect Yandex.Direct" window, click "Authorize".
3. Sign in to Yandex in the pop-up window and allow access.
4. If you signed in with an agency account, Palitra shows a list of clients. Pick a client and
   click "Connect".

The connector is set up with default settings. You can change them later in the "Connectors"
section.

## Connect from the Connectors section

1. In the sidebar, open "Connectors" and go to the "Marketplace" tab.
2. On the "Yandex.Direct" card, click "Connect". The "Connect Yandex.Direct" page opens.
3. **"Auth".** Click "Connect with OAuth" and sign in to Yandex in the pop-up window. If access
   to Yandex is already saved in Palitra, you can pick the existing credentials instead. Tick
   "Save at organization level" if you need the same access in other projects.
4. **"Select account".** If you signed in with an agency account, pick the client in the
   "Choose sub-account" list. If Direct lists no clients for the login, the step is called
   "Which account to connect?": choose "Advertiser account" to connect the account you signed
   in with, or "Manager account" — see "Manager account" below.
5. **"Permissions".** For each agent tool, choose "Always Allow", "Needs Approval" or
   "Blocked".
6. **"Guardrails".** Set limits for the agent's actions — see below.
7. **"Auto-tagging".** Turn automatic link tagging on or off — see below.
8. **"Review".** Check the settings and click "Finish". Palitra connects the connector and tests
   access.

Use "Continue" and "Back" to move between steps.

## What data is loaded

Palitra loads from Yandex.Direct:

- campaigns, ad groups, ads and keywords;
- impressions, clicks and spend by day — by campaign, ad group and ad, by keyword, by region and
  by device.

## Manager account

A Yandex.Direct manager account gets access to other accounts, including other agencies'
clients, but Yandex.Direct does not return their list. So a managed account is connected by
its login:

1. Connect Yandex.Direct from the "Connectors" section and sign in to Yandex with the manager
   account.
2. On the "Which account to connect?" step, choose "Manager account" and type the login in
   "Managed account login". The logins are in Yandex.Direct: click your login in the menu on the left,
   under "Available accounts".
3. Finish the other steps. On connect, Palitra checks that the manager account can work with
   this login. If it can't, the account step shows "Yandex Direct says this login cannot work
   with this account".

One connector reads one account. For each further managed account, connect another connector —
no need to sign in to Yandex again, pick the saved credentials. The setup wizard after sign-up
does not ask for a login and connects the account you signed in with.

## What the agent can do

With Yandex.Direct connected, the project gets the agent skills `report-weekly`, `anomaly-detection`, `budget-pacing`, `optimize-campaigns`, `audit-ad-quality`,
`optimize-keywords`, `analyze-search-queries`, `clean-negative-keywords`, `clean-placements`,
`analyze-ad-assets` and `optimize-targeting`. See [Skills](/skills/).

The agent works with Yandex.Direct through tools. You see the list and the permissions on the
"Permissions" step.

**Reading.** Always allowed by default. For example: "List campaigns", "List ads", "List
keywords", "Account balance", "Forecast budget", "Custom report".

**Changes.** Need your approval by default. For example: "Set bid", "Set campaign budget", "Set
account daily limit", "Stop campaign", "Start campaign", "Create campaign", "Create ads", "Update ads", "Add negative keywords", "Archive
campaign".

**Shared account limit.** The agent sets or removes the shared account's daily limit;
Yandex.Direct allows at most three changes a day. The shared account's weekly limit can be
changed only in the Yandex.Direct interface.

**Deletion.** Tools such as "Delete campaign" or "Delete ad" work only if "Allow deletion" is
on in the guardrails. Deletion is off by default.

**Many objects in one call.** The agent changes many campaigns, ads or keywords in one call: it
passes all their ids to "Stop campaign", "Start campaign", "Stop ad" and the other start, stop,
archive and delete tools, a list of budgets to "Set campaign budget", a list of campaigns to
"Edit campaign", and a list of ads to "Create ads" or "Update ads". A single ad is a list of one
(there are no separate single-ad tools). Yandex.Direct handles each object on its own, so a call
can partly succeed. The agent's report lists what was applied, what Yandex rejected (with the
reason), and what is unknown: the request may have been applied but no answer came back, and the
agent reads those objects back before trying again.

### Many ads with one approval

To create or change many ads at once (say, upload 20 banners into every ad group of 100
campaigns), the agent uses "Create ads" and "Update ads". That's one action and
one approval for the whole batch, up to 3,000 ads. The agent splits a bigger batch into
several actions:

- each creative is created in every listed ad group;
- an identical image is uploaded to Direct only once;
- after the run the chat shows how many ads were created or updated, which ones Direct rejected
  and why, and which have an unknown outcome. Check the ones with an unknown outcome in the
  account before you retry.

A single ad is a list of one. What the batch card looks like is described in
[Chats](/chat/#a-batch-of-ads).

### Lists of negative keywords, excluded sites and callouts

Direct stores negative keywords, excluded sites and other lists whole: write three sites into
the list and the rest of it is gone. So the agent changes such lists with operations:

- add — new entries go after the current ones;
- remove — only the named entries are taken out;
- replace the whole list — only when you explicitly ask for it.

This applies to negative keywords, excluded sites, blocked IP addresses, Metrika counters,
negative keyword sets and priority goals in "Edit campaign"; negative keywords, negative keyword
sets and regions in "Update ad group"; the phrases in "Update negative keyword set"; and callouts
in "Update ads".

Before writing, the agent reads the current list and checks Direct's limits, such as at most
1,000 excluded sites and at most 25 blocked IP addresses.

In chat, an action that takes entries out of a list always waits for a person's approval, even
in "Auto", with "Allow in this chat" or when the tool is set to "Always Allow". The card shows
what is removed and how many entries there were and will be. In
[workflows](/workflows/#approvals-and-notifications) such a call also waits for a person. See
[Chats](/chat/#removing-entries-from-lists).

### Audience interests

The agent takes targeting interests only from Direct's dictionary: it looks them up with "Find
audience interests" by their Russian or English name. If Direct has no such interest, the agent
says so and doesn't suggest it. "Create retargeting list" and "Update retargeting list" with an
interest missing from the dictionary don't run: the agent gets an error before any approval
card.

## Guardrails

The "Guardrails" step sets safety limits for the agent's actions:

- "Change limits" — how much one action can change a budget, a bid or a bid adjustment:
  from 0 to 1000%, and an empty field removes the limit. Changes to the same value within 24 hours
  add up. When the agent changes the budgets of several campaigns, those over the limit keep their
  budget and the others are changed. The agent names the budget allowed now and the time from which
  the change fits the limit;
- "Budget bounds" — the minimum and maximum daily budget;
- "Bid caps" — "Maximum bid" and "Maximum bid modifier": the agent will not set a bid or a bid
  adjustment above these values. No caps are set by default;
- "Destructive actions" — "Allow archiving" and "Allow deletion";
- "Minimum data threshold" — the agent will not change items that have too little data. It can
  always lower a budget or a bid. If the loaded data falls short on impressions, clicks or spend,
  Palitra checks a fresh report from Direct;
- "Maximum paused ratio" — the agent will not pause more than this share of active campaigns,
  ads or keywords within 24 hours. Those paused earlier do not count, and several pauses in a row add
  up. The agent never pauses the last running campaign, whatever the value;
- "Strategy changes" — the field "Switch the strategy again without a person only after N days",
  from 1 to 30, 7 by default. Changing a campaign's strategy again sooner waits for a person in
  every [approval mode](/chat/#approval-mode). An empty field lifts the restriction: the wizard's
  last step shows it as "any time".

The budget change limit and the budget bounds also apply to the shared account's daily limit. The
agent can't remove that limit while a maximum daily budget or a budget change limit is set. Both
are set by default: to have the limit removed, clear them first.

When a guardrail stops an action, the agent names it and links to this connector's "Guardrails"
step. In chat, Palitra checks the guardrails before the approval card, so it usually doesn't ask you
to approve something that won't run. They are checked again right before the change is sent to
Direct: an approved action can still be refused if something changed meanwhile, the 24-hour change
limit is used up, or Direct didn't answer the first check.

## Auto-tagging

Palitra adds its own tag to ad links so it can attribute clicks and conversions to the ads that
drove them.

- With "Enable automatic tagging" on, Palitra appends tracking parameters to ad URLs after every
  sync.
- If you prefer to tag links yourself, copy the template from the "Manual tracking template"
  block with "Copy template" and paste it into the tracking settings in Yandex.Direct.

## Common problems

If something is wrong with the connector, an icon appears on its card in the "Connectors"
section. Hover over it to see what happened and what to do.

**"Sign-in has expired."** In "Connectors", open the "Credentials" tab, click the three dots on
the Yandex credential's row, choose "Reconnect" and sign in to Yandex again. See the
[connectors overview](/connectors/overview/).

**"The connector has no access to this account."** Check that the login you connected with is
linked to Yandex.Direct and that the account has access to the Yandex.Direct API. Then reconnect
the connector.

**"The last sync failed."** Palitra retries on the next sync. If it keeps failing, click "Sync
now" on the connector card or contact support.

**"Some ads could not be tagged with the Palitra link."** Traffic from those ads is not linked
to conversions. Tag them by hand with the template from the "Auto-tagging" step, or try again
later.

**A campaign is in the reports, but the agent cannot change it.** The Yandex.Direct API does not
return campaigns made in the Campaign Wizard: Palitra sees their impressions, clicks and spend,
but not their settings. When the agent lists campaigns, it also sees such campaigns with
statistics in the last 30 days and can name them and their spend. You can change them only in
the Yandex.Direct interface.

**The pop-up window did not open.** Your browser blocked it. Click the link under the button to
open the authorization page in a new tab, or allow pop-ups for Palitra.

**"You declined the requested permissions."** Authorize again and approve all requested scopes.

**"This account is already connected in this project."** You cannot connect the same account to
a project twice. Open the existing connector, or delete it and connect again.

**"This Yandex sign-in was issued without access to Direct."** The Yandex credential was saved
while connecting another Yandex connector, such as Metrika, and access to Direct was not
requested then. Click "Allow access" and confirm it in the Yandex pop-up: Palitra updates the
same credential, and the other Yandex connectors keep working.
