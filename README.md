# SkyAtlas

A free, non-commercial Fabric mod for Hypixel SkyBlock (Minecraft 26.3). The mod is closed source and not released yet. This repository describes the project and its planned profile viewer. I build it with the help of Claude Code.

## What the mod does

An all-in-one helper for Hypixel SkyBlock. It shows prices, items and progress in the game without extra menus. Every feature can be turned on or off, every HUD element can be moved and resized, and all settings are in one searchable menu (`/sa`).

SkyAtlas never clicks or plays for the player: every action comes from the player's own key or click, and one press is one click. **No ESP:** mobs are outlined only while they are in sight, never through walls. Fixed places, such as waypoints, dungeon doors and secrets, and known or last seen spots, can also show through walls. The newest features are still being tested in game.

**Contents:** [Items](#items-and-tooltips) · [Economy](#economy) · [Storage](#storage-and-inventory) · [Recipes](#recipes) · [Profit trackers](#profit-trackers) · [Garden](#garden) · [Greenhouse](#greenhouse-layout-helper) · [Fusion](#fusion-helpers) · [Mining](#mining) · [Foraging, fishing and hunting](#foraging-fishing-and-hunting) · [Critter Safari](#critter-safari) · [Slayer](#slayer-and-combat) · [Dungeons](#dungeons) · [Rift](#the-rift) · [Events](#events) · [Map](#map-waypoints-and-highlights) · [Interface](#interface-and-chat) · [Profile viewer](#profile-viewer)

### Items and tooltips

- **Tooltip in sections:** stats, gemstones, enchants, abilities and prices with right-aligned values. Each section shows always, only with a key, or never.
- **Enchants as tags:** colored by level, with the missing ones and those below their maximum, and what the books cost.
- **Upgrades:** stars and the cost of the missing ones, recombobulator, gemstone slots, museum donation, pet level, held item and candy.
- **Slots:** rarity backgrounds, and small labels for pet level, enchant level, minion tier, drill fuel and perk levels.
- **Museum panel:** the missing donations that give museum XP most cheaply.
- **Accessory panel:** the cheapest ways to more Accessory Power, up to a target the player types in, and the power stones not learned yet.
- **Reforge helper:** what each reforge gives the item, with the price of its stone.

### Economy

- **Prices in the tooltip:** Bazaar buy and sell, lowest BIN, NPC price, daily volume, and the median over days with how far today is from it.
- **Estimated value:** an upgraded item counted with its enchants, stars, books, gemstones and reforge.
- **Crafting:** cost and profit of a craft, step by step.
- **Worth of a container:** a chest, a backpack, the inventory or both sides of a trade.
- **Bazaar orders:** first in line, shared or outbid shown by color, a chat line when an order falls behind or is filled, and the daily limit.
- **Flips:** a sortable table of Bazaar flips, craft flips and flips sold to an NPC, with limits for margin and daily sales.
- **Auctions:** leading and outbid auctions marked, price advice when listing, and a warning when the lowest BIN is far over its median.
- **Reward chests:** profit of each Dungeon and Kuudra chest, and whether a Dungeon Chest Key is worth it.
- **Search:** a text box with item icons, suggestions and recent searches for the Bazaar, Auction House and Museum, in place of the sign.

### Storage and inventory

- **Everything owned on one screen:** sacks, ender chest, backpacks, inventory, pets, accessory bag, museum and island chests, with search, categories, values and where each item is.
- **Ender chest and backpacks together:** all pages on one scrolling screen, with search, own names and the worth of each page.
- **Sack panel** beside the menu.
- **Item log:** what came into and left the inventory and sacks.
- **Protection:** favorite items that cannot be dropped or sold, and locked slots.
- **Own buttons and keys:** command buttons round the inventory, and keys for loadouts.
- **Anvil helper:** books that can be combined are marked.

### Recipes

- Recipe browser for every item, with recipes, uses, and drops in one place
- Item list beside menus, with categories and search
- Craft helper: the whole tree of an item, what is already owned and what is still missing

### Profit trackers

Each tracker shows its time, coins per hour, items with their worth, and a total. It has a count for the session and one for the whole profile, and one button switches the price between Instant Sell and Sell Order.

| Area | Trackers |
| --- | --- |
| Farming | Crops, pests, Garden visitors |
| Foraging | By tree and grove, on every foraging island |
| Mining | Dwarven Mines, Crystal Hollows, Crystal Nucleus, Glacite Tunnels, gravel, sand, Deep Caverns by layer, End Stone, Obsidian |
| Fishing | Water and lava apart, with sea creatures and Double Hooks |
| Hunting | Shards, honey, Critter Safari |
| Combat | Slayers, Ghosts, Zealots, Ender Nodes, dragons |
| Events and others | Mythological Ritual, Rift, Trapper, Frozen Treasures, gifts |
| Progress | Pet XP, skill XP and collections, with XP per hour and time to the next level |

### Garden

- **Plot map** beside the inventory: every plot with its pests, a click teleports there.
- **Pests:** an alert with the plot, a key that warps to it, a mark where the vacuum's trail points, a timer for the next pest, and which pests each spray draws.
- **Visitors:** what they ask for against what is owned, the cost of the rest, a Bazaar shopping list, and whether an offer is worth it.
- **Composter:** what is in it, when it runs out, and the cheapest things to fill it with.
- **Farming:** yaw and pitch, the right speed for each crop, and a mouse lock.

### Greenhouse layout helper

- **Forty mutations** in a list beside the inventory. The picked one is laid out for the most empty slots it can sprout on in a ten by ten Greenhouse.
- **What it needs:** the plants, the soil, a map of the layout and how many sprout each cycle.
- **Drawn on the Greenhouse itself:** a box in the plant's color on each slot to plant, green for the slots that stay empty, red where the soil is wrong.
- **Names:** the plant and soil for the slot looked at.
- **DNA Sequencing solver:** outlines the two strands to swap next, in the fewest moves.

### Fusion helpers

- **Fusion Machine panel:** the most profitable fusions, by profit, profit per shard or price. It can list only profitable ones, or only those of shards the player has.
- **Chosen shards:** what the two of them make, and the best shards to fuse one with.
- **Cheapest to make:** the cheapest way to a shard, step by step, with the shards to buy and the cost against buying it. Shards already owned are used first.
- **Attribute Menu panel:** shards still needed, cheapest first, and whether fusing or buying each is cheaper.
- **Hunting Box panel:** what the shards are worth, which are worth selling, and which stand above their median.
- **Repeat key:** one press repeats the previous fusion, the next confirms it.

### Mining

- **Crystal Hollows map** with the places found, also from coordinates in chat.
- **Commissions:** progress on the scoreboard, an alert when one is done, and the nearest Emissaries marked.
- **Glacite Mineshafts:** the kind of shaft, its known corpse places, and the profit of each corpse.
- **Solvers:** Fossil Excavator, Puzzler and Fetchur.
- **Alerts:** low drill fuel, goblins and treasure chests nearby.

### Foraging, fishing and hunting

- **Foraging:** a preview of the logs Sweep takes, Tree Gift alerts and the beacon frequency solver.
- **Fishing:** a large bobber timer, titles for rare sea creatures, Hotspot rings, Hotspot Radar direction, Totem of Corruption range and time, and trophy fish by tier.
- **Hunting:** the stamina of the mob on the lasso, honey tree timers, and what each shard is worth.

### Critter Safari

- One box with the caught and missing critters of each biome, three run modes, biome times and a history of runs
- Critters in sight highlighted in their own colors, and the places where they were last seen
- Capsule throw preview, and how many tries a critter has left
- Timers for Litterbug, Doomspiral and Shyworm, cold warnings and campfires
- Floor Drop places with a guess of what each one is
- Hideyho guide with the shortest walk between its hiding places

### Slayer and combat

- **Boss:** hitbox outline, boss bar, spawn warning, kills left, kill time, and alerts for the player's own minibosses.
- **Voidgloom:** beams, Yang Glyphs and Nukekubi heads made clear, with timers and warnings.
- **Others:** Atoned Horror TNT timers, the possessed chief of Sven, and hits left on Tarantula Egg Sacs.
- **Progress:** XP to the next level with the bosses it takes, and the RNG Meter.
- **Combat tools:** DPS meter, ability cooldowns, deployable timers, armor stacks and an Etherwarp preview.

### Dungeons

- **Map:** rooms with names, secrets found, doors and the party's faces. The Spirit Leap menu shows the same map.
- **Score:** the run's score and rank, the secrets S+ needs, crypts, deaths, and alerts at S and S+.
- **Splits:** time for the Blood Room, the way to the boss and each boss phase.
- **Puzzles:** Three Weirdos, Quiz, Higher Or Lower, Tic Tac Toe, Creeper Beams, Ice Fill, Ice Path, Boulder, Water Board and Teleport Maze. The next step is marked and nothing is clicked.
- **Floor VII:** terminals and devices, with wrong clicks held back, and the Wither King's dragons.
- **Secrets:** waypoints for known chests, items, bats, essences and levers of the current room.
- **In sight only:** starred mobs, dropped keys, bats and the real Livid.
- **Party Finder:** groups as cards with levels and missing classes.

### The Rift

- Enigma Souls not found yet
- Warning when Rift Time runs low
- Motes earned and what items sell for in Motes
- The dance room's orders

### Events

- **Diana:** burrows in sight of the shovel, a guess of the next one, rare creature alerts and a mob tracker
- **Carnival:** where to dig in Fruit Digging, Zombie Shootout targets and Catch a Fish
- **Chocolate Factory:** the best upgrade, a box with production, alerts for the barn and Time Tower, and Hoppity's eggs and missing rabbits
- **Season of Jerry:** gifts already given, gift profit and Frozen Treasures
- **Experimentation Table:** help for Chronomatron, Ultrasequencer and Superpairs
- **Scoreboard:** when the next contests and events start

### Map, waypoints and highlights

- **Warp map:** every island painted, each warp a pin to click.
- **Waypoints:** own groups per island, routes with lap times, recording while walking, and import from other mods' codes.
- **Navigation:** the way to an NPC by name, and Fairy Souls not found yet.
- **Highlights:** mobs and blocks picked by type, name or a key, with outline, fill, hitbox and color.

### Interface and chat

- **Scoreboard and tab list** as clean panels with icons, bars, short numbers and what the purse just changed by
- **Health, mana and XP bars**, with several themes and frames for menus, tooltips and HUD
- **Chat tabs** that also switch the channel, merged repeats, hidden spam, copying, command shortcuts and name completion
- **Reminders:** own ones, Kat and the stash
- **Cosmetics** for held items, armor, menus and drops, seen only by the player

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
