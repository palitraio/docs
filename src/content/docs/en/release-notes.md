---
title: What's new
description: Notable changes to Palitra by month, newest first.
editions: [saas, byoc]
sources:
  - deploy/environments/production/values.yaml
  - palitra-frontend/components/profile/about-system-section.en.messages.json
  - palitra-frontend/components/profile/about-system-section.tsx
  - palitra-frontend/components/layout/AppSidebar.tsx
  - palitra-frontend/components/layout/app-sidebar.en.messages.json
  - palitra-frontend/components/release-notes/release-notes-page.tsx
  - palitra-frontend/components/release-notes/release-notes-page.en.messages.json
  - palitra-frontend/components/chat/composer/ImageVisionHint.tsx
  - palitra-frontend/components/chat/chat-composer.en.messages.json
  - palitra-frontend/components/chat/ModelSelector.tsx
  - palitra-backend/src/modules/chat/infrastructure/runtime_tools/generate_image.py
  - palitra-frontend/components/connector-setup/steps/select-account-step.tsx
  - palitra-frontend/components/connector-setup/steps/select-account-step.en.messages.json
  - palitra-backend/src/connectors/yandex/yandex_direct/extractor.py
  - palitra-frontend/components/billing/invoice-request-button.en.messages.json
  - palitra-frontend/components/billing/invoice-request-dialog.en.messages.json
  - palitra-frontend/components/billing/status-banner.en.messages.json
---

Notable changes to Palitra by month, newest first. The month matches the start of the version
number: version `2026.12.3` belongs to 2026.12.

In Palitra, open these notes with "What's new" in the user menu at the bottom of the sidebar, or
in your profile under "About this system". The month of your version is marked "Your version".

If Palitra runs on your company's servers, changes reach you when your installation is updated,
so some of the latest ones may not be available yet.

## 2026.12

- **The agent draws pictures.** Ask for a picture in chat: the agent draws it whichever model is
  picked, taking the project and the conversation into account. You can name a size, such as
  240×320, and the picture comes out exactly that size. Image models are no longer in the chat's
  model list. [Learn more](/chat/#model-and-thinking)
- **A hint about attached images.** When the picked model can't view images, a hint under the
  attachments names a model that can.
- **Yandex Direct manager account.** Connect a managed account by its login: at "Which account
  to connect?" choose "Manager account".
  [Learn more](/connectors/yandex-direct/#manager-account)
- **Trial without a card.** The 7-day Scale trial starts by itself when you create the
  organization. [Learn more](/organization/billing/#subscription-status)
- **Invoice for a company.** Billing has an "Invoice for a company" button: leave your company
  details and a manager will prepare the contract and invoice. Paying by invoice is available
  on the Enterprise plan. [Learn more](/organization/billing/#invoice-for-a-company)
