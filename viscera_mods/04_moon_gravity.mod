{
 "name": "Moon Gravity",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83c\udf19",
 "color": "#2a2a3a",
 "description": "Lunar gravity (1.62 m/s\u00b2). Ragdolls float, blood hangs in the air, bodies fly. Press L to cycle Earth / Moon / Zero-G.",
 "settings": {
  "gravity": -1.62,
  "sky": {
   "time": 20.6,
   "cover": 0.1,
   "tint": "#c8d0ff"
  }
 },
 "items": [
  {
   "id": "moon_rock",
   "name": "Moon Rock",
   "type": "prop",
   "cat": "Moon",
   "mass": 12,
   "model": [
    {
     "s": "dod",
     "d": [
      0.25
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#8a8a90",
     "m": 0,
     "ro": 0.95
    }
   ],
   "prop": {
    "mat": "concrete",
    "bouncy": 0.2
   }
  },
  {
   "id": "moon_flag",
   "name": "Flag",
   "type": "prop",
   "cat": "Moon",
   "mass": 3,
   "model": [
    {
     "s": "cyl",
     "d": [
      0.01,
      0.01,
      1.6
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#ddd",
     "m": 0.9,
     "ro": 0.3
    },
    {
     "s": "box",
     "d": [
      0.6,
      0.38,
      0.01
     ],
     "p": [
      0.3,
      0.6,
      0
     ],
     "c": "#e8e8e8",
     "m": 0,
     "ro": 0.7
    }
   ]
  }
 ],
 "script": "\nconst modes=[['Moon',-1.62],['Zero-G',-0.05],['Earth',-9.81]]; let i=0;\napi.keybind('KeyL',()=>{ i=(i+1)%3; api.setGravity(modes[i][1]); api.toast('Gravity: '+modes[i][0]); for(const p of api.props()){ p.sleep=0; } });\napi.toast('Moon gravity active \u2014 L to cycle gravity');\n"
}