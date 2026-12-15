// Storyline, Cutscenes, Side Characters, Dialogue Trees & Handcrafted Era Worlds
// for "Chrono-Bird: Odyssey Through Time" — Kurzgesagt Narrative Time-Travel Adventure

export const CHRONO_CUTSCENES = {
  intro: {
    id: 'intro',
    title: 'PROLOGUE · QUANTUM CRASH',
    eraId: 'fire-dawn',
    beats: [
      {
        shot: 'orbit',
        duration: 4.8,
        speaker: 'Chrono-Pip (Log 3026.9)',
        text: 'Year 3026. Just a routine Temporal Patrol above Orbital Nexus... until a crimson paradox storm ripped open my flight path!'
      },
      {
        shot: 'plunge',
        duration: 5.0,
        speaker: 'Chrono-Pod AI',
        text: 'WARNING! Quantum Core shattered into 5 Temporal Shards! Emergency crash-vector locked: 1,500,000 BCE — THE DAWN OF FIRE!'
      },
      {
        shot: 'crater',
        duration: 5.2,
        speaker: 'Chrono-Pip',
        text: '*Cough* My pod is wrecked, my thrusters are fried... Wait—is that a prehistoric tribesbird shivering beside an unlit stone hearth?'
      }
    ]
  },
  warp: [
    {
      title: 'TEMPORAL JUMP · 1,500,000 BCE → 2,500 BCE',
      speaker: 'Chrono-Pod Scanner',
      text: 'The Primal Flame stabilized our first rift! Hurtling forward 1.49 million years toward gleaming limestone pyramids on the Nile...'
    },
    {
      title: 'TEMPORAL JUMP · 2,500 BCE → 450 BCE',
      speaker: 'Chrono-Pod Scanner',
      text: 'Nefer-Cheep’s solar beam locked onto the next shard! Emerging above marble temples and olive groves in the Classical Polis...'
    },
    {
      title: 'TEMPORAL JUMP · 450 BCE → 1505 CE',
      speaker: 'Chrono-Pod Scanner',
      text: 'Owl-crates’ Logic Gyroscope is spinning true! Next coordinates: clockwork towers and flying machines in Renaissance Florence...'
    },
    {
      title: 'TEMPORAL JUMP · 1505 CE → 1885 CE',
      speaker: 'Chrono-Pod Scanner',
      text: 'Aether Thrusters online! Diving into copper clouds, iron bridges, and crackling Tesla coils of the Industrial Metropolis...'
    },
    {
      title: 'FINAL TEMPORAL LEAP · 1885 CE → 3026 CE',
      speaker: 'Chrono-Pod Scanner',
      text: '1.21 GIGAFEATHERS ENGAGED! Punching past the century barrier—Orbital Nexus and our home timeline lie straight ahead!'
    }
  ],
  finale: {
    id: 'finale',
    title: 'EPILOGUE · ECHOES OF ETERNITY',
    eraId: 'unwritten-future',
    beats: [
      {
        shot: 'citadel',
        duration: 5.2,
        speaker: 'Commander Astra',
        text: 'Welcome home, Chrono-Pip! Your Quantum Core is whole—and look at the Hall of Ancestors lighting up across the Dyson Plaza!'
      },
      {
        shot: 'constellations',
        duration: 5.8,
        speaker: 'Commander Astra',
        text: 'Ignis’s hearth, Nefer-Cheep’s aligned pyramid, Owl-crates’ academy, Leo’s ornithopter, Nikola’s dynamo... every friendship you forged helped carry civilization here.'
      },
      {
        shot: 'celebration',
        duration: 5.5,
        speaker: 'Chrono-Pip',
        text: 'History isn’t a straight line you outrun—it’s a relay torch passed wing to wing across 1.5 million years. Timeline restored!'
      }
    ]
  }
};

export const CHRONO_CHAPTERS = [
  {
    index: 0,
    id: 'fire-dawn',
    eraAudio: 'fire-dawn',
    chapterLabel: 'Chapter I',
    name: 'Dawn of Fire',
    year: '1,500,000 BCE',
    worldWidth: 2260,
    palette: {
      skyTop: '#120724',
      skyBot: '#3E1535',
      orb: '#FF6B2B',
      orbRim: '#FFE066',
      far: '#250D2E',
      mid: '#471B33',
      ground: '#5E2328',
      groundShadow: '#381119',
      rim: '#FF7B3A',
      accent: '#FFC857',
      mote: '#FF9E5E'
    },
    itemMeta: { name: 'Flint Ember', plural: 'Flint Embers', color: '#FF7B3A', core: '#FFF7DC', kind: 'ember' },
    shrineMeta: { x: 545, name: 'Tribal Stone Hearth', kind: 'hearth', actionVerb: 'Ignite the First Flame' },
    portalX: 2110,
    npc: {
      x: 455,
      name: 'Ignis',
      role: 'Elder Ember-Beak',
      voicePitch: 290,
      colors: { body: '#BF3F2C', shadow: '#7D2018', belly: '#F5B587', wing: '#8F291E', accent: '#FFC857' },
      outfit: 'elder',
      dialogues: {
        intro: [
          { speaker: 'Ignis', text: 'GREAT SKY-EGG! You fell out of a tearing purple cloud inside a shiny metal coconut!' },
          { speaker: 'Chrono-Pip', text: '*Cough* That’s my Chrono-Pod! Its Quantum Core shattered across history. My wrist-holo says... 1,500,000 BCE?!' },
          { speaker: 'Ignis', text: 'Don’t know what a "bee-cee-ee" is, little starling, but last night’s tempest drowned our tribe’s sacred ember. Without fire, the Long Dark freezes our chicks.' },
          { speaker: 'Chrono-Pip', text: 'Hold on—my pod’s jump-coil needs a Primal Thermal Spark! If I climb the volcanic ridges east of here for Flint Embers, we can relight your hearth AND open a time rift!' }
        ],
        choices: [
          { label: '🔥 Count me in! I’ll gather 3 Flint Embers.', action: 'accept' },
          { label: '🦴 Why is fire so vital to your flock?', action: 'lore' }
        ],
        loreReply: [
          { speaker: 'Ignis', text: 'Fire keeps saber-cats away, softens tough roots so our brains grow sharper, and gathers every bird to share stories under the stars! Now hurry east to the basalt ledges!' }
        ],
        active: [
          { speaker: 'Ignis', text: 'Head east across the basalt ledges! Collect all 3 glowing Flint Embers, hop over the magma geysers, then bring them back to our Stone Hearth!' }
        ],
        deliver: [
          { speaker: 'Chrono-Pip', text: 'Three volcanic Flint Embers, hot off the obsidian cliffs! Ready, Ignis?' },
          { speaker: 'Ignis', text: 'STRIKE THEM! ...WHOAAA! Look at that golden flame roar! Warmth, cooked tubers, and elders’ tales—our clan will sing of the Sky-Bird for ten thousand winters!' },
          { speaker: 'Ignis', text: 'Take this **Primal Thermal Spark** from the heart of our bonfire. Look—the monolith ring to the far east just burst open with starlight!' }
        ],
        after: [
          { speaker: 'Ignis', text: 'Our First Flame burns bright! Fly east into that swirling cyan Temporal Rift, little traveler!' }
        ]
      }
    },
    platforms: [
      { x: 690, y: 312, w: 135, kind: 'basalt' },
      { x: 875, y: 248, w: 145, kind: 'basalt' },
      { x: 1110, y: 298, w: 150, kind: 'basalt' },
      { x: 1315, y: 226, w: 155, kind: 'basalt' },
      { x: 1545, y: 288, w: 140, kind: 'basalt' },
      { x: 1740, y: 218, w: 165, kind: 'basalt' }
    ],
    items: [
      { id: 'f1', x: 945, y: 208 },
      { id: 'f2', x: 1392, y: 186 },
      { id: 'f3', x: 1822, y: 178 }
    ],
    hazards: [
      { kind: 'geyser', x: 825, w: 34, h: 46, phase: 0.2 },
      { kind: 'patrol', subtype: 'cinder', x: 1140, minX: 1040, maxX: 1270, y: 362, spd: 85 },
      { kind: 'geyser', x: 1495, w: 34, h: 48, phase: 2.1 },
      { kind: 'patrol', subtype: 'cinder', x: 1790, minX: 1680, maxX: 1960, y: 362, spd: 105 }
    ],
    landmarks: [
      { kind: 'crashedPod', x: 135 },
      { kind: 'caveArt', x: 310 },
      { kind: 'volcano', x: 1220 },
      { kind: 'totemRocks', x: 1960 }
    ]
  },

  {
    index: 1,
    id: 'bronze-age',
    eraAudio: 'bronze-age',
    chapterLabel: 'Chapter II',
    name: 'Architects of the Sun',
    year: '2,500 BCE',
    worldWidth: 2260,
    palette: {
      skyTop: '#1D1026',
      skyBot: '#6E3C22',
      orb: '#FFE066',
      orbRim: '#FFF7DC',
      far: '#3E211C',
      mid: '#7A4525',
      ground: '#DE8F2A',
      groundShadow: '#9E5A16',
      rim: '#FFF1AD',
      accent: '#FFD166',
      mote: '#FFE89E'
    },
    itemMeta: { name: 'Solar Tablet', plural: 'Solar Tablets', color: '#FFD166', core: '#4DC7EB', kind: 'tablet' },
    shrineMeta: { x: 550, name: 'Golden Sun Altar', kind: 'obeliskAltar', actionVerb: 'Align the Solar Beam' },
    portalX: 2110,
    npc: {
      x: 455,
      name: 'Nefer-Cheep',
      role: 'Royal Pyramid Architect',
      voicePitch: 390,
      colors: { body: '#1896A0', shadow: '#0E5D66', belly: '#FFEAB5', wing: '#12737D', accent: '#FFC857' },
      outfit: 'pharaoh',
      dialogues: {
        intro: [
          { speaker: 'Nefer-Cheep', text: 'By Ra’s golden tailfeathers! Did you just tumble out of a shimmering mirage wearing tiny brass goggles?!' },
          { speaker: 'Chrono-Pip', text: 'Chrono-Pip, at your service! My scanner traced a Quantum Shard’s resonance right to the apex of your Great Pyramid!' },
          { speaker: 'Nefer-Cheep', text: 'Aha! That glowing blue jewel! A khamsin sandstorm blew my **3 Engraved Solar Tablets** up onto the cedar scaffolding—and woke the temple’s bronze scarab sentries!' },
          { speaker: 'Chrono-Pip', text: 'If I recover your 3 Solar Tablets so we can align the Sun Altar, will it focus a beam strong enough to unlock the next Temporal Rift?' }
        ],
        choices: [
          { label: '☀️ Deal! I’ll climb the Pyramid scaffolds.', action: 'accept' },
          { label: '📐 How do you build pyramids without cranes?', action: 'lore' }
        ],
        loreReply: [
          { speaker: 'Nefer-Cheep', text: 'Wet Nile silt in front of wooden sledges cuts friction in half! Geometry, teamwork, and plum-bob star alignment do the rest. Watch out for bronze scarabs up there!' }
        ],
        active: [
          { speaker: 'Nefer-Cheep', text: 'Leap across the sandstone scaffolds to collect all 3 Solar Tablets, then meet me at the Golden Sun Altar!' }
        ],
        deliver: [
          { speaker: 'Chrono-Pip', text: 'All 3 Solar Tablets recovered—hieroglyphs polished and ready!' },
          { speaker: 'Nefer-Cheep', text: 'MAGNIFICENT! Sliding them into the Sun Altar... Behold! The capstone prism catches the noon sun and shoots a beam straight into the eastern monolith!' },
          { speaker: 'Nefer-Cheep', text: 'I shall carve a tiny goggled star-bird beside the Pharaoh’s cartouche. Safe travels down the river of centuries!' }
        ],
        after: [
          { speaker: 'Nefer-Cheep', text: 'The Solar Prism beam is holding the eastern Temporal Rift wide open—go, friend!' }
        ]
      }
    },
    platforms: [
      { x: 690, y: 310, w: 140, kind: 'sandstone' },
      { x: 880, y: 245, w: 140, kind: 'sandstone' },
      { x: 1080, y: 182, w: 150, kind: 'sandstone' },
      { x: 1300, y: 265, w: 145, kind: 'sandstone' },
      { x: 1510, y: 202, w: 150, kind: 'sandstone' },
      { x: 1735, y: 278, w: 155, kind: 'sandstone' }
    ],
    items: [
      { id: 'b1', x: 1155, y: 142 },
      { id: 'b2', x: 1585, y: 162 },
      { id: 'b3', x: 1812, y: 238 }
    ],
    hazards: [
      { kind: 'patrol', subtype: 'scarab', x: 830, minX: 720, maxX: 980, y: 364, spd: 95 },
      { kind: 'spike', x: 1235, w: 40, h: 36 },
      { kind: 'patrol', subtype: 'scarab', x: 1460, minX: 1330, maxX: 1620, y: 364, spd: 112 },
      { kind: 'aerial', subtype: 'sandOrb', x: 1680, baseY: 225, amp: 36, spd: 2.3 }
    ],
    landmarks: [
      { kind: 'palmOasis', x: 250 },
      { kind: 'greatPyramid', x: 1160 },
      { kind: 'sphinxBird', x: 1935 }
    ]
  },

  {
    index: 2,
    id: 'classical',
    eraAudio: 'classical',
    chapterLabel: 'Chapter III',
    name: 'The Owl’s Paradox',
    year: '450 BCE',
    worldWidth: 2260,
    palette: {
      skyTop: '#121036',
      skyBot: '#432359',
      orb: '#FFF5CC',
      orbRim: '#FF85A6',
      far: '#261947',
      mid: '#4D2C6E',
      ground: '#D64876',
      groundShadow: '#8F244D',
      rim: '#FFD0E0',
      accent: '#4DC7EB',
      mote: '#FFC4D6'
    },
    itemMeta: { name: 'Axiom Scroll', plural: 'Axiom Scrolls', color: '#FFF7DC', core: '#FF5E7E', kind: 'scroll' },
    shrineMeta: { x: 555, name: 'Astrolabe Pedestal', kind: 'astrolabe', actionVerb: 'Calibrate Logic Gyroscope' },
    portalX: 2110,
    npc: {
      x: 455,
      name: 'Owl-crates',
      role: 'Philosopher of the Agora',
      voicePitch: 245,
      colors: { body: '#5D4EC7', shadow: '#3A2D91', belly: '#F2EBFF', wing: '#4638A8', accent: '#FFC857' },
      outfit: 'philosopher',
      riddle: {
        prompt: 'Owl-crates adjusts his olive wreath: "One final test of reason! What devours mountains, topples empires, never ceases moving, yet fits inside a single heartbeat?"',
        options: [
          { label: '⏳ Time itself!', correct: true },
          { label: '🐊 A very ambitious crocodile', correct: false, quip: 'Ha! Even the hungriest Nile croc naps after lunch. Think more cosmically!' },
          { label: '🏛️ Marble columns', correct: false, quip: 'Alas, even marble yields to wind and rain! Ask yourself WHAT wears marble away...' }
        ]
      },
      dialogues: {
        intro: [
          { speaker: 'Owl-crates', text: 'Fascinating! An unfeathered—no, VERY feathered biped drops from the heavens! Tell me, stranger: do you exist in the past, or am I a memory in your future?' },
          { speaker: 'Chrono-Pip', text: 'Uh, technically both if I don’t fix my Chrono-Pod! A spinning **Logic Gyroscope** fell near your Observatory!' },
          { speaker: 'Owl-crates', text: 'Indeed! It hums in geometric harmonies Pythagoras would weep over! Alas, an Aegean gust scattered my **3 Axiom Scrolls** across the temple colonnades.' },
          { speaker: 'Chrono-Pip', text: 'Let me guess: fetch the 3 Axiom Scrolls, and you’ll help me align the Gyroscope?' },
          { speaker: 'Owl-crates', text: 'Fetch the scrolls AND solve my Philosophical Paradox! Wisdom without inquiry is merely birdseed.' }
        ],
        choices: [
          { label: '📜 Challenge accepted, wise Owl-crates!', action: 'accept' },
          { label: '🔭 What are you measuring with that astrolabe?', action: 'lore' }
        ],
        loreReply: [
          { speaker: 'Owl-crates', text: 'Earth’s curved shadow across the Moon! Even centuries before rockets, geometry proves our world is a wondrous sphere drifting in cosmos!' }
        ],
        active: [
          { speaker: 'Owl-crates', text: 'Bound across the Doric temple roofs to gather all 3 Axiom Scrolls, minding the bronze hoplite automatons, then return to solve my riddle!' }
        ],
        deliver: [
          { speaker: 'Chrono-Pip', text: 'Time! Time devours mountains, builds civilizations, and lives inside every heartbeat!' },
          { speaker: 'Owl-crates', text: 'EUREKA! Truly a mind worthy of the Academy! I have seated your **Logic Gyroscope** inside the Astrolabe Pedestal!' },
          { speaker: 'Owl-crates', text: 'Look eastward—harmonic rings of pure geometry have opened your next doorway through the ages!' }
        ],
        after: [
          { speaker: 'Owl-crates', text: 'Know thyself, little Chrono-Bird—and step boldly through the eastern Rift!' }
        ]
      }
    },
    platforms: [
      { x: 685, y: 308, w: 140, kind: 'marble' },
      { x: 875, y: 240, w: 145, kind: 'marble' },
      { x: 1085, y: 295, w: 140, kind: 'marble' },
      { x: 1280, y: 215, w: 155, kind: 'marble' },
      { x: 1500, y: 162, w: 145, kind: 'marble' },
      { x: 1730, y: 248, w: 155, kind: 'marble' }
    ],
    items: [
      { id: 'c1', x: 948, y: 198 },
      { id: 'c2', x: 1572, y: 120 },
      { id: 'c3', x: 1808, y: 206 }
    ],
    hazards: [
      { kind: 'patrol', subtype: 'shield', x: 820, minX: 700, maxX: 990, y: 362, spd: 105 },
      { kind: 'aerial', subtype: 'prism', x: 1185, baseY: 215, amp: 42, spd: 2.5 },
      { kind: 'patrol', subtype: 'shield', x: 1450, minX: 1320, maxX: 1650, y: 362, spd: 118 },
      { kind: 'aerial', subtype: 'prism', x: 1690, baseY: 198, amp: 38, spd: 2.8 }
    ],
    landmarks: [
      { kind: 'amphitheater', x: 265 },
      { kind: 'parthenon', x: 1180 },
      { kind: 'oliveGrove', x: 1940 }
    ]
  },

  {
    index: 3,
    id: 'renaissance',
    eraAudio: 'renaissance',
    chapterLabel: 'Chapter IV',
    name: 'Wings of Florence',
    year: '1505 CE',
    worldWidth: 2260,
    palette: {
      skyTop: '#071B34',
      skyBot: '#15507A',
      orb: '#FFD470',
      orbRim: '#FFF7DC',
      far: '#0D2E52',
      mid: '#195E85',
      ground: '#00A8C6',
      groundShadow: '#006E8A',
      rim: '#B8F3FF',
      accent: '#FFC857',
      mote: '#B8F3FF'
    },
    itemMeta: { name: 'Brass Mainspring', plural: 'Brass Mainsprings', color: '#FFC857', core: '#FF5E7E', kind: 'gear' },
    shrineMeta: { x: 555, name: 'Ornithopter Launch Rig', kind: 'ornithopter', actionVerb: 'Launch Ornithopter & Upgrade Thrusters' },
    portalX: 2110,
    npc: {
      x: 455,
      name: 'Leo da Finchi',
      role: 'Renaissance Polymath Finch',
      voicePitch: 440,
      colors: { body: '#E63956', shadow: '#9E1B34', belly: '#FFE8CF', wing: '#B5223E', accent: '#FFC857' },
      outfit: 'renaissance',
      dialogues: {
        intro: [
          { speaker: 'Leo da Finchi', text: 'Bellissimo! Look at the aerodynamic curvature of your mini-jetpack! Hold still—I must sketch your primaries in my codex!' },
          { speaker: 'Chrono-Pip', text: 'You’re Leo da Finchi! My Aether Wing-Thruster blew a coupler, and the next Temporal Shard is tangled in your Ornithopter rig!' },
          { speaker: 'Leo da Finchi', text: 'Ah, my grand flying machine! My apprentices dropped **3 Brass Mainsprings** atop the clocktower gears while testing windup gliders!' },
          { speaker: 'Chrono-Pip', text: 'If I bring back those 3 Brass Mainsprings, we can test-fly your Ornithopter AND tune my Aether Glide thrusters!' }
        ],
        choices: [
          { label: '🎨 Let’s make aviation history, Maestro!', action: 'accept' },
          { label: '🪶 How did birds inspire your flying machine?', action: 'lore' }
        ],
        loreReply: [
          { speaker: 'Leo da Finchi', text: 'A bird is an instrument working according to mathematical law! Cambered wings create lift by curving air faster across the top. Now—up the clocktowers!' }
        ],
        active: [
          { speaker: 'Leo da Finchi', text: 'Hop across the clocktower ledges for all 3 Brass Mainsprings, dodge the rogue paper gliders, and return to my Ornithopter Rig!' }
        ],
        deliver: [
          { speaker: 'Chrono-Pip', text: 'Three precision Brass Mainsprings! Winding the Ornithopter torsion coil now...' },
          { speaker: 'Leo da Finchi', text: 'IT FLIES! *Magnifico!* Look at those canvas wings catch the Tuscan breeze! Centuries from now, mortals will dance among clouds!' },
          { speaker: 'Leo da Finchi', text: 'I also retrofitted your pack with **Aether Glide**—hold Jump mid-air to float gently! Now soar into that eastern Rift, mio amico!' }
        ],
        after: [
          { speaker: 'Leo da Finchi', text: 'Once you have tasted flight, your eyes will forever turn skyward! Onward to the Rift!' }
        ]
      }
    },
    platforms: [
      { x: 685, y: 310, w: 135, kind: 'clockwork' },
      { x: 865, y: 242, w: 140, kind: 'clockwork' },
      { x: 1065, y: 175, w: 145, kind: 'clockwork' },
      { x: 1275, y: 255, w: 150, kind: 'clockwork' },
      { x: 1495, y: 185, w: 145, kind: 'clockwork' },
      { x: 1720, y: 245, w: 160, kind: 'clockwork' }
    ],
    items: [
      { id: 'r1', x: 1138, y: 134 },
      { id: 'r2', x: 1568, y: 144 },
      { id: 'r3', x: 1800, y: 204 }
    ],
    hazards: [
      { kind: 'gearSaw', x: 825, w: 42, h: 42 },
      { kind: 'aerial', subtype: 'glider', x: 1010, baseY: 205, amp: 32, spd: 2.6 },
      { kind: 'gearSaw', x: 1440, w: 44, h: 44 },
      { kind: 'aerial', subtype: 'glider', x: 1650, baseY: 195, amp: 44, spd: 2.9 }
    ],
    landmarks: [
      { kind: 'easelStudio', x: 280 },
      { kind: 'duomoDome', x: 1190 },
      { kind: 'bellTower', x: 1940 }
    ]
  },

  {
    index: 4,
    id: 'industrial',
    eraAudio: 'industrial',
    chapterLabel: 'Chapter V',
    name: '1.21 Gigafeathers',
    year: '1885 CE',
    worldWidth: 2260,
    palette: {
      skyTop: '#190F1E',
      skyBot: '#522929',
      orb: '#FF9852',
      orbRim: '#FFD2A6',
      far: '#2D1A24',
      mid: '#5C332D',
      ground: '#DE6A31',
      groundShadow: '#8F3C1B',
      rim: '#FFD4A8',
      accent: '#00F5D4',
      mote: '#FFD2A6'
    },
    itemMeta: { name: 'Dynamo Coil', plural: 'Dynamo Coils', color: '#00F5D4', core: '#FFF7DC', kind: 'coil' },
    shrineMeta: { x: 555, name: 'Twin Tesla Substation', kind: 'tesla', actionVerb: 'Discharge 1.21 Gigafeathers' },
    portalX: 2110,
    npc: {
      x: 455,
      name: 'Nikola Spark-Wing',
      role: 'High-Voltage Dynamo Pigeon',
      voicePitch: 345,
      colors: { body: '#3B5B8C', shadow: '#223759', belly: '#DCE8FA', wing: '#2A436B', accent: '#00F5D4' },
      outfit: 'industrial',
      dialogues: {
        intro: [
          { speaker: 'Nikola Spark-Wing', text: 'Splendid! My atmospheric voltmeter spiked by ten thousand volts the instant you materialized!' },
          { speaker: 'Chrono-Pip', text: 'Whoa, cool top hat! I need a massive alternating-current surge to jump across eleven centuries back to Year 3026!' },
          { speaker: 'Nikola Spark-Wing', text: 'Eleven centuries?! That requires **1.21 Gigafeathers** of resonant AC output! Fortunately, my Twin Tesla Substation is right behind us—missing only **3 Copper Dynamo Coils** along the iron bridge!' },
          { speaker: 'Chrono-Pip', text: 'Remember, Leo tuned my Aether Glide—I can float right over those steam vents and grab all 3 Coils!' }
        ],
        choices: [
          { label: '⚡ Let’s light up the century, Nikola!', action: 'accept' },
          { label: '🔌 Why alternating current over direct current?', action: 'lore' }
        ],
        loreReply: [
          { speaker: 'Nikola Spark-Wing', text: 'Transformers step AC up to high voltage so power travels hundreds of miles over thin copper wires without fading into heat—powering entire cities!' }
        ],
        active: [
          { speaker: 'Nikola Spark-Wing', text: 'Traverse the riveted iron girders for all 3 Dynamo Coils, watch for steam jets and arc drones, then throw the Substation switch!' }
        ],
        deliver: [
          { speaker: 'Chrono-Pip', text: 'All 3 Copper Dynamo Coils bolted in! Throwing the master knife-switch!' },
          { speaker: 'Nikola Spark-Wing', text: 'BEHOLD THE SYMPHONY OF ELECTRONS! Clean cyan lightning arcing straight into the Temporal Conduit!' },
          { speaker: 'Nikola Spark-Wing', text: 'Give the future my warmest regards, little pigeon of tomorrow—tell them the night is bright!' }
        ],
        after: [
          { speaker: 'Nikola Spark-Wing', text: 'The Substation is pumping 1.21 Gigafeathers into the Rift! Year 3026 awaits you east of the bridge!' }
        ]
      }
    },
    platforms: [
      { x: 685, y: 306, w: 145, kind: 'iron' },
      { x: 880, y: 235, w: 145, kind: 'iron' },
      { x: 1085, y: 168, w: 150, kind: 'iron' },
      { x: 1295, y: 245, w: 150, kind: 'iron' },
      { x: 1510, y: 174, w: 150, kind: 'iron' },
      { x: 1735, y: 238, w: 155, kind: 'iron' }
    ],
    items: [
      { id: 'i1', x: 1160, y: 128 },
      { id: 'i2', x: 1585, y: 132 },
      { id: 'i3', x: 1812, y: 196 }
    ],
    hazards: [
      { kind: 'geyser', subtype: 'steam', x: 830, w: 32, h: 52, phase: 0.5 },
      { kind: 'patrol', subtype: 'sparkBot', x: 1030, minX: 900, maxX: 1210, y: 362, spd: 122 },
      { kind: 'geyser', subtype: 'steam', x: 1465, w: 32, h: 54, phase: 2.3 },
      { kind: 'aerial', subtype: 'arcOrb', x: 1665, baseY: 196, amp: 46, spd: 3.1 }
    ],
    landmarks: [
      { kind: 'factoryPipes', x: 255 },
      { kind: 'ironBridge', x: 1180 },
      { kind: 'zeppelinSky', x: 1620 }
    ]
  },

  {
    index: 5,
    id: 'unwritten-future',
    eraAudio: 'unwritten-future',
    chapterLabel: 'Chapter VI · Finale',
    name: 'Orbital Nexus 3026',
    year: '3026 CE · Home Timeline',
    worldWidth: 2260,
    palette: {
      skyTop: '#04091E',
      skyBot: '#122C6E',
      orb: '#4DC7EB',
      orbRim: '#00F5D4',
      far: '#0B1A4A',
      mid: '#173782',
      ground: '#2E6BE6',
      groundShadow: '#1A3F99',
      rim: '#7CF7FF',
      accent: '#00F5D4',
      mote: '#7CF7FF'
    },
    itemMeta: { name: 'Quantum Core', plural: 'Quantum Cores', color: '#00F5D4', core: '#FF5E7E', kind: 'quantum' },
    shrineMeta: { x: 555, name: 'Grand Chrono-Citadel Core', kind: 'citadelCore', actionVerb: 'Seal Timeline & Dock Chrono-Pod' },
    portalX: 2110,
    npc: {
      x: 455,
      name: 'Commander Astra',
      role: 'Director of the Chrono-Corps',
      voicePitch: 495,
      colors: { body: '#7C4DFF', shadow: '#4823A6', belly: '#E4F9FF', wing: '#5B2CC9', accent: '#00F5D4' },
      outfit: 'future',
      dialogues: {
        intro: [
          { speaker: 'Commander Astra', text: 'CHRONO-PIP! Your signal vanished for 0.004 seconds on our sensors—yet your hull carries volcanic ash, Nile gold, marble dust, Tuscan paint, and Tesla ozone!' },
          { speaker: 'Chrono-Pip', text: 'Commander Astra! I made it home! Look along the Nexus Promenade—are those holographic statues of Ignis, Nefer-Cheep, Owl-crates, Leo, and Nikola?!' },
          { speaker: 'Commander Astra', text: 'They’re the **Founders’ Constellations**! Historical records always spoke of a mysterious goggled sky-bird who helped spark humanity’s greatest turning points—it was YOU all along!' },
          { speaker: 'Commander Astra', text: 'Three final **Quantum Cores** are drifting above the Hall of Ancestors. Gather them to seal the paradox rift forever!' }
        ],
        choices: [
          { label: '🌌 Let’s seal the timeline and come home!', action: 'accept' },
          { label: '🌍 How is Earth doing in Year 3026?', action: 'lore' }
        ],
        loreReply: [
          { speaker: 'Commander Astra', text: 'Rewilded forests, fusion star-harbors, and orbital solar rings! Every small act of curiosity across history compounded into a flourishing planet.' }
        ],
        active: [
          { speaker: 'Commander Astra', text: 'Glide across the anti-grav crystal pads above the Ancestor Statues, gather all 3 Quantum Cores, and dock at the Citadel Core!' }
        ],
        deliver: [
          { speaker: 'Chrono-Pip', text: 'Final three Quantum Cores locked into the Citadel Cradle! Paradox variance dropping to zero!' },
          { speaker: 'Commander Astra', text: 'Quantum Core at 100%! Step into the Starlight Nexus Beacon to the east, Captain Pip—the entire Chrono-Corps is ready to celebrate your odyssey!' }
        ],
        after: [
          { speaker: 'Commander Astra', text: 'Head east into the Starlight Nexus Beacon to complete your Odyssey Through Time!' }
        ]
      }
    },
    platforms: [
      { x: 685, y: 304, w: 145, kind: 'crystal' },
      { x: 885, y: 232, w: 145, kind: 'crystal' },
      { x: 1095, y: 166, w: 150, kind: 'crystal' },
      { x: 1310, y: 236, w: 150, kind: 'crystal' },
      { x: 1525, y: 164, w: 150, kind: 'crystal' },
      { x: 1745, y: 228, w: 160, kind: 'crystal' }
    ],
    items: [
      { id: 'q1', x: 1170, y: 124 },
      { id: 'q2', x: 1600, y: 122 },
      { id: 'q3', x: 1825, y: 186 }
    ],
    hazards: [
      { kind: 'aerial', subtype: 'paradox', x: 985, baseY: 205, amp: 44, spd: 2.8 },
      { kind: 'aerial', subtype: 'paradox', x: 1420, baseY: 196, amp: 48, spd: 3.0 },
      { kind: 'aerial', subtype: 'paradox', x: 1690, baseY: 192, amp: 42, spd: 3.2 }
    ],
    landmarks: [
      { kind: 'holoStatues', x: 820 },
      { kind: 'biodome', x: 1440 },
      { kind: 'chronoPodRestored', x: 1975 }
    ]
  }
];
