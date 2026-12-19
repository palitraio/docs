---
title: Banner sets
description: How the agent makes one creative in every ad size, redoes single sizes and uploads the finished files to ad accounts.
editions: [saas, byoc]
sources:
  - palitra-backend/src/capabilities/declarations/banner_sets.py
  - palitra-backend/src/capabilities/domain/toolsets.py
  - palitra-backend/src/modules/artifacts/application/services/banner_baker.py
  - palitra-backend/src/modules/artifacts/application/services/banner_set_service.py
  - palitra-backend/src/modules/artifacts/application/services/artifact_service.py
  - palitra-backend/src/modules/artifacts/application/services/publication_service.py
  - palitra-backend/src/modules/artifacts/domain/models/banner_build.py
  - palitra-backend/src/modules/artifacts/domain/models/banner_sizes.py
  - palitra-backend/src/modules/artifacts/domain/services/banner_plan.py
  - palitra-backend/src/modules/artifacts/domain/services/banner_render.py
  - palitra-backend/src/modules/artifacts/domain/services/banner_index.py
  - palitra-backend/src/modules/artifacts/domain/services/roles.py
  - palitra-backend/src/modules/artifacts/domain/errors.py
  - palitra-backend/src/modules/artifacts/infrastructure/tasks.py
  - palitra-backend/src/core/config.py
  - palitra-backend/assets/fonts/fonts.json
  - palitra-backend/src/connectors/yandex/yandex_direct/manifest.yaml
  - palitra-backend/src/connectors/vk/vk_ads/manifest.yaml
  - palitra-backend/src/modules/chat/infrastructure/langgraph/artifact_files_backend.py
  - palitra-frontend/components/artifacts/list/artifact-list.en.messages.json
  - palitra-frontend/components/artifacts/panel/artifact-panel.en.messages.json
  - palitra-frontend/components/artifacts/workspace/ArtifactChatColumn.tsx
  - palitra-frontend/components/artifacts/workspace/artifact-workspace.en.messages.json
  - palitra-frontend/components/chat/MessageArtifactChip.tsx
  - palitra-frontend/components/chat/message-artifact-chip.en.messages.json
---

A banner set is one creative in every ad size you need. The agent builds it in [chat](/chat/)
from your description: it draws a background or takes a picture you attached, and puts the text
on top. The set is kept in the project as an [artifact](/artifacts/) of type "Banner set", with
all its versions, like any artifact.

A set can also be made from an external AI client connected to Palitra over MCP, such as Claude:
the banner set tools come with access to artifacts. Your own logo and background picture can be
given only in Palitra chat; from an external client the background is drawn from the brief.

## Create a set

Ask the agent in chat, for example: "Make banners for a spring sale on running shoes, headline
'Spring sale', button 'Shop now'". The agent needs:

- what the ad is about: the offer, the audience, the style;
- the text: a headline, optionally a subline, the button label and a legal line;
- brand colors (up to four; the button is filled with the first) and a font: Inter or Golos
  Text.

You can attach a picture to the message: the agent then cuts the banners from it instead of
drawing a background. A logo attached in the same chat goes on the banners too.

The set shows up in the project at once, and the banners are drawn in the background. Until a
banner is ready, its place reads `pending`. The build is a background job,
`artifact_banner_build`, in [Monitoring](/jobs/). Once it finishes, the agent can see which sizes are
ready and which failed.

## Which sizes a set gets

If you name no sizes, the agent takes the IAB standard sizes plus the sizes of the ad accounts
connected to the project. Ask the agent to show this list before it creates the set: each size
shows which platforms ask for it.

| From          | Sizes                                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------------- |
| IAB           | 300×250, 336×280, 728×90, 970×90, 970×250, 160×600, 300×600, 120×600, 468×60, 320×50, 300×50, 320×100, 250×250 |
| Yandex.Direct | 1080×1080, 1080×810, 810×1080, 1080×607                                                                        |
| VK Ads        | 600×600, 1080×1350, 1080×607                                                                                   |

A size asked for by several sources is built once. Each banner is saved in a format and weight
that every platform asking for that size accepts.

You can name your own sizes: "only 300×250, 728×90 and 160×600". A side is 20 to 4096 pixels.

## How a banner is made

The image model draws the background with no text: one background per group of similar
proportions, and each size is cut from it. Palitra puts the text on itself, so it is the same
and free of typos in every size. Narrow strips such as 728×90 and 320×50 carry no subline.

## Review a set

The set shows one banner at a time, scaled down to fit the screen so you see all of it. Pick
another size in the list above the banner. The size you look at is in the address: a link ending
in `#300x250` opens that size.

You review a set on its [artifact page](/artifacts/#open-an-artifact): the set is in the middle
and the chat with the agent is on the left. There is no separate comment field. Write what to fix
in the chat, for example "the logo is cut off". The message carries the set, its version and the
size on screen, shown as a chip such as "Spring sale — set · 160×600", so the agent knows which
banner you mean without you naming it. Look at another size, and the next message names that
one.

The chat is the one the set was made in; if it is gone, Palitra starts a new one. Guests see the
set but not the chat. While banners are being drawn, the page refreshes by itself: each banner
appears when it is ready, and the agent's changes show as soon as it saves them.

Drawing a background spends the organization's AI budget and is attributed to the person who
asked the agent.

## Change a set

Tell the agent what to change. It can:

- redo only the sizes you name: move elements, give a size its own text or draw it a background
  of its own. The other banners don't change;
- change the text, colors or description of every size at once. Backgrounds are redrawn only
  when the description or the colors change;
- add or remove sizes. Only the added ones are built.

Every change is saved as a new version of the set. An older version can't be brought back: ask
the agent to redo the banners instead.

## Upload banners to an ad account

Ask the agent to upload the finished banners. It sends the files with the connector's tools:
"Upload ad images" in [Yandex.Direct](/connectors/yandex-direct/), "Upload creative" in
[VK Ads](/connectors/vk-ads/). Uploading follows the connector's permission settings, like any
other [action in an ad account](/chat/#approve-an-agent-action).

## Share a set

A banner set can be [published](/artifacts/) like any artifact, to show it to colleagues or a
client by link. The published page has the same size list, without the chat. A
publication shows the version it was made from: after the agent redoes banners, publish the set
again to update the link.

## Who can

| Action                     | Who can                                                           |
| -------------------------- | ----------------------------------------------------------------- |
| View a set and its banners | Every project member                                              |
| Create and change sets     | Project managers and viewers, the organization's owner and admins |

## Limits and errors

One version of a set holds at most 100 files and 50 MB. A set has at most 18 backgrounds, shared
and own ones together, so that one build can redraw all of them. A request that would pass either
limit is refused before anything is built; the agent suggests fewer sizes or fewer own
backgrounds.

When a size can't be built, the agent sees why and offers a fix:

- **The headline doesn't fit**, even at the smallest legible font size. The agent shortens the
  text or gives that size its own, shorter one.
- **The banner is too heavy** for the platform in every allowed format. The agent draws a calmer
  background with fewer fine details.
- **The build didn't report back** within 20 minutes. Its banners are marked as not built: ask
  the agent to redo them.

## Related articles

- [Artifacts](/artifacts/)
- [Chat with the agent](/chat/)
- [Monitoring](/jobs/)
- [Yandex.Direct](/connectors/yandex-direct/)
- [VK Ads](/connectors/vk-ads/)
