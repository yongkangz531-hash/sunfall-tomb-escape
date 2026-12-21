// SUNFALL TOMB — rooms.js : 6 single-frame chambers, each with one huge readable prop
// and a visible, animated danger. Hotspot coordinates are in 1280x720 scene space.
window.ROOMS = [
 { id:'sun-gate', name:'1 · SUN GATE', danger:'RISING SAND', sky:['#0e7490','#f59e0b'], wall:'#134e5e', accent:'#ffd34d', prop:'sun-disc',
   blurb:'A sealed sun-tomb. Sand jets through the cracked dome.',
   spots:[['sun-disc','GIANT SUN-DISC',640,330,118],['sand-pile','RISING SAND',300,565,78],['scarab-niche','SCARAB NICHE',985,300,66],['bronze-door','BRONZE DOOR · 3 LOCKS',640,575,82],['wall-carving','CARVED NUMBERS 7·2·4',205,285,62]] },
 { id:'scarab-vault', name:'2 · SCARAB VAULT', danger:'STONE BEETLES WAKE', sky:['#064e3b','#84cc16'], wall:'#0b3d2e', accent:'#a3e635', prop:'scarab',
   blurb:'A vault of emerald beetles and a numbered keypad door.',
   spots:[['keypad','KEYPAD LOCK',640,350,92],['emerald-beetle','EMERALD BEETLE',300,330,72],['oil-lamp','OIL LAMP',980,345,66],['stone-sarcophagus','SARCOPHAGUS',640,575,86],['vine-grate','VINE GRATE',205,540,60]] },
 { id:'cistern', name:'3 · FLOODED CISTERN', danger:'WATER RISING', sky:['#0c4a6e','#38bdf8'], wall:'#083344', accent:'#7dd3fc', prop:'waterwheel',
   blurb:'Black water climbs the steps. A waterwheel still turns.',
   spots:[['waterwheel','WATERWHEEL',640,335,112],['brass-valve','BRASS VALVE',300,350,68],['floating-crate','FLOATING CRATE',975,455,74],['drain-grate','DRAIN GRATE',640,590,78],['rope-pulley','ROPE + PULLEY',980,250,62]] },
 { id:'observatory', name:'4 · MIRROR OBSERVATORY', danger:'STARLIGHT FADING', sky:['#312e81','#c084fc'], wall:'#1e1b4b', accent:'#e9d5ff', prop:'telescope',
   blurb:'Mirrors catch one beam of starlight. Planets ring the dome.',
   spots:[['star-dial','PLANET DIAL',640,345,104],['mirror-array','MIRROR ARRAY',295,340,76],['telescope','TELESCOPE',975,350,78],['star-chart','STAR CHART',640,580,80],['crystal-lens','CRYSTAL LENS',205,545,58]] },
 { id:'forge', name:'5 · EMBER FORGE', danger:'MAGMA RISING', sky:['#7f1d1d','#f97316'], wall:'#431407', accent:'#fdba74', prop:'forge',
   blurb:'The forge heart still beats. Magma eats the floor.',
   spots:[['forge-heart','FORGE HEART',640,350,108],['bellows','GREAT BELLOWS',295,380,76],['anvil','ANVIL',975,500,76],['quench-trough','QUENCH TROUGH',640,590,80],['coal-cart','COAL CART',215,545,62]] },
 { id:'eclipse', name:'6 · ECLIPSE SANCTUM', danger:'ECLIPSE IN 12:00', sky:['#111827','#facc15'], wall:'#172554', accent:'#fde68a', prop:'eclipse',
   blurb:'The eclipse gate: three locks, one dial, one way out.',
   spots:[['eclipse-dial','ECLIPSE DIAL',640,335,116],['moon-lock','MOON LOCK',300,350,70],['sun-lock','SUN LOCK',980,350,70],['exit-gate','EXIT GATE',640,585,88],['golden-urn','GOLDEN URN',215,545,60]] },
];
