# SkyAtlas

![SkyAtlas](screenshots/01.png)

A free, non-commercial Fabric mod for Hypixel SkyBlock (Minecraft 26.3). The mod is closed source and not released yet. This repository describes the project and its planned profile viewer. I build it with the help of Claude Code.

**An all-in-one helper for Hypixel SkyBlock.** Prices, items, profit and progress are shown in the game, where you need them. Every feature can be turned on or off, and everything on the screen can be moved and resized.

- **You play, not the mod.** Every action comes from your own key press or click, and one press is one click.
- **No ESP.** Mobs are outlined only while they are in sight, never through walls. Fixed places, such as waypoints, dungeon doors and secrets, and last seen spots, can also show through walls.
- **Start here:** `/sa` opens the settings, `/sa gui` moves what is on the screen. The keys are in Minecraft's Controls under "SkyAtlas keys".

Features marked **(new)** are still being tested in the game. They are in the *Experimental* section of the settings.

**Contents:** [Settings and themes](#settings-and-themes) · [Item tooltip](#item-tooltip) · [Items in slots](#items-in-slots) · [Prices and value](#prices-and-value) · [Bazaar](#bazaar) · [Auction House](#auction-house) · [Museum, accessories and reforges](#museum-accessories-and-reforges) · [Storage](#storage) · [Inventory](#inventory) · [Recipes](#recipes) · [Profit trackers](#profit-trackers) · [Garden](#garden) · [Greenhouse](#greenhouse) · [Shards and fusion](#shards-and-fusion) · [Mining](#mining) · [Foraging](#foraging) · [Fishing](#fishing) · [Hunting](#hunting) · [Critter Safari](#critter-safari) · [Slayer](#slayer) · [Combat](#combat) · [Dungeons](#dungeons) · [The Rift](#the-rift) · [Events](#events) · [Warp map](#warp-map) · [Waypoints and highlights](#waypoints-and-highlights) · [Scoreboard, tab list and bars](#scoreboard-tab-list-and-bars) · [Chat](#chat) · [Cosmetics and visuals](#cosmetics-and-visuals) · [Commands](#commands) · [Credits](#credits) · [Profile viewer](#profile-viewer)

---

## Settings and themes

![Settings](screenshots/02.jpg)

- Over 500 switches on one screen, sorted into sections. Search in everything or only in the open section.
- "Modified" shows what you changed. One button resets a setting, a section or all of them.
- Every highlight, waypoint and warning has its own switch and, where it is drawn, its own color.
- **Screen editor** (`/sa gui`): drag, resize and snap every box to an edge, keep a layout for each island, and hide all but the boxes you choose with one key.

![Themes](screenshots/03.jpg)

- **Themes** for menus, tooltips and the screen: four dragon frames, a classic one and one without a frame, or your own colors and opacity. Dragon frames can move, with flames, sparks and light.
- Share a theme with `/sa theme export` and `/sa theme import`.

## Item tooltip

![Tooltip](screenshots/04.jpg)

- Stats, gemstones, enchants, abilities and prices in sections, with the item's picture and price at the top. Stats stand in rows, each bonus in a box of its own color.
- Each section shows always, only with a key (**Shift**, **Alt** or **Control**), or never. `/sa layout` changes their order.
- **Enchants** as tags, colored by level: normal, one below the maximum, maximum and ultimate. The best ones can have a chroma color.
- **Missing enchants** and those below their maximum, with book prices.
- **Upgrades:** stars and master stars with the cost of the missing ones, recombobulator, books, gemstone slots, drill and rod parts.
- **Pets:** stats now and at the maximum level, total XP, held item, candy and Pet Score.
- **Museum:** whether the item is donated, and the XP it gives.
- Stat icons and colors of your own, a rarity-colored background and frame, and long tooltips that scroll.

## Items in slots

![Slots](screenshots/05.jpg)

- Rarity colors behind items in menus, sacks and on the hotbar.
- **Labels:** pet level, enchant and its level on books, minion tier, attribute level, HOTM and HOTF perk levels, skill and collection levels, and overflow skill levels.
- **Marks:** Tier Boost, Exp Share, Pet Candy in the Auction House, and drill fuel as a bar.
- Your arrows on the SkyBlock Menu while you hold a bow, shortened from 1,000 on.
- Museum colors in the salvage menu, and your essence on each slot of the Essence Guide.

## Prices and value

- Bazaar buy and sell, lowest BIN, NPC price, daily sales, and the median over the days you choose, with how far the price is from it. Bazaar and auctions can use different days.
- **Estimated value** of an upgraded item, counted with its enchants, stars, books, gemstones and reforge.
- **Craft cost** and profit, with unit prices, down to the raw materials.
- **Worth of a container:** a chest, a backpack, your inventory or both sides of a trade.
- Crafted Minions on screens of their own, with the cost of each tier.
- Coins per bit in the Bits Shop.

## Bazaar

![Bazaar](screenshots/07.jpg)

- **Your orders** colored: first in line, shared or outbid, and gold when filled. A chat line tells when one falls behind or is filled, and a click on it opens your orders.
- **Search screen** with item icons, suggestions and recent searches, in place of the sign. It also works for the Auction House and the Museum. Recent searches stay beside the Bazaar, one click away.
- **Number box** in place of the amount and price signs, and a "max order" button.
- The daily limit and what is left of it.

![Flips](screenshots/08.jpg)

- **Flips:** a sortable table of Bazaar flips, craft flips, and flips between the Bazaar and NPC shops, with limits for margin and daily sales. Your Bazaar Flipper tax is counted.
- **Craft flips** can include auction items and count ingredients as crafted too.

## Auction House

![Auction House](screenshots/09.jpg)

- Auctions you lead or were outbid on are marked.
- Price advice when you list an item: lowest BIN, median and the estimate with its upgrades. One button sets the same price as last time.
- A warning when the lowest BIN is far over its median.
- Pets with candy used carry a mark with the count.

## Museum, accessories and reforges

![Museum](screenshots/10.jpg)

![Accessories and reforges](screenshots/10b.jpg)

- **Museum:** the missing donations that give XP most cheaply, and what the next milestones cost.
- **Accessories:** the cheapest ways to more Accessory Power, up to a target you type in. Upgrades count only the material you still need, and recombobulators can be included.
- **Power Stones:** the ones you have not learned, with what they cost to learn.
- **Reforges:** what each reforge gives the item, with the price of its stone. Sort them by any stat.

## Storage

![Everything you own](screenshots/11.jpg)

- **Everything you own on one screen** (`/sa items`): sacks, ender chest, backpacks, inventory, pets, shards, accessory bag, museum and island chests. Search it, sort it, see values and where each item is.

![Ender chest and backpacks](screenshots/12.jpg)

- **Ender chest and backpacks together:** all pages on one scrolling screen, with search, your own names and the worth of each page.

![Sacks](screenshots/12b.jpg)

- **Sacks:** the most valuable items beside them. Left-click shows where an item is, right-click takes it out.

## Inventory

![Inventory](screenshots/13.jpg)

- Your equipment beside the player, and eighteen command buttons of your own around the inventory or every menu.
- **Protection:** favorite items that cannot be dropped, sold, traded or salvaged, and locked slots. The drop key still works for class abilities in dungeons.
- **Item log:** what came in and went out, with sacks and fusions.
- **Anvil helper:** books that can be combined are marked.
- The mouse stays where it was between menus, and potion effects beside the inventory can be hidden.
- A key to open the Loadouts menu, and one for each loadout in it **(new)**.

## Recipes

![Recipes](screenshots/14.jpg)

- **Recipe browser** for every item: recipes, uses and drops in one place, with **R** and **U** on any item. It opens from the green recipe book too.
- **Item list** beside menus, with categories, search and bookmarks. A double click on the search box highlights the matches in the open menu.
- **Craft helper:** the whole tree of an item, what you own and what is missing. Pin it to the screen.
- After a Supercraft, a chat button takes the item from your sacks.
- `/wiki` opens the page of the item in your hand.

## Profit trackers

![Trackers](screenshots/15.jpg)

Each tracker shows its time, coins per hour, the items with their worth, and a total. It counts the session and the whole profile, and one button switches between Instant Sell and Sell Order prices. Trackers can pause while you are AFK. Your own gear is never counted as a drop.

| Area | Trackers |
| --- | --- |
| Farming | Crops, pests, Garden visitors |
| Foraging | By tree and grove, on every foraging island |
| Mining | Dwarven Mines, Crystal Hollows, Crystal Nucleus, Glacite Tunnels, gravel, sand, End Stone, Obsidian, Deep Caverns by layer |
| Fishing | Water and lava apart, with sea creatures and Double Hooks |
| Hunting | Shards, honey, Critter Safari |
| Combat | Slayers, Zealots, Ender Nodes, dragons, Ghosts |
| Events and others | Rift, Mythological Ritual **(new)**, Trapper **(new)**, Frozen Treasures **(new)**, gifts |
| Progress | Pet XP, skill XP, collections **(new)**: XP per hour and time to the next level |

## Garden

![Garden](screenshots/16.jpg)

- **Plot map** beside the inventory: every plot with its pests, and a click teleports there.
- **Pest alerts:** the plot in big letters, a sound, borders around infested plots and a key that warps there.
- **Pest hunting:** a beam where the vacuum's trail points, a timer for the next pest, and what each spray draws.
- **Farming:** yaw and pitch, blocks per second, the right speed for each crop with an alert at the wrong one, and a mouse lock that can follow your farming tool.
- **Vinyls** show the crop of the pest they call.
- **Composter:** what is in it, when it runs out, an alert when it is empty, and the cheapest things to fill it with.

- **Visitors:** what they ask for against what you own, the cost of the rest, and the coins per brass.
- Accept Offer turns green or red, by whether the offer is worth it. A recipe button stands in the middle.
- A shopping list beside the Bazaar, with the amount filled in, and a warning when the queue is full.

## Greenhouse

![Greenhouse](screenshots/18.jpg)

![The layout on the Greenhouse](screenshots/18b.jpg)

- Pick one of forty mutations. The layout with the most empty slots it can sprout on is worked out for you.
- See the plants and soil it needs, a map of the layout, and how many sprout each cycle.
- The layout is drawn on the Greenhouse itself: the plant's color on each slot, green for the slots that stay empty, red where the soil is wrong.

- **DNA sequencing solver:** outlines the two strands to swap next, in the fewest moves.

## Shards and fusion

![Fusion](screenshots/20.jpg)

- **Fusion Machine panel:** the most profitable fusions, by profit, profit per shard or price. List only profitable ones, or only those of shards you have.
- **Step by step (new):** the cheapest way to a shard, with what to buy and the cost against buying it.
- **Repeat key:** one press repeats the previous fusion, the next confirms it.

![Attribute Menu](screenshots/21.jpg)

- **Attribute Menu:** the shards you still need, by cost or by how many are missing, and whether to fuse or buy each.

![Hunting Box](screenshots/21b.jpg)

- **Hunting Box:** all pages in one list, with the worth of each shard. Those above their median are framed, those to sell are tagged.
- Shard tooltips tell whether to keep or sell, and whether the price is good.

## Mining

- **Crystal Hollows map** with the places found, also from coordinates in chat, their waypoints, and treasure chests marked with a line to them.
- **Solvers:** Metal Detector, Wishing Compass, Fossil Excavator, Puzzler and Fetchur.
- **Commissions:** progress on the scoreboard, colors in the menu, an alert when one is done, and waypoints to Emissaries and places.
- **Glacite Mineshafts:** the shaft's kind, corpse places, the profit of each corpse, a shaft counter and a cold warning.
- **Pickobulus:** the blocks it will break, before you use it.
- **Alerts:** low drill fuel, a finished Forge, Golden and Diamond Goblins.
- **Marked in sight:** Raffle Tickets, glowing mushrooms and Ender Nodes.
- Perk levels in the Heart of the Mountain and Heart of the Forest, and treasure chest messages in one line.

## Foraging

![Foraging](screenshots/23.jpg)

- **Sweep preview:** the logs your next hit takes.
- Tree progress on the screen, and a timber alert with a sound.
- The beacon tuning solver, with clicks on matched buttons held back.
- Short Tree Gift messages, and the pickup sound can be muted.
- Floor Drops of Moonglade and Torrhus are marked.

## Fishing

- A large bobber timer, and a line when the Flash enchant pulls a fish in at once.
- Titles and sounds for rare sea creatures, your own and nearby ones. Choose which.
- **Hotspots:** their edge as a clean ring, the direction of the Hotspot Radar, and a chat line with the buff and a button to share it.
- The area and time left of the Totem of Corruption.
- Trophy fish by tier, with those you have never caught.
- Sea creature messages shortened to the name.

## Hunting

- **Lasso:** the stamina of the mob on it, with a REEL sound.
- **Honey trees:** timers and labels over them, with a message on other islands when one is ready.
- Critters highlighted in sight, each in its own color.
- **Trapper (new):** the animal and its place marked, a key to accept, and an alert when the next task is ready.

## Critter Safari

![Safari](screenshots/26.jpg)

- **One box** with the caught and missing critters of each biome, three run modes, biome times, objectives and a history of runs with averages and bests. A biome says when it is done.
- **Critters** in sight in their own colors, how many capsules one has escaped, and a preview of your throw with where it lands.
- **Floor Drops:** every place, and a guess of what each one is.
- **Hideyho:** a guide with the shortest walk past the hiding places, its last seen place, and a key to accept its game.
- **Hideonwall, Hideonfloor and Duplico:** their places, and where you saw one last.
- **Timers:** Litterbug, Doomspiral throws and Shyworm rests.
- **Marked places:** campfires, beehives, Rockmite mounds with their hits, Scrappy's food, and Snoozle and Troodon walls.
- **Sparkling critters:** an alarm, a gold highlight, and a line for the party.
- Profit or loss of salvaging each shard, a warning for few capsules, and quiet chat.

## Slayer

- **Boss:** hitbox and a line to it, health bar, kill time and statistics of each fight. Choose whether other players' bosses show.
- **Before it:** kills left, a warning before it spawns, and your own minibosses.
- **Voidgloom:** beams, beacons, Yang Glyphs and Nukekubi skulls made clear, with timers, phases in big letters, and shield, Soulcry and weapon reminders.
- **Blaze:** which dagger the Hellion Shield needs, fire pits and fire pillars.
- **Vampire:** Mania timer, Twinclaws warning and Steak Stake reminder.
- **Sven and Tarantula:** the possessed chief of the Packmaster, Egg Sacs with hits left, hatchlings, and when the boss is invincible.
- **Revenant:** Atoned Horror TNT timers.
- **Cocoons:** a warning and the time left.
- XP to the next level, the RNG Meter, and the sounds of angry mobs muted.

## Combat

- DPS meter and armor stacks with the time until one is lost.
- **Abilities:** cooldowns on the screen and shaded on the items, with an alert when one is ready.
- **Orbs and flares:** the time left, your own and other players', with a warning when it ends.
- **Etherwarp:** the block you would land on, green or red.
- Low arrow warning, with a sound.
- **Bestiary:** families colored by progress, a panel for each island, and kills to the next milestone. Up to three pinned mobs stay on the screen with kills per hour and the time left, and a click takes one off. Mobs not maxed are highlighted in sight.

## Dungeons

- **Map:** room names, doors, secrets left in each room and the party's faces. The Spirit Leap menu shows the same map.
- **Score:** score and rank of the run, crypts, puzzles, deaths, the secrets S+ needs, and alerts at S and S+.
- **Splits:** the Blood Room, the way to the boss and each boss phase.
- **Blood Room:** when the Watcher is out of mobs, when the room is done, and the time since it opened.
- **Doors and keys:** Wither, Blood and Fairy doors, colored by whether you have the key, and dropped keys.
- **In sight only:** starred mobs, bats and the real Livid, with a line to it.
- **Bosses:** a line to Bonzo, and the time until each Terracotta on Floor VI comes back.
- **Secrets (new):** waypoints for the known chests, items, bats, essences and levers of the room you are in.

- **Puzzles:** Three Weirdos, Quiz, Higher Or Lower, Tic Tac Toe, Creeper Beams, Ice Fill, Ice Path, Boulder, Water Board and Teleport Maze. The next step is marked, nothing is clicked.
- **Floor VII:** where the Wither King's dragons come. Terminals and devices **(new)**, with wrong clicks held back.

- **Reward chests:** the profit of each Dungeon and Kuudra chest, with or without the key, and the best one marked.
- **Croesus:** runs colored by whether they are opened or worth a key, with the profit of each chest on hover.
- **Party Finder:** groups as cards with levels and missing classes, colored by whether you can join.

## The Rift

- Enigma Souls you have not found, as waypoints.
- A warning when Rift Time runs low, and the Motes you earned.
- The Dance Room's orders in big letters.

## Events

- **Chocolate Factory:** the best upgrade, production, what was made while you were away, each rabbit's level on it, and alerts for the barn, the Time Tower, stray rabbits and the Rabbit Hitman.
- **Hoppity:** eggs in sight, and the rabbits you are missing.
- **Gifts:** players you have not gifted yet, without ironman players if you like.
- **Year of the Seal:** where the Bouncy Beach Ball comes down, and how often you bounced it.
- **Jerry's Workshop (new):** Frozen Treasures highlighted.
- **Diana (new):** burrows in sight, a guess of the next one, and rare creature alerts, also for the party.
- **Carnival (new):** where to dig in Fruit Digging and the bomb risk, Zombie Shootout targets, and yellow fish in Catch a Fish.

- **Experimentation Table:** help for Chronomatron, Ultrasequencer and Superpairs, with wrong clicks held back. Superpairs cards you have turned show their price or XP, and an alert tells when you have the most extra clicks.

## Warp map

![Warp map](screenshots/35.jpg)

- Press **M**: every island painted, each warp a pin. Click one to warp. It can open in place of Fast Travel.

## Waypoints and highlights

- **Waypoints** of your own for each island, as crystals, boxes or beams, with names and distances.
- **Routes** with a line to the next point, a counter, lap times, and recording while you walk.
- Import from Skyblocker, Skytils and ColeWeight codes. Coordinates in chat become waypoints with a click.
- Fairy Souls you have not found, and the walk to any NPC with `/sanav <NPC>`.
- **Highlights:** mobs and blocks by type, name or a key, with outline, fill, hitbox, color and distance. Variants such as Corrupted and Runic can have colors of their own. Party members too, with their names.

## Scoreboard, tab list and bars

![Scoreboard](screenshots/37.jpg)

- **Scoreboard** as a clean panel with icons, progress bars, short numbers and what your purse just changed by.
- **Added lines:** commissions, Forge, Sky Mall, Fetchur and Puzzler, God Potion, Booster Cookie, Century Cakes, mayor and minister, bits still to get, Garden level and crop milestone.
- **Events:** the next ones with their times, and Jacob's contest with its crops, your pace and the medal you would get.
- Alerts when a buff is over or has an hour left.

![Tab list](screenshots/37b.jpg)

- **Tab list** in columns with bars and short numbers.

![Bars](screenshots/37c.jpg)

- **Bars:** health, mana, XP and air. Hearts, armor and food can be hidden, and health and mana taken out of the action bar.

## Chat

![Chat](screenshots/38.jpg)

- **Tabs:** All, Party, Guild, Private, Co-op and System. They can switch the channel too.
- Repeated messages are merged, and spam such as sack, stash and catch lines can be hidden or shortened.
- Copy a message with a right click, with or without its colors.
- Command shortcuts of your own, ready ones for menus and warps, and **Tab** for the names of friends and players you messaged.
- **Reminders** of your own (`/sa remind`), for Kat with a button to call them, and for your stash.
- Chat size, width and height.
- Smooth scrolling, with a bar you can drag **(new)**.
- Keys for up to ten commands of your own **(new)**.
- A sound for private messages **(new)**.

## Cosmetics and visuals

Only you see these.

- **Held items:** rarity auras, sword trails, dragon fire, a recombobulated shimmer, Soulcry flames and ultimate enchant effects.
- **Armor:** auras in the color of its dye, and ultimate enchant effects.
- **Rare drops:** the item's animation, a title and a sound.
- **Hand:** size, place, swing speed, and no reset when the item updates.
- **Clearer view:** fullbright, and no fog in water or in the Nether.
- **Less clutter:** explosions, lightning, falling blocks, damage numbers, block particles, fire and frost overlays, screen distortions, close players and other players' projectiles.
- Always sprint.

---

## Commands

| Command | What it does |
| --- | --- |
| `/sa` | Settings |
| `/sa gui` | Move and resize what is on the screen |
| `/sa layout` | Order of the tooltip's sections |
| `/sa items` | Everything you own |
| `/sa recipe` | Recipe browser |
| `/sa waypoints`, `/sa route` | Waypoints and routes |
| `/sa museum`, `/sa accessories` | Cheapest museum XP and Accessory Power |
| `/sa remind` | Reminders |
| `/sa glow`, `/highlight <mob>` | Highlights |
| `/sa theme export`, `/sa theme import` | Share a theme |
| `/sanav <NPC>` | The way to an NPC |

## Credits

- Price history and sales: [SkyCofl](https://sky.coflnet.com/data)
- Tables of mobs, places and costs: [Hypixel SkyBlock Wiki](https://hypixelskyblock.minecraft.wiki), under its Creative Commons licence (CC BY-NC-SA)
- Dungeon room names and Creeper Beams pairs: [Odin](https://github.com/odtheking/Odin), BSD 3-Clause

## Profile viewer

A player types a name in game and sees that player's skills, slayers, dungeons, pets, inventory, accessories and collections.

![Profile viewer](screenshots/40.jpg)

| Part | State |
| --- | --- |
| Viewer screen in the mod | Built and working with real data, only in my private build |
| Server that keeps the API key | Written and tested locally, not online yet |
| Use of the SkyCrypt API | Planned, waiting for a key |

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
