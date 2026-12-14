{
 "name": "Robot Uprising",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83e\udd16",
 "color": "#2a3a4a",
 "description": "Killer robots that leak black oil and spark when shot, EMP grenades, and a scrap cannon.",
 "items": [
  {
   "id": "ru_emp",
   "name": "EMP Grenade",
   "type": "explosive",
   "cat": "Robots",
   "mass": 0.6,
   "model": [
    {
     "s": "cyl",
     "d": [
      0.04,
      0.04,
      0.1
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#2a5a9a",
     "m": 0.7,
     "ro": 0.3
    },
    {
     "s": "tor",
     "d": [
      0.042,
      0.006,
      6,
      16
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#5af",
     "m": 0,
     "ro": 0.2,
     "e": "#3a8aff",
     "ei": 3,
     "r": [
      1.5707963267948966,
      0,
      0
     ]
    }
   ],
   "expl": {
    "mode": "timer",
    "fuse": 2.5,
    "power": 0.4,
    "radius": 6
   }
  },
  {
   "id": "ru_scrap",
   "name": "Scrap Cannon",
   "type": "gun",
   "cat": "Robots",
   "mass": 5,
   "model": [
    {
     "s": "cylz",
     "d": [
      0.07,
      0.08,
      0.6
     ],
     "p": [
      0,
      0.1,
      -0.25
     ],
     "c": "#5a4a3a",
     "m": 0.7,
     "ro": 0.6
    },
    {
     "s": "box",
     "d": [
      0.12,
      0.12,
      0.2
     ],
     "p": [
      0,
      0.08,
      0.05
     ],
     "c": "#3a3a3a",
     "m": 0.8,
     "ro": 0.5
    },
    {
     "s": "box",
     "d": [
      0.04,
      0.1,
      0.05
     ],
     "p": [
      0,
      -0.01,
      0.06
     ],
     "c": "#111",
     "m": 0.1,
     "ro": 0.8,
     "r": [
      0.3,
      0,
      0
     ]
    }
   ],
   "gun": {
    "dmg": 35,
    "pellets": 6,
    "rpm": 100,
    "mag": 10,
    "spread": 0.05,
    "recoil": 1.6,
    "sound": "shotgun",
    "muzzle": [
     0,
     0.1,
     -0.56
    ],
    "adsY": 0.2,
    "knock": 2,
    "sever": true
   }
  },
  {
   "id": "ru_core",
   "name": "Power Core",
   "type": "explosive",
   "cat": "Robots",
   "mass": 10,
   "model": [
    {
     "s": "cyl",
     "d": [
      0.15,
      0.15,
      0.4,
      16
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#333",
     "m": 0.8,
     "ro": 0.3
    },
    {
     "s": "cyl",
     "d": [
      0.12,
      0.12,
      0.42,
      16
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#3aaaff",
     "m": 0,
     "ro": 0.1,
     "e": "#3a8aff",
     "ei": 4,
     "o": 0.7
    }
   ],
   "expl": {
    "mode": "shot",
    "power": 2,
    "radius": 8
   }
  }
 ],
 "npcs": [
  {
   "id": "ru_terminator",
   "name": "Endoskeleton T-9",
   "cat": "Robots",
   "npc": {
    "skin": "#b8bcc2",
    "shirt": "#8a9096",
    "pants": "#6a7076",
    "hat": "none",
    "robot": true,
    "team": "hostile",
    "hp": 400,
    "speed": 1.4,
    "weapon": "lmg_0_0",
    "blood": "#111111",
    "armor": 0.5
   }
  },
  {
   "id": "ru_drone",
   "name": "Assault Drone",
   "cat": "Robots",
   "npc": {
    "skin": "#3a3a3a",
    "shirt": "#e8761a",
    "pants": "#3a3a3a",
    "hat": "none",
    "robot": true,
    "team": "hostile",
    "hp": 180,
    "speed": 2.2,
    "weapon": "smg_2_0",
    "blood": "#111111"
   }
  },
  {
   "id": "ru_heavy",
   "name": "Siege Mech",
   "cat": "Robots",
   "npc": {
    "skin": "#4a5a3a",
    "shirt": "#4a5a3a",
    "pants": "#3a4a2a",
    "hat": "none",
    "robot": true,
    "team": "hostile",
    "hp": 1200,
    "speed": 0.9,
    "scale": 1.7,
    "weapon": "ru_scrap",
    "blood": "#111111",
    "armor": 0.6
   }
  },
  {
   "id": "ru_helper",
   "name": "Helper Bot",
   "cat": "Robots",
   "npc": {
    "skin": "#f0f0f0",
    "shirt": "#3a8aff",
    "pants": "#f0f0f0",
    "hat": "none",
    "robot": true,
    "team": "ally",
    "hp": 200,
    "speed": 1.6,
    "weapon": "pistol_1_0",
    "blood": "#111111"
   }
  }
 ],
 "script": "\napi.onHit(info=>{ if(info.type==='explosion' && Math.abs(info.power-0.4)<0.01){ for(const n of api.npcs()){ if(n.cfg.robot && n.root.distanceTo(info.pos)<7){ n.goRagdoll(6); n.hp-=150; if(n.hp<=0) n.die(); api.sparks(n.p[0],30,'#7ab8ff'); } } api.setSky({flash:.6}); } });\napi.onUpdate(dt=>{ for(const n of api.npcs()){ if(n.cfg.robot && !n.alive && Math.random()<dt*2) api.sparks(n.p[1],4,'#ffd060'); } });\n"
}