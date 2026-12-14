{
 "name": "Alien Invasion",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83d\udc7d",
 "color": "#1a4a2a",
 "description": "Grey aliens with neon-green blood, alien blasters, and a purple invasion sky.",
 "settings": {
  "sky": {
   "time": 21.5,
   "cover": 0.65,
   "tint": "#d8b8ff"
  }
 },
 "items": [
  {
   "id": "al_blaster",
   "name": "Alien Blaster",
   "type": "gun",
   "cat": "Aliens",
   "mass": 1.2,
   "model": [
    {
     "s": "ell",
     "d": [
      0.04,
      0.05,
      0.14
     ],
     "p": [
      0,
      0.07,
      -0.08
     ],
     "c": "#5a6a5a",
     "m": 0.6,
     "ro": 0.2
    },
    {
     "s": "box",
     "d": [
      0.03,
      0.1,
      0.04
     ],
     "p": [
      0,
      0,
      0.03
     ],
     "c": "#3a4a3a",
     "m": 0.4,
     "ro": 0.4,
     "r": [
      0.3,
      0,
      0
     ]
    },
    {
     "s": "sph",
     "d": [
      0.03
     ],
     "p": [
      0,
      0.07,
      -0.22
     ],
     "c": "#3aff1a",
     "m": 0,
     "ro": 0.1,
     "e": "#3aff1a",
     "ei": 4
    }
   ],
   "gun": {
    "dmg": 50,
    "rpm": 280,
    "mag": 20,
    "laser": "#3aff1a",
    "sound": "laser",
    "muzzle": [
     0,
     0.07,
     -0.25
    ],
    "spread": 0.004,
    "knock": 0.8
   }
  },
  {
   "id": "al_probe",
   "name": "Probe Lance",
   "type": "melee",
   "cat": "Aliens",
   "mass": 1.5,
   "model": [
    {
     "s": "cylz",
     "d": [
      0.015,
      0.015,
      1.1
     ],
     "p": [
      0,
      0,
      -0.35
     ],
     "c": "#aab0a8",
     "m": 1,
     "ro": 0.2
    },
    {
     "s": "conez",
     "d": [
      0.03,
      0.2
     ],
     "p": [
      0,
      0,
      -1.0
     ],
     "c": "#3aff1a",
     "m": 0,
     "ro": 0.2,
     "e": "#3aff1a",
     "ei": 3
    }
   ],
   "melee": {
    "dmg": 70,
    "sharp": true,
    "a": [
     0,
     0,
     -0.85
    ],
    "b": [
     0,
     0,
     -1.1
    ]
   }
  },
  {
   "id": "al_pod",
   "name": "Alien Egg",
   "type": "prop",
   "cat": "Aliens",
   "mass": 6,
   "model": [
    {
     "s": "ell",
     "d": [
      0.25,
      0.35,
      0.25
     ],
     "p": [
      0,
      0,
      0
     ],
     "c": "#5a4a6a",
     "m": 0,
     "ro": 0.2,
     "e": "#2a0a3a",
     "ei": 1
    }
   ],
   "prop": {
    "mat": "melon",
    "splat": "#3aff1a"
   }
  }
 ],
 "npcs": [
  {
   "id": "al_grey",
   "name": "Grey Alien",
   "cat": "Aliens",
   "npc": {
    "skin": "#9aa4a0",
    "shirt": "#9aa4a0",
    "pants": "#9aa4a0",
    "hat": "none",
    "team": "hostile",
    "hp": 120,
    "speed": 1.8,
    "scale": 0.9,
    "weapon": "al_blaster",
    "blood": "#3aff1a",
    "robot": false
   }
  },
  {
   "id": "al_brute",
   "name": "Alien Brute",
   "cat": "Aliens",
   "npc": {
    "skin": "#6a7a8a",
    "shirt": "#3a4a5a",
    "pants": "#3a4a5a",
    "hat": "none",
    "team": "hostile",
    "hp": 500,
    "speed": 1.5,
    "scale": 1.45,
    "weapon": "al_probe",
    "blood": "#3aff1a"
   }
  },
  {
   "id": "al_scout",
   "name": "Alien Scout",
   "cat": "Aliens",
   "npc": {
    "skin": "#b0c0a0",
    "shirt": "#4a5a3a",
    "pants": "#4a5a3a",
    "hat": "none",
    "team": "hostile",
    "hp": 70,
    "speed": 3.2,
    "scale": 0.75,
    "blood": "#3aff1a"
   }
  }
 ],
 "script": "\n// UFO overhead\nconst ufo=new THREE.Group(); const b=new THREE.Mesh(new THREE.SphereGeometry(6,32,12),api.mat('#9aa0a8',1,.2)); b.scale.set(1,.22,1); ufo.add(b);\nconst d=new THREE.Mesh(new THREE.SphereGeometry(2.5,24,12,0,6.3,0,1.6),api.mat('#88ffcc',0,.1,{e:'#22ff88',ei:1.5,o:.7})); d.position.y=.8; ufo.add(d);\nfor(let i=0;i<12;i++){ const l=new THREE.Mesh(new THREE.SphereGeometry(.25),api.mat('#ffffff',0,.2,{e:i%2?'#3aff1a':'#ff22ff',ei:5})); l.position.set(Math.cos(i/12*6.28)*5.6,-.3,Math.sin(i/12*6.28)*5.6); ufo.add(l); }\napi.addObject(ufo); const beam=api.addLight(0x3aff6a,400,[0,30,0],60);\nlet t=0; api.onUpdate(dt=>{ t+=dt; ufo.position.set(Math.sin(t*.07)*40, 42+Math.sin(t*.5)*2, Math.cos(t*.05)*35-10); ufo.rotation.y+=dt*.4; beam.position.copy(ufo.position).y-=3; });\napi.keybind('KeyJ',()=>{ const p=ufo.position; for(let i=0;i<4;i++) api.spawnNPC(api.pick(['al_grey','al_grey','al_scout','al_brute']),[api.clamp(p.x+api.rand(-6,6),-70,70),0,api.clamp(p.z+api.rand(-6,6),-70,70)]); api.toast('Abduction team deployed'); });\napi.toast('Alien Invasion \u2014 press J to drop aliens from the UFO');\n"
}