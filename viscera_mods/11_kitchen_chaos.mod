{
 "name": "Kitchen Chaos",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83c\udf73",
 "color": "#6a3a1a",
 "description": "Frying pans, chef's knives, rolling pins, cleaver-wielding chefs and splattering food.",
 "items": [
  {
   "id": "kc_pan",
   "name": "Cast Iron Pan",
   "type": "melee",
   "cat": "Kitchen",
   "mass": 2.5,
   "model": [
    {
     "s": "cylz",
     "d": [
      0.014,
      0.016,
      0.28
     ],
     "p": [
      0,
      0,
      0.02
     ],
     "c": "#1a1a1a",
     "m": 0.3,
     "ro": 0.6
    },
    {
     "s": "cyl",
     "d": [
      0.13,
      0.12,
      0.035,
      24
     ],
     "p": [
      0,
      0,
      -0.26
     ],
     "c": "#2a2a2a",
     "m": 0.7,
     "ro": 0.45
    }
   ],
   "melee": {
    "dmg": 45,
    "sharp": false,
    "heavy": true,
    "a": [
     0,
     0,
     -0.16
    ],
    "b": [
     0,
     0,
     -0.38
    ]
   }
  },
  {
   "id": "kc_chefknife",
   "name": "Chef's Knife",
   "type": "melee",
   "cat": "Kitchen",
   "mass": 0.3,
   "model": [
    {
     "s": "box",
     "d": [
      0.022,
      0.03,
      0.12
     ],
     "p": [
      0,
      0,
      0.04
     ],
     "c": "#1a1a1a",
     "m": 0.1,
     "ro": 0.6
    },
    {
     "s": "wedge",
     "d": [
      0.045,
      0.003,
      0.24,
      0.1,
      0.95
     ],
     "p": [
      0,
      -0.005,
      -0.02
     ],
     "c": "#d8dce0",
     "m": 1,
     "ro": 0.15
    }
   ],
   "melee": {
    "dmg": 38,
    "sharp": true,
    "a": [
     0,
     0,
     -0.03
    ],
    "b": [
     0,
     0,
     -0.26
    ]
   }
  },
  {
   "id": "kc_rollingpin",
   "name": "Rolling Pin",
   "type": "melee",
   "cat": "Kitchen",
   "mass": 1,
   "model": [
    {
     "s": "cylz",
     "d": [
      0.012,
      0.012,
      0.1
     ],
     "p": [
      0,
      0,
      0.0
     ],
     "c": "#8a5a32",
     "m": 0,
     "ro": 0.6
    },
    {
     "s": "cylz",
     "d": [
      0.03,
      0.03,
      0.3
     ],
     "p": [
      0,
      0,
      -0.2
     ],
     "c": "#c8a272",
     "m": 0,
     "ro": 0.6
    },
    {
     "s": "cylz",
     "d": [
      0.012,
      0.012,
      0.1
     ],
     "p": [
      0,
      0,
      -0.4
     ],
     "c": "#8a5a32",
     "m": 0,
     "ro": 0.6
    }
   ],
   "melee": {
    "dmg": 30,
    "sharp": false,
    "a": [
     0,
     0,
     -0.06
    ],
    "b": [
     0,
     0,
     -0.36
    ]
   }
  },
  {
   "id": "kc_tenderizer",
   "name": "Meat Tenderizer",
   "type": "melee",
   "cat": "Kitchen",
   "mass": 0.8,
   "model": [
    {
     "s": "cylz",
     "d": [
      0.013,
      0.015,
      0.26
     ],
     "p": [
      0,
      0,
      -0.04
     ],
     "c": "#3a2a1a",
     "m": 0,
     "ro": 0.6
    },
    {
     "s": "box",
     "d": [
      0.05,
      0.05,
      0.1
     ],
     "p": [
      0,
      0,
      -0.2
     ],
     "c": "#c8ccd0",
     "m": 1,
     "ro": 0.3,
     "r": [
      0,
      1.5707963267948966,
      0
     ]
    }
   ],
   "melee": {
    "dmg": 42,
    "sharp": false,
    "a": [
     -0.05,
     0,
     -0.2
    ],
    "b": [
     0.05,
     0,
     -0.2
    ]
   }
  },
  {
   "id": "kc_fork",
   "name": "Carving Fork",
   "type": "melee",
   "cat": "Kitchen",
   "mass": 0.3,
   "model": [
    {
     "s": "box",
     "d": [
      0.02,
      0.025,
      0.11
     ],
     "p": [
      0,
      0,
      0.04
     ],
     "c": "#2a1a10",
     "m": 0,
     "ro": 0.6
    },
    {
     "s": "cylz",
     "d": [
      0.004,
      0.004,
      0.18
     ],
     "p": [
      0.01,
      0,
      -0.1
     ],
     "c": "#ddd",
     "m": 1,
     "ro": 0.2
    },
    {
     "s": "cylz",
     "d": [
      0.004,
      0.004,
      0.18
     ],
     "p": [
      -0.01,
      0,
      -0.1
     ],
     "c": "#ddd",
     "m": 1,
     "ro": 0.2
    }
   ],
   "melee": {
    "dmg": 30,
    "sharp": true,
    "a": [
     0,
     0,
     -0.05
    ],
    "b": [
     0,
     0,
     -0.19
    ]
   }
  },
  {
   "id": "kc_fridge",
   "name": "Fridge",
   "type": "prop",
   "cat": "Kitchen",
   "mass": 80,
   "model": [
    {
     "s": "box",
     "d": [
      0.7,
      1.7,
      0.7
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#e8ecef",
     "m": 0.3,
     "ro": 0.35
    },
    {
     "s": "box",
     "d": [
      0.03,
      0.4,
      0.03
     ],
     "p": [
      0.28,
      0.3,
      0.36
     ],
     "c": "#999",
     "m": 1,
     "ro": 0.3
    },
    {
     "s": "box",
     "d": [
      0.7,
      0.01,
      0.01
     ],
     "p": [
      0,
      0.2,
      0.355
     ],
     "c": "#999",
     "m": 0.5,
     "ro": 0.5
    }
   ],
   "prop": {
    "mat": "metal"
   }
  },
  {
   "id": "kc_microwave",
   "name": "Microwave",
   "type": "prop",
   "cat": "Kitchen",
   "mass": 14,
   "model": [
    {
     "s": "box",
     "d": [
      0.5,
      0.3,
      0.38
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#2a2a2a",
     "m": 0.4,
     "ro": 0.4
    },
    {
     "s": "box",
     "d": [
      0.32,
      0.22,
      0.01
     ],
     "p": [
      -0.06,
      0,
      0.19
     ],
     "c": "#1a2a2a",
     "m": 0.3,
     "ro": 0.1,
     "o": 0.8
    }
   ],
   "prop": {
    "mat": "metal"
   }
  },
  {
   "id": "kc_cabbage",
   "name": "Cabbage",
   "type": "prop",
   "cat": "Kitchen",
   "mass": 1,
   "model": [
    {
     "s": "sph",
     "d": [
      0.1
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#7aa04a",
     "m": 0,
     "ro": 0.7
    }
   ],
   "prop": {
    "mat": "melon",
    "splat": "#9ac86a"
   }
  },
  {
   "id": "kc_tomato",
   "name": "Tomato",
   "type": "prop",
   "cat": "Kitchen",
   "mass": 0.2,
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
     "c": "#d8281a",
     "m": 0,
     "ro": 0.2
    }
   ],
   "prop": {
    "mat": "melon",
    "splat": "#c81a10"
   }
  },
  {
   "id": "kc_pot",
   "name": "Stock Pot",
   "type": "prop",
   "cat": "Kitchen",
   "mass": 3,
   "model": [
    {
     "s": "cyl",
     "d": [
      0.18,
      0.16,
      0.25,
      20
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#c8ccd0",
     "m": 1,
     "ro": 0.2
    },
    {
     "s": "tor",
     "d": [
      0.04,
      0.008,
      6,
      10,
      3.141592653589793
     ],
     "p": [
      0.2,
      0.08,
      0
     ],
     "c": "#222",
     "m": 0.5,
     "ro": 0.5,
     "r": [
      1.5707963267948966,
      0,
      1.5707963267948966
     ]
    }
   ],
   "prop": {
    "mat": "metal"
   }
  }
 ],
 "npcs": [
  {
   "id": "kc_chef",
   "name": "Angry Chef",
   "cat": "Kitchen",
   "npc": {
    "skin": "#f1c6a7",
    "shirt": "#f4f4f4",
    "apron": true,
    "pants": "#2a2a2a",
    "hat": "hardhat",
    "hatColor": "#f8f8f8",
    "team": "hostile",
    "hp": 140,
    "speed": 2.1,
    "weapon": "melee_cleaver_0"
   }
  },
  {
   "id": "kc_sous",
   "name": "Sous Chef",
   "cat": "Kitchen",
   "npc": {
    "skin": "#c68863",
    "shirt": "#f4f4f4",
    "apron": true,
    "pants": "#3a3a3a",
    "hair": "#1a1a1a",
    "team": "hostile",
    "hp": 110,
    "speed": 2.2,
    "weapon": "kc_chefknife"
   }
  },
  {
   "id": "kc_waiter",
   "name": "Waiter",
   "cat": "Kitchen",
   "npc": {
    "skin": "#e0ac89",
    "shirt": "#f4f4f4",
    "tie": "#111111",
    "pants": "#111111",
    "hair": "#3b2416",
    "sleeves": "long",
    "team": "civ",
    "hp": 90,
    "speed": 1.4
   }
  }
 ]
}