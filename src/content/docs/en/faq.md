---
title: FAQ
description: Short answers to common questions about setting up and working in Palitra.
editions: [saas, byoc]
sources:
  - palitra-frontend/components/onboarding/onboarding-wizard.tsx
  - palitra-frontend/components/onboarding/onboarding-wizard.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-attribution.en.messages.json
  - palitra-frontend/components/chat/chat-composer.en.messages.json
  - palitra-frontend/components/org-settings/org-invite-dialog.en.messages.json
  - palitra-frontend/components/connectors/connected-connector-card.tsx
  - palitra-frontend/components/connectors/connected-connector-card.en.messages.json
  - palitra-frontend/components/layout/AppSidebar.tsx
  - palitra-frontend/components/layout/app-sidebar.en.messages.json
  - palitra-frontend/app/[locale]/(app)/projects/[projectId]/settings/project-settings.en.messages.json
  - palitra-backend/src/connectors/yandex/yandex_direct/manifest.yaml
  - palitra-backend/src/connectors/yandex/yandex_direct/_list_ops.py
  - palitra-frontend/app/[locale]/(app)/chat/page.tsx
  - palitra-frontend/app/[locale]/(app)/chat/[chatId]/page.tsx
  - palitra-frontend/components/approvals/approval-mode-field.en.messages.json
---

## Can I skip steps in the setup wizard?

Yes, the optional ones. They have a "Skip" button — you can set up anything you skipped later.
The organization, payment and project steps have no such button. You can leave the
payment step with "Set up later": the wizard opens the billing page.

## Why is there no "Attribution settings" step in the wizard?

This step appears only if you connected an analytics platform, such as Yandex.Metrika. Go back
to the "Connect your platforms" step and connect one.

## Will the agent change my campaigns without telling me?

No: the agent changes your ad accounts only when you ask. If you can approve actions, a new chat
opens in "Auto" mode, and the agent carries out changes that match your requests on its own. It
always asks about deletions, including removing entries from lists, and deleting campaigns, ad
groups and ads is off in the connector's guardrails anyway. To have the agent ask before every
change, choose "Ask first" in the "Approval mode" menu of the chat input. The agent adds negative keywords and
excluded sites to the current list and doesn't overwrite it unless you explicitly ask to replace
the whole list. See [For project managers](/getting-started/manager/).

## How do I invite someone who already works in another organization?

A person can belong to only one organization. Invite them to the project they need as "Guest".

## What happens to the data if I delete a connector?

Syncs and tool calls stop immediately, and the data already loaded is kept and stays available.
To connect the account again, add it from the "Marketplace" tab.

## Where do I change the agent's instructions?

Open "Project settings" → "Instructions & context".

## Why don't I see "Organization settings"?

Only the organization's owner and admins have this item. If you need access, ask them.
