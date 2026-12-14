{
 "name": "Zombie Apocalypse",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83e\udddf",
 "color": "#2f4a22",
 "description": "6 new undead types, green-grey dusk, and a horde spawner (press J for a wave, K for endless waves).",
 "settings": {
  "sky": {
   "time": 17.6,
   "cover": 0.8,
   "tint": "#c8d8b0",
   "fog": 0.55
  }
 },
 "npcs": [
  {
   "id": "zm_hazmat",
   "name": "Hazmat Zombie",
   "cat": "Zombie Apocalypse",
   "npc": {
    "skin": "#8a9a72",
    "shirt": "#e8d21a",
    "pants": "#e8d21a",
    "hat": "none",
    "mask": true,
    "team": "zombie",
    "zombie": true,
    "hp": 180,
    "speed": 1.1,
    "blood": "#5e0b06"
   }
  },
  {
   "id": "zm_soldier",
   "name": "Soldier Zombie",
   "cat": "Zombie Apocalypse",
   "npc": {
    "skin": "#7a8a6a",
    "shirt": "#4d5a37",
    "pants": "#4d5a37",
    "camo": true,
    "hat": "helmet",
    "hatColor": "#4d5a37",
    "armor": 0.4,
    "team": "zombie",
    "zombie": true,
    "hp": 220,
    "speed": 1.2,
    "blood": "#5e0b06"
   }
  },
  {
   "id": "zm_runner",
   "name": "Sprinter Zombie",
   "cat": "Zombie Apocalypse",
   "npc": {
    "skin": "#9aa88a",
    "shirt": "#3a3a3a",
    "pants": "#2a2a3a",
    "hair": "#1a1a10",
    "team": "zombie",
    "zombie": true,
    "hp": 90,
    "speed": 3.8,
    "scale": 0.95,
    "blood": "#640c06"
   }
  },
  {
   "id": "zm_doctor",
   "name": "Surgeon Zombie",
   "cat": "Zombie Apocalypse",
   "npc": {
    "skin": "#a0a88a",
    "shirt": "#6a9a8a",
    "pants": "#6a9a8a",
    "mask": true,
    "hat": "cap",
    "hatColor": "#6a9a8a",
    "team": "zombie",
    "zombie": true,
    "hp": 130,
    "speed": 1.4,
    "weapon": "melee_knife_0",
    "blood": "#5e0b06"
   }
  },
  {
   "id": "zm_tank",
   "name": "Tank Zombie",
   "cat": "Zombie Apocalypse",
   "npc": {
    "skin": "#6a7a5a",
    "shirt": "#5a4a3a",
    "pants": "#2a2a2a",
    "hair": "#111",
    "team": "zombie",
    "zombie": true,
    "hp": 900,
    "speed": 0.9,
    "scale": 1.6,
    "blood": "#520806"
   }
  },
  {
   "id": "zm_child",
   "name": "Crawler",
   "cat": "Zombie Apocalypse",
   "npc": {
    "skin": "#8a9a7a",
    "shirt": "#8a3a3a",
    "pants": "#3a3a5a",
    "team": "zombie",
    "zombie": true,
    "hp": 60,
    "speed": 1.6,
    "scale": 0.7,
    "blood": "#640c06"
   }
  }
 ],
 "script": "\nconst types=['npc_zombie_0','npc_zombie_2','npc_zombie_4','zm_hazmat','zm_soldier','zm_runner','zm_doctor','zm_child'];\nlet endless=false, timer=0, wave=0;\nfunction horde(n){ wave++; const h=api.head(); for(let i=0;i<n;i++){ const a=Math.random()*6.283, r=api.rand(22,34); let x=api.clamp(h.x+Math.cos(a)*r,-70,70), z=api.clamp(h.z+Math.sin(a)*r,-70,70); api.spawnNPC(i===0&&wave%3===0?'zm_tank':api.pick(types),[x,0,z]); } api.toast('Wave '+wave+' \u2014 '+n+' undead incoming'); api.sound('groan',null,1); }\napi.keybind('KeyJ',()=>horde(8));\napi.keybind('KeyK',()=>{ endless=!endless; timer=3; api.toast(endless?'Endless waves ON':'Endless waves OFF'); });\napi.onUpdate(dt=>{ if(!endless) return; timer-=dt; if(timer<=0){ timer=25; horde(6+wave*2>20?20:6+wave*2); } });\napi.toast('Zombie Apocalypse: J = horde, K = endless waves');\n"
}