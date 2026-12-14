{
 "name": "Explosives Expansion",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83d\udca3",
 "color": "#5a1a0a",
 "description": "Mini-nuke, claymore, satchel charge, sticky grenade, napalm cluster, fireworks launcher and more.",
 "items": [
  {
   "id": "ex_nuke",
   "name": "Tactical Mini-Nuke",
   "type": "explosive",
   "cat": "Big Booms",
   "mass": 15,
   "model": [
    {
     "s": "cap",
     "d": [
      0.18,
      0.5
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#d8c81a",
     "m": 0.5,
     "ro": 0.4,
     "r": [
      1.5707963267948966,
      0,
      0
     ]
    },
    {
     "s": "cone",
     "d": [
      0.2,
      0.25,
      4
     ],
     "p": [
      0,
      0,
      0.45
     ],
     "c": "#333",
     "m": 0.5,
     "ro": 0.4,
     "r": [
      1.5707963267948966,
      0,
      0
     ]
    },
    {
     "s": "box",
     "d": [
      0.12,
      0.12,
      0.005
     ],
     "p": [
      0,
      0.17,
      0
     ],
     "c": "#111",
     "m": 0,
     "ro": 0.5
    }
   ],
   "expl": {
    "mode": "c4",
    "fuse": 10,
    "power": 6,
    "radius": 30
   }
  },
  {
   "id": "ex_claymore",
   "name": "Claymore Mine",
   "type": "explosive",
   "cat": "Big Booms",
   "mass": 1.5,
   "model": [
    {
     "s": "box",
     "d": [
      0.22,
      0.12,
      0.04
     ],
     "p": [
      0,
      0.08,
      0
     ],
     "c": "#4b5233",
     "m": 0.2,
     "ro": 0.7
    },
    {
     "s": "cyl",
     "d": [
      0.004,
      0.004,
      0.08
     ],
     "p": [
      -0.08,
      0,
      0
     ],
     "c": "#333",
     "m": 0,
     "ro": 0.6
    },
    {
     "s": "cyl",
     "d": [
      0.004,
      0.004,
      0.08
     ],
     "p": [
      0.08,
      0,
      0
     ],
     "c": "#333",
     "m": 0,
     "ro": 0.6
    }
   ],
   "expl": {
    "mode": "prox",
    "power": 1.6,
    "radius": 7
   }
  },
  {
   "id": "ex_satchel",
   "name": "Satchel Charge",
   "type": "explosive",
   "cat": "Big Booms",
   "mass": 5,
   "model": [
    {
     "s": "box",
     "d": [
      0.3,
      0.2,
      0.12
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#6a5a3a",
     "m": 0,
     "ro": 0.9,
     "t": "cloth"
    },
    {
     "s": "tor",
     "d": [
      0.1,
      0.01,
      6,
      12,
      3.141592653589793
     ],
     "p": [
      0,
      0.1,
      0
     ],
     "c": "#3a2a1a",
     "m": 0,
     "ro": 0.9
    }
   ],
   "expl": {
    "mode": "c4",
    "fuse": 6,
    "power": 2.6,
    "radius": 10
   }
  },
  {
   "id": "ex_sticky",
   "name": "Impact Sticky",
   "type": "explosive",
   "cat": "Big Booms",
   "mass": 0.5,
   "model": [
    {
     "s": "sph",
     "d": [
      0.045
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#2a6aff",
     "m": 0.1,
     "ro": 0.2,
     "e": "#1a3aaa",
     "ei": 1
    }
   ],
   "expl": {
    "mode": "impact",
    "power": 1.2,
    "radius": 5
   }
  },
  {
   "id": "ex_napalm",
   "name": "Napalm Cluster",
   "type": "explosive",
   "cat": "Big Booms",
   "mass": 1,
   "model": [
    {
     "s": "cyl",
     "d": [
      0.05,
      0.05,
      0.16
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#8a3a10",
     "m": 0.3,
     "ro": 0.5
    },
    {
     "s": "cyl",
     "d": [
      0.02,
      0.02,
      0.03
     ],
     "p": [
      0,
      0.1,
      0
     ],
     "c": "#777",
     "m": 0.8,
     "ro": 0.3
    }
   ],
   "expl": {
    "mode": "timer",
    "fuse": 3,
    "power": 1,
    "radius": 5,
    "cluster": 8
   }
  },
  {
   "id": "ex_fueltank",
   "name": "Fuel Tanker Drum",
   "type": "explosive",
   "cat": "Big Booms",
   "mass": 60,
   "model": [
    {
     "s": "cylx",
     "d": [
      0.5,
      0.5,
      1.6,
      24
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#e8e8e8",
     "m": 0.6,
     "ro": 0.3
    },
    {
     "s": "box",
     "d": [
      0.5,
      0.3,
      0.01
     ],
     "p": [
      0,
      0,
      0.5
     ],
     "c": "#ff6a1a",
     "m": 0,
     "ro": 0.6
    }
   ],
   "expl": {
    "mode": "shot",
    "power": 3,
    "radius": 13
   }
  },
  {
   "id": "ex_gascan",
   "name": "Gas Canister",
   "type": "explosive",
   "cat": "Big Booms",
   "mass": 4,
   "model": [
    {
     "s": "box",
     "d": [
      0.22,
      0.3,
      0.12
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#c8161a",
     "m": 0.3,
     "ro": 0.4
    },
    {
     "s": "cyl",
     "d": [
      0.02,
      0.025,
      0.06
     ],
     "p": [
      0.07,
      0.17,
      0
     ],
     "c": "#111",
     "m": 0.3,
     "ro": 0.5
    }
   ],
   "expl": {
    "mode": "shot",
    "power": 1.1,
    "radius": 5
   }
  },
  {
   "id": "ex_firework",
   "name": "Firework Launcher",
   "type": "gun",
   "cat": "Big Booms",
   "mass": 3,
   "model": [
    {
     "s": "cylz",
     "d": [
      0.06,
      0.06,
      0.8
     ],
     "p": [
      0,
      0.08,
      -0.2
     ],
     "c": "#e83a8a",
     "m": 0.2,
     "ro": 0.5
    },
    {
     "s": "cylz",
     "d": [
      0.065,
      0.065,
      0.05
     ],
     "p": [
      0,
      0.08,
      -0.55
     ],
     "c": "#ffd21a",
     "m": 0.3,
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
      0.05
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
    "dmg": 0,
    "rpm": 120,
    "mag": 6,
    "proj": "rocket",
    "power": 0.8,
    "sound": "rocket",
    "muzzle": [
     0,
     0.08,
     -0.62
    ],
    "adsY": 0.16,
    "recoil": 1
   }
  },
  {
   "id": "ex_dynbundle",
   "name": "Dynamite Bundle",
   "type": "explosive",
   "cat": "Big Booms",
   "mass": 2,
   "model": [
    {
     "s": "cyl",
     "d": [
      0.02,
      0.02,
      0.22
     ],
     "p": [
      -0.042,
      0,
      -0.021
     ],
     "c": "#b01a1a",
     "m": 0,
     "ro": 0.7
    },
    {
     "s": "cyl",
     "d": [
      0.02,
      0.02,
      0.22
     ],
     "p": [
      -0.042,
      0,
      0.021
     ],
     "c": "#b01a1a",
     "m": 0,
     "ro": 0.7
    },
    {
     "s": "cyl",
     "d": [
      0.02,
      0.02,
      0.22
     ],
     "p": [
      0.0,
      0,
      -0.021
     ],
     "c": "#b01a1a",
     "m": 0,
     "ro": 0.7
    },
    {
     "s": "cyl",
     "d": [
      0.02,
      0.02,
      0.22
     ],
     "p": [
      0.0,
      0,
      0.021
     ],
     "c": "#b01a1a",
     "m": 0,
     "ro": 0.7
    },
    {
     "s": "cyl",
     "d": [
      0.02,
      0.02,
      0.22
     ],
     "p": [
      0.042,
      0,
      -0.021
     ],
     "c": "#b01a1a",
     "m": 0,
     "ro": 0.7
    },
    {
     "s": "cyl",
     "d": [
      0.02,
      0.02,
      0.22
     ],
     "p": [
      0.042,
      0,
      0.021
     ],
     "c": "#b01a1a",
     "m": 0,
     "ro": 0.7
    },
    {
     "s": "box",
     "d": [
      0.15,
      0.03,
      0.09
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#222",
     "m": 0,
     "ro": 0.9
    }
   ],
   "expl": {
    "mode": "timer",
    "fuse": 5,
    "power": 2.4,
    "radius": 9
   }
  }
 ],
 "script": "\n// mushroom cloud for big explosions\napi.onHit(info=>{ if(info.type!=='explosion'||info.power<4) return; const p=info.pos; api.setSky({flash:2}); api.shake(1.5);\n for(let i=0;i<40;i++){ setTimeout(()=>{ const h=i*0.6; api.smoke(api.V3(p.x+api.rand(-2,2)*(1+h*.05),p.y+h,p.z+api.rand(-2,2)*(1+h*.05)),api.rand(4,7),i>30?'#8a7a6a':'#5a4a3a'); },i*60); }\n for(let i=0;i<24;i++){ const a=i/24*6.283; setTimeout(()=>api.smoke(api.V3(p.x+Math.cos(a)*14,p.y+22,p.z+Math.sin(a)*14),9,'#7a6a5a'),2400+i*20); }\n});\n"
}