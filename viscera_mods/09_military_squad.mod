{
 "name": "Military Squad",
 "author": "Cloud Studios",
 "version": "1.0",
 "icon": "\ud83c\udf96\ufe0f",
 "color": "#3a4a2a",
 "description": "Medics, snipers, heavies and spec-ops for both sides. Press U to call in a 4-man allied squad, I for an enemy fireteam.",
 "npcs": [
  {
   "id": "ms_medic",
   "name": "Combat Medic",
   "cat": "Military Squad",
   "npc": {
    "skin": "#c68863",
    "shirt": "#5a6a4a",
    "camo": true,
    "pants": "#5a6a4a",
    "hat": "helmet",
    "hatColor": "#e8e8e8",
    "vest": "#e8e8e8",
    "team": "ally",
    "hp": 140,
    "speed": 1.8,
    "weapon": "smg_0_0"
   }
  },
  {
   "id": "ms_sniper",
   "name": "Ghillie Sniper",
   "cat": "Military Squad",
   "npc": {
    "skin": "#a86a45",
    "shirt": "#4a5a2a",
    "camo": true,
    "pants": "#4a5a2a",
    "hat": "beanie",
    "hatColor": "#3a4a2a",
    "mask": true,
    "team": "ally",
    "hp": 110,
    "speed": 1.5,
    "weapon": "sniper_0_0"
   }
  },
  {
   "id": "ms_heavy",
   "name": "Heavy Gunner",
   "cat": "Military Squad",
   "npc": {
    "skin": "#e0ac89",
    "shirt": "#4d5a37",
    "camo": true,
    "pants": "#4d5a37",
    "hat": "helmet",
    "hatColor": "#3a4430",
    "vest": "#2a3020",
    "armor": 0.5,
    "team": "ally",
    "hp": 260,
    "speed": 1.3,
    "scale": 1.12,
    "weapon": "lmg_1_0"
   }
  },
  {
   "id": "ms_specops",
   "name": "Spec-Ops Operator",
   "cat": "Military Squad",
   "npc": {
    "skin": "#7d4b2f",
    "shirt": "#1f1f22",
    "pants": "#2a2a30",
    "hat": "helmet",
    "hatColor": "#1f1f22",
    "vest": "#2a2a2a",
    "mask": true,
    "armor": 0.45,
    "team": "ally",
    "hp": 180,
    "speed": 2.0,
    "weapon": "rifle_4_0"
   }
  },
  {
   "id": "ms_insurgent",
   "name": "Insurgent Rifleman",
   "cat": "Military Squad",
   "npc": {
    "skin": "#c68863",
    "shirt": "#8a7a5a",
    "pants": "#5a4a3a",
    "hat": "beanie",
    "hatColor": "#3a3a3a",
    "mask": true,
    "team": "hostile",
    "hp": 110,
    "speed": 1.8,
    "weapon": "rifle_1_0"
   }
  },
  {
   "id": "ms_ins_rpg",
   "name": "Insurgent RPG",
   "cat": "Military Squad",
   "npc": {
    "skin": "#a86a45",
    "shirt": "#6a5a4a",
    "pants": "#3a3a2a",
    "hat": "hair",
    "hair": "#111",
    "team": "hostile",
    "hp": 110,
    "speed": 1.6,
    "weapon": "launcher_0_0"
   }
  },
  {
   "id": "ms_ins_mg",
   "name": "Insurgent Machine Gunner",
   "cat": "Military Squad",
   "npc": {
    "skin": "#7d4b2f",
    "shirt": "#4a4a3a",
    "pants": "#2a2a2a",
    "hat": "beanie",
    "hatColor": "#2a2a2a",
    "team": "hostile",
    "hp": 150,
    "speed": 1.4,
    "weapon": "lmg_3_0"
   }
  }
 ],
 "script": "\nfunction squad(ids,dist){ const h=api.head(), d=api.aim(); for(let i=0;i<ids.length;i++){ const x=api.clamp(h.x+d.x*dist+api.rand(-3,3),-70,70), z=api.clamp(h.z+d.z*dist+api.rand(-3,3),-70,70); api.spawnNPC(ids[i],[x,0,z]); } }\napi.keybind('KeyU',()=>{ squad(['ms_specops','ms_medic','ms_heavy','ms_sniper'],-4); api.toast('Allied squad reporting in'); });\napi.keybind('KeyI',()=>{ squad(['ms_insurgent','ms_insurgent','ms_ins_mg','ms_ins_rpg'],35); api.toast('Enemy fireteam spotted 35m ahead!'); });\n// medics heal wounded allies nearby\napi.onUpdate(dt=>{ for(const m of api.npcs()){ if(m.def.id!=='ms_medic'||!m.alive) continue; for(const n of api.npcs()){ if(n!==m && n.team==='ally' && n.alive && n.hp<n.maxHp && n.root.distanceTo(m.root)<4){ n.hp=Math.min(n.maxHp,n.hp+dt*12); n.bleedRate*=Math.pow(.5,dt); } } } });\napi.toast('Military Squad \u2014 U: allies, I: enemies');\n"
}