---
title: Google Analytics 4
description: How to connect Google Analytics 4, which daily totals and events Palitra loads, what the agent can do, and how to turn on the BigQuery export.
editions: [saas, byoc]
sources:
  - palitra-backend/src/connectors/google/vendor_manifest.yaml
  - palitra-backend/src/connectors/google/google_analytics/manifest.yaml
  - palitra-backend/src/connectors/google/google_analytics/extractor.py
  - palitra-backend/src/connectors/google/google_analytics/_daily.py
  - palitra-backend/src/connectors/google/google_analytics/_quota.py
  - palitra-backend/src/connectors/google/google_analytics/_bigquery_export.py
  - palitra-backend/src/connectors/google/google_analytics/_bigquery.py
  - palitra-backend/src/connectors/google/google_analytics/_export_sync.py
  - palitra-backend/src/connectors/google/google_analytics/_projection.py
  - palitra-backend/src/connectors/google/google_analytics/_events_raw.py
  - palitra-backend/src/connectors/google/google_analytics/tools/get_bigquery_export_status.py
  - palitra-backend/src/connectors/_base/raw_table_contract.py
  - palitra-frontend/components/connectors/catalog-connector-card.en.messages.json
  - palitra-frontend/components/connector-setup/wizard.en.messages.json
  - palitra-frontend/components/connector-setup/steps/auth-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/select-account-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/tool-permissions-step.en.messages.json
  - palitra-frontend/components/connector-setup/steps/review-step.en.messages.json
  - palitra-frontend/components/connectors/credentials-list.en.messages.json
---

The Google Analytics 4 (GA4) connector loads daily totals and, through the BigQuery export, individual
events of your site or app into Palitra and gives the agent tools to read GA4 reports. One connector works with one GA4
property.

Events from the BigQuery export are described in [BigQuery export](#bigquery-export).

## Connecting

You need a Google account with at least the Viewer role on the GA4 property.

1. In the sidebar open "Connectors" and go to the "Marketplace" tab. Google Analytics 4 is in
   the "Analytics" category.
2. Click "Connect" on its card.
3. **"Auth".** Click "Connect with OAuth" and sign in to Google in the pop-up window. Google's
   consent screen asks for read access to Google Analytics data and to BigQuery data, plus your
   email address to show which account is signed in. Palitra cannot change anything in Google
   Analytics or BigQuery: only read permissions are requested.
   Google is still verifying Palitra, so it may warn you at sign-in that the app is not verified.
   To continue, open the advanced options on that screen and go on to Palitra.
4. **"Select account".** Choose the GA4 property. The list has every property this Google
   account can read.
5. **"Permissions".** For each agent tool, choose "Always Allow", "Needs Approval" or
   "Blocked".
6. **"Review".** Check the settings and click "Finish".

The general wizard steps are described in the [connectors overview](/connectors/overview/).

You can leave the BigQuery permission unticked on the consent screen: the connector connects
without it, and the daily totals and the agent's tools work the same way. The Google Analytics
permission is required: without it Palitra asks you to reconnect and tick it.

If the Google account can read no GA4 property, Palitra says so. Sign in with an account that
has access to a property: a property administrator grants the Viewer role or higher in GA4
settings.

The property does not change after connecting. To work with another property, connect another
Google Analytics 4 connector.

## What is loaded

Palitra loads daily totals from the GA4 Data API. One row is one day, one event, one source and
campaign, one country and one device. A row has:

- dimensions: date, event name, session source, session medium, session campaign ID and name,
  country, device category;
- metrics: event count, key events, users, event value and revenue.

Users are counted per row: a user is counted in every row they appear in, so the rows must not be
added up to get a day's users. The agent takes a day's users from a GA4 report through its tool.
The other metrics add up across rows to the day's total.

Dates are the property's own days: GA4 counts them in the property's time zone. Event value
and revenue come in the property's currency.

The first sync loads 90 days, then a sync runs every 6 hours. Each sync re-reads today and those
of the previous 89 days whose totals for events, key events or event value changed, because GA4
fills in data after the fact. The totals are kept for 400 days.

"(other)" rows are stored as they are. This is how Google Analytics folds rare combinations when
there are too many, and those rows keep a day's sum equal to GA4's total.

These totals do not become project events. Individual events come from the BigQuery export
(see [BigQuery export](#bigquery-export)).

### Google quotas

The Data API has its own limits per property, and the agent's tools use them too. So a sync keeps
half of the property's hourly limits and a fifth of its daily limits free. When a sync is about
to cross that line, or Google answers "too many requests", it is postponed: to the next UTC hour,
or, for the daily limit, to midnight Pacific time, when Google resets daily limits. If a day has more than
100,000 rows, the pages loaded before the postponement are already recorded, and the rest of the
day is loaded when the sync resumes. The size of the limits depends on the property type: Analytics 360 has
ten times the standard limits, and Palitra reads the property type when connecting and on every
sync.

## What the agent can do

The agent reads GA4 data through tools. All of them are read-only and always allowed by
default; you see the list and the permissions at the "Permissions" step:

- "Custom report": a report with dimensions, metrics, filters and sorting;
- "Pivot report": a report with dimensions and metrics cross-tabulated;
- "Realtime report": activity in the last 30 minutes or a given window;
- "Funnel report": conversion step by step;
- "List key events": the key events (conversions) set up on the property;
- "List audiences": the property's audiences;
- "Dimensions and metrics": the property's available dimensions and metrics, custom ones
  included;
- "Check compatibility": which dimensions and metrics can be combined in one report;
- "BigQuery export status": whether the export is set up and which kind: daily, streaming only,
  or none.

The tools draw on the same Google limits as the sync. When a limit is used up, the agent gets a
refusal with the remaining quota and retries later.

## BigQuery export

GA4's daily export of events to BigQuery lets Palitra load individual events, not only daily
totals. Palitra reads the export's `events_YYYYMMDD` tables directly, without BigQuery queries,
so reading costs you nothing: Palitra adds no query charges to your BigQuery bill.

**Not available in the Russian installation.** Palitra at `app.ru.palitra.io` cannot read the BigQuery export: Google does not serve BigQuery
to the network that installation runs in and turns every request to it away. No permission or
Google Cloud setting changes that. Daily totals and the agent's tools work as usual, and there
is no need to link the property to BigQuery for Palitra.

How to turn it on:

1. In GA4 open "Admin" → "Product links" → "BigQuery links" and click "Link".
2. Choose a Google Cloud project you have rights in, and the dataset region.
3. Choose the data streams and turn on the daily export. Palitra does not read the streaming
   (intraday) export: the daily one is required.

### Permissions

The Google account that connected the connector needs the BigQuery Data Viewer role on the
export dataset, and the BigQuery permission must have been ticked when connecting. The BigQuery
Job User role is not needed: Palitra runs no queries. When a permission is missing, the
connector keeps working for daily totals and shows a warning that names the Google Cloud
project.

### Which events are loaded

Palitra keeps every export row raw for 90 days. These become project events:

- the property's key events (the list is refreshed on every sync);
- GA4 ecommerce events: `view_item_list`, `select_item`, `view_item`, `add_to_wishlist`,
  `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`,
  `add_payment_info`, `purchase`, `refund`, `view_promotion`, `select_promotion`;
- events you mapped to project events in the wizard.

`page_view`, `scroll`, `user_engagement` and the like stay raw-only until you map them. Mapping
rule: once the mapping has at least one entry, a key or ecommerce event without an entry is not
loaded. If you map a custom event and `purchase` has no entry, add it in the wizard.

Each event gets a traffic source (in order: the Palitra tag in the page URL, UTM parameters,
`gclid` as google / cpc, the Palitra tag in the session's `utm_content`, GA4's session source, the referrer, otherwise direct), a country, a
device type and its items. Events have no region or city. Personal data is not kept: a `user_id`
that looks like an e-mail address or a phone number is replaced by a hash, personal event
parameters are dropped, and personal query parameters are removed from page URLs.

### How a visitor joins an event

For a website, the visitor identifier in the export is the `_ga` cookie value. The Palitra Tag
collects `_ga` in projects that have a GA4 connector, so a purchase from GA4 lands in the
journey of the same visitor. When an event carries a `user_id`, it takes part in joining too.
App events join by the Firebase app instance ID and `user_id`.

### States and warnings

A warning appears on the connector's card when:

- Google did not grant BigQuery access, or the account lacks BigQuery Data Viewer on the
  dataset: the text names the Google Cloud project and the role;
- the BigQuery API or billing is off in the Google Cloud project, or the export dataset is
  gone: the text names the project and the dataset;
- the property's BigQuery link has the daily export off;
- the dataset has no daily table yet: the first one appears about a day after the export is
  linked;
- days are missing between the export's first and last tables: the text names the first and
  last missing day, whose events are not loaded;
- there has been no new daily table for more than two days: the text gives the last table's
  date;
- Google does not serve BigQuery to the network Palitra runs in (as at `app.ru.palitra.io`):
  the text says that no permission or setting helps here;
- BigQuery did not answer when Palitra checked the export tables, after a few attempts: events
  load on the next sync.

Daily totals keep loading in all these cases. If BigQuery fails later in the sync, while
events are being read, the sync stops with an error after the daily totals are loaded and the
next sync reads the events again; when BigQuery keeps failing, the connector shows an error
until it answers.

### What to know

- **The export does not backfill.** BigQuery only receives data from the moment the export is
  turned on. If you turn it on later, Palitra loads every table that exists, up to 90 days.
- **BigQuery sandbox.** If the Google Cloud project has no billing account, BigQuery runs in the
  sandbox and tables expire after 60 days. Events already loaded into Palitra are not deleted.
- **The 1 million events a day cap.** Standard properties export at most one million events a
  day to BigQuery. When a property goes over, Google pauses the export, and the export tables
  for those days lack events.
- **Late changes.** Google can change a table for the last few days. Palitra re-reads a day when
  its table changed.

## Common problems

When something is wrong with the connector, an icon appears on its card in "Connectors". Hover
over it to see what happened and what to do.

**No properties available.** The Google account has access to no GA4 property. Ask the property
administrator for the Viewer role, or sign in with another account.

**The Google Analytics permission is needed.** The consent screen was submitted without the
Google Analytics read permission. Reconnect the connector and tick it.

**The BigQuery export could not be read.** Google refused the list of BigQuery links. Daily
totals do not depend on it: check the account's rights on the property and sync again.

**The sync is postponed.** Google's request limit is used up. Nothing to do: the sync resumes
by itself once the limit resets.

**Authorization expired.** Google did not accept the token. In "Connectors" open the
"Credentials" tab, click the three dots on the Google credential's row, choose "Reconnect" and
sign in to Google again.

**The pop-up did not open.** The browser blocked it. Click the link under the button to open the
authorization page in a new tab, or allow pop-ups for Palitra.
