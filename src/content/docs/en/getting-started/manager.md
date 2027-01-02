---
title: For project managers
description: How to work in a project — sections, chatting with the agent, approving actions and members.
editions: [saas, byoc]
sources:
  - palitra-frontend/lib/auth/roles.ts
  - palitra-frontend/lib/types/auth.ts
  - palitra-frontend/components/layout/app-sidebar.en.messages.json
  - palitra-frontend/components/layout/project-switcher.tsx
  - palitra-frontend/components/layout/project-switcher.en.messages.json
  - palitra-frontend/app/[locale]/(app)/projects/[projectId]/settings/layout.tsx
  - palitra-frontend/app/[locale]/(app)/projects/[projectId]/settings/project-settings.en.messages.json
  - palitra-frontend/components/chat/ApprovalCard.tsx
  - palitra-frontend/components/chat/list-removal-tools.ts
  - palitra-frontend/components/chat/use-can-decide-tool-call.ts
  - palitra-backend/src/modules/chat/infrastructure/runtime_tools/browser.py
  - palitra-backend/src/modules/chat/infrastructure/langgraph/browser_guard.py
  - palitra-backend/src/modules/chat/domain/services/device_owner_approval.py
  - palitra-frontend/components/chat/chat-agent.en.messages.json
  - palitra-frontend/components/chat/chat-composer.en.messages.json
  - palitra-frontend/components/project-settings/project-add-member-dialog.tsx
  - palitra-frontend/components/project-settings/project-add-member-dialog.en.messages.json
  - palitra-frontend/components/layout/AppSidebar.tsx
  - palitra-frontend/components/project-settings/project-member-list.en.messages.json
  - palitra-frontend/app/[locale]/(app)/chat/page.tsx
  - palitra-frontend/app/[locale]/(app)/chat/[chatId]/page.tsx
  - palitra-frontend/components/onboarding/getting-started-card.tsx
  - palitra-frontend/components/onboarding/tour/tour-provider.tsx
  - palitra-frontend/components/onboarding/getting-started-card.en.messages.json
  - palitra-frontend/components/onboarding/tour/tour.en.messages.json
  - palitra-frontend/components/onboarding/tour/tour-steps.ts
  - palitra-frontend/lib/onboarding/checklist.ts
  - palitra-frontend/components/layout/mobile-nav.tsx
  - palitra-frontend/components/approvals/approval-mode-field.en.messages.json
---

This article is for people who run a project: they talk to the agent, connect ad accounts and
set up the project.

## Getting started

At the bottom of the sidebar there is a "Getting started" card with a count of finished steps,
for example "3/8". Click the title to expand the list of steps. The steps tick themselves from the
project's data:

- "Connect an ad account"
- "Ask the agent about your campaigns"
- "Manage your ads right from the chat"
- "Turn on your first bot"
- "Tell the agent about your project"
- "Set up an automation"
- "Get reports in Telegram"
- "Build your first workflow"

Until an ad account is connected the other steps are locked: "Connect an ad account first". The
step "Manage your ads right from the chat" needs an account with edit access: "Connect an ad
account with edit access". When every step is done the card says "Done! You've mastered the basics
of Palitra" and does not come back once closed.

The step "Turn on your first bot" opens the choice of [bot templates](/bots/#templates) and is
ticked once a bot of the project completes a run successfully, and stays ticked whatever later
runs do. It shows to those who may create bots, when
the plan includes bots.

The cross in the card's corner ("Hide") removes it earlier. To bring it back, click your name at the bottom of the sidebar
and choose "Getting started".

The expanded card also has "Take the interface tour (1 min)". The tour opens with a "Welcome to
Palitra" screen — a short summary of what Palitra does — and then points at up to eight places in
the interface: the composer, the ready-made scenarios under it, the approval mode, connectors,
skills, bots, workflows and the action log. Use the arrows to
move between steps; "Skip" closes the tour and the last step has "Done". The mobile version has no
tour.

## Project roles

Everyone in a project has one of these roles:

- "Manager" — changes project settings, connectors, workflows, media plans and data.
- "Viewer" — sees the project but cannot change its settings.
- "Guest" — someone from outside your organization. They get an email invitation and access to
  this project only.

The organization's owner and admins can change any project, just like a manager.

## Project sections

You pick a project in the list at the top of the sidebar. Below it are the project's sections:

- "Chats"
- "Bots"
- "Automations"
- "Workflows"
- "Artifacts"
- "Media Plans"
- "Action Logs"
- "Connectors"
- "Data"
- "Skills"

The mobile menu has no "Artifacts".

## Chat with the agent

1. Click "New chat".
2. Type a question or a task in the input box. To see the commands, type `/`.

The agent answers from the project's data and can take actions in connected ad accounts.

## Approving actions

When the agent wants to change something in an ad account, it may ask you first. A card with
the action appears in the chat. You can:

- "Approve" — carry out the action;
- "Reject" — do not carry it out. Say in the comment what to change, and the agent redoes the
  action.

Some actions have an arrow next to "Approve" with two more options:

- "Allow in this chat" — stop asking about this action in the current chat;
- "Always allow" — stop asking in the whole project, including background tasks. You can revoke
  this in the connector settings.

Removing entries from lists, such as negative keywords or excluded sites in Yandex Direct, is
still asked about every time, even when the action is allowed.

In the input box you choose the "Approval mode"; a new chat starts in "Auto":

- "Ask first" — the agent asks before each change in your accounts;
- "Auto" — the agent carries out changes that match your requests on its own. It always asks
  about deletions, including removing entries from lists.

Browser actions in the
[desktop app](/getting-started/desktop-app/#approving-browser-actions) work differently. The
agent carries out ordinary ones at once; important ones (spending, deleting, launching, changing
bids, budgets or settings) wait for approval in every mode. "Auto" mode and the "Allow in this
chat" and "Always allow" permissions don't apply to them. The card and the notification for such
an action go only to the person whose computer the browser is open on, and only they can approve
or reject it, even if you are a project manager. The card has only "Approve" and "Reject".

## Project settings

To open "Project settings", click the gear icon next to the project name at the top of the
sidebar. The settings have these tabs:

- "General"
- "Instructions & context" — what the agent should know about the project
- "Members"
- "Notifications"
- "Domains"

## Project members

1. Open "Project settings" → "Members".
2. Click "Add members".
3. Choose a role: "Manager", "Viewer" or "Guest".
4. Pick people or enter an email.
5. Click "Invite".

Managers and viewers are picked from organization members. If the person is not in the
organization yet, invite them as "Guest". Only the owner or an admin can invite a new person to
the organization and the project at once.

To connect ad accounts to the project: [Yandex.Direct](/connectors/yandex-direct/),
[Yandex.Metrika](/connectors/yandex-metrika/).
