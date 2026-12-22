---
title: Desktop app
description: How to install Palitra on macOS or Windows, sign in, connect to your company's own server, and let the agent work in a browser.
editions: [saas, byoc]
sources:
  - palitra-desktop/src/main/cookie-import/window.ts
  - palitra-desktop/src/pages/cookie-import.html
  - palitra-desktop/src/pages/cookie-import.js
  - palitra-desktop/src/main/app-menu.ts
  - palitra-desktop/src/main/menus.ts
  - palitra-desktop/src/main/tray.ts
  - palitra-desktop/src/main/window-title.ts
  - palitra-desktop/src/main/update-check.ts
  - palitra-desktop/src/main/server.ts
  - palitra-desktop/src/build-config.json
  - palitra-desktop/src/pages/server.html
  - palitra-desktop/src/pages/error.html
  - palitra-desktop/src/pages/update-required.html
  - palitra-desktop/src/pages/signin-bar.html
  - palitra-desktop/src/pages/site-prompt.html
  - palitra-desktop/src/pages/browser-settings.html
  - palitra-desktop/src/pages/browser-settings.js
  - palitra-desktop/src/main/browser-settings.ts
  - palitra-desktop/src/main/browser/site-prompt.ts
  - palitra-desktop/src/main/browser/site-gate.ts
  - palitra-desktop/src/main/browser/sites.ts
  - palitra-desktop/src/main/browser/pane.ts
  - palitra-desktop/src/main/browser/tabs.ts
  - palitra-desktop/src/main/browser/profile.ts
  - palitra-desktop/src/main/browser/user-browser.ts
  - palitra-desktop/src/main/browser/masking.ts
  - palitra-desktop/src/main/browser/actions.ts
  - palitra-desktop/src/main/browser/observed.ts
  - palitra-desktop/src/main/browser/view-factory.ts
  - palitra-desktop/src/main/device-session.ts
  - palitra-desktop/package.json
  - palitra-desktop/electron-builder.yml
  - palitra-frontend/app/oauth/callback/callback-client.tsx
  - palitra-frontend/components/auth/oauth-button.tsx
  - palitra-frontend/components/chat/browser/BrowserPane.tsx
  - palitra-frontend/components/chat/browser/BrowserPaneButton.tsx
  - palitra-frontend/components/chat/browser/BrowserCallDetails.tsx
  - palitra-frontend/components/chat/browser/browser-pane.en.messages.json
  - palitra-frontend/components/chat/ApprovalCard.tsx
  - palitra-frontend/components/chat/chat-step-presentation.ts
  - palitra-frontend/components/notifications/CompactApprovalCard.tsx
  - palitra-frontend/components/project-settings/project-notifications-form.en.messages.json
  - palitra-frontend/components/chat/use-can-decide-tool-call.ts
  - palitra-backend/src/modules/chat/infrastructure/runtime_tools/browser.py
  - palitra-backend/src/modules/chat/infrastructure/langgraph/browser_guard.py
  - palitra-backend/src/modules/chat/application/services/browser_action_classifier.py
  - palitra-backend/src/modules/chat/application/services/approval_service.py
  - palitra-backend/src/composition/devices/offline_notifier.py
  - palitra-backend/src/modules/notifications/infrastructure/i18n/catalog/en.json
  - palitra-backend/src/modules/chat/domain/services/device_owner_approval.py
  - palitra-backend/src/modules/identity/application/services/auth_service.py
  - palitra-backend/src/modules/identity/api/auth.py
  - palitra-frontend/components/chat/chat-agent.en.messages.json
  - palitra-frontend/components/profile/devices-section.tsx
  - palitra-frontend/components/profile/devices-section.en.messages.json
  - palitra-frontend/components/profile/change-password-dialog.en.messages.json
---

The Palitra desktop app opens the same Palitra as your browser: the same chats, projects and
data under your account. The app's own windows and menus are in Russian; the labels below are
quoted as the app shows them, with a translation. What it adds:

- **System notifications.** While the app window is minimised or closed, new notifications
  arrive as regular macOS or Windows notifications. Clicking one opens the app on the right
  page.
- **Unread count on the icon.** On macOS the Dock icon shows the number of unread
  notifications in the current project; on Windows a red dot appears on the taskbar icon.
- **Runs in the background.** Closing the window keeps the app running and sending
  notifications: on macOS it stays in the Dock, on Windows in the notification area next to
  the clock. «Выйти» (Quit) closes it completely.
- **The agent's browser.** The agent can open sites in a built-in browser next to the chat and
  work in them under your sign-ins. See [The agent's browser](#the-agents-browser).

## Install

Download the app from [ru.palitra.io/download](https://ru.palitra.io/download/):

| System                             | File                     |
| ---------------------------------- | ------------------------ |
| macOS, Mac with M1 or later        | `.dmg` for Apple Silicon |
| macOS, Mac with an Intel processor | `.dmg` for Intel         |
| Windows 10 and 11, 64-bit          | `.exe` installer         |

The app is not yet signed with an Apple or Microsoft certificate, so on first launch the
system asks you to confirm that you trust it. You do this once.

**macOS**

1. Open the `.dmg` and drag «Палитра» (Palitra) into Applications.
2. Launch «Палитра». macOS shows a warning: click Done.
3. Open System Settings → Privacy & Security, scroll to Security and click Open Anyway next to
   the message about «Палитра». The button is available for about an hour after the launch
   attempt.
4. Confirm with your Mac password and click Open.

**Windows**

1. Run `Palitra-Setup.exe`.
2. If "Windows protected your PC" appears, click More info, then Run anyway.
3. The app opens by itself once installed.

To start the app when you log in, turn on «Запускать при входе» (Launch at login) in the
icon's menu: on macOS, right-click the Dock icon; on Windows, right-click the icon in the
notification area.

## Sign in

You sign in the same ways as in the browser:

- **Email and password**: right in the app window.
- **Your organization's single sign-on (SSO)**: your company's sign-in page opens in the same
  window. A bar above it shows which site you are entering your password on and has an
  «Отменить вход» (Cancel sign-in) button.
- **Yandex**: in an app pop-up window, as in the browser.
- **Google**: in your browser, because Google does not allow signing in through windows
  embedded in apps. After you sign in, the browser shows "Вернитесь в приложение Палитра"
  (Return to the Palitra app) and the app opens already signed in. If it does not, click
  «Открыть Палитру» (Open Palitra) on the same page. Do not forward that link to anyone.

If your organization requires SSO, Google sign-in is not available: the browser says so, and
you sign in with SSO in the app.

When you change your password, you are signed out of every other browser and device, including
the app if you changed the password somewhere else: sign in again. Where you changed it, you
stay signed in.

## Server

By default the app connects to Palitra in the cloud. The server's name and address are in the
window title, for example «Палитра — app.ru.palitra.io».

If your company runs its own Palitra server, choose «Подключиться к другому серверу» (Connect
to another server):

- on macOS, in the **Палитра** menu in the menu bar, or by right-clicking the Dock icon;
- on Windows, in the app window's **Палитра** menu, or by right-clicking the icon in the
  notification area.

Enter the server address (for example `palitra.example.com`) and click «Подключиться»
(Connect). The app checks that Palitra runs at that address and remembers your choice. Only
secure (`https`) addresses are accepted. To go back to the cloud, use «Вернуться к Палитре RU»
(Back to Palitra RU) in the same place. Each server has its own sign-in.

## The agent's browser

In the desktop app only, the agent can work in a browser: open sites, read pages, click
buttons, type text and choose options in lists. The browser shows in the chat's side pane, so
you see everything the agent does. This needs app version 0.2.2 or later; see
[Updates](#updates) for how to update. With versions 0.2.0 and 0.2.1 the agent can open and read
pages, but it does not click elements, choose options in lists, submit forms or press Enter;
it asks you to update the app instead.

It is the app's own browser, not your Chrome or another browser. Sign-ins you make to sites in
it are kept, and the agent works under them. Each user and each server has a browser of its
own, so sign-ins never mix.

### Connecting to your account

Once you sign in, the app connects to your account by itself; there is nothing to set up.
Connected computers are listed under "Profile" → "Devices" (in the account menu at the bottom
of the sidebar), each under the computer's own name. Each shows "Online" or "Offline" and has
two buttons:

- "Check connection" shows whether the app answers, for example "Connected, 120 ms".
- "Disconnect": the agent can no longer work in a browser on that computer. If the app is open
  there and you are signed in, it connects again.

With no computer connected, the section shows "Install the Palitra app so the agent can work in
a browser" and a "Download" link.

The browser runs on the computer of the person who wrote to the agent. If your app is closed or
the computer is off, the agent says it cannot reach the browser.

### When the computer is offline

When a task runs without you (an [automation](/automations/), a background task, or a monitor that fired) and
the app on your computer is closed, the agent carries on without the browser. You get a
notification "Your computer with Palitra is offline": "Open Palitra on your computer so the
task «…» can work in the browser". For one chat it comes at most once a day.

The notification appears under the "Notifications" bell. To get it in a messenger or by email,
tick the "Computer offline" event in the "Event routing" table under "My notifications"; see
[Notifications](/project-settings/notifications/). It goes to you alone: it can't be sent to the
project's group channels.

### Allowing a site

Before it works on a site for the first time, the agent asks your permission. A bar appears at
the top of the app window, «Агент хочет работать на …» (The agent wants to work on …) with the
site's address and these buttons:

- «Разрешить один раз» (Allow once): for the agent's current reply only;
- «Всегда» (Always): the agent won't ask about this site again;
- «Запретить» (Deny): the agent won't work on this site.

If the app window is hidden or not in focus, its Dock icon bounces (macOS) or its taskbar button
flashes (Windows). The buttons become active a second after the bar appears, so it can't be
answered by an accidental click.

«Всегда» and «Запретить» answers are remembered. To see and remove them, open «Настройки
браузера…» (Browser settings), in the same menus as «Подключиться к другому серверу». Its
«Сайты агента» (Agent's sites) section has two lists, «Разрешены всегда» (Always allowed) and
«Запрещены» (Denied). «Удалить» (Remove) takes a site off the list, and the agent asks again
next time.

In automation runs nobody is there to answer, so the agent works only on sites allowed with
«Всегда».

### Approving browser actions

The agent opens, reads and scrolls pages, goes back, and types text into a field without
submitting the form on its own. Before it clicks an element, types text and submits a form,
chooses an option in a list or presses Enter, Palitra checks the action. The app describes the
element as it appears on the page: the site, what kind of element it is and its name, the form or
dialog it sits in, the text around it, the form's fields and the text to be typed. Passwords and
card numbers are hidden in this description. From it, Palitra decides whether the action is
important. The check counts against your organization's AI spending limit.

- **An ordinary action**, such as opening a menu or going to the next page of a list, runs at
  once, without asking.
- **An important action** waits for your approval. An action is important when it spends money,
  deletes something, publishes or launches something, changes bids, budgets, targeting or
  account settings, sends a message, or submits personal data. When a button's name is harmless
  but the form around it is not (for example "Next" in a payment form), the form decides. If
  Palitra could not assess the action, it asks as well.

This holds in every chat, including "Auto" mode, automation runs and background tasks. "Auto"
mode does not approve these actions, and they have no "Allow in this chat" or "Always allow"
buttons. If nobody answers the card, the action is rejected automatically, like other actions:
after 24 hours in an automation run.

An [action card](/chat/#approve-an-agent-action) appears in the chat, for example "Browser:
click". It shows what the app saw on the page, not the agent's words: the site, the element and
its name, such as `button «Launch campaign»`, the form, the text to be typed ("Text: «…»") and
the values of the form's fields. Below that, the card says why Palitra is asking. It has two
buttons: "Approve" and "Reject". The same card arrives under the "Notifications" bell, and you
can decide from there.

Only the person whose computer the browser is open on can approve such an action. Other members
of a shared chat see the card without buttons and the note "Only the owner of the computer where
the browser is open can approve this". Only the computer's owner gets the notification about it.

**If the page changed.** Right before acting, the app checks the site, the element and its name
again. If anything differs (say, while the card was waiting, a "Launch campaign" button turned
into "Stop campaign"), nothing is done, and the agent learns that the page changed and looks at
it again. So an approval given in the morning won't press a different button.

**One action per step.** In one step the agent carries out only one action that changes the
page: a click, typed text, a choice in a list or a key press. It does the next one in its next
step, once it has seen the result of the first.

**If the element can't be checked** (the page changed, the tab is closed, the computer is
offline, or the app is too old), the action is cancelled at once, with no card. The agent learns
why and can look at the page again; if the app is too old, it asks you to
[update](#updates) it.

### Using the browser yourself

You can use the page in the pane at any time, for example to sign in to a site; there is no need
to stop the agent. If you change something on the page, the agent notices before its next action
and reads the page again first.

To open a site yourself, type its address in the field above the page («Enter a site address»)
and press Enter, for example `direct.yandex.ru`. The site opens in the chat's current tab. This is
handy for opening an account and signing in before you give the agent a task. Only website
addresses (`http` and `https`) open. For a site you opened yourself, the agent asks for
permission when it first starts working there.

### Bringing sign-ins from another browser

To let the agent open sites you are already signed in to without signing in again, bring your
sign-ins over from your own browser. Palitra offers this the first time the browser opens in the
pane; later, use «Настройки браузера…» (Browser settings…) in the app menu, button «Перенести
входы из другого браузера» (Bring sign-ins from another browser).

1. At «Откуда» (From), pick the browser and profile.
2. On macOS, for Chrome, Edge and Brave, the app warns that macOS will ask for access to that
   browser's storage: click "Allow". If you click "Deny", nothing is brought over; click
   «Попробовать снова» (Try again).
3. At «Какие сайты» (Which sites), tick the sites you need. Banks and mail are not ticked: tick them if the
   agent needs them. Sign-in sites (Yandex, Google, VK and others) are ticked, since ad accounts
   work through them.
4. Click «Перенести» (Bring over). The result shows how many sites were brought over and what was not.

Where you can bring sign-ins from:

| System  | Browsers                                      |
| ------- | --------------------------------------------- |
| macOS   | Google Chrome, Microsoft Edge, Brave, Firefox |
| Windows | Firefox                                       |

Chrome and Edge on Windows can't be used: they encrypt their data so that only they can read it.
Sign in to sites right in the pane, or bring sign-ins over from Firefox.

Sign-ins go only into the agent's browser on this computer and are not sent to the Palitra server.

### Showing and hiding the browser

The browser opens by itself when the agent starts using it in the open chat. To show or hide
it, use the "Browser" button (a globe icon) in the chat header. In a narrow window the browser
opens in a window of its own instead: click "Open browser".

### Good to know

- **Passwords and cards are hidden from the agent.** The agent doesn't see passwords, bank card
  numbers or one-time codes, and doesn't type into password or code fields. When a site asks
  you to sign in, the agent asks you to sign in yourself, right on the page in the pane.
- **Downloads** are saved to the Downloads folder on your computer.
- **Tabs close by themselves.** A chat's tabs close after 2 hours when the agent isn't using
  them and the chat isn't open, and when you quit the app. Your sign-ins to sites are kept.

## Updates

The app does not update itself. When a new version is out, you get a «Доступна новая версия»
(New version available) notification, and an item with the same name appears in the icon's
menu. Both open the download page: download the new version and install it over the current
one; you stay signed in.

## If something goes wrong

- **«Не удалось открыть Палитру» (Could not open Palitra).** The app could not reach the
  server: check your connection and click «Повторить» (Retry). If the server address is wrong,
  click «Сменить сервер» (Change server).
- **«Нужно обновить приложение» (Update required).** Your version of the app is too old for
  this server. Click «Скачать новую версию» (Download the new version) and install it over the
  current one.
