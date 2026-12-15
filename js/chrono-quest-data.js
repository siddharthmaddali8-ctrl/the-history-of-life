// "Chrono-Bird: Odyssey Through Time" — 12-Chapter Epic Campaign (10 Boss Fights!)
// Order of the Stolen Hour Lore, Codex Dossiers, 12 Era Allies, Minion-Summoning Bosses & Cutscenes

export const CHRONO_LORE_CODEX = [
  {
    id: 'lore-origin',
    unlockChapter: 0,
    code: 'FILE 00 · CLASSIFIED ORIGIN',
    title: 'The Fall of Archivist Aurelius',
    subtitle: 'How the Order of the Stolen Hour was born (Year 3021)',
    body: [
      'Five years before the Quantum Crash, Lord Temporis was not a monster—he was Archivist Aurelius, the revered founder of the Chrono-Corps and young Chrono-Pip’s own mentor.',
      'During the Deep Horizon Survey of 3021, Aurelius tuned the Orbital Observatory past the edge of Year 3026—peering trillions of years forward into the Heat Death of the Universe, when every star cools to ash and every song humanity ever sang fades into absolute silence.',
      'Grief broke him. "If time devours everything we love," Aurelius whispered to the empty observatory, "then time itself is the tyrant." Using a collapsed pulsar shard, he forged the Hollow Hourglass and founded the Order of the Stolen Hour—a secret cult sworn to drain humanity’s breakthroughs and freeze Earth inside one painless, unchanging Eternal Amber Moment.'
    ]
  },
  {
    id: 'lore-pip',
    unlockChapter: 0,
    code: 'FILE 01 · TARGET DOSSIER',
    title: 'Why They Hunt Chrono-Pip',
    subtitle: 'The Entropy Seed & the Betrayal of Mentor and Cadet',
    body: [
      'When Aurelius fled the Chrono-Corps as Lord Temporis, only one thing stood between his Cult and freezing all of history: the Entropy Seed—a living quantum stabilizer locked inside Patrol Pod #07 that keeps Earth’s arrow of time flowing forward.',
      'Cadet Chrono-Pip was the pilot who refused to hand it over. Worse for Temporis, the Seed cannot be destroyed without shattering the Hollow Hourglass itself.',
      'So Temporis made a ruthless choice: he ambushed his own former student above Orbital Nexus and blasted Pip 1.5 million years into the past—hoping Pip would be marooned forever at the Dawn of Fire while the Cult’s 9 Lieutenants dismantled civilization era by era.'
    ]
  },
  {
    id: 'lore-ancients',
    unlockChapter: 1,
    code: 'FILE 02 · ANCIENT DIVISION',
    title: 'Harvester, Anubis-Claw & Chrono-Rex',
    subtitle: 'How the Cult tried to halt Farming, Pyramids, and Empire',
    body: [
      'To keep humanity small and unchanging, Temporis deployed three ancient wardens: the Mammoth-Tusk Harvester to freeze Neolithic seeds, former historian Dr. Khepri (Anubis-Claw) to trap Egypt’s Golden Age in amber, and Centurion Chrono-Rex to lock Rome in an endless loop of stone.',
      'Each believed permanence was mercy—forgetting that a seed that never sprouts never feeds a single flock.'
    ]
  },
  {
    id: 'lore-medieval',
    unlockChapter: 5,
    code: 'FILE 03 · THE SUMMONERS',
    title: 'Corvus, Inquisitor & Volt-Wraith',
    subtitle: 'Why the Later Cult Lieutenants Summon Time-Minions',
    body: [
      'Realizing a single Lieutenant couldn’t stop Chrono-Pip alone, Temporis unlocked the Hollow Hourglass’s Echo-Forge—granting Plague-Alchemist Corvus, the Clockwork Inquisitor, and Baron Volt-Wraith the power to summon Chrono-Minions directly out of stolen seconds.',
      'From hooded Chrono-Crows to windup brass finches and crackling Arc-Sparks, each minion is a splinter of stolen time—shattering them releases brief sparks of vitality back to Pip.'
    ]
  },
  {
    id: 'lore-modern',
    unlockChapter: 8,
    code: 'FILE 04 · MODERN & ORBITAL DIVISION',
    title: 'Fallout-Kite, Eclipse-Owl & Null-Pointer',
    subtitle: 'The Cult’s Last Three Walls Before Year 3026',
    body: [
      'As Pip approached the modern era, Temporis threw his deadliest specialists in the way: General Fallout-Kite (1945) to trap Earth beneath atomic ash, Orbital Eclipse-Owl (1969) to sever Apollo 11 from the Moon, and the rogue Glitch-Archon Null-Pointer Seraph (2035) to wipe human memory from the global neural grid.'
    ]
  },
  {
    id: 'lore-paradox',
    unlockChapter: 11,
    code: 'FILE 05 · FINAL TRANSCRIPT',
    title: 'The Relay of Life',
    subtitle: 'The truth Lord Temporis never saw in his star charts',
    body: [
      'Archivist Aurelius looked at the end of the universe and saw only loss. He never realized that the Entropy Seed inside Pip’s pod wasn’t a machine—it was the resonance of every bond Pip forged across 1.5 million years.',
      'Fire, harvest, pyramids, inquiry, aqueducts, libraries, flight, lightning, peace, moonwalks, and open knowledge. Time isn’t a thief—it is the canvas that lets finite creatures make something infinite together.'
    ]
  }
];

export const CHRONO_CUTSCENES = {
  intro: {
    id: 'intro',
    title: 'PROLOGUE · THE ORDER OF THE STOLEN HOUR',
    eraId: 'fire-dawn',
    beats: [
      {
        shot: 'orbit',
        duration: 5.4,
        speaker: 'Chrono-Archives (Year 3021)',
        text: 'Five years ago, Archivist Aurelius peered past Year 3026 and witnessed the Heat Death of the Universe. Terrified of losing everything to time, he forged the Hollow Hourglass and founded the ORDER OF THE STOLEN HOUR.'
      },
      {
        shot: 'orbit',
        duration: 5.2,
        speaker: 'Chrono-Pip (Patrol Pod #07)',
        text: 'Aurelius was my mentor—until he became LORD TEMPORIS. Tonight he ambushed my patrol above Orbital Nexus to steal the Entropy Seed that keeps Earth’s timeline moving forward!'
      },
      {
        shot: 'plunge',
        duration: 5.4,
        speaker: 'Lord Temporis (Transmission)',
        text: '"I cannot destroy your Entropy Seed, Pip—so I’ll bury you 1.5 million years in the past! While you freeze at the Dawn of Fire, my 9 Cult Lieutenants will drain every era into eternal amber!"'
      },
      {
        shot: 'crater',
        duration: 5.4,
        speaker: 'Chrono-Pip',
        text: '*Cough* My pod is wrecked in 1,500,000 BCE... and a Cult siphon just snuffed out this tribe’s First Flame! Sorry, Mentor—I’m fighting back through every single era to stop you!'
      }
    ]
  },
  warp: [
    { title: 'JUMP 1 · 1,500,000 BCE → 10,000 BCE', speaker: 'Chrono-Pod Scanner', text: 'First Flame restored! Detecting a frost-armored Cult Beast-Warden—MAMMOTH-TUSK HARVESTER—freezing the first Neolithic farms!' },
    { title: 'JUMP 2 · 10,000 BCE → 2,500 BCE', speaker: 'Chrono-Pod Scanner', text: 'The Harvest lives! Tracking Cult Lieutenant ANUBIS-CLAW draining the Nile Kingdom atop the Great Pyramid...' },
    { title: 'JUMP 3 · 2,500 BCE → 450 BCE', speaker: 'Chrono-Pod Scanner', text: 'Anubis-Claw defeated! Next Cult anomaly: violet Stasis Bubbles and a disguised Cult Spy inside the Classical Agora!' },
    { title: 'JUMP 4 · 450 BCE → 50 BCE', speaker: 'Chrono-Pod Scanner', text: 'Cult Spy unmasked! Detecting bronze battle-horns in Imperial Rome—CENTURION CHRONO-REX has seized the Great Aqueducts!' },
    { title: 'JUMP 5 · 50 BCE → 1250 CE', speaker: 'Chrono-Pod Scanner', text: 'Centurion Chrono-Rex defeated! WARNING: Temporis unlocked the Echo-Forge—PLAGUE-ALCHEMIST CORVUS is summoning Cult Minions in 1250 CE!' },
    { title: 'JUMP 6 · 1250 CE → 1505 CE', speaker: 'Chrono-Pod Scanner', text: 'Medieval Abbey saved! Incoming brass wingbeats over Florence—THE CLOCKWORK INQUISITOR and his windup minions!' },
    { title: 'JUMP 7 · 1505 CE → 1885 CE', speaker: 'Chrono-Pod Scanner', text: 'Inquisitor grounded! High-voltage spike in 1885 CE: BARON VOLT-WRAITH and his Arc-Spark swarm are arming a Time-Bomb!' },
    { title: 'JUMP 8 · 1885 CE → 1945 CE', speaker: 'Chrono-Pod Scanner', text: 'Volt-Wraith overloaded! Alert in 1945 CE: GENERAL FALLOUT-KITE and his Isotope Drones are threatening an endless nuclear winter!' },
    { title: 'JUMP 9 · 1945 CE → 1969 CE', speaker: 'Chrono-Pod Scanner', text: 'Atomic Horizon secured! Blasting into Lunar Orbit—ORBITAL ECLIPSE-OWL is intercepting Apollo 11 with Cult satellites!' },
    { title: 'JUMP 10 · 1969 CE → 2035 CE', speaker: 'Chrono-Pod Scanner', text: 'Moon landing saved! Diving into the neon Neural Grid of 2035 CE—NULL-POINTER SERAPH is erasing human history’s archives!' },
    { title: 'FINAL LEAP · 2035 CE → 3026 CE', speaker: 'Chrono-Pod Scanner', text: 'ALL NINE LIEUTENANTS HAVE FALLEN! Breaking into Orbital Nexus 3026 to confront LORD TEMPORIS and his Hourglass Acolytes!' }
  ],
  finale: {
    id: 'finale',
    title: 'EPILOGUE · THE RETURNED CENTURIES',
    eraId: 'unwritten-future',
    beats: [
      {
        shot: 'citadel',
        duration: 5.4,
        speaker: 'Commander Astra',
        text: 'The Hollow Hourglass has shattered! Billions of stolen hours are rushing back across all 12 eras—and Archivist Aurelius finally lowered his mask, weeping at the light he almost froze.'
      },
      {
        shot: 'constellations',
        duration: 5.8,
        speaker: 'Commander Astra',
        text: 'From Ignis’s first spark to Apollo’s lunar footprints and Ada’s quantum network... Temporis feared that fleeting things don’t matter. You proved they matter BECAUSE we pass them forward.'
      },
      {
        shot: 'celebration',
        duration: 5.5,
        speaker: 'Chrono-Pip',
        text: 'Ten bosses down, twelve eras saved, and the stars still have billions of years left to shine. Chrono-Pod #07, reporting home!'
      }
    ]
  }
};

export const CHRONO_CHAPTERS = [
  // --------------------------------------------------------------------------
  // CHAPTER 1: DAWN OF FIRE — TORCH BRAZIER RELAY (1,500,000 BCE)
  // --------------------------------------------------------------------------
  {
    index: 0,
    id: 'fire-dawn',
    eraAudio: 'fire-dawn',
    missionType: 'braziers',
    chapterLabel: 'Ch I · Fire',
    name: 'Dawn of Fire',
    year: '1,500,000 BCE',
    worldWidth: 2260,
    palette: {
      skyTop: '#120724', skyBot: '#3E1535', orb: '#FF6B2B', orbRim: '#FFE066',
      far: '#250D2E', mid: '#471B33', ground: '#5E2328', groundShadow: '#381119',
      rim: '#FF7B3A', accent: '#FFC857', mote: '#FF9E5E'
    },
    shrineMeta: { x: 545, name: 'Tribal Stone Hearth', kind: 'hearth', actionVerb: 'Ignite the First Flame' },
    portalX: 2110,
    braziers: [
      { id: 'br1', x: 945, y: 248, label: 'West Ridge Brazier' },
      { id: 'br2', x: 1392, y: 226, label: 'Caldera Brazier' },
      { id: 'br3', x: 1822, y: 218, label: 'East Peak Brazier' }
    ],
    npc: {
      x: 455, name: 'Ignis', role: 'Elder Ember-Beak',
      colors: { body: '#BF3F2C', shadow: '#7D2018', belly: '#F5B587', wing: '#8F291E', accent: '#FFC857' },
      outfit: 'elder',
      dialogues: {
        intro: [
          { speaker: 'Ignis', text: 'SKY-BIRD! Hooded ravens wearing cracked hourglasses dropped out of a purple rift and STOLE our tribe’s fire—whispering that "nothing should ever change or burn out!"' },
          { speaker: 'Chrono-Pip', text: 'The Order of the Stolen Hour! My former mentor Lord Temporis exiled me here so I couldn’t stop his 9 Lieutenants from freezing history!' },
          { speaker: 'Ignis', text: 'Carry this **Live Ember Torch** east and **ignite all 3 Signal Braziers** to shatter their Chrono-Fog! Choose my tribal blessing:' }
        ],
        choices: [
          { label: '🔥 Ember-Speed Blessing (Rapid Chrono-Pulse!)', action: 'buff_speed' },
          { label: '🛡️ Obsidian Heart Blessing (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Ignis', text: 'Wildfire in your wings! Blast Cult drones with `[F]` and light all 3 Signal Braziers!' }],
          buff_hearts: [{ speaker: 'Ignis', text: 'Volcanic stone guards you (+2 Hearts)! Go ignite all 3 Signal Braziers!' }]
        },
        active: [{ speaker: 'Ignis', text: 'Ignite all 3 Signal Braziers eastward to burn back the Cult’s frost!' }],
        deliver: [
          { speaker: 'Ignis', text: 'THE FIRST FLAME LIVES! Leap into the eastern Rift and stop Temporis’s Cult across the ages!' }
        ],
        after: [{ speaker: 'Ignis', text: 'Our valley burns warm and free! Head into the eastern Rift!' }]
      }
    },
    platforms: [
      { x: 690, y: 312, w: 135, kind: 'basalt' }, { x: 875, y: 248, w: 145, kind: 'basalt' },
      { x: 1110, y: 298, w: 150, kind: 'basalt' }, { x: 1315, y: 226, w: 155, kind: 'basalt' },
      { x: 1545, y: 288, w: 140, kind: 'basalt' }, { x: 1740, y: 218, w: 165, kind: 'basalt' }
    ],
    hazards: [
      { kind: 'geyser', x: 825, w: 34, h: 46, phase: 0.2 },
      { kind: 'patrol', subtype: 'cinder', x: 1140, minX: 1040, maxX: 1270, y: 362, spd: 85, destructible: true },
      { kind: 'geyser', x: 1495, w: 34, h: 48, phase: 2.1 },
      { kind: 'patrol', subtype: 'cinder', x: 1790, minX: 1680, maxX: 1960, y: 362, spd: 105, destructible: true }
    ],
    landmarks: [
      { kind: 'crashedPod', x: 135 }, { kind: 'caveArt', x: 310 },
      { kind: 'volcano', x: 1220 }, { kind: 'totemRocks', x: 1960 }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 2: NEW BOSS I — MAMMOTH-TUSK HARVESTER (10,000 BCE · NEOLITHIC)
  // --------------------------------------------------------------------------
  {
    index: 1,
    id: 'neolithic',
    eraAudio: 'neolithic',
    missionType: 'boss',
    chapterLabel: 'Ch II · Boss I',
    name: 'Mammoth-Tusk Harvester',
    year: '10,000 BCE',
    worldWidth: 1680,
    palette: {
      skyTop: '#082026', skyBot: '#1A5248', orb: '#B7FF9E', orbRim: '#FFF7DC',
      far: '#103534', mid: '#1E614D', ground: '#2EA866', groundShadow: '#1A6B41',
      rim: '#C4FFAD', accent: '#00F5D4', mote: '#B7FF9E'
    },
    shrineMeta: { x: 550, name: 'Fertile Seed Cairn', kind: 'hearth', actionVerb: 'Thaw the First Harvest' },
    portalX: 1520,
    bossConfig: {
      id: 'mammoth',
      attackStyle: 'icicle_stomp',
      name: 'MAMMOTH-TUSK HARVESTER',
      title: 'Cult Beast-Warden · Frost of the Valley',
      maxHp: 5,
      arenaMinX: 680, arenaMaxX: 1400, spawnX: 1180, spawnY: 235,
      color: '#4DC7EB', accent: '#B7FF9E',
      pylons: [
        { id: 'n1', x: 860, y: 248, kind: 'solarMirror', label: 'West Sun-Seed Totem' },
        { id: 'n2', x: 1200, y: 235, kind: 'solarMirror', label: 'High Glacier Totem' }
      ],
      preFightDialogue: [
        { speaker: 'MAMMOTH-TUSK HARVESTER', text: 'Farms build villages, villages build cities, cities build starships! Lord Temporis ordered me to keep the Ice Age eternal!' },
        { speaker: 'Chrono-Pip', text: 'You’re freezing the Fertile Crescent’s very first wheat crop! Time to melt that ivory frost-armor!' }
      ],
      taunt: '"The Ice Age will NEVER end! Taste glacier frost!"',
      defeatLine: '"My frost-core—melting! The green valley is thawing... Anubis-Claw awaits you on the Nile!"'
    },
    npc: {
      x: 455, name: 'Flora-Beak', role: 'First Seed-Keeper',
      colors: { body: '#2EC4B6', shadow: '#167D73', belly: '#FFF7DC', wing: '#1E9E91', accent: '#FFC857' },
      outfit: 'elder',
      dialogues: {
        intro: [
          { speaker: 'Flora-Beak', text: 'Sky-Bird! We just planted humanity’s very first wheat seeds when a frost-armored **MAMMOTH-TUSK HARVESTER** marched in from a purple rift to freeze the valley!' },
          { speaker: 'Flora-Beak', text: 'Trigger our **Sun-Seed Totems (`[E]`)** on the terrace ledges and blast him with `[F]` Chrono-Pulse! Pick my harvest blessing:' }
        ],
        choices: [
          { label: '⚡ Sun-Sprout Pulse (Rapid Fire!)', action: 'buff_speed' },
          { label: '❤️ Wild Berry Feast (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Flora-Beak', text: 'Sun-Sprout rapid pulse ready! Step east and thaw the Harvester!' }],
          buff_hearts: [{ speaker: 'Flora-Beak', text: 'Hearty harvest (+2 Hearts)! Go defeat Mammoth-Tusk Harvester!' }]
        },
        active: [{ speaker: 'Flora-Beak', text: 'Mammoth-Tusk Harvester is freezing the eastern terraces—blast him with `[F]` or fire the Sun-Seed Totems (`[E]`)!' }],
        deliver: [{ speaker: 'Flora-Beak', text: 'THE VALLEY IS GREEN AGAIN! Humanity’s first harvest is saved—leap east to Ancient Egypt!' }],
        after: [{ speaker: 'Flora-Beak', text: 'The wheat grows tall! Head into the eastern Temporal Rift!' }]
      }
    },
    bouncePads: [{ x: 985, y: 384, power: -700, color: '#B7FF9E' }],
    platforms: [
      { x: 700, y: 316, w: 120, kind: 'basalt' },
      { x: 800, y: 248, w: 125, kind: 'basalt' },
      { x: 1090, y: 235, w: 220, kind: 'basalt' },
      { x: 1280, y: 312, w: 110, kind: 'basalt' }
    ],
    hazards: [],
    landmarks: [
      { kind: 'oliveGrove', x: 250 }, { kind: 'totemRocks', x: 1050 }, { kind: 'oliveGrove', x: 1410 }
    ]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 3: BOSS II — ANUBIS-CLAW, THE SAND-SIPHON (2,500 BCE · EGYPT)
  // --------------------------------------------------------------------------
  {
    index: 2,
    id: 'bronze-age',
    eraAudio: 'bronze-age',
    missionType: 'boss',
    chapterLabel: 'Ch III · Boss II',
    name: 'Anubis-Claw’s Pyramid',
    year: '2,500 BCE',
    worldWidth: 1680,
    palette: {
      skyTop: '#1D1026', skyBot: '#6E3C22', orb: '#FFE066', orbRim: '#FFF7DC',
      far: '#3E211C', mid: '#7A4525', ground: '#DE8F2A', groundShadow: '#9E5A16',
      rim: '#FFF1AD', accent: '#FFD166', mote: '#FFE89E'
    },
    shrineMeta: { x: 550, name: 'Golden Sun Obelisk', kind: 'obeliskAltar', actionVerb: 'Unseal Nile Rift' },
    portalX: 1520,
    bossConfig: {
      id: 'anubis',
      attackStyle: 'sand_siphon',
      name: 'ANUBIS-CLAW',
      title: 'Cult Lieutenant · The Sand-Siphon',
      maxHp: 5,
      arenaMinX: 680, arenaMaxX: 1400, spawnX: 1180, spawnY: 225,
      color: '#9B5CFF', accent: '#FFD166',
      pylons: [
        { id: 'm1', x: 865, y: 252, kind: 'solarMirror', label: 'West Solar Mirror' },
        { id: 'm2', x: 1230, y: 252, kind: 'solarMirror', label: 'East Solar Mirror' }
      ],
      preFightDialogue: [
        { speaker: 'ANUBIS-CLAW', text: 'So Aurelius’s favorite little cadet crawled out of the Stone Age! I was Dr. Khepri once—I watched ten thousand kingdoms crumble into desert sand.' },
        { speaker: 'Chrono-Pip', text: 'Dr. Khepri?! Draining the builders’ lifespans into a Cult hourglass isn’t preserving Egypt—it’s caging it!' }
      ],
      taunt: '"Better eternal golden amber than dust! Hand over the Entropy Seed!"',
      defeatLine: '"My Sand-Siphon—cracking! Warn the Classical Agora, Pip—our Spy is already inside!"'
    },
    npc: {
      x: 455, name: 'Nefer-Cheep', role: 'Royal Pyramid Architect',
      colors: { body: '#1896A0', shadow: '#0E5D66', belly: '#FFEAB5', wing: '#12737D', accent: '#FFC857' },
      outfit: 'pharaoh',
      dialogues: {
        intro: [
          { speaker: 'Nefer-Cheep', text: 'By Ra’s wings! **ANUBIS-CLAW** seized our Great Pyramid to freeze Egypt’s Golden Age forever! Trigger my **Solar Mirrors (`[E]`)** and blast him with `[F]`!' }
        ],
        choices: [
          { label: '⚡ Overcharge Chrono-Pulse (Rapid Fire!)', action: 'buff_speed' },
          { label: '❤️ Drink Golden Nile Elixir (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Nefer-Cheep', text: 'Blazing with Ra’s noon sun! Confront Anubis-Claw to the east!' }],
          buff_hearts: [{ speaker: 'Nefer-Cheep', text: 'Vitality restored (+2 Hearts)! Step east to face Anubis-Claw!' }]
        },
        active: [{ speaker: 'Nefer-Cheep', text: 'Anubis-Claw hovers east! Use `[F]`, stomp, or fire my Solar Mirrors (`[E]`)!' }],
        deliver: [{ speaker: 'Nefer-Cheep', text: 'VICTORY!! Stolen decades are flooding back to the Nile—now hurry to Classical Greece!' }],
        after: [{ speaker: 'Nefer-Cheep', text: 'Leap into the eastern Temporal Rift!' }]
      }
    },
    platforms: [
      { x: 690, y: 318, w: 115, kind: 'sandstone' },
      { x: 810, y: 252, w: 115, kind: 'sandstone' },
      { x: 965, y: 184, w: 170, kind: 'sandstone' },
      { x: 1175, y: 252, w: 115, kind: 'sandstone' },
      { x: 1295, y: 318, w: 115, kind: 'sandstone' }
    ],
    hazards: [],
    landmarks: [{ kind: 'palmOasis', x: 250 }, { kind: 'greatPyramid', x: 1050 }, { kind: 'sphinxBird', x: 1410 }]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 4: CLASSICAL POLIS — STASIS CONSPIRACY MYSTERY (450 BCE)
  // --------------------------------------------------------------------------
  {
    index: 3,
    id: 'classical',
    eraAudio: 'classical',
    missionType: 'mystery',
    chapterLabel: 'Ch IV · Mystery',
    name: 'The Stasis Conspiracy',
    year: '450 BCE',
    worldWidth: 2260,
    palette: {
      skyTop: '#121036', skyBot: '#432359', orb: '#FFF5CC', orbRim: '#FF85A6',
      far: '#261947', mid: '#4D2C6E', ground: '#D64876', groundShadow: '#8F244D',
      rim: '#FFD0E0', accent: '#4DC7EB', mote: '#FFC4D6'
    },
    shrineMeta: { x: 555, name: 'Astrolabe Pedestal', kind: 'astrolabe', actionVerb: 'Break Agora Stasis' },
    portalX: 2110,
    suspects: [
      {
        id: 's1', x: 945, y: 240, name: 'Pythagoras-Finch', role: 'Geometer of Samos',
        colors: { body: '#2EC4B6', shadow: '#167D73', belly: '#FFF7DC', wing: '#1E9E91', accent: '#FFC857' },
        outfit: 'philosopher', isSpy: false,
        prompt: 'Pythagoras-Finch blinks out of stasis: "Prove I’m no Cult spy—what connects the sides of a right triangle?"',
        options: [
          { label: '📐 a² + b² = c² (Free him!)', correct: true, reply: '"Exactamundo! Watch out eastward—one scholar is hiding a purple hourglass under his toga!"' },
          { label: '⏳ Steal time = infinite triangles', correct: false, reply: '"Nonsense! Try the real math!"' }
        ]
      },
      {
        id: 's2', x: 1410, y: 215, name: 'Archimedes-Crow', role: 'Inventor of Levers',
        colors: { body: '#4895EF', shadow: '#2759A8', belly: '#F1F8FF', wing: '#3474C9', accent: '#00F5D4' },
        outfit: 'philosopher', isSpy: false,
        prompt: 'Archimedes-Crow shakes off frost: "Quick—what did I shout when water overflowed my bathtub?"',
        options: [
          { label: '🛁 EUREKA! (Free him!)', correct: true, reply: '"YES! Unmask the disguised Cult spy near the Olive Grove!"' },
          { label: '🐊 CROCODILE!', correct: false, reply: '"Wrong river! Think Greek for ‘I found it!’"' }
        ]
      },
      {
        id: 's3', x: 1815, y: 248, name: '“Socrates-Raven”', role: 'Suspicious Scholar',
        colors: { body: '#7209B7', shadow: '#3A0CA3', belly: '#E0AAFF', wing: '#560BAD', accent: '#FF4D79' },
        outfit: 'elder', isSpy: true,
        prompt: '“Socrates-Raven” clutches a ticking violet hourglass: "Why fight for a fleeting world, Pip, when Eternal Amber hurts no one?"',
        options: [
          { label: '🕵️ UNMASK HIM! Curiosity can’t be caged!', correct: true, reply: '"CURSES! Centurion Chrono-Rex will crush you in Rome, 50 BCE!"' },
          { label: '🤝 Eternal Amber sounds peaceful...', correct: false, reply: '"No! A museum isn’t peace—UNMASK him!"' }
        ]
      }
    ],
    npc: {
      x: 455, name: 'Owl-crates', role: 'Philosopher of the Agora',
      colors: { body: '#5D4EC7', shadow: '#3A2D91', belly: '#F2EBFF', wing: '#4638A8', accent: '#FFC857' },
      outfit: 'philosopher',
      dialogues: {
        intro: [
          { speaker: 'Owl-crates', text: 'The Order locked our Academy in violet Stasis AND planted a **disguised Cult Spy**! Interrogate all 3 figures (`[E]`), free my thinkers, and UNMASK the spy!' }
        ],
        choices: [
          { label: '🕵️ Detective Pip is on the case!', action: 'accept' },
          { label: '❤️ Wisdom & Bonus Hearts first!', action: 'buff_hearts' }
        ],
        buffReplies: { buff_hearts: [{ speaker: 'Owl-crates', text: 'Calm mind, strong heart (+2 Hearts)! Go unmask the spy!' }] },
        active: [{ speaker: 'Owl-crates', text: 'Interrogate all 3 figures (`[E]`) across the temples!' }],
        deliver: [{ speaker: 'Owl-crates', text: 'The Agora is free! Next Rift locked onto Imperial Rome—50 BCE!' }],
        after: [{ speaker: 'Owl-crates', text: 'Step through the eastern Rift, Detective Pip!' }]
      }
    },
    platforms: [
      { x: 685, y: 308, w: 140, kind: 'marble' }, { x: 875, y: 240, w: 145, kind: 'marble' },
      { x: 1085, y: 295, w: 140, kind: 'marble' }, { x: 1335, y: 215, w: 155, kind: 'marble' },
      { x: 1545, y: 280, w: 140, kind: 'marble' }, { x: 1735, y: 248, w: 165, kind: 'marble' }
    ],
    hazards: [
      { kind: 'patrol', subtype: 'shield', x: 820, minX: 700, maxX: 990, y: 362, spd: 100, destructible: true },
      { kind: 'aerial', subtype: 'prism', x: 1190, baseY: 215, amp: 38, spd: 2.4, destructible: true },
      { kind: 'patrol', subtype: 'shield', x: 1560, minX: 1440, maxX: 1700, y: 362, spd: 110, destructible: true }
    ],
    landmarks: [{ kind: 'amphitheater', x: 265 }, { kind: 'parthenon', x: 1180 }, { kind: 'oliveGrove', x: 1940 }]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 5: NEW BOSS III — CENTURION CHRONO-REX (50 BCE · IMPERIAL ROME)
  // --------------------------------------------------------------------------
  {
    index: 4,
    id: 'roman-empire',
    eraAudio: 'classical',
    missionType: 'boss',
    chapterLabel: 'Ch V · Boss III',
    name: 'Centurion Chrono-Rex',
    year: '50 BCE',
    worldWidth: 1680,
    palette: {
      skyTop: '#240E26', skyBot: '#6B243A', orb: '#FFD166', orbRim: '#FFF7DC',
      far: '#3B162C', mid: '#6E263D', ground: '#D95D48', groundShadow: '#8F2D28',
      rim: '#FFE0B5', accent: '#FFC857', mote: '#FFD166'
    },
    shrineMeta: { x: 550, name: 'Imperial Aqueduct Arch', kind: 'astrolabe', actionVerb: 'Restore Roman Flow' },
    portalX: 1520,
    bossConfig: {
      id: 'centurion',
      attackStyle: 'gladius_charge',
      name: 'CENTURION CHRONO-REX',
      title: 'Cult Gladiator-General · Shield of Stagnation',
      maxHp: 6,
      arenaMinX: 680, arenaMaxX: 1400, spawnX: 1180, spawnY: 225,
      color: '#FF4D6D', accent: '#FFC857',
      pylons: [
        { id: 'rm1', x: 770, y: 214, kind: 'teslaSwitch', label: 'West Balcony Valve' },
        { id: 'rm2', x: 1325, y: 214, kind: 'teslaSwitch', label: 'East Balcony Valve' }
      ],
      preFightDialogue: [
        { speaker: 'CENTURION CHRONO-REX', text: 'AVE, CADET PIP! Empires rise only to fall—so Lord Temporis appointed me to lock Rome in bronze FOREVER!' },
        { speaker: 'Chrono-Pip', text: 'Locking citizens in an eternal arena isn’t glory—it’s tyranny! Let’s test your shield against my Chrono-Pulse!' }
      ],
      taunt: '"ARE YOU NOT FROZEN IN TIME?! Face my Chrono-Gladius!"',
      defeatLine: '"My bronze crest... broken! Beware the Middle Ages, Pip—Temporis has unlocked the Echo-Forge to summon MINIONS!"'
    },
    npc: {
      x: 455, name: 'Marcus Featherius', role: 'Aqueduct Architect',
      colors: { body: '#E05A47', shadow: '#962E22', belly: '#FFF2DC', wing: '#B83D2E', accent: '#FFC857' },
      outfit: 'philosopher',
      dialogues: {
        intro: [
          { speaker: 'Marcus Featherius', text: 'Citizen! **CENTURION CHRONO-REX** hijacked our Grand Colosseum and plugged the Aqueducts! Trigger my **Aqueduct Valves (`[E]`)** to blast him off balance!' }
        ],
        choices: [
          { label: '⚡ Gladius Rapid Pulse!', action: 'buff_speed' },
          { label: '🛡️ Legionnaire Armor (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Marcus Featherius', text: 'Rapid pulse forged! March east into the Colosseum!' }],
          buff_hearts: [{ speaker: 'Marcus Featherius', text: 'Shield wall ready (+2 Hearts)! Face Centurion Chrono-Rex!' }]
        },
        active: [{ speaker: 'Marcus Featherius', text: 'Confront Centurion Chrono-Rex to the east! Use `[F]` and the Aqueduct Valves (`[E]`)!' }],
        deliver: [{ speaker: 'Marcus Featherius', text: 'THE AQUEDUCTS FLOW FREE! Onward to the Medieval Citadel—watch out for Cult Minions!' }],
        after: [{ speaker: 'Marcus Featherius', text: 'Step into the eastern Rift!' }]
      }
    },
    bouncePads: [{ x: 1050, y: 384, power: -710, color: '#FFC857' }],
    platforms: [
      { x: 700, y: 300, w: 135, kind: 'marble' },
      { x: 715, y: 214, w: 115, kind: 'marble' },
      { x: 1265, y: 300, w: 135, kind: 'marble' },
      { x: 1270, y: 214, w: 115, kind: 'marble' }
    ],
    hazards: [],
    landmarks: [{ kind: 'amphitheater', x: 255 }, { kind: 'parthenon', x: 1050 }, { kind: 'amphitheater', x: 1420 }]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 6: NEW BOSS IV — PLAGUE-ALCHEMIST CORVUS (1250 CE · SUMMONS MINIONS!)
  // --------------------------------------------------------------------------
  {
    index: 5,
    id: 'medieval',
    eraAudio: 'medieval',
    missionType: 'boss',
    chapterLabel: 'Ch VI · Boss IV',
    name: 'Alchemist Corvus',
    year: '1250 CE',
    worldWidth: 1680,
    palette: {
      skyTop: '#0E0A29', skyBot: '#2D1D59', orb: '#DDD6FE', orbRim: '#7CF7FF',
      far: '#1C1340', mid: '#38246E', ground: '#7C4DFF', groundShadow: '#4823A6',
      rim: '#E0AAFF', accent: '#00F5D4', mote: '#C77DFF'
    },
    shrineMeta: { x: 550, name: 'Abbey Lantern Bell', kind: 'astrolabe', actionVerb: 'Purify the Library' },
    portalX: 1520,
    bossConfig: {
      id: 'corvus',
      attackStyle: 'alchemy_lob',
      name: 'PLAGUE-ALCHEMIST CORVUS',
      title: 'Cult Apothecary · Summoner of Crows',
      maxHp: 6,
      arenaMinX: 680, arenaMaxX: 1400, spawnX: 1180, spawnY: 210,
      color: '#2EC4B6', accent: '#C77DFF',
      minionType: 'crow',
      minionLabel: 'Chrono-Crow',
      summonInterval: 4.8,
      maxMinions: 2,
      pylons: [],
      preFightDialogue: [
        { speaker: 'PLAGUE-ALCHEMIST CORVUS', text: '*Hiss!* Lord Temporis granted me the Echo-Forge! Come forth, my **CHRONO-CROWS**—burn every scroll before the Renaissance ever dawns!' },
        { speaker: 'Chrono-Pip', text: 'He’s summoning Cult Minions! Good thing my `[F]` Chrono-Pulse can clear his flock AND crack his mask!' }
      ],
      taunt: '"Fly, my Chrono-Crows! Turn this Abbey to violet dust!"',
      defeatLine: '"My flock—scattered! Even the Plague-Mask couldn’t stop you... Florence awaits!"'
    },
    npc: {
      x: 455, name: 'Scribe Hildegard', role: 'Abbey Astronomer-Bird',
      colors: { body: '#8B5CF6', shadow: '#5B21B6', belly: '#F5F3FF', wing: '#6D28D9', accent: '#FFC857' },
      outfit: 'philosopher',
      dialogues: {
        intro: [
          { speaker: 'Scribe Hildegard', text: 'Thank heaven! **PLAGUE-ALCHEMIST CORVUS** is summoning **Chrono-Crow Minions** over our Abbey Library! Blast his minions with `[F]`—shattered minions even drop ❤️ Hearts!' }
        ],
        choices: [
          { label: '⚡ Illuminated Rapid Pulse!', action: 'buff_speed' },
          { label: '❤️ Abbey Herbal Tonic (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Scribe Hildegard', text: 'Rapid pulse blessed! Defeat Corvus and his Chrono-Crows to the east!' }],
          buff_hearts: [{ speaker: 'Scribe Hildegard', text: 'Herbal tonic (+2 Hearts)! Go stop Alchemist Corvus!' }]
        },
        active: [{ speaker: 'Scribe Hildegard', text: 'Watch out for Corvus’s summoned Chrono-Crows—blast them with `[F]`!' }],
        deliver: [{ speaker: 'Scribe Hildegard', text: 'OUR MANUSCRIPTS ARE SAFE! The Rift to Renaissance Florence is open!' }],
        after: [{ speaker: 'Scribe Hildegard', text: 'Leap into the eastern Rift!' }]
      }
    },
    platforms: [
      { x: 725, y: 275, w: 120, kind: 'marble', moveY: 36, spd: 1.8, phase: 0 },
      { x: 925, y: 208, w: 255, kind: 'marble' },
      { x: 1255, y: 275, w: 120, kind: 'marble', moveY: 36, spd: 1.8, phase: 3.14 }
    ],
    hazards: [],
    landmarks: [{ kind: 'bellTower', x: 255 }, { kind: 'bellTower', x: 1055 }, { kind: 'totemRocks', x: 1420 }]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 7: BOSS V — CLOCKWORK INQUISITOR (1505 CE · SUMMONS WINDUP MINIONS!)
  // --------------------------------------------------------------------------
  {
    index: 6,
    id: 'renaissance',
    eraAudio: 'renaissance',
    missionType: 'boss',
    chapterLabel: 'Ch VII · Boss V',
    name: 'Clockwork Inquisitor',
    year: '1505 CE',
    worldWidth: 1680,
    palette: {
      skyTop: '#071B34', skyBot: '#15507A', orb: '#FFD470', orbRim: '#FFF7DC',
      far: '#0D2E52', mid: '#195E85', ground: '#00A8C6', groundShadow: '#006E8A',
      rim: '#B8F3FF', accent: '#FFC857', mote: '#B8F3FF'
    },
    shrineMeta: { x: 555, name: 'Ornithopter Launch Rig', kind: 'ornithopter', actionVerb: 'Launch Ornithopter' },
    portalX: 1520,
    bossConfig: {
      id: 'inquisitor',
      attackStyle: 'gear_barrage',
      name: 'CLOCKWORK INQUISITOR',
      title: 'Cult Lieutenant · Breaker of Wings',
      maxHp: 6,
      arenaMinX: 680, arenaMaxX: 1410, spawnX: 1180, spawnY: 195,
      color: '#FF5E7E', accent: '#FFC857',
      minionType: 'windup',
      minionLabel: 'Windup Finch',
      summonInterval: 4.5,
      maxMinions: 2,
      pylons: [],
      preFightDialogue: [
        { speaker: 'CLOCKWORK INQUISITOR', text: 'Mortals lost their soul the day they dreamed of speed! Deploy my **WINDUP FINCHES**—clip this rebel’s Aether Wings!' },
        { speaker: 'Chrono-Pip', text: 'Leo’s dream isn’t about rushing—it’s about wonder! Let’s dance in the Florentine sky!' }
      ],
      taunt: '"Deploy the Windup Swarm! No mortal shall fly!"',
      defeatLine: '"My mainsprings... unwinding! Baron Volt-Wraith awaits you in 1885!"'
    },
    npc: {
      x: 455, name: 'Leo da Finchi', role: 'Renaissance Polymath Finch',
      colors: { body: '#E63956', shadow: '#9E1B34', belly: '#FFE8CF', wing: '#B5223E', accent: '#FFC857' },
      outfit: 'renaissance',
      dialogues: {
        intro: [
          { speaker: 'Leo da Finchi', text: 'Mamma mia! The **CLOCKWORK INQUISITOR** is launching **Windup Finch Minions**! Take my **Aether Glide** upgrade and shatter his gears!' }
        ],
        choices: [
          { label: '⚡ Supercharge Aether Pulse!', action: 'buff_speed' },
          { label: '🪶 Reinforce Wing Armor (+2 Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Leo da Finchi', text: 'Bellissimo! Rapid Aether Pulse armed!' }],
          buff_hearts: [{ speaker: 'Leo da Finchi', text: 'Armored feathers (+2 Hearts) and Aether Glide online!' }]
        },
        active: [{ speaker: 'Leo da Finchi', text: 'Use Aether Glide and `[F]` to defeat the Inquisitor and his Windup Finches!' }],
        deliver: [{ speaker: 'Leo da Finchi', text: 'MAGNIFICO!! My Ornithopter flies free! Onward to 1885!' }],
        after: [{ speaker: 'Leo da Finchi', text: 'Soar into the eastern Rift!' }]
      }
    },
    platforms: [
      { x: 735, y: 292, w: 130, kind: 'clockwork', moveY: 42, spd: 2.0, phase: 0 },
      { x: 985, y: 205, w: 145, kind: 'clockwork', moveX: 70, spd: 1.4, phase: 1.2 },
      { x: 1225, y: 292, w: 130, kind: 'clockwork', moveY: 42, spd: 2.0, phase: 3.14 }
    ],
    hazards: [],
    landmarks: [{ kind: 'easelStudio', x: 265 }, { kind: 'duomoDome', x: 1060 }, { kind: 'bellTower', x: 1420 }]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 8: BOSS VI — BARON VOLT-WRAITH (1885 CE · SUMMONS ARC-SPARKS!)
  // --------------------------------------------------------------------------
  {
    index: 7,
    id: 'industrial',
    eraAudio: 'industrial',
    missionType: 'boss',
    chapterLabel: 'Ch VIII · Boss VI',
    name: 'Baron Volt-Wraith',
    year: '1885 CE',
    worldWidth: 1680,
    palette: {
      skyTop: '#190F1E', skyBot: '#522929', orb: '#FF9852', orbRim: '#FFD2A6',
      far: '#2D1A24', mid: '#5C332D', ground: '#DE6A31', groundShadow: '#8F3C1B',
      rim: '#FFD4A8', accent: '#00F5D4', mote: '#FFD2A6'
    },
    shrineMeta: { x: 555, name: 'Twin Tesla Substation', kind: 'tesla', actionVerb: 'Discharge 1.21 Gigafeathers' },
    portalX: 1520,
    bossConfig: {
      id: 'voltwraith',
      attackStyle: 'tesla_storm',
      name: 'BARON VOLT-WRAITH',
      title: 'Cult Lieutenant · The Dynamo Phantom',
      maxHp: 7,
      arenaMinX: 680, arenaMaxX: 1410, spawnX: 1180, spawnY: 215,
      color: '#00F5D4', accent: '#FF8F4A',
      minionType: 'arcspark',
      minionLabel: 'Arc-Spark',
      summonInterval: 4.3,
      maxMinions: 2,
      pylons: [
        { id: 't1', x: 945, y: 198, kind: 'teslaSwitch', label: 'West Girder Switch' },
        { id: 't2', x: 1160, y: 198, kind: 'teslaSwitch', label: 'East Girder Switch' }
      ],
      preFightDialogue: [
        { speaker: 'BARON VOLT-WRAITH', text: '1.21 Gigafeathers of stolen current! Rise, my **ARC-SPARK DRONES**—let’s see the Entropy Seed survive alternating current!' }
      ],
      taunt: '"Unleash the Arc-Sparks! Erase the 20th century!"',
      defeatLine: '"ZAP—GAAAH! My coils overloaded! General Fallout-Kite waits in 1945!"'
    },
    npc: {
      x: 455, name: 'Nikola Spark-Wing', role: 'High-Voltage Dynamo Pigeon',
      colors: { body: '#3B5B8C', shadow: '#223759', belly: '#DCE8FA', wing: '#2A436B', accent: '#00F5D4' },
      outfit: 'industrial',
      dialogues: {
        intro: [
          { speaker: 'Nikola Spark-Wing', text: '**BARON VOLT-WRAITH** is spawning **Arc-Spark Minions**! Flip my **Tesla Switches (`[E]`)** and blast his swarm with `[F]`!' }
        ],
        choices: [
          { label: '⚡ High-Voltage Rapid Pulse!', action: 'buff_speed' },
          { label: '🛡️ Copper Faraday Armor (+2 Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Nikola Spark-Wing', text: 'AC overdrive enabled! Short-circuit Volt-Wraith!' }],
          buff_hearts: [{ speaker: 'Nikola Spark-Wing', text: 'Faraday plating locked (+2 Hearts)! Stop Volt-Wraith!' }]
        },
        active: [{ speaker: 'Nikola Spark-Wing', text: 'Flip the Tesla Switches (`[E]`) and clear his Arc-Sparks!' }],
        deliver: [{ speaker: 'Nikola Spark-Wing', text: 'ELECTRIFYING VICTORY!! Leap forward to the Atomic Horizon of 1945!' }],
        after: [{ speaker: 'Nikola Spark-Wing', text: 'Step into the eastern Rift!' }]
      }
    },
    bouncePads: [
      { x: 790, y: 384, power: -740, color: '#00F5D4' },
      { x: 1315, y: 384, power: -740, color: '#00F5D4' }
    ],
    platforms: [
      { x: 890, y: 198, w: 325, kind: 'iron' },
      { x: 710, y: 292, w: 110, kind: 'iron' },
      { x: 1280, y: 292, w: 110, kind: 'iron' }
    ],
    hazards: [],
    landmarks: [{ kind: 'factoryPipes', x: 255 }, { kind: 'ironBridge', x: 1060 }, { kind: 'zeppelinSky', x: 1380 }]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 9: NEW BOSS VII — GENERAL FALLOUT-KITE (1945 CE · SUMMONS ISOTOPES!)
  // --------------------------------------------------------------------------
  {
    index: 8,
    id: 'atomic-flight',
    eraAudio: 'atomic-flight',
    missionType: 'boss',
    chapterLabel: 'Ch IX · Boss VII',
    name: 'General Fallout-Kite',
    year: '1945 CE',
    worldWidth: 1680,
    palette: {
      skyTop: '#0F1B2E', skyBot: '#294854', orb: '#A3FF6B', orbRim: '#FFF7DC',
      far: '#182D3B', mid: '#2A4E59', ground: '#4D908E', groundShadow: '#27595E',
      rim: '#D9FF9E', accent: '#A3FF6B', mote: '#A3FF6B'
    },
    shrineMeta: { x: 555, name: 'Peace Containment Dome', kind: 'tesla', actionVerb: 'Seal Atomic Rift' },
    portalX: 1520,
    bossConfig: {
      id: 'fallout',
      attackStyle: 'missile_strike',
      name: 'GENERAL FALLOUT-KITE',
      title: 'Cult Atomic Warhawk · Ash of Tomorrow',
      maxHp: 7,
      arenaMinX: 680, arenaMaxX: 1410, spawnX: 1180, spawnY: 195,
      color: '#A3FF6B', accent: '#FFC857',
      minionType: 'isotope',
      minionLabel: 'Isotope Drone',
      summonInterval: 4.1,
      maxMinions: 3,
      pylons: [
        { id: 'at1', x: 800, y: 300, kind: 'teslaSwitch', label: 'Bunker Containment Beam' },
        { id: 'at2', x: 1295, y: 245, kind: 'teslaSwitch', label: 'Radar Containment Beam' }
      ],
      preFightDialogue: [
        { speaker: 'GENERAL FALLOUT-KITE', text: 'Humanity split the atom—so Temporis sent me to freeze the sky in eternal winter! Launch **ISOTOPE DRONES**!' },
        { speaker: 'Chrono-Pip', text: 'Clean fusion powers Year 3026—not fear! I’m shutting down your warhead right now!' }
      ],
      taunt: '"Scramble Isotope Squadron! Ground this little peace-bird!"',
      defeatLine: '"Reactor scrammed! You made it past 1945... Orbital Eclipse-Owl will intercept you at the Moon!"'
    },
    npc: {
      x: 455, name: 'Dr. Marie Wing-Curie', role: 'Nuclear Physicist Dove',
      colors: { body: '#E2ECE9', shadow: '#8DA9B5', belly: '#FFFFFF', wing: '#A8C6D1', accent: '#A3FF6B' },
      outfit: 'renaissance',
      dialogues: {
        intro: [
          { speaker: 'Dr. Marie Wing-Curie', text: 'Nothing in life is to be feared, only understood—except **GENERAL FALLOUT-KITE** and his **Isotope Drones**! Trigger our **Containment Beams (`[E]`)** to cool his core!' }
        ],
        choices: [
          { label: '⚡ Isotope-Buster Rapid Pulse!', action: 'buff_speed' },
          { label: '🛡️ Lead-Lined Plumes (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Dr. Marie Wing-Curie', text: 'Rapid pulse calibrated! Ground General Fallout-Kite!' }],
          buff_hearts: [{ speaker: 'Dr. Marie Wing-Curie', text: 'Shielding locked (+2 Hearts)! Stop Fallout-Kite!' }]
        },
        active: [{ speaker: 'Dr. Marie Wing-Curie', text: 'Clear his Isotope Drones with `[F]` and fire the Containment Beams (`[E]`)!' }],
        deliver: [{ speaker: 'Dr. Marie Wing-Curie', text: 'ATOMS FOR PEACE! Blast off into the Lunar Rift—1969 awaits!' }],
        after: [{ speaker: 'Dr. Marie Wing-Curie', text: 'Head east into the Lunar Rift!' }]
      }
    },
    bouncePads: [{ x: 1055, y: 384, power: -690, color: '#A3FF6B' }],
    platforms: [
      { x: 720, y: 300, w: 160, kind: 'iron' },
      { x: 980, y: 174, w: 140, kind: 'iron', moveX: 85, spd: 1.7, phase: 0 },
      { x: 1215, y: 245, w: 165, kind: 'iron' }
    ],
    hazards: [],
    landmarks: [{ kind: 'factoryPipes', x: 255 }, { kind: 'ironBridge', x: 1060 }, { kind: 'zeppelinSky', x: 1380 }]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 10: NEW BOSS VIII — ORBITAL ECLIPSE-OWL (1969 CE · LUNAR ORBIT!)
  // --------------------------------------------------------------------------
  {
    index: 9,
    id: 'space-digital',
    eraAudio: 'space-digital',
    gravityScale: 0.62,
    missionType: 'boss',
    chapterLabel: 'Ch X · Boss VIII',
    name: 'Orbital Eclipse-Owl',
    year: '1969 CE · The Moon',
    worldWidth: 1680,
    palette: {
      skyTop: '#030718', skyBot: '#101F4A', orb: '#4DC7EB', orbRim: '#7CF7FF',
      far: '#1A2442', mid: '#2E3B61', ground: '#8D99AE', groundShadow: '#4A5568',
      rim: '#EDF2F4', accent: '#FFC857', mote: '#FFFFFF'
    },
    shrineMeta: { x: 555, name: 'Apollo Lunar Relay', kind: 'citadelCore', actionVerb: 'Transmit Eagle Landing' },
    portalX: 1520,
    bossConfig: {
      id: 'eclipse',
      attackStyle: 'lunar_beam',
      name: 'ORBITAL ECLIPSE-OWL',
      title: 'Cult Astrogator · Shadow of Tranquility',
      maxHp: 8,
      arenaMinX: 680, arenaMaxX: 1410, spawnX: 1180, spawnY: 190,
      color: '#FFC857', accent: '#7CF7FF',
      minionType: 'satellite',
      minionLabel: 'Eclipse Sat',
      summonInterval: 3.9,
      maxMinions: 3,
      pylons: [
        { id: 'mn1', x: 1150, y: 162, kind: 'solarMirror', label: 'High Lunar Dish' },
        { id: 'mn2', x: 760, y: 384, kind: 'solarMirror', label: 'Crater Relay Dish' }
      ],
      preFightDialogue: [
        { speaker: 'ORBITAL ECLIPSE-OWL', text: 'One small step for birdkind—CANCELLED! Deploy **ECLIPSE SATELLITES**! Humanity stays grounded on Earth forever!' },
        { speaker: 'Chrono-Pip', text: 'Look at Earthrise behind you—we were born to explore the cosmos! Nobody blocks the Apollo landing!' }
      ],
      taunt: '"Eclipse Satellites online! Darken the Sea of Tranquility!"',
      defeatLine: '"Solar sails—shredded! Wait till Null-Pointer Seraph deletes your future in 2035!"'
    },
    npc: {
      x: 455, name: 'Captain Buzz-Beak', role: 'Apollo Eagle Pilot',
      colors: { body: '#F1F8FF', shadow: '#94A3B8', belly: '#FFFFFF', wing: '#CBD5E1', accent: '#FFC857' },
      outfit: 'future',
      dialogues: {
        intro: [
          { speaker: 'Captain Buzz-Beak', text: 'Houston, we have a Cult problem! **ORBITAL ECLIPSE-OWL** is jamming our lander with **Eclipse Satellites**! Fire our **Lunar Dishes (`[E]`)** and blast his satellites!' }
        ],
        choices: [
          { label: '⚡ Orbital Rapid Pulse!', action: 'buff_speed' },
          { label: '🛡️ Reinforced EVA Suit (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Captain Buzz-Beak', text: 'All thrusters go! Clear the Sea of Tranquility!' }],
          buff_hearts: [{ speaker: 'Captain Buzz-Beak', text: 'EVA armor sealed (+2 Hearts)! Stop Eclipse-Owl!' }]
        },
        active: [{ speaker: 'Captain Buzz-Beak', text: 'Blast his Eclipse Satellites with `[F]` and trigger the Lunar Dishes (`[E]`)!' }],
        deliver: [{ speaker: 'Captain Buzz-Beak', text: 'THE EAGLE HAS LANDED!! Next Rift locked onto the Digital Spire of 2035!' }],
        after: [{ speaker: 'Captain Buzz-Beak', text: 'Step into the eastern Rift!' }]
      }
    },
    platforms: [
      { x: 700, y: 305, w: 120, kind: 'crystal', moveY: 28, spd: 1.5, phase: 0 },
      { x: 875, y: 210, w: 125, kind: 'crystal', moveY: 28, spd: 1.5, phase: 1.6 },
      { x: 1085, y: 162, w: 130, kind: 'crystal' },
      { x: 1265, y: 265, w: 125, kind: 'crystal', moveY: 28, spd: 1.5, phase: 3.1 }
    ],
    hazards: [],
    landmarks: [{ kind: 'biodome', x: 260 }, { kind: 'chronoPodRestored', x: 1420 }]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 11: NEW BOSS IX — NULL-POINTER SERAPH (2035 CE · NEURAL GRID!)
  // --------------------------------------------------------------------------
  {
    index: 10,
    id: 'hypermodern',
    eraAudio: 'hypermodern',
    missionType: 'boss',
    chapterLabel: 'Ch XI · Boss IX',
    name: 'Null-Pointer Seraph',
    year: '2035 CE · Neural Grid',
    worldWidth: 1680,
    palette: {
      skyTop: '#0B0424', skyBot: '#2D0F5E', orb: '#FF5E7E', orbRim: '#00F5D4',
      far: '#1A0A40', mid: '#381475', ground: '#9B5CFF', groundShadow: '#4C1D95',
      rim: '#00F5D4', accent: '#FF5E7E', mote: '#00F5D4'
    },
    shrineMeta: { x: 555, name: 'Quantum Firewall Node', kind: 'citadelCore', actionVerb: 'Restore Global Archive' },
    portalX: 1520,
    bossConfig: {
      id: 'nullpointer',
      attackStyle: 'glitch_matrix',
      name: 'NULL-POINTER SERAPH',
      title: 'Cult Glitch-Archon · Eraser of Memory',
      maxHp: 8,
      arenaMinX: 680, arenaMaxX: 1410, spawnX: 1180, spawnY: 190,
      color: '#FF5E7E', accent: '#00F5D4',
      minionType: 'glitchbit',
      minionLabel: 'Glitch-Bit',
      summonInterval: 3.7,
      maxMinions: 3,
      pylons: [
        { id: 'hp1', x: 770, y: 255, kind: 'allyBeacon', label: 'West Firewall Purge' },
        { id: 'hp2', x: 1330, y: 255, kind: 'allyBeacon', label: 'East Firewall Purge' }
      ],
      preFightDialogue: [
        { speaker: 'NULL-POINTER SERAPH', text: '0x00_MEMORY_WIPE! If humanity forgets how to build Orbital Nexus, Lord Temporis wins without lifting a claw! Spawn **GLITCH-BITS**!' },
        { speaker: 'Chrono-Pip', text: 'You’re the last Cult Lieutenant standing between me and Year 3026—time to debug you permanently!' }
      ],
      taunt: '"Spawn Glitch-Bit Swarm! Formatting timeline to NULL!"',
      defeatLine: '"FATAL_EXCEPTION... Archive restored! Lord Temporis is waiting at the summit of 3026!"'
    },
    npc: {
      x: 455, name: 'Ada Bit-Wren', role: 'Quantum Network Architect',
      colors: { body: '#00C4DE', shadow: '#0E5B8A', belly: '#E0FBF9', wing: '#0096C7', accent: '#FF5E7E' },
      outfit: 'future',
      dialogues: {
        intro: [
          { speaker: 'Ada Bit-Wren', text: '**NULL-POINTER SERAPH** is flooding the 2035 Neural Grid with **Glitch-Bit Minions**! Trigger my **Firewall Purges (`[E]`)** and blast the Glitch-Bits!' }
        ],
        choices: [
          { label: '⚡ Overclocked Rapid Pulse!', action: 'buff_speed' },
          { label: '🛡️ Encrypted Feather Shield (+3 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Ada Bit-Wren', text: 'Pulse overclocked! Purge Null-Pointer Seraph!' }],
          buff_hearts: [{ speaker: 'Ada Bit-Wren', text: 'Encryption locked (+3 Hearts)! Go save our archives!' }]
        },
        active: [{ speaker: 'Ada Bit-Wren', text: 'Blast the Glitch-Bits with `[F]` and trigger Firewall Purges (`[E]`)!' }],
        deliver: [{ speaker: 'Ada Bit-Wren', text: 'ARCHIVE 100% RESTORED!! The Final Wormhole to Year 3026 is open—end Lord Temporis!' }],
        after: [{ speaker: 'Ada Bit-Wren', text: 'Leap into the final Wormhole to Year 3026!' }]
      }
    },
    platforms: [
      { x: 710, y: 255, w: 125, kind: 'crystal' },
      { x: 960, y: 300, w: 140, kind: 'crystal', moveX: 85, spd: 2.0, phase: 0 },
      { x: 960, y: 188, w: 140, kind: 'crystal', moveX: 85, spd: 2.0, phase: 3.14 },
      { x: 1270, y: 255, w: 125, kind: 'crystal' }
    ],
    hazards: [],
    landmarks: [{ kind: 'biodome', x: 260 }, { kind: 'biodome', x: 1100 }]
  },

  // --------------------------------------------------------------------------
  // CHAPTER 12: FINAL BOSS — LORD TEMPORIS (3026 CE · SUMMONS CULT ACOLYTES!)
  // --------------------------------------------------------------------------
  {
    index: 11,
    id: 'unwritten-future',
    eraAudio: 'unwritten-future',
    missionType: 'boss',
    chapterLabel: 'Ch XII · FINAL BOSS',
    name: 'Lord Temporis (3026)',
    year: '3026 CE · Orbital Nexus',
    worldWidth: 1720,
    palette: {
      skyTop: '#04091E', skyBot: '#122C6E', orb: '#4DC7EB', orbRim: '#00F5D4',
      far: '#0B1A4A', mid: '#173782', ground: '#2E6BE6', groundShadow: '#1A3F99',
      rim: '#7CF7FF', accent: '#00F5D4', mote: '#7CF7FF'
    },
    shrineMeta: { x: 555, name: 'Grand Chrono-Citadel Core', kind: 'citadelCore', actionVerb: 'Restore Timeline' },
    portalX: 1555,
    bossConfig: {
      id: 'temporis',
      attackStyle: 'temporis_master',
      name: 'LORD TEMPORIS',
      title: 'Sovereign of the Stolen Hour · FINAL BOSS',
      maxHp: 10,
      isFinalBoss: true,
      arenaMinX: 675, arenaMaxX: 1445, spawnX: 1210, spawnY: 195,
      color: '#9B5CFF', accent: '#FFC857',
      minionType: 'acolyte',
      minionLabel: 'Hourglass Acolyte',
      summonInterval: 4.4,
      maxMinions: 3,
      pylons: [
        { id: 'q1', x: 888, y: 172, kind: 'allyBeacon', label: 'West History Spire!' },
        { id: 'q2', x: 1262, y: 172, kind: 'allyBeacon', label: 'East History Spire!' }
      ],
      preFightDialogue: [
        { speaker: 'LORD TEMPORIS', text: 'You actually defeated all nine of my Lieutenants across 1.5 million years, Pip. You were always my bravest cadet... which is why I exiled you instead of hurting you.' },
        { speaker: 'Chrono-Pip', text: 'Archivist Aurelius—STOP! I read the 3021 star charts. Freezing Earth in glass won’t save anyone!' },
        { speaker: 'LORD TEMPORIS', text: 'In my Eternal Amber, no flame ever goes out and no friend says goodbye! Why do you still fight for a fleeting world, Pip?!' }
      ],
      preFightChoices: [
        { label: '🔥 "Because a spark matters EVEN IF it fades—we pass it on!"', reply: '"Sentimental fool! RISE, MY HOURGLASS ACOLYTES! Let us see if fragile sparks can shatter my Hollow Hourglass!"' },
        { label: '🌌 "You can’t save life by turning it into a statue, Mentor!"', reply: '"Then I will freeze this Nexus myself! HOURGLASS ACOLYTES, TO ARMS! Defend yourself, Cadet Pip!"' }
      ],
      taunt: '"HOURGLASS ACOLYTES, RISE! Witness the Hollow Hourglass!"',
      defeatLine: '"MY HOURGLASS... SHATTERING! Twelve eras of friends standing beside you... I was so afraid of the dark, Pip, I forgot how bright the relay was..."'
    },
    npc: {
      x: 455, name: 'Commander Astra', role: 'Director of the Chrono-Corps',
      colors: { body: '#7C4DFF', shadow: '#4823A6', belly: '#E4F9FF', wing: '#5B2CC9', accent: '#00F5D4' },
      outfit: 'future',
      dialogues: {
        intro: [
          { speaker: 'Commander Astra', text: 'CHRONO-PIP!! You beat all nine Cult Lieutenants and made it home! **LORD TEMPORIS** is summoning **Hourglass Acolytes** over the Citadel Plaza—trigger our **History Beacons (`[E]`)** to end this!' }
        ],
        choices: [
          { label: '🌟 Chrono-Overdrive! (Hyper Pulse + Full Heal)', action: 'buff_speed' },
          { label: '🛡️ Starlight Aegis! (+3 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Commander Astra', text: 'Chrono-Overdrive engaged! All 12 eras stand behind you!' }],
          buff_hearts: [{ speaker: 'Commander Astra', text: 'Starlight Aegis online (+3 Hearts)! Shatter the Hollow Hourglass!' }]
        },
        active: [{ speaker: 'Commander Astra', text: 'Clear Temporis’s Hourglass Acolytes with `[F]` and fire the History Beacons (`[E]`)!' }],
        deliver: [{ speaker: 'Commander Astra', text: 'LORD TEMPORIS HAS FALLEN!! The stolen centuries are streaming home—step into the Starlight Nexus Beacon!' }],
        after: [{ speaker: 'Commander Astra', text: 'Enter the eastern Starlight Nexus Beacon for the Grand Finale!' }]
      }
    },
    bouncePads: [
      { x: 810, y: 384, power: -750, color: '#00F5D4' },
      { x: 1330, y: 384, power: -750, color: '#00F5D4' }
    ],
    platforms: [
      { x: 700, y: 280, w: 120, kind: 'crystal', moveY: 38, spd: 1.7, phase: 0 },
      { x: 830, y: 172, w: 115, kind: 'crystal' },
      { x: 985, y: 235, w: 170, kind: 'crystal' },
      { x: 1205, y: 172, w: 115, kind: 'crystal' },
      { x: 1320, y: 280, w: 120, kind: 'crystal', moveY: 38, spd: 1.7, phase: 3.14 }
    ],
    hazards: [],
    landmarks: [{ kind: 'holoStatues', x: 755 }, { kind: 'biodome', x: 1120 }, { kind: 'chronoPodRestored', x: 1450 }]
  }
];
