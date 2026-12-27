# SkyAtlas

A free, non-commercial Fabric mod for Hypixel SkyBlock (Minecraft 26.3). The mod is closed source and not released yet. This repository describes the project and its planned profile viewer. I build it with the help of Claude Code.

## What the mod does

An all-in-one helper for Hypixel SkyBlock. It shows prices, items and progress in the game without extra menus. Every feature can be turned on or off, and every HUD element can be moved and resized.

SkyAtlas never clicks or plays for the player: every action comes from the player's own key or click. **No ESP:** mobs are outlined only while they are in sight, never through walls. Fixed places, such as waypoints, dungeon secrets and known or last seen spots, can also show through walls. The newest features are still being tested in game.

### Items and tooltips

- Tooltip in clear sections: stats, gemstones, enchants, abilities and prices, each shown always, with a key or never
- Missing enchants, stars and upgrades with their cost
- Rarity backgrounds, and small labels on slots: pet levels, enchant levels, minion tiers, drill fuel
- Museum and accessory panels: the cheapest next step for museum XP or accessory power
- Reforge helper

### Economy

- Bazaar, lowest BIN and NPC prices, daily volume, and the median price over days
- Estimated value of upgraded items, crafting cost and profit
- Value of a chest, a backpack, the inventory or a trade
- Bazaar flips, craft flips and flips sold to an NPC
- Alerts for filled and outbid Bazaar orders, auction status and a price panel for listing
- Reward chest profit for Dungeons and Kuudra
- Search box with history for the Bazaar, Auction House and Museum

### Storage and inventory

- One searchable list of everything the player owns, with values and where each item is
- Ender chest and backpacks on one screen, with own names
- Sack panel, item pickup log, protected items, slot locking, own command buttons and loadout keys

### Recipes

- Recipe browser for every item, with recipes and uses
- Craft helper that lists what is still missing

### Profit trackers

Items, coins per hour, session and total for:

- Farming, pests, Garden visitors, foraging, fishing, lava fishing and hunting
- Mining: Dwarven Mines, Crystal Hollows and its Nucleus, Glacite, gravel, sand, Deep Caverns, End Stone and Obsidian
- Slayers, Ghosts, Zealots, Ender Nodes and dragons
- Rift, Critter Safari, Mythological Ritual, Trapper, Frozen Treasures and gifts
- Pet XP, skill XP and collections

### Skills and islands

- **Garden:** plot map, pest alerts and warp key, visitor helper and the Greenhouse layout helper below
- **Mining:** commission helper, Crystal Hollows map, Fossil Excavator, Puzzler and Fetchur solvers, corpse profit
- **Foraging:** Sweep preview, Tree Gift alerts, beacon frequency solver
- **Fishing:** rare creature alerts, rod timer, Hotspots, trophy fish
- **Hunting:** shard values, the fusion helpers below, lasso bar, Honey Tree timers
- **Critter Safari:** caught and missing critters, run modes, timers, throw preview, drop guesses
- **Rift:** Enigma Souls, Rift Time warning, Motes prices

### Greenhouse layout helper

- Lists all forty mutations beside the inventory on the Garden
- For the mutation picked, works out the layout with the most empty slots it can sprout on in a ten by ten Greenhouse
- Shows what the layout needs, its soil, a map of it and how many sprout each cycle
- Draws the layout on the Greenhouse itself: a box in the plant's color on each slot to plant, green for the slots that stay empty and red where the soil is wrong
- Names the plant and soil for the slot looked at
- DNA Sequencing solver: outlines the two strands to swap next, in the fewest moves

### Fusion helpers

- Panel beside the Fusion Machine with the most profitable fusions, by profit, profit per shard or price
- What the two chosen shards make, and the best shards to fuse a chosen shard with
- Can list only profitable fusions, or only those of shards the player has
- "Cheapest to make": the cheapest way to a chosen shard, step by step, with the shards to buy and the cost against buying it
- Attribute Menu panel: shards still needed, and whether fusing or buying each is cheaper
- Hunting Box panel: what the shards are worth and which are worth selling
- One key to repeat the previous fusion and confirm it, again and again while it is held

### Combat and Dungeons

- Slayer boss markers, boss bars, times and RNG Meter
- DPS meter, ability cooldowns, Etherwarp preview
- Dungeon map, run score, split times, Blood Room alerts, secret waypoints
- Dungeon puzzle, terminal and device solvers
- Party Finder as cards, with missing classes

### Events

- Diana: burrows and mob tracker
- Carnival, Chocolate Factory and Hoppity egg helpers
- Experimentation Table helper

### Map, waypoints and highlights

- Painted warp map
- Own waypoints and routes, with import from other mods' codes
- Fairy Soul waypoints and navigation to NPCs
- Mob and block outlines in the player's own colours

### Interface

- Own scoreboard, tab list, health and mana bars, in several themes and frames
- Chat tabs, merged messages, spam hiding, copying and command shortcuts
- Reminders
- Cosmetics for held items, armor and menus, seen only by the player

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
