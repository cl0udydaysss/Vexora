{
 "name": "Midnight",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83c\udf0c",
 "color": "#0a0a2a",
 "description": "Pitch-black night with stars, moonlight, street lamps and road flares. Use your flashlight (F / left stick click).",
 "settings": {
  "sky": {
   "time": 0.5,
   "cover": 0.25,
   "fog": 0.35
  }
 },
 "items": [
  {
   "id": "mn_flare",
   "name": "Road Flare",
   "type": "prop",
   "cat": "Night",
   "mass": 0.3,
   "model": [
    {
     "s": "cyl",
     "d": [
      0.02,
      0.02,
      0.24
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#c81a1a",
     "m": 0,
     "ro": 0.6
    },
    {
     "s": "sph",
     "d": [
      0.03
     ],
     "p": [
      0,
      0.13,
      0
     ],
     "c": "#ff4a2a",
     "m": 0,
     "ro": 0.2,
     "e": "#ff3a1a",
     "ei": 8
    }
   ]
  },
  {
   "id": "mn_glowstick",
   "name": "Glowstick",
   "type": "prop",
   "cat": "Night",
   "mass": 0.1,
   "model": [
    {
     "s": "cyl",
     "d": [
      0.012,
      0.012,
      0.18
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#3aff6a",
     "m": 0,
     "ro": 0.2,
     "e": "#3aff6a",
     "ei": 6
    }
   ]
  },
  {
   "id": "mn_lantern",
   "name": "Lantern",
   "type": "prop",
   "cat": "Night",
   "mass": 1.2,
   "model": [
    {
     "s": "box",
     "d": [
      0.14,
      0.2,
      0.14
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#ffcc7a",
     "m": 0,
     "ro": 0.2,
     "e": "#ffaa4a",
     "ei": 4,
     "o": 0.85
    },
    {
     "s": "box",
     "d": [
      0.16,
      0.03,
      0.16
     ],
     "p": [
      0,
      0.11,
      0
     ],
     "c": "#222",
     "m": 0.8,
     "ro": 0.4
    },
    {
     "s": "tor",
     "d": [
      0.05,
      0.006,
      6,
      12,
      3.141592653589793
     ],
     "p": [
      0,
      0.13,
      0
     ],
     "c": "#222",
     "m": 0.8,
     "ro": 0.4
    }
   ]
  }
 ],
 "script": "\n// dynamic lights follow glowing props (max 4 nearest)\nconst pool=[]; for(let i=0;i<4;i++) pool.push(api.addLight(0xff5a2a,0,[0,-10,0],9));\nconst cols={mn_flare:0xff4a1a,mn_glowstick:0x3aff6a,mn_lantern:0xffb060};\napi.onUpdate(dt=>{ const h=api.head(); const glow=api.props().filter(p=>cols[p.def.id]).sort((a,b)=>a.obj.getWorldPosition(api.V3()).distanceTo(h)-b.obj.getWorldPosition(api.V3()).distanceTo(h));\n pool.forEach((l,i)=>{ const g=glow[i]; if(!g){l.intensity=0;return;} g.obj.getWorldPosition(l.position); l.position.y+=.1; l.color.setHex(cols[g.def.id]); l.intensity=(g.def.id==='mn_flare'?14:6)*(0.85+Math.random()*.3); if(g.def.id==='mn_flare'&&Math.random()<.5) api.sparks(l.position,1,'#ff8a3a'); }); });\napi.toast('Midnight \u2014 F for flashlight. Flares & glowsticks are in the Night category.');\n"
}