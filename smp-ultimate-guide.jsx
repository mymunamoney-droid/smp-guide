import { useState } from "react";

const TABS = [
  { id: "plugins",    label: "🔌 Plugins",        color: "#4ade80" },
  { id: "overworld",  label: "🌍 Overworld",       color: "#60a5fa" },
  { id: "caves",      label: "🕳️ Caves",            color: "#a8a29e" },
  { id: "nether",     label: "🔥 Nether",           color: "#f87171" },
  { id: "end",        label: "🌌 The End",          color: "#a78bfa" },
  { id: "structures", label: "🏰 Structures",       color: "#fbbf24" },
  { id: "weather",    label: "⛈️ Weather",           color: "#38bdf8" },
  { id: "enchants",   label: "✨ Enchants",          color: "#e879f9" },
  { id: "mobs",       label: "🧟 Mob Tweaks",       color: "#f97316" },
  { id: "bosses",     label: "💀 Boss Drops",        color: "#dc2626" },
  { id: "vanillaplus",label: "⚔️ Vanilla+",         color: "#fb923c" },
  { id: "qol",        label: "🛠️ QoL",               color: "#34d399" },
  { id: "ores",       label: "💎 Ore+",              color: "#facc15" },
  { id: "tooltrims",  label: "🔨 Tool Trims",         color: "#c084fc" },
  { id: "anticheat",  label: "🔒 Anti-Cheat",         color: "#22d3ee" },
  { id: "install",    label: "📦 Install",           color: "#94a3b8" },
];

// ── DATA ────────────────────────────────────────────────────────────────────

const PLUGINS = [
  { name:"EssentialsX",        emoji:"🏠", color:"#4ade80", tags:["Must Have","Core"],        link:"https://essentialsx.net",                              desc:"/home, /warp, /kit, /tpa, /msg and 100+ essential commands — absolute backbone of every SMP.", tip:"Grab EssentialsX Chat too for colored &-code chat formatting!" },
  { name:"LuckPerms",          emoji:"🔑", color:"#4ade80", tags:["Must Have","Core"],        link:"https://luckperms.net",                                desc:"Modern rank & permission manager. Create Player → VIP → Mod → Admin groups with a slick browser editor — no YAML hell!", tip:"Run /lp editor in-game to get a GUI link in your browser!" },
  { name:"CoreProtect",        emoji:"🛡️", color:"#f87171", tags:["Must Have","Anti-Grief"], link:"https://hangar.papermc.io",                            desc:"Logs every block, chest open and item take. Grief? Roll back any amount of damage in seconds with /co rollback.", tip:"/co inspect + right-click any block to see full action history!" },
  { name:"Vault",              emoji:"🏦", color:"#fbbf24", tags:["Must Have","API"],         link:"https://hangar.papermc.io",                            desc:"Silent API that connects economy, permissions and chat plugins. Required by almost everything — install and forget!", tip:"Doesn't do anything visible on its own, just enables other plugins." },
  { name:"GriefPrevention",   emoji:"🪙", color:"#f87171", tags:["Protection"],              link:"https://hangar.papermc.io",                            desc:"Players claim their own land with a golden shovel. Earn more claim blocks over playtime. Zero staff tickets needed!", tip:"Players start with 100 claim blocks and earn ~100/hour of play." },
  { name:"BlueMap",            emoji:"🗺️", color:"#60a5fa", tags:["Community","QoL"],        link:"https://hangar.papermc.io",                            desc:"Gorgeous 3D live web map of your entire world — player markers, claimed land, everything. Like Google Maps but Minecraft!", tip:"Players access it at yourip:8100 in their browser!" },
  { name:"DiscordSRV",         emoji:"💬", color:"#818cf8", tags:["Community"],               link:"https://hangar.papermc.io",                            desc:"Syncs Minecraft chat ↔ Discord in real-time. Deaths, joins, advancements, chat — all shown in your Discord channel!", tip:"Also supports role sync and bot commands!" },
  { name:"mcMMO",              emoji:"📈", color:"#f472b6", tags:["Vanilla++","Fun"],         link:"https://hangar.papermc.io",                            desc:"Full RPG skill system — Mining, Fishing, Swords, Archery, Woodcutting and more. Grind skills to unlock super abilities!", tip:"Right-click your tool to activate super abilities at high levels!" },
  { name:"BetterVanilla SMP",  emoji:"🎒", color:"#4ade80", tags:["QoL","Vanilla++"],        link:"https://modrinth.com/plugin/bettervanilla-smp",         desc:"All-in-one QoL plugin: backpacks, vein miner, tree chopper, death points, head explorer, chest sorting, waypoints!", tip:"Specifically tested on Paper 26.1 — great for friend SMPs!" },
  { name:"ExcellentEnchants",  emoji:"✨", color:"#e879f9", tags:["Enchants","Must Have"],   link:"https://modrinth.com/plugin/excellentenchants",         desc:"80+ vanilla-STYLE custom enchants seamlessly added to enchanting table, villager trades, dungeon loot and fishing! No weird item lore.", tip:"Works with Anvil, Grindstone, Villager trades just like vanilla!" },
  { name:"CrazyEnchantments",  emoji:"📖", color:"#e879f9", tags:["Enchants"],               link:"https://modrinth.com/plugin/crazyenchantments",         desc:"80+ enchants including Black/White scrolls, enchant tiers, a Tinkerer to recycle items and a full enchant shop GUI.", tip:"Pairs great with ExcellentEnchants!" },
  { name:"TAB",                emoji:"📊", color:"#60a5fa", tags:["Cosmetic","QoL"],         link:"https://hangar.papermc.io",                            desc:"Fully custom tab-list showing health, ping, rank, money, TPS, playtime — makes your server look super professional!", tip:"Needs PlaceholderAPI for dynamic variable display!" },
  { name:"PlaceholderAPI",     emoji:"📋", color:"#fbbf24", tags:["Core","API"],             link:"https://hangar.papermc.io",                            desc:"Lets plugins share info with each other — required by TAB, scoreboards, holograms, etc. Install once, powers everything.", tip:"/papi ecloud download <name> to install expansion packs!" },
  { name:"DecentHolograms",    emoji:"🔮", color:"#a78bfa", tags:["Cosmetic","QoL"],         link:"https://hangar.papermc.io",                            desc:"Floating hologram text anywhere — shops, spawn info, leaderboards, kill counters. Supports PlaceholderAPI variables!", tip:"Create one with /dh create <name> then left-click to edit!" },
  { name:"ChestShop",          emoji:"🛒", color:"#fbbf24", tags:["Economy"],                link:"https://hangar.papermc.io",                            desc:"Player-run chest shops using signs! Place a chest, write your price on a sign and you have an in-game player shop.", tip:"Requires Vault + EssentialsX economy to work!" },
  { name:"Multiverse-Core",    emoji:"🌐", color:"#34d399", tags:["World Management"],       link:"https://hangar.papermc.io",                            desc:"Run multiple worlds on one server — Survival, Resource world (reset monthly!), Creative, Mining world, all in one server!", tip:"Add a resource world and reset it monthly to protect the main world!" },
  { name:"Citizens",           emoji:"🧑", color:"#fb923c", tags:["Fun","Roleplay"],         link:"https://hangar.papermc.io",                            desc:"Create NPCs with custom skins, names and dialogue — quest givers, shopkeepers, lore characters, anything you want!", tip:"Combine with Denizen plugin for full scripted NPC quests!" },
  { name:"WorldEdit",          emoji:"✏️", color:"#34d399", tags:["Admin","Building"],       link:"https://hangar.papermc.io",                            desc:"Legendary in-game terrain editor. Copy, paste, fill, replace thousands of blocks per second — Photoshop for Minecraft!", tip:"//wand gives the selection tool, //copy then //paste for builds!" },
  { name:"Spark",              emoji:"⚡", color:"#fb923c", tags:["Admin","Performance"],    link:"https://hangar.papermc.io",                            desc:"Performance profiler showing exactly what causes lag. Keep your SMP at 20 TPS — no more rubber-banding for players!", tip:"/spark profiler start → play for a bit → /spark profiler stop!" },
  { name:"Simple Voice Chat",  emoji:"🎙️", color:"#f472b6", tags:["Fun","Community"],       link:"https://modrinth.com/plugin/simple-voice-chat",         desc:"3D proximity voice chat — hear players near you in-game! Super immersive for SMPs. Needs a client mod from Modrinth.", tip:"Players install the client mod, server installs the plugin!" },
];

const OVERWORLD = [
  { name:"Terralith",      emoji:"🏔️", hot:true,  version:"26.1 ✅", color:"#60a5fa", link:"https://modrinth.com/datapack/terralith",   desc:"The KING of overworld gen — 95+ brand new biomes using only vanilla blocks! Realistic mountains, canyons, AND fantasy realms like Amethyst Rainforests, Mirage Isles, Volcanic Peaks." },
  { name:"Tectonic",       emoji:"🌋", hot:true,  version:"26.1 ✅", color:"#f87171", link:"https://modrinth.com/datapack/tectonic",    desc:"Transforms terrain SHAPE — continent-like landmasses, mountain ranges touching the build limit, deep oceans extending into deepslate, flowing underground rivers. Epic!" },
  { name:"Terratonic",     emoji:"🔗", hot:true,  version:"26.1.2 ✅",color:"#a78bfa", link:"https://modrinth.com/datapack/terratonic",  desc:"Use BOTH Terralith + Tectonic together! Combines 95 epic biomes WITH the dramatic terrain shapes. Load this ABOVE Terralith." },
  { name:"Geophilic",      emoji:"🌿", hot:false, version:"26.1 ✅", color:"#4ade80", link:"https://modrinth.com/datapack/geophilic",   desc:"Subtle biome improvements — new plants, moss, flowers, fallen logs and terrain details added to ALL vanilla biomes. Makes everything look alive and natural." },
  { name:"William Wythers' Overworld", emoji:"🗺️", hot:false, version:"26.1 ✅", color:"#60a5fa", link:"https://modrinth.com/datapack/wwoo", desc:"Redesigns every single vanilla biome with new custom trees, terrain, plants and unique blocks. Gorgeous detail on top of Terralith!" },
];

const CAVES = [
  { name:"Infinity Cave",    emoji:"🕳️", hot:true,  version:"26.1 ✅", color:"#a8a29e", link:"https://modrinth.com/datapack/infinity-cave",     desc:"MASSIVE underground expansion — extends caves from -64 all the way to -128! Adds 5 new cave biomes, legendary-tier mobs that spawn deep below, custom cave items and insane PvE challenges. Goes BENEATH bedrock!", note:"⚠️ May conflict with Terratonic — test on a new world first!" },
  { name:"Spelunkery",       emoji:"🧱", hot:false, version:"26.1 ✅", color:"#78716c", link:"https://modrinth.com/datapack/spelunkery",         desc:"Adds cave-specific features — crystal clusters, new ore veins, cave plants, glowing mushrooms and more natural cave decorations. Makes underground exploration so much more rewarding!" },
  { name:"Explorify",        emoji:"🧭", hot:false, version:"26.1 ✅", color:"#60a5fa", link:"https://modrinth.com/datapack/explorify",          desc:"30+ new underground structures and dungeons — ruined labs, flooded chambers, crystal grottos. Each has unique loot tables and mob spawners!" },
];

const NETHER = [
  { name:"Amplified Nether", emoji:"🌋", hot:true,  version:"26.1 ✅", color:"#f87171", link:"https://modrinth.com/datapack/amplified-nether", desc:"Doubles the Nether's height to 256 blocks! 3D biomes, massive mountains (from the original Nether Update trailer!), underground caves, and insane terrain variety. Pure immersion.", note:"⚠️ NOT compatible with Incendium — pick ONE only!" },
  { name:"Incendium",        emoji:"🔥", hot:true,  version:"26.1 ✅", color:"#fb923c", link:"https://modrinth.com/datapack/incendium",         desc:"Full Nether overhaul — 8 new biomes, 9+ structures including a GIANT piglin castle, new mobs, 25+ custom weapons! The Hovering Inferno, Forbidden Castle, Nether Reactor. Pure adventure.", note:"⚠️ NOT compatible with Amplified Nether — pick ONE only!" },
  { name:"Better Nether",    emoji:"🍄", hot:false, version:"26.1 ✅", color:"#f472b6", link:"https://modrinth.com/mod/better-nether",          desc:"Adds tons of new biomes, plants, mobs and blocks to the Nether. Runs as a server-side mod on Fabric. Works alongside Amplified Nether nicely!", note:"✅ Compatible with Amplified Nether!" },
  { name:"DnT Nether Fortress Overhaul", emoji:"🏯", hot:false, version:"26.1 ✅", color:"#f87171", link:"https://modrinth.com/datapack/dungeons-and-taverns-nether-fortress-overhaul", desc:"Completely rebuilds Nether Fortresses — overhauled bridges, blaze spawner towers, decorated hallways, new chest loot and way better layout. Standalone, no DnT needed!", note:"✅ Works without main Dungeons & Taverns pack!" },
  { name:"Immersive Structures II: Nether", emoji:"🏚️", hot:false, version:"26.1 ✅", color:"#fb923c", link:"https://modrinth.com/datapack/immersive-structures-ii", desc:"Scattered Nether structures — nether ruins, outposts, camps and shrines to discover deep inside the Nether. Makes every Nether trip feel like an adventure!" },
];

const END = [
  { name:"Nullscape",  emoji:"🌑", hot:true,  version:"26.1 ✅",   color:"#6366f1", link:"https://modrinth.com/datapack/nullscape",   desc:"Overhauls End terrain keeping it desolate and alien — boosted to 384 blocks tall, shattered islands, floating valleys, crystallized peaks, lava rivers. Still feels like true void terror.", note:"✅ Use with Stellarity × Nullscape compat pack!" },
  { name:"Stellarity", emoji:"⭐", hot:true,  version:"26.1.2 ✅", color:"#a78bfa", link:"https://modrinth.com/datapack/stellarity",  desc:"Extreme End fantasy overhaul — new biomes, structures, custom items, weapons, mobs and unique End mechanics. Nullscape compat pack included! Makes The End actually worth exploring.", note:"📦 Download the Stellarity × Nullscape compatibility zip to use both!" },
];

const STRUCTURES = [
  { dim:"🌍 Overworld", packs:[
    { name:"Dungeons and Taverns",    emoji:"⚔️", version:"26.1 ✅", color:"#fbbf24", link:"https://modrinth.com/datapack/dungeons-and-taverns",   desc:"The BIG one — bandit dungeons, taverns, jungle ruins, witch huts, swamp structures, stronghold overhaul AND it adds End Castles + Nether Skeleton Towers too! Also includes exclusive loot enchantments!" },
    { name:"Towns and Towers",         emoji:"🏙️", version:"26.1 ✅", color:"#fb923c", link:"https://modrinth.com/datapack/towns-and-towers",        desc:"Overhauls vanilla villages with 10+ new designs per biome, new pillager outposts and watchtowers. Every village fits its biome perfectly!" },
    { name:"CTOV (ChoiceTheorem's Villages)", emoji:"🏘️", version:"26.1 ✅", color:"#fbbf24", link:"https://modrinth.com/datapack/ct-overhaul-village", desc:"75+ new village variants across every biome. Plains, jungle, desert, ice — each village design fits the environment it spawns in!" },
    { name:"Structory",                emoji:"🗿", version:"26.1 ✅", color:"#a78bfa", link:"https://modrinth.com/datapack/structory",                desc:"Dozens of immersive overworld structures — ancient ruins, shrines, camps, wells and more scattered across every biome. Always something new to find!" },
    { name:"Repurposed Structures",    emoji:"🏚️", version:"26.1 ✅", color:"#34d399", link:"https://modrinth.com/datapack/repurposed-structures",   desc:"More variants of vanilla structures in biomes they don't normally appear in — jungle temples in mushroom islands, desert wells in badlands!" },
    { name:"Slime's Dungeons",         emoji:"🌐", version:"26.1 ✅", color:"#60a5fa", link:"https://modrinth.com/datapack/slimes-dungeons",          desc:"5 unique structures spanning ALL THREE dimensions — Sculk Citadel, Desert Pillars (Overworld), Nether portals (Nether), End walkways (End)!" },
  ]},
  { dim:"🔥 Nether", packs:[
    { name:"DnT Nether Fortress Overhaul", emoji:"🏯", version:"26.1 ✅", color:"#f87171", link:"https://modrinth.com/datapack/dungeons-and-taverns-nether-fortress-overhaul", desc:"Fully rebuilt Nether Fortresses with guaranteed blaze spawner towers, decorated hallways and new loot tables." },
    { name:"DnT Nether Structures (included in main DnT)", emoji:"🔥", version:"26.1 ✅", color:"#fb923c", link:"https://modrinth.com/datapack/dungeons-and-taverns", desc:"Main Dungeons & Taverns includes Nether Skeleton Towers, Piglin Donjons, Piglin Outstations and Nether Ports!" },
    { name:"Immersive Structures II: Nether", emoji:"🏚️", version:"26.1 ✅", color:"#f97316", link:"https://modrinth.com/datapack/immersive-structures-ii", desc:"Nether ruins, camps, shrines and outposts scattered throughout the Nether. Each has unique mob spawns and loot." },
  ]},
  { dim:"🌌 The End", packs:[
    { name:"DnT End Structures (included in main DnT)", emoji:"🏰", version:"26.1 ✅", color:"#a78bfa", link:"https://modrinth.com/datapack/dungeons-and-taverns", desc:"Main DnT includes End Castles (stronghold+endcity hybrid) with Elytra loot, End Taverns, and End Ship vaults with vault keys!" },
    { name:"Stellarity End Structures", emoji:"⭐", version:"26.1.2 ✅", color:"#6366f1", link:"https://modrinth.com/datapack/stellarity", desc:"Stellarity adds its own unique End structures — included with the main Stellarity datapack. Completely different from vanilla end cities!" },
    { name:"Slime's Dungeons End Walkways", emoji:"🌉", version:"26.1 ✅", color:"#a78bfa", link:"https://modrinth.com/datapack/slimes-dungeons", desc:"Complex webs of walkways, towers and rooms linking together End islands. Less loot than End Cities, less risk too!" },
  ]},
];

const WEATHER = [
  { name:"Nether Weather",     emoji:"🌋", version:"26.1 ✅", color:"#f87171", link:"https://modrinth.com/datapack/netherweather",   desc:"3 new Nether weather types! Lavafalls (set entities on fire), Storms (strong wind damage) and Heatblasts in Nether Wastes (makes blocks hot as magma). The Nether finally feels ALIVE and dangerous!", note:"⚠️ PaperMC needs allow-non-player-entities-on-scoreboards=true in paper-world-defaults.yml" },
  { name:"Improved Weather",   emoji:"⛈️", version:"26.1 ✅", color:"#38bdf8", link:"https://modrinth.com/datapack/improved-weather", desc:"Overhauls Overworld weather — snow layers grow taller during snowstorms, farmland freezes in snow, sandstorms in desert biomes, snow melts in clear weather. Weather actually matters now!", note:"⚠️ Needs allow-non-player-entities-on-scoreboards=true on Paper!" },
  { name:"Blizzard (Vanilla Tweaks)", emoji:"🌨️", version:"26.1 ✅", color:"#bae6fd", link:"https://vanillatweaks.net",              desc:"During thunderstorms in cold biomes it turns into a proper blizzard — snow piles up fast, visibility drops, freezing effects! Makes cold biomes actually feel cold and deadly." },
  { name:"Thunder Shriekers",  emoji:"⚡", version:"26.1 ✅", color:"#fbbf24", link:"https://vanillatweaks.net",                     desc:"Lightning strikes during thunderstorms now summon shriekers and sculk. Thunderstorms become genuinely terrifying — sculk might start spreading if you're outside!", note:"✅ From VanillaTweaks — optional spooky mechanic!" },
];

const ENCHANTS = [
  { name:"ExcellentEnchants",  emoji:"✨", version:"26.1 ✅", color:"#e879f9", link:"https://modrinth.com/plugin/excellentenchants",  type:"Plugin", hot:true, desc:"80+ vanilla-STYLE custom enchants seamlessly added — Wind Dash, Lifesteal, Auto-Smelt, Explosive Arrows and way more. Integrated into enchanting table and villager trades just like vanilla enchants. BEST choice for vanilla-feel servers!", features:["80+ Enchants","Anvil+Grindstone","Villager Trades","Mob Drops"] },
  { name:"CrazyEnchantments",  emoji:"📖", version:"26.1 ✅", color:"#c026d3", link:"https://modrinth.com/plugin/crazyenchantments",  type:"Plugin", hot:true, desc:"80+ custom enchants plus a full scroll system, enchant tiers (common→legendary), a Tinkerer to recycle books, GKit support and an enchant shop. More gamechanging and OP than ExcellentEnchants.", features:["80+ Enchants","Scroll System","Tinkerer","GKits"] },
  { name:"SuperEnchants",      emoji:"⚡", version:"26.1 ✅", color:"#e879f9", link:"https://modrinth.com/plugin/superenchants",      type:"Plugin", hot:false, desc:"103+ custom enchants through a fully YAML-driven system. Healthsteal, Bleed, AutoSmelt, Telekinesis and way more. Every enchant is its own config file — easy to customize or disable anything.", features:["103+ Enchants","YAML Config","Custom Triggers","Cooldowns"] },
  { name:"DnT Custom Enchants",emoji:"🗡️", version:"26.1 ✅", color:"#fbbf24", link:"https://modrinth.com/datapack/dungeons-and-taverns", type:"Datapack", hot:false, desc:"Dungeons & Taverns adds exclusive enchants found ONLY in its structures — Aerial Combatant, Ghastfire Arrows, Warden's Whisper, Photosynthesis and more! Renewable via librarian villagers in taverns.", features:["Structure Exclusive","Renewable via Villagers"] },
];

const MOBS = [
  { name:"Upgraded Mobs",      emoji:"⚔️", version:"26.1 ✅", color:"#f97316", link:"https://modrinth.com/datapack/upgraded-mobs",      hot:true,  desc:"Adds new attacks, mechanics and features to almost every mob! Zombies dash-bite, spiders web players, skeletons strafe better, all mobs see farther. Combat becomes genuinely challenging and exciting.", note:"Compatible with Incendium mobs!" },
  { name:"Better Vanilla Mobs",emoji:"🧬", version:"26.1 ✅", color:"#f97316", link:"https://modrinth.com/datapack/better-vanilla-mobs", hot:true,  desc:"Thousands of mob variations with random skills and stats — mobs can get speed, damage, knockback or health buffs. 3% chance of ALPHA mobs with ALL buffs. Named rarities shown above mob heads. Insane variety!", note:"⚠️ Breaks auto-farms — place a Totem of Weakness nearby to fix!" },
  { name:"Mob Tweaks",         emoji:"🔧", version:"26.1 ✅", color:"#f97316", link:"https://modrinth.com/datapack/mobtweaks",           hot:false, desc:"Baby mobs, jockey variants, adult phantoms, creepers drop TNT, spiders drop cobweb, ghasts drop fire charges — tons of small mob tweaks that make the whole game feel more alive and varied!", note:"✅ Compatible with most mob datapacks!" },
  { name:"Mob AI Tweaks",      emoji:"🧠", version:"26.1 ✅", color:"#dc2626", link:"https://modrinth.com/mod/mob-ai-tweaks",            hot:true,  desc:"Reworks mob AIs including bosses! Wither shoots wither skulls from crossbows, Warden has Whispering Edge attack, Breeze teaches Perfect Parry, Dragon has unique air combat phases. Truly scary bosses!", note:"Adds special boss fights and new Elytra combat with the Wither!" },
  { name:"Hostile Neural Networks",emoji:"🤖",version:"26.1 ✅",color:"#dc2626",link:"https://modrinth.com/datapack/improved-mobs",     hot:false, desc:"Mobs with higher-level gear use smarter tactics — sword mobs properly strafe, shield mobs defend and counter. Pillagers with ender pearls teleport behind you. Terrifying!" },
];

const BOSSES = [
  { name:"Warden With Loot",   emoji:"🏚️", version:"26.1 ✅", color:"#dc2626", link:"https://modrinth.com/datapack/warden-with-loot",    hot:true,  desc:"Finally — the Warden drops loot worthy of its power! 12+ new drops: Sculk Shrieker (10%), Echo Shard, Disc 5 Fragment, Silence/Warden Armor Trim, Swift Sneak book, 300 XP, random diamond/netherite ores and Ancient City-equivalent chest loot.", features:["12+ New Drops","Sculk Shrieker","Armor Trims","300 XP","Ancient City Loot"] },
  { name:"Warfre's Mob Drops", emoji:"💀", version:"26.1 ✅", color:"#dc2626", link:"https://modrinth.com/datapack/warfres-mob-drops",    hot:true,  desc:"OP reworked loot for Warden, Wither, Elder Guardian, Ravager, Shulker, Witch and more! Adds Decapitation enchant, new mob heads, unique drops per boss. Also adds custom enchants as boss drops!", features:["Warden+Wither+Dragon","Custom Enchant Drops","Mob Heads","Balanced Loot"] },
  { name:"OP Mob Boss Drops",  emoji:"👑", version:"26.1 ✅", color:"#f87171", link:"https://modrinth.com/datapack/mobs-drop-random+op-items", hot:false, desc:"Every mob drops OP chaotic loot! Passive mobs drop iron/emeralds. Hostile mobs drop random enchanted diamond gear. Mini-bosses drop themed loot. Bosses — Warden, Dragon, Wither — drop LEGENDARY easter egg items you have to discover!", features:["All Mobs","Enchanted Diamond Drops","Legendary Boss Drops","Easter Eggs"] },
  { name:"Dragon Drops",       emoji:"🐉", version:"26.1 ✅", color:"#a78bfa", link:"https://vanillatweaks.net",                          hot:false, desc:"Ender Dragon now drops Dragon Scales you can craft into powerful Dragon Scale Armor — one of the most satisfying end-game rewards! Also drops a Dragon Head guaranteed.", features:["Dragon Scales","Craftable Armor","Dragon Head Drop"] },
  { name:"Wither Skeleton Skull",emoji:"💀",version:"26.1 ✅", color:"#1c1917", link:"https://vanillatweaks.net",                         hot:false, desc:"Wither Skeletons always drop their skull with the Decapitation enchant from VanillaTweaks. No more grinding 100+ kills for three skulls just to fight the Wither!", features:["Skull Guarantee","Decapitation Enchant"] },
  { name:"Stronger Ender Dragon",emoji:"🐲",version:"26.1 ✅", color:"#a78bfa", link:"https://modrinth.com/datapack/stronger-ender-dragon",hot:true, desc:"The Ender Dragon gets a massive buff — more HP, new attack phases, charges faster, more fireballs. Actually requires teamwork to beat! Combined with OP drops this is a proper endgame boss fight.", features:["More HP","New Attacks","New Phases","Harder Fight"] },
  { name:"Stronger Wither",    emoji:"💥", version:"26.1 ✅", color:"#dc2626", link:"https://modrinth.com/datapack/stronger-wither",      hot:true,  desc:"The Wither becomes absolutely terrifying — more health, wither skulls that track players, charge attacks, explosion barrages. You NEED full armor and a team to beat it now.", features:["More HP","Tracking Skulls","Charge Attack","Team Fight"] },
];

const VANILLAPLUS = [
  { name:"Vanilla+",           emoji:"⚔️", version:"26.1 ✅", color:"#fb923c", link:"https://modrinth.com/datapack/vanilla-plus-data-pack",       hot:true,  desc:"200+ craftable items — 9 armor sets (Lapis, Emerald, Amethyst, Quartz, Resin...), new tools, dyeable Elytras, dyeable books, custom food, Amulets (passive Resistance/Regen in offhand). Feels like real Minecraft DLC!", note:"⚠️ Requires the Vanilla+ Resource Pack!", features:["200+ Items","9 Armor Sets","Dyeable Elytra","Amulets","Custom Food"] },
  { name:"Vanilla++",          emoji:"🏛️", version:"26.1 ✅", color:"#fbbf24", link:"https://modrinth.com/datapack/vanilla-plus-plus-data-pack",   hot:true,  desc:"Expansion for Vanilla+! New structures (Aqua Box, Sky Box with vault loot), exclusive enchantments, elemental paintings (Earth/Fire/Wind/Water), C418's 'Dog' music disc and armor trim materials!", note:"⚠️ Requires Vanilla+ to be installed first!", features:["New Structures","C418 Music Discs","Paintings","Enchantments"] },
  { name:"Vanilla Plus++",     emoji:"🔧", version:"26.1 ✅", color:"#34d399", link:"https://modrinth.com/datapack/vanilla-plus++",                hot:false, desc:"Separate QoL expansion — copper armor, boss special drops, new crafting recipes, summon villagers with banners, Heart of the Sea gives underwater freedom. No resource pack needed!", note:"✅ No resource pack needed!", features:["Copper Armor","Boss Drops","Villager Banners"] },
  { name:"Vanilla Refresh",    emoji:"🔄", version:"26.1 ✅", color:"#60a5fa", link:"https://modrinth.com/datapack/vanilla-refresh",                hot:false, desc:"30+ QoL improvements — sit anywhere by crouching, day counter (milestone celebrations every 100 days!), Wither drops head, piglin armor trims, animated Jukeboxes + Enchanting Tables, level-up animations!", features:["Sit Anywhere","Day Counter","Block Animations","Boss Head Drops"] },
  { name:"Armored Elytra",     emoji:"🦋", version:"26.1 ✅", color:"#a78bfa", link:"https://vanillatweaks.net",                                    hot:false, desc:"Combine Elytra + any Chestplate in the smithing table for Armored Elytra — fly AND have chest armor at the same time. Game-changing for end-game SMP players!", features:["Flight + Armor"] },
  { name:"Double Shulker Shells",emoji:"🟪",version:"26.1 ✅",color:"#a78bfa", link:"https://vanillatweaks.net",                                    hot:false, desc:"Shulkers always drop 2 shells instead of sometimes 1. Makes shulker boxes so much easier to collect and craft for everyone on the server!", features:["Always 2 drops"] },
  { name:"More Mob Heads",     emoji:"💀", version:"26.1 ✅", color:"#f87171", link:"https://vanillatweaks.net",                                    hot:false, desc:"Every mob has a small chance to drop their head on death — 100+ collectible mob heads for decoration, trading or building themed areas. Great SMP collector goal!", features:["100+ Mob Heads"] },
  { name:"Silence Mobs",       emoji:"🔇", version:"26.1 ✅", color:"#475569", link:"https://vanillatweaks.net",                                    hot:false, desc:"Name any mob 'Silence Me' with a name tag and it becomes completely silent. Absolute lifesaver for noisy mob farms — no more ear-destroying ambient cow or squid sounds!", features:["Silent Farms","Name Tag Activated"] },
];

const QOL = [
  { name:"Vanilla Tweaks Bundle", emoji:"🛠️", version:"26.1 ✅", color:"#34d399", link:"https://vanillatweaks.net/picker/datapacks/",    desc:"50+ tweaks to pick from at vanillatweaks.net — fast leaf decay, anti-enderman grief, coordinates HUD, AFK display, track stats, back to blocks, and way more. Pick exactly what you want!", features:["50+ tweaks","Pick & choose"] },
  { name:"Multiplayer Sleep",  emoji:"🛏️", version:"26.1 ✅", color:"#818cf8", link:"https://modrinth.com/datapack/serversleep",          desc:"Skip the night if just 1 player (or a configurable %) sleeps. No more waiting on everyone to get to bed at the same time — huge SMP quality of life!", features:["1 Player Skip","Configurable %"] },
  { name:"Graves",             emoji:"⚰️", version:"26.1 ✅", color:"#64748b", link:"https://modrinth.com/datapack/graves",               desc:"A grave spawns at your death location holding ALL items and XP! No more losing diamond gear to lava, the void or items despawning while you run back.", features:["Save Items","Save XP"] },
  { name:"Spawn Animations",   emoji:"👻", version:"26.1 ✅", color:"#f472b6", link:"https://modrinth.com/datapack/spawn-animations",     desc:"Hostile mobs dig out of the ground or appear in a magical poof when spawning! Jump scares in caves, tons of atmosphere and immersion. So much spookier!", features:["Creepy Spawns","Jump Scares"] },
  { name:"Vein Miner",         emoji:"⛏️", version:"26.1 ✅", color:"#fbbf24", link:"https://modrinth.com/datapack/veinminer",            desc:"Sneak + mine one ore to break the entire vein at once. Works with all ores and ancient debris. Huge time saver — essential for every SMP!", features:["Sneak to Activate","All Ores"] },
  { name:"Tree Chopper",       emoji:"🪓", version:"26.1 ✅", color:"#34d399", link:"https://modrinth.com/datapack/tree-chopping",        desc:"Chop one log and the WHOLE tree falls down and collects instantly. Works with all tree types. Huge for building and farming wood efficiently!", features:["Whole Tree","All Types"] },
  { name:"BlazeAndCave Advancements",emoji:"🏆",version:"26.1 ✅",color:"#fb923c",link:"https://modrinth.com/datapack/blazeandcaves-advancements-pack", desc:"900+ new achievements and challenges! Visit every biome, eat every food, kill every mob — gives every SMP player long-term goals and friendly competition!", features:["900+ Advancements","Competitive"] },
  { name:"Anti Creeper Grief", emoji:"💣", version:"26.1 ✅", color:"#4ade80", link:"https://vanillatweaks.net",                          desc:"Creepers still damage players but can't destroy blocks. No more coming home to a giant hole in your base! Great for beginner-friendly SMPs.", features:["No Block Damage","Player Damage Kept"] },
];

const INSTALL_STEPS = [
  { step:"1", icon:"⬇️", color:"#4ade80", title:"Download Paper 26.1.2",       desc:"Head to papermc.io/downloads and grab the latest Paper build for version 26.1. This is your server .jar file." },
  { step:"2", icon:"⚙️", color:"#60a5fa", title:"Set Up Server Folder",        desc:"Create a folder, drop the Paper .jar inside, run it once to generate files. Open eula.txt and change eula=false to eula=true, then restart." },
  { step:"3", icon:"🔧", color:"#38bdf8", title:"Configure Paper for Datapacks",desc:"Open config/paper-world-defaults.yml and set allow-non-player-entities-on-scoreboards: true — required by weather datapacks!" },
  { step:"4", icon:"🔌", color:"#fbbf24", title:"Install Plugins",              desc:"Drop all plugin .jar files into your /plugins folder and start the server. Plugins auto-configure with default settings. Configure each one after!" },
  { step:"5", icon:"📦", color:"#f472b6", title:"Install Datapacks",            desc:"⚠️ MUST do BEFORE world generates! Put all datapack .zip files into /world/datapacks/ then run /reload." },
  { step:"6", icon:"🎨", color:"#a78bfa", title:"Vanilla+ Resource Pack",       desc:"If you use Vanilla+ datapack, upload the Vanilla+ Resource Pack as your server resource pack. Players get it auto-prompted on join." },
  { step:"7", icon:"📋", color:"#fb923c", title:"Use Correct Load Order",       desc:"Follow the load order below — wrong order can completely break biome generation!" },
  { step:"8", icon:"✅", color:"#34d399", title:"Test Everything First!",       desc:"Make a test world in Creative, fly around to check terrain, run /locate for structures, test each plugin command. BACKUP before going live!" },
];

const LOAD_ORDER = [
  ["1","Terratonic","#a78bfa","MUST load above Terralith!"],
  ["2","Terralith","#60a5fa","Biome overhaul"],
  ["3","Nullscape","#6366f1","End terrain"],
  ["4","Stellarity","#a78bfa","End content"],
  ["5","Incendium OR Amplified Nether","#f87171","Pick ONE only!"],
  ["6","Infinity Cave","#a8a29e","Cave expansion"],
  ["7","Towns & Towers / CTOV","#fbbf24","Village overhauls"],
  ["8","Dungeons & Taverns","#fb923c","Main structure pack"],
  ["9","Structory / Repurposed Structures","#34d399","Extra structures"],
  ["10","Vanilla+ then Vanilla++","#fb923c","Content packs in order"],
  ["11","Stronger Wither + Dragon","#dc2626","Boss buff packs"],
  ["12","Warden With Loot / Boss Drops","#dc2626","Loot packs"],
  ["13","Mob Tweaks / Upgraded Mobs","#f97316","Mob packs"],
  ["14","Improved/Nether Weather","#38bdf8","Weather packs"],
  ["15","Vanilla Tweaks / QoL packs","#4ade80","Install last"],
];

const ORES = [
  { name:"Ore Plus x4", emoji:"💎", hot:true, version:"26.1 ✅", color:"#facc15", link:"https://modrinth.com/datapack/ore_plus", desc:"Quadruples the spawn rate of every vanilla ore — diamond, emerald, gold, iron, copper, lapis, redstone, ancient debris. Best edition for SMPs where you want faster progression without being ultra-OP. Must install before world generates!", features:["4× All Ores","All Vanilla Ores","Fresh Worlds Only"], note:"💡 x2 = slightly more. x4 = 4× (SMP sweet spot). Ultra = maximum ore possible!" },
  { name:"Ore Plus x2", emoji:"⛏️", hot:false, version:"26.1 ✅", color:"#a3a3a3", link:"https://modrinth.com/datapack/ore_plus", desc:"Doubles the spawn rate of every vanilla ore. Subtle and balanced — great if you want a tiny resource boost without changing the feel of survival. Good for harder SMPs.", features:["2× All Ores","Balanced","Vanilla-Feel"] },
  { name:"Ore Plus Ultra", emoji:"🌟", hot:false, version:"26.1 ✅", color:"#fb923c", link:"https://modrinth.com/datapack/ore_plus_ultra", desc:"Maximum possible ore generation — every cave wall glitters. Best for OP or build-focused SMPs where you want unlimited resources. Separate download from the main Ore Plus project!", features:["Maximum Ores","Separate Project"], note:"⚠️ Very OP — resources become basically unlimited. Separate Modrinth project!" },
  { name:"OpOres (Bonus!)", emoji:"👑", hot:false, version:"26.1 ✅", color:"#f87171", link:"https://modrinth.com/datapack/opores", desc:"Mining any ore gives INSANE random loot — enchanted netherite gear, golden apples, rare items! Each ore has its own custom loot table. Stack with Ore Plus for max chaos!", features:["Ore = Loot Chest","Rare Drops","Per-Ore Tables"], note:"✅ Can stack with Ore Plus x4 for extra rewards!" },
];

const TOOLTRIMS = [
  { name:"Tool Trims", emoji:"🔨", hot:true, version:"26.1.2 ✅", color:"#c084fc", link:"https://modrinth.com/datapack/tool-trims", desc:"The original — apply armor trims to ALL tools and weapons via a custom Toolsmithing Table! Swords, pickaxes, axes, shovels, hoes, bows, crossbows. Nearly 2000 combinations. v3.0 adds Spear trims and vanilla Smithing Table support!", features:["~2000 Combos","All Tools+Weapons","Custom Table","Needs Resource Pack"], note:"⚠️ Requires the Tool Trims Resource Pack for trims to display on clients!" },
  { name:"STK's Tool Trims", emoji:"⚒️", hot:true, version:"26.1 ✅", color:"#a78bfa", link:"https://modrinth.com/datapack/stks-tool-trims", desc:"Lightweight and elegant — uses the VANILLA Smithing Table, no custom table needed! Stateless, compatible with everything. All trim templates work on swords, pickaxes, axes, shovels, hoes, bows, crossbows. Recommended for plugin-heavy servers!", features:["Vanilla Smithing Table","All Templates","Stateless","Super Compatible"], note:"✅ Best tool trims option for plugin-heavy Paper servers!" },
  { name:"Trimmable Tools", emoji:"🛡️", hot:false, version:"26.1 ✅", color:"#818cf8", link:"https://modrinth.com/datapack/trimmable-tools", desc:"Each of the 18 smithing templates gives a UNIQUE pattern on tools, not just the armor pattern. 5400 total combinations — most variety of any tool trim pack!", features:["5400 Combos","18 Unique Patterns","Max Variety"] },
  { name:"Elytra Armor Trims", emoji:"🦋", hot:false, version:"26.1.2 ✅", color:"#c084fc", link:"https://modrinth.com/datapack/ks-elytra-trims", desc:"Apply armor trims to your Elytra in the smithing table! All 18 trim templates work. Pairs perfectly with the Armored Elytra datapack — fly with trimmed armored wings!", features:["Elytra Trims","All 18 Templates"], note:"✅ Updated for 26.1.2 — very fresh!" },
  { name:"Tool Trims Alternative (Plugin)", emoji:"🔧", hot:false, version:"26.1 ✅", color:"#facc15", link:"https://modrinth.com/plugin/tooltrims", desc:"Plugin version of Tool Trims — vanilla Smithing Table, no custom table. Templates duplicated in crafting table. Single command /function tooltrims:give_templates. Best Paper-native option!", features:["Plugin Not Datapack","Vanilla Table","Geyser Bedrock Support"], note:"✅ Best option if you prefer a plugin over a datapack!" },
];

const ANTICHEAT = [
  { name:"Grim Anticheat", emoji:"🔒", hot:true, version:"26.1.2 ✅", color:"#22d3ee", link:"https://hangar.papermc.io/GrimAnticheat/GrimAnticheat", desc:"The #1 FREE open-source anticheat for modern Paper servers. Simulates exact player physics server-side to catch ANY impossible movement — fly, speed, kill-aura, reach, scaffold, auto-click, no-knockback and 30+ more. Fully supports Paper, Folia, and 26.1.2! Bedrock (Geyser) players are auto-exempt.", features:["Free & Open Source","Physics Simulation","30+ Cheat Types","Paper+Folia","Bedrock Exempt"], note:"✅ BEST free anticheat — #1 recommendation for all SMPs!" },
  { name:"Vulcan Anti-Cheat", emoji:"⚡", hot:true, version:"26.1 ✅", color:"#f87171", link:"https://www.spigotmc.org/resources/vulcan-anti-cheat-advanced-cheat-detection-1-8-1-21.83626/", desc:"Premium paid anticheat with packet-level precision. Detects 30+ cheat types including closet cheaters (subtle hacks). Lag-safe with very low false-flag rate. Many servers run Grim + Vulcan TOGETHER for maximum protection!", features:["Premium Paid","Packet-Level","30+ Cheats","Low False Flags","PvP Friendly"], note:"💡 Best combo: Grim (free) + Vulcan (paid) running together!" },
  { name:"NoCheatPlus (Updated)", emoji:"🛡️", hot:false, version:"26.1 ✅", color:"#22d3ee", link:"https://github.com/Updated-NoCheatPlus/NoCheatPlus", desc:"The classic anticheat updated for modern versions. Enforces vanilla mechanics and prevents fly, speed, combat, nuker, inventory and chat spam hacks. Extremely stable and battle-tested over many years.", features:["Free","Classic & Stable","Chat Spam Protection","Vanilla Enforcement"], note:"💡 Add ProtocolLib alongside it for full fight check coverage!" },
  { name:"LiteBans", emoji:"⚖️", hot:false, version:"26.1 ✅", color:"#fbbf24", link:"https://www.spigotmc.org/resources/litebans.3715/", desc:"Not an anticheat — but the BEST ban management plugin to pair with one! When Grim flags a cheater, LiteBans lets you /ban, /mute, /warn, /kick with durations, reasons, IP bans and full punishment history in a database.", features:["Ban Management","IP Bans","Punishment History","Database"], note:"✅ Pair with Grim for a complete anti-cheat system!" },
];

// ── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [tab, setTab] = useState("plugins");
  const [hov, setHov] = useState(null);

  return (
    <div style={{ minHeight:"100vh", background:"#07070f", fontFamily:"'Courier New',monospace", color:"#e2e8f0", position:"relative" }}>
      {/* grid */}
      <div style={{ position:"fixed",inset:0,zIndex:0,pointerEvents:"none",
        backgroundImage:"linear-gradient(rgba(74,222,128,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(74,222,128,0.022) 1px,transparent 1px)",
        backgroundSize:"32px 32px" }} />
      <div style={{ position:"fixed",top:-200,left:-200,width:600,height:600,pointerEvents:"none",zIndex:0,
        background:"radial-gradient(circle,rgba(74,222,128,0.055) 0%,transparent 70%)" }} />
      <div style={{ position:"fixed",bottom:-200,right:-200,width:600,height:600,pointerEvents:"none",zIndex:0,
        background:"radial-gradient(circle,rgba(167,139,250,0.05) 0%,transparent 70%)" }} />

      <div style={{ position:"relative",zIndex:1,maxWidth:960,margin:"0 auto",padding:"20px 14px" }}>

        {/* HEADER */}
        <div style={{ textAlign:"center",marginBottom:22,padding:"24px 18px",border:"2px solid rgba(74,222,128,0.22)",background:"rgba(7,7,15,0.92)",position:"relative",boxShadow:"0 0 50px rgba(74,222,128,0.05)" }}>
          {[[-4,-4,null,null],[null,-4,-4,null],[null,null,-4,-4],[-4,null,null,-4]].map(([t,l,b,r],i)=>(
            <div key={i} style={{ position:"absolute",top:t??undefined,left:l??undefined,bottom:b??undefined,right:r??undefined,width:10,height:10,background:"#4ade80" }} />
          ))}
          <div style={{ fontSize:42,marginBottom:6 }}>⛏️</div>
          <h1 style={{ margin:"0 0 5px",fontSize:"clamp(17px,4.5vw,28px)",color:"#4ade80",fontWeight:900,letterSpacing:"0.06em",textShadow:"0 0 22px rgba(74,222,128,0.4)" }}>
            ULTIMATE SMP MEGA GUIDE
          </h1>
          <div style={{ display:"inline-block",background:"rgba(74,222,128,0.09)",border:"1px solid rgba(74,222,128,0.32)",borderRadius:4,padding:"3px 11px",fontSize:10,color:"#4ade80",letterSpacing:"0.12em",marginBottom:8 }}>
            PAPER / FOLIA · VERSION 26.1.2
          </div>
          <p style={{ margin:0,color:"#475569",fontSize:12 }}>Weather · Caves · Enchants · Mob Tweaks · Boss Drops · All-Dimension Structures</p>
        </div>

        {/* STATS */}
        <div style={{ display:"flex",flexWrap:"wrap",gap:6,marginBottom:16,justifyContent:"center" }}>
          {[["🔌","20 Plugins"],["🌍","5 Overworld"],["🕳️","3 Cave Packs"],["🔥","5 Nether"],["🌌","2 End"],["🏰","All 3 Dims"],["⛈️","4 Weather"],["✨","4 Enchant"],["🧟","5 Mob Tweaks"],["💀","6 Boss Drops"],["⚔️","8 Vanilla+"],["🛠️","8 QoL"],["💎","4 Ore+"],["🔨","5 Tool Trims"],["🔒","4 Anti-Cheat"]].map(([e,l])=>(
            <div key={l} style={{ background:"rgba(255,255,255,0.035)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:4,padding:"4px 10px",fontSize:11,color:"#64748b" }}>{e} {l}</div>
          ))}
        </div>

        {/* TABS */}
        <div style={{ display:"flex",flexWrap:"wrap",gap:5,marginBottom:18 }}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              padding:"6px 11px",background:tab===t.id?t.color:"rgba(255,255,255,0.03)",
              color:tab===t.id?"#07070f":t.color,border:`2px solid ${tab===t.id?t.color:"rgba(255,255,255,0.08)"}`,
              borderRadius:4,cursor:"pointer",fontFamily:"inherit",fontSize:11,fontWeight:700,letterSpacing:"0.04em",
              transition:"all 0.12s",boxShadow:tab===t.id?`0 0 12px ${t.color}44`:"none",
            }}>{t.label}</button>
          ))}
        </div>

        {/* ── CONTENT ── */}
        {tab==="plugins"     && <PluginList    items={PLUGINS}     hov={hov} setHov={setHov} />}
        {tab==="overworld"   && <DimList       items={OVERWORLD}   hov={hov} setHov={setHov} title="🌍 Overworld Datapacks" color="#60a5fa" sub="Must install BEFORE world generates!" info="💡 Best combo: Terratonic + Terralith (95+ biomes + epic terrain)." infoColor="#60a5fa" />}
        {tab==="caves"       && <DimList       items={CAVES}       hov={hov} setHov={setHov} title="🕳️ Cave Datapacks"      color="#a8a29e" sub="Explore far beneath the surface!" info="💡 Infinity Cave goes BELOW bedrock to -128! It adds its own mob AI and loot system." infoColor="#a8a29e" />}
        {tab==="nether"      && <DimList       items={NETHER}      hov={hov} setHov={setHov} title="🔥 Nether Datapacks"    color="#f87171" sub="Make the Nether worth exploring!" info="⚠️ Amplified Nether and Incendium are NOT compatible — pick ONE!" infoColor="#f87171" showNote />}
        {tab==="end"         && <DimList       items={END}         hov={hov} setHov={setHov} title="🌌 End Datapacks"       color="#a78bfa" sub="Transform The End completely!" info="✅ Use the Stellarity × Nullscape compat pack to run both together!" infoColor="#a78bfa" showNote />}
        {tab==="structures"  && <StructureList items={STRUCTURES}  hov={hov} setHov={setHov} />}
        {tab==="weather"     && <WeatherList   items={WEATHER}     hov={hov} setHov={setHov} />}
        {tab==="enchants"    && <EnchantList   items={ENCHANTS}    hov={hov} setHov={setHov} />}
        {tab==="mobs"        && <MobList       items={MOBS}        hov={hov} setHov={setHov} />}
        {tab==="bosses"      && <BossList      items={BOSSES}      hov={hov} setHov={setHov} />}
        {tab==="vanillaplus" && <VPList        items={VANILLAPLUS} hov={hov} setHov={setHov} />}
        {tab==="qol"         && <QoLList       items={QOL}         hov={hov} setHov={setHov} />}
        {tab==="ores"        && <OreList        items={ORES}        hov={hov} setHov={setHov} />}
        {tab==="tooltrims"   && <TrimList       items={TOOLTRIMS}   hov={hov} setHov={setHov} />}
        {tab==="anticheat"   && <ACList         items={ANTICHEAT}   hov={hov} setHov={setHov} />}
        {tab==="install"     && <InstallTab    steps={INSTALL_STEPS} order={LOAD_ORDER} />}

        <div style={{ marginTop:24,textAlign:"center",color:"#1e293b",fontSize:10,letterSpacing:"0.06em" }}>
          PAPER 26.1.2 ULTIMATE SMP GUIDE · HAPPY MINING! ⛏️
        </div>
      </div>
    </div>
  );
}

// ── SHARED COMPONENTS ────────────────────────────────────────────────────────

function Hdr({ icon, title, sub, color }) {
  return (
    <div style={{ marginBottom:12 }}>
      <h2 style={{ margin:"0 0 2px",fontSize:18,color,display:"flex",alignItems:"center",gap:7,textShadow:`0 0 16px ${color}33` }}>{icon} {title}</h2>
      <p style={{ margin:0,color:"#475569",fontSize:11 }}>{sub}</p>
      <div style={{ height:2,background:`linear-gradient(90deg,${color}55,transparent)`,marginTop:8 }} />
    </div>
  );
}

function IBox({ color, text }) {
  return <div style={{ background:`${color}09`,border:`1px solid ${color}28`,borderRadius:5,padding:"9px 13px",marginBottom:12,fontSize:11,color,lineHeight:"1.6" }}>{text}</div>;
}

function Tag({ label, hot }) {
  return <span style={{ background:hot?"rgba(248,113,113,0.13)":"rgba(255,255,255,0.06)", border:hot?"1px solid rgba(248,113,113,0.35)":"1px solid rgba(255,255,255,0.09)", color:hot?"#f87171":"#94a3b8", borderRadius:3, padding:"1px 5px", fontSize:9, fontWeight:700 }}>{hot?"🔥 HOT":label}</span>;
}

function VerTag({ v }) {
  return <span style={{ background:"rgba(74,222,128,0.09)",border:"1px solid rgba(74,222,128,0.26)",color:"#4ade80",borderRadius:3,padding:"1px 5px",fontSize:9 }}>{v}</span>;
}

function GetBtn({ link, color }) {
  return <a href={link} target="_blank" rel="noreferrer" style={{ flexShrink:0,background:`${color}14`,border:`1px solid ${color}38`,color,borderRadius:4,padding:"4px 9px",fontSize:10,textDecoration:"none",fontWeight:700,letterSpacing:"0.04em",whiteSpace:"nowrap" }}>↗ GET</a>;
}

function Card({ id, hov, setHov, color, children, style={} }) {
  const h = hov===id;
  return (
    <div onMouseEnter={()=>setHov(id)} onMouseLeave={()=>setHov(null)} style={{ background:h?"rgba(255,255,255,0.04)":"rgba(255,255,255,0.015)", border:`1px solid ${h?color+"44":"rgba(255,255,255,0.07)"}`, borderRadius:6, padding:"12px 13px", transition:"all 0.12s", cursor:"default", boxShadow:h?`0 0 14px ${color}14`:"none", ...style }}>
      {children}
    </div>
  );
}

function FeatTags({ features, color }) {
  if (!features?.length) return null;
  return <div style={{ display:"flex",flexWrap:"wrap",gap:4,marginTop:5 }}>{features.map(f=><span key={f} style={{ background:`${color}10`,border:`1px solid ${color}26`,color,borderRadius:3,padding:"1px 6px",fontSize:9 }}>{f}</span>)}</div>;
}

// ── SECTION RENDERERS ────────────────────────────────────────────────────────

function PluginList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="🔌" title="Plugins" sub={`${items.length} plugins for Paper 26.1.2`} color="#4ade80" />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`pl${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",alignItems:"flex-start",gap:10 }}>
              <span style={{ fontSize:21,width:37,height:37,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",background:`${p.color}10`,borderRadius:4 }}>{p.emoji}</span>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  {p.tags.map(t=><Tag key={t} label={t} hot={t==="Must Have"} />)}
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                {p.tip && <div style={{ color:"#fbbf24",fontSize:10 }}>💡 {p.tip}</div>}
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function DimList({ items, hov, setHov, title, color, sub, info, infoColor, showNote }) {
  const [icon,...rest] = title.split(" ");
  return (
    <div>
      <Hdr icon={icon} title={rest.join(" ")} sub={sub} color={color} />
      {info && <IBox color={infoColor} text={info} />}
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`dm${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:24,flexShrink:0 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  {p.hot && <Tag hot />}
                  <VerTag v={p.version} />
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                {showNote && p.note && <div style={{ color:"#fbbf24",fontSize:10 }}>{p.note}</div>}
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function StructureList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="🏰" title="Structures — All 3 Dimensions!" sub="Dungeons & Taverns covers Overworld + Nether + End in one pack!" color="#fbbf24" />
      <IBox color="#fbbf24" text="💡 Pro tip: Dungeons & Taverns is the best all-in-one structure pack — it generates structures in ALL THREE dimensions!" />
      {items.map((section,si)=>(
        <div key={si} style={{ marginBottom:20 }}>
          <div style={{ fontSize:14,fontWeight:700,color:"#e2e8f0",marginBottom:8,padding:"6px 10px",background:"rgba(255,255,255,0.04)",borderRadius:5,border:"1px solid rgba(255,255,255,0.08)" }}>{section.dim}</div>
          <div style={{ display:"grid",gap:8 }}>
            {section.packs.map((p,i)=>(
              <Card key={i} id={`st${si}-${i}`} hov={hov} setHov={setHov} color={p.color}>
                <div style={{ display:"flex",gap:9,alignItems:"flex-start" }}>
                  <span style={{ fontSize:20,flexShrink:0 }}>{p.emoji}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:2 }}>
                      <strong style={{ color:p.color,fontSize:12 }}>{p.name}</strong>
                      <VerTag v={p.version} />
                    </div>
                    <p style={{ margin:0,color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                  </div>
                  <GetBtn link={p.link} color={p.color} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function WeatherList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="⛈️" title="Weather Datapacks" sub="Weather for every dimension!" color="#38bdf8" />
      <IBox color="#38bdf8" text="⚠️ PAPER REQUIRED SETTING: In config/paper-world-defaults.yml set allow-non-player-entities-on-scoreboards: true — otherwise weather datapacks won't work on Paper servers!" />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`wt${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:26,flexShrink:0 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  <VerTag v={p.version} />
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                {p.note && <div style={{ color:"#fbbf24",fontSize:10 }}>{p.note}</div>}
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function EnchantList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="✨" title="Enchantment Plugins & Datapacks" sub="Tons of new enchants for your SMP!" color="#e879f9" />
      <IBox color="#e879f9" text="💡 Best combo: ExcellentEnchants (vanilla-feel) + CrazyEnchantments (OP scrolls). Both can run together!" />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`en${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:22,width:37,height:37,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",background:`${p.color}10`,borderRadius:4 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  {p.hot && <Tag hot />}
                  <VerTag v={p.version} />
                  <span style={{ background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",color:"#94a3b8",borderRadius:3,padding:"1px 5px",fontSize:9 }}>{p.type}</span>
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                <FeatTags features={p.features} color={p.color} />
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function MobList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="🧟" title="Mob Tweaks" sub="Make combat actually scary and fun!" color="#f97316" />
      <IBox color="#f97316" text="⚠️ Better Vanilla Mobs breaks auto-farms — use the Totem of Weakness (craftable in-game) near any farm to fix it!" />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`mb${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:24,flexShrink:0 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  {p.hot && <Tag hot />}
                  <VerTag v={p.version} />
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                {p.note && <div style={{ color:"#fbbf24",fontSize:10 }}>{p.note}</div>}
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function BossList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="💀" title="Boss Drops — OP Loot!" sub="Warden, Dragon, Wither finally drop worthy loot!" color="#dc2626" />
      <IBox color="#dc2626" text="💡 Stack Warden With Loot + Warfre's Mob Drops + Stronger Wither/Dragon for the ultimate boss experience — hard to kill AND insane to loot!" />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`bs${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:22,width:37,height:37,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",background:`${p.color}12`,borderRadius:4 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  {p.hot && <Tag hot />}
                  <VerTag v={p.version} />
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                <FeatTags features={p.features} color={p.color} />
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function VPList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="⚔️" title="Vanilla+ Datapacks" sub="New content that feels like real Minecraft DLC!" color="#fb923c" />
      <IBox color="#fb923c" text="🎮 Install order: Vanilla+ first → Vanilla++ second. Both need the Vanilla+ Resource Pack uploaded as your server resource pack!" />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`vp${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:22,width:37,height:37,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",background:`${p.color}10`,borderRadius:4 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  {p.hot && <Tag hot />}
                  <VerTag v={p.version} />
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                {p.note && <div style={{ color:"#fbbf24",fontSize:10,marginBottom:3 }}>{p.note}</div>}
                <FeatTags features={p.features} color={p.color} />
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function QoLList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="🛠️" title="QoL Datapacks" sub="Small tweaks, huge quality of life!" color="#34d399" />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`qo${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:22,flexShrink:0 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  <VerTag v={p.version} />
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                <FeatTags features={p.features} color={p.color} />
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function OreList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="💎" title="Ore Plus Datapacks" sub="More ores — choose your edition!" color="#facc15" />
      <IBox color="#facc15" text="⚠️ Ore Plus MUST be installed before generating your world — it only affects NEW chunks! x4 is the sweet spot for most SMPs." />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`or${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:24,flexShrink:0 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  {p.hot && <Tag hot />}
                  <VerTag v={p.version} />
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                <FeatTags features={p.features} color={p.color} />
                {p.note && <div style={{ color:"#fbbf24",fontSize:10,marginTop:4 }}>{p.note}</div>}
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function TrimList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="🔨" title="Tool Trims" sub="Make your tools look as cool as your armor!" color="#c084fc" />
      <IBox color="#c084fc" text="💡 Best picks: STK's Tool Trims (easiest, vanilla table) or Tool Trims datapack (most combos, ~2000!). Both need the matching resource pack for trims to show visually!" />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`tt${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:22,width:37,height:37,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",background:`${p.color}10`,borderRadius:4 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  {p.hot && <Tag hot />}
                  <VerTag v={p.version} />
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                <FeatTags features={p.features} color={p.color} />
                {p.note && <div style={{ color:"#fbbf24",fontSize:10,marginTop:4 }}>{p.note}</div>}
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ACList({ items, hov, setHov }) {
  return (
    <div>
      <Hdr icon="🔒" title="Anti-Cheat Plugins" sub="Keep your SMP fair and hack-free!" color="#22d3ee" />
      <IBox color="#22d3ee" text="🏆 Recommended setup: Grim Anticheat (free, install first) + LiteBans (ban management). Add Vulcan if you have budget for premium. Together they catch almost every cheater!" />
      <div style={{ display:"grid",gap:9 }}>
        {items.map((p,i)=>(
          <Card key={i} id={`ac${i}`} hov={hov} setHov={setHov} color={p.color}>
            <div style={{ display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:22,width:37,height:37,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",background:`${p.color}10`,borderRadius:4 }}>{p.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginBottom:3 }}>
                  <strong style={{ color:p.color,fontSize:13 }}>{p.name}</strong>
                  {p.hot && <Tag hot />}
                  <VerTag v={p.version} />
                </div>
                <p style={{ margin:"0 0 4px",color:"#94a3b8",fontSize:11,lineHeight:"1.65" }}>{p.desc}</p>
                <FeatTags features={p.features} color={p.color} />
                {p.note && <div style={{ color:"#fbbf24",fontSize:10,marginTop:4 }}>{p.note}</div>}
              </div>
              <GetBtn link={p.link} color={p.color} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function InstallTab({ steps, order }) {
  return (
    <div>
      <Hdr icon="📦" title="How to Install" sub="Step-by-step guide — follow this order!" color="#94a3b8" />
      <div style={{ display:"grid",gap:9,marginBottom:18 }}>
        {steps.map((s,i)=>(
          <div key={i} style={{ display:"flex",gap:12,alignItems:"flex-start",background:"rgba(255,255,255,0.02)",border:`1px solid ${s.color}1e`,borderRadius:5,padding:12 }}>
            <div style={{ width:40,height:40,flexShrink:0,background:`${s.color}14`,border:`2px solid ${s.color}40`,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18 }}>{s.icon}</div>
            <div>
              <div style={{ display:"flex",alignItems:"center",gap:7,marginBottom:3 }}>
                <span style={{ background:s.color,color:"#07070f",borderRadius:3,padding:"1px 7px",fontSize:9,fontWeight:900,letterSpacing:"0.1em" }}>STEP {s.step}</span>
                <strong style={{ color:s.color,fontSize:12 }}>{s.title}</strong>
              </div>
              <p style={{ margin:0,color:"#94a3b8",fontSize:11,lineHeight:"1.7" }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div style={{ background:"rgba(167,139,250,0.055)",border:"1px solid rgba(167,139,250,0.22)",borderRadius:6,padding:14 }}>
        <div style={{ color:"#a78bfa",fontWeight:700,marginBottom:10,fontSize:13 }}>📋 Full Datapack Load Order (top = loads first):</div>
        {order.map(([n,name,color,note])=>(
          <div key={n} style={{ display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
            <span style={{ width:22,height:22,background:`${color}18`,border:`1px solid ${color}40`,borderRadius:3,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color,fontWeight:900,flexShrink:0 }}>{n}</span>
            <span style={{ color:"#e2e8f0",fontSize:11,flex:1 }}>{name}</span>
            <span style={{ color:"#334155",fontSize:10 }}>{note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
