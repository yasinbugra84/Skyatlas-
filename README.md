# SkyAtlas

A free, non-commercial Fabric mod for Hypixel SkyBlock (Minecraft 26.3). The mod is closed source and not released yet. This repository describes the project and its planned profile viewer. I build it with the help of Claude Code.

## What the mod does

- Profit trackers for mining, fishing, slayers, farming, hunting and more
- Prices and item values in tooltips and menus
- Recipe browser, waypoints, dungeon map and reminders
- Themes for the scoreboard, tab list, tooltips and menus

### Screenshots

| Item tooltip: enchants, abilities, prices | All items the player owns |
| --- | --- |
| ![Item tooltip](screenshots/tooltip.jpg) | ![Item list](screenshots/items.jpg) |

Ender chest and backpacks on one screen, with their value:

![Ender chest and backpacks](screenshots/storage.jpg)

Warp map:

![Warp map](screenshots/warp-map.jpg)

## Profile viewer

A player types a name in game and sees that player's skills, slayers, dungeons, pets, inventory, accessories and collections.

| Part | State |
| --- | --- |
| Viewer screen in the mod | Built, only in my private build, not yet tried with real data |
| Server that keeps the API key | Written and tested locally, not online yet |
| Use of the SkyCrypt API | Planned, waiting for a key |

![Profile viewer](screenshots/viewer.png)

The screen as it is now, without a working API key, so no profile is loaded.

## How the SkyCrypt API would be used

```
mod  ->  my server (keeps the key)  ->  SkyCrypt API
```

- The key stays on the server as an environment variable. It is never in the mod.
- Players prove their Minecraft account through Mojang's session server before they can use the server.
- Answers are cached for at least 5 minutes.
- Each player has a request limit.
- A profile that SkyCrypt has not cached is shown as not available.
- The screen will show "Data from SkyCrypt" with a link.
- No ads, no payments.

## Server code

[`server-sample`](server-sample) has two files of the server: the cache and the request limit. They were written for Hypixel's API and will be changed to use SkyCrypt's.

## Not affiliated

SkyAtlas is not affiliated with Hypixel, Mojang or SkyCrypt.
