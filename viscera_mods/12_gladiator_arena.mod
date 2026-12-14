{
 "name": "Gladiator Arena",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83c\udfdb\ufe0f",
 "color": "#6a4a2a",
 "description": "A sand colosseum in the south-west corner with gladiators, a lion-hearted champion and an announcer. Press O to start a round.",
 "statics": [
  {
   "pos": [
    -39.0,
    0,
    -48.0
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -39.99,
    0,
    -43.03
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -42.81,
    0,
    -38.81
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -47.03,
    0,
    -35.99
   ],
   "size": [
    5.4,
    3.2,
    0.8
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -56.97,
    0,
    -35.99
   ],
   "size": [
    5.4,
    3.2,
    0.8
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -61.19,
    0,
    -38.81
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -64.01,
    0,
    -43.03
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -65.0,
    0,
    -48.0
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -64.01,
    0,
    -52.97
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -61.19,
    0,
    -57.19
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -56.97,
    0,
    -60.01
   ],
   "size": [
    5.4,
    3.2,
    0.8
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -52.0,
    0,
    -61.0
   ],
   "size": [
    5.4,
    3.2,
    0.8
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -47.03,
    0,
    -60.01
   ],
   "size": [
    5.4,
    3.2,
    0.8
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -42.81,
    0,
    -57.19
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -39.99,
    0,
    -52.97
   ],
   "size": [
    0.8,
    3.2,
    5.4
   ],
   "color": "#c8b89a",
   "texture": "wall"
  },
  {
   "pos": [
    -52,
    0,
    -48
   ],
   "size": [
    24,
    0.05,
    24
   ],
   "color": "#c8a87a",
   "texture": "concrete",
   "collide": false
  }
 ],
 "items": [
  {
   "id": "gl_trident",
   "name": "Retiarius Trident",
   "type": "melee",
   "cat": "Arena",
   "mass": 2.5,
   "model": [
    {
     "s": "cylz",
     "d": [
      0.016,
      0.016,
      1.6
     ],
     "p": [
      0,
      0,
      -0.55
     ],
     "c": "#6a4a2a",
     "m": 0,
     "ro": 0.6
    },
    {
     "s": "box",
     "d": [
      0.16,
      0.02,
      0.02
     ],
     "p": [
      0,
      0,
      -1.33
     ],
     "c": "#b8a060",
     "m": 1,
     "ro": 0.3
    },
    {
     "s": "conez",
     "d": [
      0.012,
      0.2
     ],
     "p": [
      -0.07,
      0,
      -1.43
     ],
     "c": "#b8a060",
     "m": 1,
     "ro": 0.3
    },
    {
     "s": "conez",
     "d": [
      0.012,
      0.2
     ],
     "p": [
      0,
      0,
      -1.43
     ],
     "c": "#b8a060",
     "m": 1,
     "ro": 0.3
    },
    {
     "s": "conez",
     "d": [
      0.012,
      0.2
     ],
     "p": [
      0.07,
      0,
      -1.43
     ],
     "c": "#b8a060",
     "m": 1,
     "ro": 0.3
    }
   ],
   "melee": {
    "dmg": 62,
    "sharp": true,
    "a": [
     0,
     0,
     -1.3
    ],
    "b": [
     0,
     0,
     -1.55
    ]
   }
  },
  {
   "id": "gl_shieldbash",
   "name": "Scutum Shield",
   "type": "melee",
   "cat": "Arena",
   "mass": 6,
   "model": [
    {
     "s": "box",
     "d": [
      0.6,
      0.9,
      0.05
     ],
     "p": [
      0,
      0,
      -0.1
     ],
     "c": "#8a1a1a",
     "m": 0.1,
     "ro": 0.6
    },
    {
     "s": "sph",
     "d": [
      0.07
     ],
     "p": [
      0,
      0,
      -0.13
     ],
     "c": "#b8a060",
     "m": 1,
     "ro": 0.3
    }
   ],
   "melee": {
    "dmg": 30,
    "sharp": false,
    "heavy": true,
    "a": [
     -0.3,
     0,
     -0.12
    ],
    "b": [
     0.3,
     0,
     -0.12
    ]
   }
  }
 ],
 "npcs": [
  {
   "id": "gl_murmillo",
   "name": "Murmillo",
   "cat": "Arena",
   "npc": {
    "skin": "#c68863",
    "shirt": "#c68863",
    "pants": "#8a1a1a",
    "sleeves": "short",
    "hat": "helmet",
    "hatColor": "#b8a060",
    "armor": 0.3,
    "team": "hostile",
    "hp": 180,
    "speed": 1.9,
    "weapon": "melee_sword_0"
   }
  },
  {
   "id": "gl_retiarius",
   "name": "Retiarius",
   "cat": "Arena",
   "npc": {
    "skin": "#a86a45",
    "shirt": "#a86a45",
    "pants": "#e8d8b0",
    "sleeves": "short",
    "hat": "hair",
    "hair": "#111",
    "team": "hostile",
    "hp": 140,
    "speed": 2.3,
    "weapon": "gl_trident"
   }
  },
  {
   "id": "gl_champion",
   "name": "Champion of Capua",
   "cat": "Arena",
   "npc": {
    "skin": "#e0ac89",
    "shirt": "#e0ac89",
    "pants": "#1a1a1a",
    "sleeves": "short",
    "vest": "#b8a060",
    "hat": "helmet",
    "hatColor": "#d4a73a",
    "armor": 0.5,
    "team": "hostile",
    "hp": 500,
    "speed": 2.0,
    "scale": 1.2,
    "weapon": "melee_sword_2"
   }
  }
 ],
 "script": "\nconst C=[-52,-48]; let round=0, alive=[];\napi.keybind('KeyO',()=>{ round++; alive=[]; const n=Math.min(2+round,8); for(let i=0;i<n;i++){ const a=i/n*6.28; alive.push(api.spawnNPC(i===n-1&&round%3===0?'gl_champion':api.pick(['gl_murmillo','gl_retiarius']),[C[0]+Math.cos(a)*7,0,C[1]+Math.sin(a)*7])); } api.toast('ROUND '+round+' \u2014 FIGHT!'); api.sound('scream',null,.3); });\napi.onKill(npc=>{ if(!alive.includes(npc)) return; alive=alive.filter(n=>n&&n.alive); if(alive.length===0) api.toast('ROUND '+round+' CLEARED! Press O for the next round'); });\napi.toast('Gladiator Arena built in the south-west \u2014 press O to start');\n"
}