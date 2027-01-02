---
title: First steps
description: How to go through the setup wizard after you sign up — from your organization to inviting your team.
editions: [saas, byoc]
sources:
  - palitra-frontend/components/onboarding/onboarding-wizard.tsx
  - palitra-frontend/components/onboarding/onboarding-wizard.en.messages.json
  - palitra-frontend/components/onboarding/connect-dialog.tsx
  - palitra-frontend/components/onboarding/connect-dialog.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-welcome.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-org.tsx
  - palitra-frontend/components/onboarding/steps/step-org.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-payment.tsx
  - palitra-frontend/components/onboarding/steps/step-payment.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-project.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-connectors.tsx
  - palitra-frontend/components/onboarding/steps/step-connectors.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-events.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-attribution.tsx
  - palitra-frontend/components/onboarding/steps/step-attribution.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-media-plan.tsx
  - palitra-frontend/components/onboarding/steps/step-media-plan.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-first-bot.tsx
  - palitra-frontend/components/onboarding/steps/step-first-bot.en.messages.json
  - palitra-frontend/components/onboarding/use-first-bots.ts
  - palitra-frontend/components/onboarding/steps/step-invite.en.messages.json
  - palitra-frontend/components/onboarding/steps/step-done.tsx
  - palitra-frontend/components/onboarding/steps/step-done.en.messages.json
  - palitra-frontend/components/org-settings/org-invite-dialog.en.messages.json
  - palitra-frontend/components/connectors/connectors-tabs.en.messages.json
---

After you sign up, Palitra opens the setup wizard. It walks you through creating your
organization and first project, connecting platforms, and inviting colleagues.

The wizard header shows which step you are on and how many steps there are. The total can grow
as you go: some steps appear only once everything they need is in place. The steps have "Back"
and "Continue" buttons at the bottom ("Back" is inactive on the first step); on the last step, "Finish" replaces "Continue". You can
skip optional steps with "Skip".

## Welcome

The first screen is "Welcome to Palitra". It briefly explains what comes next. Click
"Continue".

## Organization

On the "Set up your organization" step:

1. Enter the "Organization name". This is how your team will see it.
2. Choose the "Organization type":
   - "Agency" if you run several client projects;
   - "In-House" if you work on a single brand.
3. Click "Continue".

If you already created an organization and come back to the wizard, it opens the project step
straight away.

If the step shows a message that this installation has one organization, you cannot create a
new one. Ask its administrator to send you an invitation.

## Payment method

Once the organization is created, the wizard shows the "Payment method" step. Its "Continue"
button is available while a trial is running or a plan is active.

In the cloud version of Palitra the 7-day trial on the Scale plan starts by itself when you
create the organization — no card needed. The step shows "Trial active — you're all set.": click
"Continue". There is one trial per owner's e-mail domain, and per address for personal mail
(Gmail, Yandex, Mail.ru).

You can add a card ahead of time with "Add card". It is never charged automatically — not when
you add it, and not when the trial ends. To verify it, a 1 RUB hold is placed on the card and
released right away. You pay only once you choose a plan yourself.

If a trial is not available for your e-mail (for example, an organization with the same
e-mail domain has had one), the step shows "A trial is not available for your e-mail. Choose a
plan or enter a promo code." Click "Choose a plan" or "Set up later".

If you have a promo code, click "I have a promo code" and enter it. With a first-month discount
code the step shows "Add a card and pay the first month at a N% discount". Add a card, click "Pay the first month", choose a plan and confirm the payment. See
[Billing](/organization/billing/#promo-code-with-a-first-month-discount) for details.

If Palitra is installed on your company's servers, the plan comes from the license and no card
is needed. The step is titled "Your plan is active" and shows "… is active — no card needed.".
Click "Continue".

In any version, you can leave this step with "Set up later". The wizard closes and opens your
organization's billing page.

## Project

A project is a separate workspace for one client or brand. On the "Create your first project"
step:

1. Enter the "Project name". You cannot continue without it.
2. Optionally fill in "Instructions": describe the business, goals and constraints. The agent
   takes these instructions into account in every answer within the project. You can edit them
   later in project settings.
3. Click "Continue".

## Platforms

On the "Connect your platforms" step, choose the ad accounts and analytics Palitra will work
with. Use search to find a platform.

1. On the platform's card, click "Connect".
2. In the "Connect Yandex.Direct" window (or the window for another platform), click
   "Authorize".
3. Sign in to the platform in the pop-up window and allow access.
4. If Palitra shows a list of accounts, pick the one you need and click "Connect".

A connected card is marked with a check mark. To remove a platform, click "Disconnect".

This step shows only platforms you connect by signing in to your account. You connect the
others later, on the "Marketplace" tab of the "Connectors" section. Platforms connected in the
wizard use default settings — you can change them in the "Connectors" section.

More: [Yandex.Direct](/connectors/yandex-direct/),
[Yandex.Metrika](/connectors/yandex-metrika/).

## Events

On the "Configure events" step, choose the conversion templates you want to track. You can
pick several:

- "E-commerce"
- "Lead Generation"
- "SaaS / Subscriptions"
- "Mobile App"
- "Offline"
- "Affiliate"

You can add your own events and change the templates later in project settings.

## Attribution

The "Attribution settings" step appears only if you connected an analytics platform, such as
Yandex.Metrika, on the platforms step.

- "Attribution window" — how many days back to look for events before a conversion.
- "Default attribution model" — the model Palitra uses by default in chat answers, dashboards
  and workflow triggers.
- "Attribution models" — the models to compute.

Some models may be unavailable and show a lock. Such a model needs more data and conversions —
the tooltip on the lock tells you how many.

## Media plan

On the "Upload media plan" step, upload your monthly media plan. It tells the agent your budget
and KPI targets per channel.

1. Drop a file onto the upload area, or click it and choose a file. The accepted files are
   described under the prompt: "Supports .xlsx, .csv (max 10 MB)".
2. Wait while Palitra reads the file and shows how many rows it recognized.
3. If the month could not be detected from the file, or it has already passed, choose the
   "Plan month".

The columns Palitra expects in the file are listed under the upload area.

## Your first bot

The "Your first bot" step appears when the plan includes [bots](/bots/), the trial included. It
offers ready-made bots for what you connected:

- "Budget controller" if an ad platform is connected: every day it compares spend with the media
  plan;
- "Anomaly watch" if Yandex.Metrika is connected too: it investigates sharp changes in metrics.

Click "Turn on" next to the bot you want. Palitra creates it from its [template](/bots/#templates)
and runs it at once; the button turns into "Turning on…", then "Turned on". With no ad platform
connected, the step says "Bots need an ad platform". You can skip the step and create a bot later
in "Bots".

## Team

On the "Invite your team" step:

1. Enter a colleague's address in the "Email addresses" field.
2. Click "Add". Repeat for each colleague.

Invitations are sent on the last step, when Palitra carries out everything you chose. Invitees join the organization as "Member" and
get access to the new project as "Viewer". You can also invite people later from organization
settings.

## Done

On the last step, Palitra carries out everything you chose and reports on each item:
"Organization created", "Project created", "Connectors configured" and so on. For a bot you
turned on it says "The bot is already watching your accounts; its report will appear in the bot's
chat" and how its first run goes, for example "“Budget controller”: report is ready". If the first
run failed, it says "The bot “…” is created, but its first run failed": you can run it from the
bot's page.

If an item failed, the heading changes to "Almost there". The item shows an explanation and, if
trying again can help, a "Retry" button. You can set up failed items later in project settings.

Click "Finish" to go to the chat with the agent.
