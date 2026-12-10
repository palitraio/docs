---
title: Google Analytics 4
description: How to connect Google Analytics 4, which daily totals Palitra loads, what the agent can do, and how to turn on the BigQuery export.
editions: [saas, byoc]
sources:
  - palitra-backend/src/connectors/google/vendor_manifest.yaml
  - palitra-backend/src/connectors/google/google_analytics/manifest.yaml
  - palitra-backend/src/connectors/google/google_analytics/extractor.py
  - palitra-backend/src/connectors/google/google_analytics/_daily.py
  - palitra-backend/src/connectors/google/google_analytics/_quota.py
  - palitra-backend/src/connectors/google/google_analytics/_bigquery_export.py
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

The Google Analytics 4 (GA4) connector loads daily totals of your site's or app's events into
Palitra and gives the agent tools to read GA4 reports. One connector works with one GA4
property.

The connector is in preview: its marketplace card is marked "Coming soon", and only
organizations with early access can connect it. Loading events from the BigQuery export is not
available yet; see [BigQuery export](#bigquery-export).

## Connecting

You need a Google account with at least the Viewer role on the GA4 property.

1. In the sidebar open "Connectors" and go to the "Marketplace" tab. Google Analytics 4 is in
   the "Analytics" category.
2. Click "Connect" on its card.
3. **"Auth".** Click "Connect with OAuth" and sign in to Google in the pop-up window. Google's
   consent screen asks for read access to Google Analytics data and to BigQuery data, plus your
   email address to show which account is signed in. Palitra cannot change anything in Google
   Analytics or BigQuery: only read permissions are requested.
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

These totals do not become project events: mapping Google Analytics 4 events to project events
is not available yet.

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

GA4's daily export of events to BigQuery is what would let Palitra load individual events, not
only daily totals. **Loading events from the BigQuery export is not available yet**: today
Palitra loads daily totals only, and the agent can read the export's status. Turn the export on
in advance, for the reasons below.

How to turn it on:

1. In GA4 open "Admin" → "Product links" → "BigQuery links" and click "Link".
2. Choose a Google Cloud project you have rights in, and the dataset region.
3. Choose the data streams and turn on the daily export.

What to know:

- **The export does not backfill.** BigQuery only receives data from the moment the export is
  turned on. Turn it on now, so that by the time Palitra can read events the history has
  accumulated.
- **BigQuery sandbox.** If the Google Cloud project has no billing account, BigQuery runs in the
  sandbox and tables expire after 60 days. History older than 60 days is gone.
- **The 1 million events a day cap.** Standard properties export at most one million events a
  day to BigQuery. When a property goes over, Google pauses the export.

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
