# VISCERA — VR Sandbox (Cloud Studios)

A physics sandbox for desktop and Meta Quest (WebXR) in a single HTML file: 555 built-in items, ragdoll NPCs with dismemberment, a real-time volumetric sky, and a `.mod` loader with 20 premade mods (689 items with all mods on).

## Run it
* **GitHub Pages:** upload `index.html` (and the `mods/` folder if you want people to be able to download the mods). Open the page in the **Meta Quest Browser**, then press **Enter VR**.
* **Desktop:** open `index.html` in Chrome or Edge and press **Play**. You need an internet connection because three.js loads from jsDelivr.
* The 20 premade mods are already built into `index.html`. You can turn them on and off in **Mods**. The `.mod` files in `mods/` are the same mods as separate files, so you can see how they're written and share them.

## Multiplayer (Firebase)
* Open **Multiplayer** on the main menu (or in the pause menu), type your name, and press **Create room**. Your friends type the 5-letter code and press **Join**. Up to 8 players, and VR and desktop players can play together.
* The host's computer runs the NPCs and physics, and everyone sees the same NPCs, ragdolls, dismemberment and props. Anyone can spawn things, shoot, cut, punch, grab ragdolls, pick up and throw items, and use the tools. Enemy NPCs attack every player.
* **On Quest:** on the 2D page, **Create room & enter VR** and **Join in VR** put you straight into VR. Inside VR, open the spawn menu (Y) and go to the **🌐 Multiplayer** tab to create a room or type a code on the keypad.
* Joining players automatically load the host's mods. If the host leaves, another player takes over as host and the world keeps going.
* Rooms use the same Firebase project as your other games (`riftwood-14a68`), under `riftwood/visc_<code>` (the same folder Riftwood, Scewer and Heatline use).

## Controls
| Desktop | |
|---|---|
| WASD / Shift / Space | move / sprint / jump |
| Left mouse | fire, swing, use (hold for automatic weapons and the chainsaw) |
| Right mouse | aim down sights (sniper rifles get a scope) |
| E | pick up an item / grab a ragdoll |
| Q / G | throw / drop |
| R | reload |
| T | arm an explosive |
| Tab | spawn menu (search, categories, clear tools) |
| 1–6 / wheel | inventory slots |
| N | spawn the last NPC you spawned |
| X / Z | delete what you're aiming at / undo the last spawn |
| C | slow motion |
| F | fists (holster weapon) — left mouse punches |
| V | noclip |

| Quest | |
|---|---|
| Left stick | move (click to sprint) |
| Right stick | snap or smooth turn |
| Grip | grab items or ragdoll limbs, or point at a far item to pull it to you |
| Release grip while swinging | throw (speed comes from your real hand speed) |
| Trigger | fire / use / inject |
| A / X | reload / arm |
| Y | spawn menu (point at it and pull the trigger) |
| B | slow motion |
| Empty hand | punch by swinging it into someone |
| Right stick click | delete the object you're pointing at |
| Left wrist | shows health, ammo and messages |

Melee in VR uses real swing speed: a faster swing does more damage, and sharp blades can cut off limbs.

## Content (555 items)
* 240 guns in 10 families: pistols, revolvers, SMGs, assault rifles, battle rifles, shotguns, auto-shotguns, sniper rifles, LMGs and classic guns, each in 4 finishes. Also 8 rocket and grenade launchers.
* 120 melee weapons: 20 types (katana, chainsaw, sledgehammer, scythe…) in 6 materials.
* 27 explosives: frag, impact, cluster, pipe bomb, dynamite, C4, landmine, explosive barrel and propane tank, each in 3 tiers.
* 90 props, including crates, drums, cones, tires and furniture. Melons and pumpkins splatter; bottles shatter.
* 56 NPCs: civilians, office and construction workers, soldiers, mercenaries, thugs, police, zombies, scientists, crash-test/gel/armored dummies and brutes.
* 14 tools: remover, freeze, force push, ragdoll, shrink, grow and bleed rays, plus 7 syringes (heal, revive, adrenaline, zombify, volatile, berserk, pacify).

## Gore system
Gore level can be set to Off, Low, Realistic or Extreme.
* Hits are checked per body part. Headshots do ×4 damage.
* Bullet hits spray entry and exit blood. Wound decals stick to the body, and bodies bleed over time.
* Limbs can be cut off at the shoulder, elbow, hip, knee or neck, leaving visible stumps and bone and arterial spurts that pulse with the heartbeat.
* Heads can explode, and explosions throw flesh and bone gibs.
* Blood pools grow under bodies, and splatter decals land on floors and walls.
* NPCs rarely die instantly: shot legs make them limp, heavy wounds knock them down, and they struggle back up (sometimes falling again) and limp on until they bleed out. Headshots and huge damage still kill instantly.
* Every kill plays a real scream and a flesh-impact sound.

## The 20 premade mods
| # | Mod | What it adds |
|---|---|---|
| 1 | **Zombie Apocalypse** (`01_zombie_apocalypse.mod`) | 6 undead types, dusk sky. **J** = horde wave, **K** = endless waves |
| 2 | **Medieval Arsenal** (`02_medieval_arsenal.mod`) | 12 weapons (zweihänder, halberd, flail, dane axe…) + knights & barbarians |
| 3 | **Sci-Fi Lasers** (`03_scifi_lasers.mod`) | 7 beam guns, 4 energy swords, androids |
| 4 | **Moon Gravity** (`04_moon_gravity.mod`) | 1.62 m/s² gravity. **L** cycles Moon / Zero-G / Earth |
| 5 | **Alien Invasion** (`05_alien_invasion.mod`) | Green-blooded aliens, blasters, a UFO circling overhead. **J** drops aliens |
| 6 | **Explosives Expansion** (`06_explosives_expansion.mod`) | Mini-nuke (with mushroom cloud), claymore, satchel, sticky, napalm cluster, fireworks launcher |
| 7 | **Midnight** (`07_midnight.mod`) | Night sky, street lamps, road flares/glowsticks/lanterns that cast real light |
| 8 | **Bullet Time** (`08_bullet_time.mod`) | Auto slow-mo kill cams on headshots/dismemberments. **B** = 8% speed |
| 9 | **Military Squad** (`09_military_squad.mod`) | Medics (heal allies), snipers, heavies, insurgents. **U** allied squad, **I** enemy fireteam |
| 10 | **Minigun Madness** (`10_minigun_madness.mod`) | 5 rotary guns up to 4800 rpm |
| 11 | **Kitchen Chaos** (`11_kitchen_chaos.mod`) | Pans, chef's knives, fridges, splattering food, angry chefs |
| 12 | **Gladiator Arena** (`12_gladiator_arena.mod`) | Builds a sand colosseum in the south-west. **O** starts the next round |
| 13 | **Wild West** (`13_wild_west.mod`) | Revolvers, Winchester, coach gun, TNT, sheriffs/outlaws, golden-hour sky. **P** = high-noon duel |
| 14 | **Ninja Clan** (`14_ninja_clan.mod`) | Katanas, throwable shuriken & kunai that stick in targets, smoke bombs, ninjas |
| 15 | **Melon Playground** (`15_melon_playground.mod`) | 10 splattering fruits + Melon Launcher |
| 16 | **Giants & Tinies** (`16_giants_and_tinies.mod`) | 3 m giants, tiny people. **[** shrink / **]** grow what you aim at |
| 17 | **Robot Uprising** (`17_robot_uprising.mod`) | Oil-bleeding robots that spark, EMP grenades, scrap cannon |
| 18 | **Shooting Range Pro** (`18_shooting_range_pro.mod`) | Self-resetting dummies, score, **K** = 60-second challenge |
| 19 | **Thunderstorm** (`19_thunderstorm.mod`) | Rain, thunder, lightning that can strike NPCs |
| 20 | **Gravity Gun** (`20_gravity_gun.mod`) | Pull props/ragdolls from 20 m, carry, and blast them |

## Making mods with Claude
Open **Mods → Copy Claude mod prompt** in the game (the same prompt is below). Paste it into Claude, add your idea at the end, and save the reply as `something.mod`. Then drag the file onto the game window, or use the Mods panel. **Download template** gives you a working example.

Mods are JSON. They can add items, NPCs, map pieces and spawns, change gravity and the sky, and include a `script` (JavaScript) that uses the mod API for anything else. Scripts run inside the game, so only load scripted mods you trust.

```
Write a mod for my VR sandbox game VISCERA. Output ONLY the contents of a .mod file (JSON). Format:
{ "name", "author", "version", "description", "icon": "emoji", "color": "#hex",
  "items": [ItemDef], "npcs": [NpcDef], "settings": {"gravity": -9.81, "timeScale": 1, "bloodColor": "#hex", "sky": {"time": 0-24, "cover": 0-1, "storm": 0-1, "tint": "#hex", "fog": 1}},
  "statics": [{"pos":[x,y,z],"size":[w,h,d],"color":"#hex","texture":"concrete|wall|wood|metal|grass|camo","material":"metal|wood|concrete"}],
  "spawns": [{"id":"itemOrNpcId","pos":[x,y,z],"yaw":0}],
  "script": "JavaScript string, runs once with (api, THREE)" }
ItemDef: {"id" unique, "name", "type": "gun|melee|explosive|prop|tool", "cat": category name, "mass": kg,
  "model": [parts] where part = {"s": "box|cyl|cylz|cylx|sph|ell|cone|conez|tor|cap|dod|oct|wedge", "d": dims, "p": [x,y,z], "r": [rx,ry,rz] radians, "c": "#color", "m": metalness 0-1, "ro": roughness 0-1, "e": "#emissive", "ei": emissiveIntensity, "t": "camo|wood|metal|cloth|concrete", "o": opacity}
   dims: box [w,h,d]; cyl/cylz/cylx [rTop,rBottom,length,(segments)] along Y/Z/X; sph [r]; ell [rx,ry,rz]; cone/conez [r,h]; tor [R,tube,(seg),(arc)]; cap [r,len]; wedge (blade along -Z) [width,thickness,length]
   Conventions: the hand grips the origin; guns/blades point down -Z (forward). Sizes in meters.
  "gun": {"dmg", "rpm", "auto": bool, "mag", "spread", "pellets", "recoil", "pen" (pierce count), "zoom", "sever": bool, "knock", "sound": "pistol|revolver|smg|rifle|shotgun|sniper|lmg|suppressed|laser|rocket|pop", "laser": "#beamColor", "proj": "rocket|grenade", "power", "muzzle": [x,y,z], "adsY": sight height}
  "melee": {"dmg", "sharp": bool, "heavy": bool, "saw": bool, "a": [x,y,z], "b": [x,y,z] (blade segment)}
  "expl": {"mode": "timer|impact|c4|prox|shot", "fuse", "power", "radius", "cluster": n}
  "prop": {"mat": "wood|metal|plastic|rubber|glass|melon|bouncy|concrete", "bouncy": 0-1, "splat": "#color", "glass": bool}
  "onUse": "JS string run when trigger pressed, gets ctx {item, hand, api, pressed}", "useHold": bool (repeat while held), "onUseOnly": bool }
NpcDef: {"id", "name", "cat", "npc": {"skin","shirt","pants","hair","hat": "hair|cap|beanie|helmet|hardhat|none","hatColor","sleeves": "short|long", "team": "civ|hostile|ally|zombie|none", "hp", "speed", "scale", "weapon": itemId, "blood": "#hex", "armor": 0-1, "vest": "#hex", "mask", "glasses", "coat", "camo", "zombie", "robot", "dummy"}}
Built-in item ids you can reuse: pistol_0_0..pistol_5_3, rifle_0_0..rifle_5_3, smg_*, shotgun_*, sniper_*, lmg_*, melee_katana_0, melee_sledge_0, expl_0_1 (frag), expl_7_1 (barrel).
api: registerItem(def), spawn(id, [x,y,z]), npcs(), props(), onUpdate(fn(dt)), onHit(fn(info)), onKill(fn(npc)), onSpawn(fn(obj)), onFire(fn(info)), setGravity(g), setTimeScale(t), setSky({...}), setBloodColor(c), explode(pos,power,radius), bleed(pos,dir,amount,color), gib(pos), sparks(pos,n,color), smoke(pos,size,color), tracer(a,b,color,width,life), addStatic(pos,size,color,opts), addObject(THREE.Object3D), addLight(color,intensity,[x,y,z],dist), keybind(code, fn), toast(msg), sound(name,pos,vol), head(), aim(), held(), shake(a), V3(x,y,z), rand(a,b). NPC objects: .p[] joint positions, .alive, .team, .hp, .goRagdoll(sec), .die(), .setScale(k), .impulse(i, vec), .root. The map is about 148 x 148 m centered on 0,0 (player spawns at 0,0,36).
My mod idea: 
```
