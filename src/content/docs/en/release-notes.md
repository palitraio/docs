---
title: What's new
description: Notable changes to Palitra by month, newest first.
editions: [saas, byoc]
sources:
  - palitra-backend/src/modules/skills/infrastructure/starter_skills/clean_negative_keywords.py
  - palitra-backend/src/modules/skills/infrastructure/starter_skills/clean_placements.py
  - palitra-backend/src/modules/skills/infrastructure/starter_skills/analyze_ad_assets.py
  - palitra-backend/src/modules/skills/infrastructure/starter_skills/optimize_targeting.py
  - palitra-backend/src/connectors/vk/vk_ads/skills/clean-negative-keywords.md
  - palitra-backend/src/modules/workflow_engine/infrastructure/langgraph/node_executors/connector_pause.py
  - deploy/environments/ru/values.yaml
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
  - palitra-frontend/components/artifacts/workspace/artifact-workspace.en.messages.json
  - palitra-desktop/src/main/browser/actions.ts
  - palitra-frontend/components/chat/composer/ApprovalModeSelector.tsx
  - palitra-frontend/components/chat/incognito-icon.tsx
  - palitra-frontend/components/chat/sources/SourceLink.tsx
  - palitra-frontend/components/action-logs/action-log-card.en.messages.json
  - palitra-backend/src/connectors/adjust/adjust/manifest.yaml
  - palitra-backend/src/connectors/google/google_ads/manifest.yaml
  - palitra-backend/src/connectors/google/google_analytics/manifest.yaml
  - palitra-backend/src/connectors/yandex/yandex_appmetrica/manifest.yaml
  - palitra-frontend/components/billing/promo-code-form.en.messages.json
  - palitra-frontend/components/chat/chat-actions-menu.en.messages.json
  - palitra-frontend/components/chat/message-feedback.en.messages.json
  - palitra-frontend/components/event-mapping/event-mapping-editor.en.messages.json
  - palitra-backend/src/connectors/calltouch/calltouch/manifest.yaml
  - palitra-backend/src/connectors/uis/uis/manifest.yaml
  - palitra-backend/src/connectors/appsflyer/appsflyer/manifest.yaml
  - palitra-backend/src/connectors/yandex_wordstat/yandex_wordstat/manifest.yaml
  - palitra-frontend/components/chat/composer/attachments.ts
  - palitra-frontend/components/chat/annotations/AnnotationChip.tsx
  - palitra-frontend/components/chat/background/BackgroundIndicator.tsx
  - palitra-frontend/components/profile/browser-notifications-section.tsx
  - palitra-backend/src/connectors/vk/vk_ads/manifest.yaml
  - palitra-frontend/components/org-settings/ai-config-dialog.en.messages.json
  - palitra-frontend/app/[locale]/(auth)/oauth/consent/page.tsx
  - palitra-frontend/components/workflows/recent-runs-table.en.messages.json
  - palitra-frontend/components/notifications/compact-approval-card.en.messages.json
  - palitra-frontend/components/org-settings/sso/sso-card.en.messages.json
  - palitra-frontend/components/onboarding/connect-dialog.en.messages.json
  - palitra-frontend/components/jobs/clear-finished-jobs-dialog.en.messages.json
  - palitra-frontend/components/media-plans/connector-select.en.messages.json
  - palitra-backend/src/connectors/yandex/yandex_direct/manifest.yaml
  - palitra-backend/src/connectors/yandex/yandex_metrika/manifest.yaml
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/create_ads.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/search_audience_interests.py
  - palitra-backend/src/connectors/yandex/yandex_direct/_list_ops.py
  - palitra-backend/src/modules/chat/domain/archive_limits.py
  - palitra-frontend/components/chat/chat-archive.en.messages.json
  - palitra-frontend/components/automations/automation-dialog.en.messages.json
  - palitra-frontend/components/workflow-editor/config-forms/config-forms.en.messages.json
  - palitra-backend/src/gateway/infrastructure/mcp/skills.py
  - palitra-backend/src/composition/messenger/refusal_text.py
  - palitra-frontend/components/automations/event-trigger-fields.tsx
  - palitra-frontend/components/automations/precheck-summary.tsx
  - palitra-backend/src/modules/automations/domain/models/event_trigger.py
  - palitra-backend/src/modules/automations/application/services/automation_runner_service.py
  - palitra-frontend/components/approvals/approval-mode-field.en.messages.json
  - palitra-backend/src/modules/approvals/domain/services/routing.py
  - palitra-backend/src/connectors/_base/guardrails.py
  - palitra-frontend/components/bots/bots-page.en.messages.json
  - palitra-frontend/components/bots/bot-detail.en.messages.json
  - palitra-frontend/components/bots/needs-you.en.messages.json
  - palitra-frontend/components/billing/invoices-card.en.messages.json
  - palitra-backend/src/modules/billing/domain/models/feature_matrix.py
  - palitra-backend/src/connectors/yandex/yandex_direct/tools/set_budget.py
  - palitra-backend/src/modules/chat/infrastructure/langgraph/prompts.py
---

Notable changes to Palitra by month, newest first. The month matches the start of the version
number: version `2026.12.3` belongs to 2026.12. Version numbers started in August 2026; the earlier months
tell how Palitra was built.

In Palitra, open these notes with "What's new" in the user menu at the bottom of the sidebar, or
in your profile under "About this system". The month of your version is marked "Your version".

If Palitra runs on your company's servers, changes reach you when your installation is updated,
so some of the latest ones may not be available yet.

## 2027.01

- **Bots.** A bot is an agent with a standing job in a project, with its own instructions, memory,
  automations and chats. It works on a schedule, on an event or when you click "Run now", asks
  questions and sends reports. Changes waiting for approval and the bots' questions are gathered on
  the "Needs you" tab. Bots are available on the Pro, Scale and Enterprise plans.
  [Learn more](/bots/)
- **Payment receipts.** In the "Invoices" section, "Download receipt" opens the receipt for a
  payment. The button appears once the payment provider has issued the receipt, and it replaces the
  invoice PDF download. [Learn more](/organization/billing/#invoices)
- **Yandex Direct budgets change within the limit.** When the agent changes the budgets of several
  campaigns, those over the limit keep their budget and the others are changed. The agent names the
  budget allowed now and the time from which the change fits the limit.
  [Learn more](/connectors/yandex-direct/#guardrails)
- **The agent doesn't make up contacts.** It puts a bot's username, a messenger link, a phone
  number, an address or a counter ID on a page or in an ad only if you gave it or the project's data
  has it. Otherwise it asks you before publishing.
  [Learn more](/chat/#how-the-agent-works-on-an-answer)
- **Refusals by other services and restricted advertising.** If another service refuses work because
  of its content, the agent tells you the reason and doesn't send the same work in other words.
  Before advertising medicines, medical or financial services, dietary supplements or alcohol, it
  warns you of the risks and asks about the documents you need.
  [Learn more](/chat/#how-the-agent-works-on-an-answer)

## 2026.12

- **Approval modes "Auto" and "Ask first".** Chats, automations and workflows have a mode. In "Auto"
  the agent carries out changes that match people's requests on its own, and deletions always wait
  for a person. The mode is a setting of the chat, automation or workflow, switched by whoever can
  edit it. New chats, automations and workflows get "Auto"; existing ones get "Ask first", except
  chats that already had "Auto" on and one-off automations with allowed actions, which became
  "Auto". The "Actions without confirmation" list of one-off automations is gone. A chat that
  already had "Auto" on now also decides on its own when a monitor wakes the agent, in background
  agents and in messenger turns. An automation's runs follow the automation's own mode. [Learn
  more](/chat/#approval-mode)
- **The repeated strategy switch period is configurable.** The Yandex Direct guardrails set after how
  many days a campaign's strategy can be switched again without a person: 1 to 30, 7 by default.
  [Learn more](/connectors/yandex-direct/#guardrails)
- **Campaigns paused long ago no longer block new pauses.** The Yandex Direct guardrail "Maximum
  paused ratio" now counts only what Palitra paused within the last 24 hours, not every paused
  campaign, ad and keyword. [Learn more](/connectors/yandex-direct/#guardrails)
- **Event automations and a check before running.** An automation can now start when an anomaly is
  detected, a connector sync completes, a connector's health changes or a media plan is updated,
  with a filter and a pause between runs. Scheduled and event runs can have a check: the run starts
  only if a tool's answer meets your condition. If the check can't be done, the author gets a
  notification. [Learn more](/automations/#on-an-event)
- **A run time for schedules.** "Daily", "Weekdays", "Weekly" and "Monthly" schedules now take a
  time, and weekly and monthly ones a day of the week or of the month. Before, they always ran at
  9:00. The automation window now has two columns: the name and prompt on the left, the schedule
  and the check on the right. [Learn more](/automations/#create-an-automation)
- **Automations.** Scheduled tasks are now automations, in their own "Automations" section of the
  sidebar, with a list of active, paused and finished automations, the next and last run, and
  a run history. The "Scheduled" group is gone from the chat list. Links to old scheduled chat
  pages open the new page. If you connect Palitra to an external MCP client, the tools
  `platform_scheduled_tasks_*` (`scheduled_tasks.*`) are now `platform_automations_*`
  (`automations.*`) and the argument `task_id` is `automation_id`; access you already granted
  carries over, and a client that signed in minutes before the update may need to refresh its
  sign-in. [Learn more](/automations/)
- **Fewer needless questions in "Auto".** Answering "yes" allows what the agent plainly proposed right
  before it. Yandex Direct actions that break the connector's guardrails are refused before the
  approval card.
- **Google Ads.** The new connector loads your account's statistics, and the agent reads and, with
  your approval, changes campaigns, ads, keywords and bids, and researches keywords.
  [Learn more](/connectors/google-ads/)
- **Google Analytics 4.** The new connector loads a property's daily totals, and the agent builds
  reports on it. [Learn more](/connectors/google-analytics/)
- **Yandex Direct shared account daily limit.** The agent sets it with your approval. It
  can remove the limit only if the connector's guardrails have no maximum daily budget and no budget
  change limit; both are set by default.
  When a guardrail stops an action, the agent links to the connector's guardrail settings.
  [Learn more](/connectors/yandex-direct/#guardrails)
- **Best headlines and combinations in Yandex Direct.** The Direct API gives no statistics by
  headline, text, image or video. The `analyze-ad-assets` skill explains how to export them from
  the Report Wizard and compares the variants in the file you attach to the chat.
  [Learn more](/skills/)
- **Chat says why AI is unavailable.** Palitra names the cause — for example, the trial has ended
  or the spending limit is reached — and what to do about it: in the chat, also before you send,
  and in Telegram and Slack replies. The owner and admins are warned at 80% and 100% of the trial's
  AI budget. [Learn more](/chat/#when-ai-is-unavailable)
- **New ad skills.** `clean-negative-keywords` tidies the negatives already set,
  `clean-placements` excludes Yandex Direct placements that spend without conversions, and
  `optimize-targeting` reviews audiences, geography, gender and age and devices. They come with
  Yandex.Direct or VK Ads. [Learn more](/skills/)
- **Skills in external AI clients.** A client connected to Palitra over MCP that supports the MCP
  Skills extension can show the project's skills among its own and load them when a task calls
  for it. [Learn more](/skills/#skills-in-external-ai-clients)
- **Workflows wait for approval on their own.** A run pauses before a connector action that needs
  a person and sends a notification. The "Approval" step is gone, from saved workflows too: check
  those that had a "rejected" branch, and run again any run that was waiting at the step. The agent
  builds, switches on and runs workflows, and changes events (except deleting them), without an
  approval card. [Learn more](/workflows/#approvals-and-notifications)
- **A batch of ads with one approval.** The agent creates or changes many Yandex Direct ads in
  one action: one card for the whole batch, and the result shows how many ads were written and
  which were rejected. [Learn more](/connectors/yandex-direct/#many-ads-with-one-approval)
- **One-off tasks.** A scheduled task can run once at a set time, with actions you allow in
  advance to run without confirmation. If the task is missed, fails or waits for an action to
  be approved, you get a notification. [Learn more](/automations/#one-off-automations)
- **3D models on pages.** Attach a GLB model and ask the agent for a landing page with it: visitors
  can turn the product around right on the page. [Learn more](/artifacts/#a-page-with-a-3d-model)
- **3D models in chat.** Attach a GLB model, on its own or in a ZIP archive, and turn it around right
  in the chat. [Learn more](/chat/#3d-models)
- **ZIP archives in chat.** Attach an archive of banners or documents: Palitra unpacks it and the
  agent gets every file. [Learn more](/chat/#zip-archives)
- **Direct lists are no longer overwritten.** The agent changes negative keywords, excluded sites
  and other lists with add, remove or replace-the-whole-list operations, and in chat a person
  always approves removing entries from a list. In workflows the operation is chosen in the "Connector
  Action" step.
  [Learn more](/connectors/yandex-direct/#lists-of-negative-keywords-excluded-sites-and-callouts)
- **Audience interests only from Direct.** The agent takes targeting interests from Direct's
  dictionary and doesn't suggest ones that don't exist.
- **"Auto" after the time limit.** When the agent continues a turn after the time limit, "Auto"
  keeps working. When an action still waits for approval, the card says why.
  [Learn more](/chat/#why-the-agent-asks)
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

## 2026.11

- **Artifacts.** Pages, dashboards, presentations and documents the agent builds in chat are kept
  in "Artifacts" with all their versions. You can publish them by link, and a dashboard can refresh
  its data on a schedule. [Learn more](/artifacts/)
- **The desktop app.** Palitra installs on macOS and Windows. In the app the agent has its own
  browser: it opens sites in the chat's side pane and asks before important actions.
  [Learn more](/getting-started/desktop-app/#the-agents-browser)
- **Approval mode.** At the bottom of the composer pick "Ask" or "Auto". In "Auto" the agent makes
  the changes you asked for on its own and always asks before deleting. An approved action can be
  allowed for the whole chat. [Learn more](/chat/#approval-mode)
- **Incognito chat.** Only its author sees such a chat until they make it visible to the project.
  [Learn more](/chat/#incognito-chat)
- **Answers with source links.** The agent checks the claims in an answer against the data and
  pages it relied on. Source links appear next to each claim, and anything unconfirmed is marked
  with a warning.
- **External changes in the log.** The action log shows changes made directly in Yandex.Direct and
  VK Ads accounts, not through Palitra. [Learn more](/action-log/#external-changes)
- **Adjust and AppMetrica connectors.** Mobile app data can now come from
  [Adjust](/connectors/adjust/) and [AppMetrica](/connectors/yandex-appmetrica/).
- **Promo codes.** Enter a first-month discount promo code in billing or when you first sign in.
  [Learn more](/organization/billing/#promo-code-with-a-first-month-discount)

## 2026.10

- **Skills from chat.** Ask the agent to create, improve or copy a skill, and it writes one from
  the conversation. [Learn more](/skills/#create-or-change-a-skill-through-chat)
- **Chat actions.** The chat's "⋮" menu can mark it read or unread and move it to another project.
  [Learn more](/chat/#chat-actions)
- **Rate answers.** Mark the agent's answer "Good response" or "Bad response" and say what went
  wrong. [Learn more](/chat/#working-with-messages)
- **New event mapping.** The mapping editor can transform fields, set conditions and preview the
  result on the source's data before you save. [Learn more](/data/events/#event-mapping)
- **New connectors.** Calls from [CallTouch](/connectors/calltouch/) and [UIS](/connectors/uis/),
  mobile app data from [AppsFlyer](/connectors/appsflyer/) and search volumes from
  [Yandex Wordstat](/connectors/yandex-wordstat/).

## 2026.09

- **Files in chat.** Drag files into the composer or paste a picture from the clipboard.
  [Learn more](/chat/#attach-files)
- **See what the agent is doing.** While the agent answers, the chat shows what it is doing now
  and which steps it has taken. [Learn more](/chat/#how-the-agent-works-on-an-answer)
- **Follow up on part of an answer.** Select text in an answer to add it to your next message or
  to explore it in a side branch without cluttering the main chat.
  [Learn more](/chat/#follow-up-on-part-of-an-answer)
- **Background work.** The agent runs long operations in the background: it waits for a
  condition, carries out an action or hands a task to a background agent while you keep talking.
  [Learn more](/chat/#background-work)
- **Browser notifications.** Palitra notifications can reach you in the browser: turn them on in
  your profile.
- **VK Ads connector.** VK Ads connects through OAuth or through your own API client.
  [Learn more](/connectors/vk-ads/)
- **Custom models and the utility model.** In "AI model keys" you can add a model with an
  OpenAI-compatible API and pick the utility model.
  [Learn more](/organization/billing/#ai-model-keys)

## 2026.08

- **Launch.** Palitra started running for customers, and every version now has a number.
- **Access from AI assistants.** An external AI assistant can connect to Palitra over MCP. It gets
  access to the organization only after you approve it.
- **The site tag snippet.** Palitra fills in your installation's addresses in the tag snippet.
  [Learn more](/data/pixel/#install-the-tag-on-your-site)

## 2026.07

- **Workflows.** Chains of steps that start on a schedule, an event or a webhook, with approvals
  and run history. [Learn more](/workflows/)
- **Telegram and Slack notifications.** Link a messenger and choose which project events to hear
  about. [Learn more](/project-settings/notifications/)
- **Shared chats.** A project chat shows which member wrote each message.
- **Subscription and billing.** Plans, add-ons, invoices and a trial on the Scale plan. AI spending
  is paid with credits. [Learn more](/organization/billing/)

## 2026.06

- **Chat with the agent.** The agent answers as it works, reads the project's data and asks for
  approval before changing your ad accounts. [Learn more](/chat/)
- **Scheduled chats.** The agent can run a task regularly, for example every morning.
  [Learn more](/automations/)
- **Skills.** Instructions and files for recurring tasks that the agent picks up on its own.
  [Learn more](/skills/)
- **Media plans.** A monthly budget plan by channel that the agent works from.
  [Learn more](/media-plans/)
- **Action log.** Every change the agent makes in your ad accounts, with its outcome.
  [Learn more](/action-log/)
- **Attribution settings.** The attribution window and the default model and conversion event.
  [Learn more](/data/attribution/)

## 2026.05

- **Yandex.Direct and Yandex.Metrika connectors.** A wizard takes you from authorization to a
  connection check. [Learn more](/connectors/overview/)
- **Jobs.** Syncs and uploads appear under "Jobs", and a failed one can be retried.
  [Learn more](/jobs/)
- **Project data.** The [data overview](/data/overview/), the [event registry](/data/events/) and
  the [data explorer](/data/explorer/).
- **CSV upload.** Upload your own data from a file that follows a template.
  [Learn more](/data/uploads/)
- **Palitra tag and webhooks.** Events from your site and other systems reach Palitra through the
  [tag](/data/pixel/) and [webhooks](/data/webhooks/).

## 2026.04

- **Sign-up and sign-in.** An account with email verification and password recovery.
- **Organizations and projects.** Settings, members, invitations and roles.
  [Learn more](/organization/members/)
- **Single sign-on.** Sign in through SAML 2.0 or OIDC. [Learn more](/organization/sso/)
- **First steps.** A setup wizard takes you from creating an organization to a ready project.
  [Learn more](/getting-started/first-steps/)
