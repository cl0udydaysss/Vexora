{
 "name": "Giants & Tinies",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83e\udda3",
 "color": "#4a2a5a",
 "description": "3-meter giants, 0.4-meter tinies, and hotkeys: [ shrinks and ] grows whatever you aim at.",
 "npcs": [
  {
   "id": "gt_giant",
   "name": "Giant",
   "cat": "Giants & Tinies",
   "npc": {
    "skin": "#c68863",
    "shirt": "#5a4a3a",
    "pants": "#3a2a1a",
    "hair": "#2a1a10",
    "sleeves": "short",
    "team": "hostile",
    "hp": 1500,
    "speed": 1.2,
    "scale": 2.4,
    "weapon": "melee_sledge_0"
   }
  },
  {
   "id": "gt_titan",
   "name": "Stone Titan",
   "cat": "Giants & Tinies",
   "npc": {
    "skin": "#7a7a80",
    "shirt": "#5a5a60",
    "pants": "#4a4a50",
    "hat": "none",
    "robot": true,
    "team": "hostile",
    "hp": 3000,
    "speed": 0.9,
    "scale": 3.2,
    "blood": "#3a3a3a"
   }
  },
  {
   "id": "gt_friendlygiant",
   "name": "Gentle Giant",
   "cat": "Giants & Tinies",
   "npc": {
    "skin": "#f1c6a7",
    "shirt": "#3a6a9a",
    "pants": "#2a3a5a",
    "hair": "#d8b77a",
    "team": "ally",
    "hp": 1200,
    "speed": 1.3,
    "scale": 2.2
   }
  },
  {
   "id": "gt_tiny",
   "name": "Tiny Civilian",
   "cat": "Giants & Tinies",
   "npc": {
    "skin": "#e0ac89",
    "shirt": "#e8b82a",
    "pants": "#2a3a5a",
    "hair": "#3b2416",
    "team": "civ",
    "hp": 40,
    "speed": 1.6,
    "scale": 0.42
   }
  },
  {
   "id": "gt_tinygoon",
   "name": "Tiny Goon",
   "cat": "Giants & Tinies",
   "npc": {
    "skin": "#c68863",
    "shirt": "#1a1a1a",
    "pants": "#1a1a1a",
    "hat": "beanie",
    "hatColor": "#8a1a1a",
    "team": "hostile",
    "hp": 40,
    "speed": 2.4,
    "scale": 0.45,
    "weapon": "melee_knife_0"
   }
  }
 ],
 "script": "\nfunction aimed(){ const a=api.aim(), o=api.head(); return api.cast(o,a,60); }\napi.keybind('BracketLeft',()=>{ const h=aimed(); if(!h) return; if(h.kind==='npc') h.npc.setScale(h.npc.scale*.75); if(h.kind==='prop') h.item.setScale(h.item.scaleK*.75); api.sound('pop',null,.4); });\napi.keybind('BracketRight',()=>{ const h=aimed(); if(!h) return; if(h.kind==='npc') h.npc.setScale(h.npc.scale*1.33); if(h.kind==='prop') h.item.setScale(h.item.scaleK*1.33); api.sound('pop',null,.4); });\napi.toast('Giants & Tinies \u2014 [ shrink, ] grow');\n"
}