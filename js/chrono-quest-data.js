// "Chrono-Bird: Odyssey Through Time" — Deep Cult Lore, Codex Dossiers,
// 6 Completely Distinct Chapter Missions, Interactive Choices, Cutscenes & 4 Boss Fights!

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
      'So Temporis made a ruthless choice: he ambushed his own former student above Orbital Nexus and blasted Pip 1.5 million years into the past—hoping Pip would be marooned forever at the Dawn of Fire while the Cult dismantled civilization era by era.'
    ]
  },
  {
    id: 'lore-anubis',
    unlockChapter: 1,
    code: 'FILE 02 · LIEUTENANT I',
    title: 'Anubis-Claw: The Grief of Stone',
    subtitle: 'Why a former Chrono-Historian joined the Cult',
    body: [
      'Before he donned the jackal mask, Anubis-Claw was Dr. Khepri—the Chrono-Corps’ lead archaeologist of the Bronze Age. He spent decades watching empires rise in splendor only to crumble into desert dust.',
      'Temporis promised him an Egypt whose golden noon would never set. Seduced by the dream of permanence, Khepri built the Sand-Siphon atop the Great Pyramid—forgetting that a statue frozen in gold can never laugh, build, or dream of tomorrow.'
    ]
  },
  {
    id: 'lore-agora',
    unlockChapter: 2,
    code: 'FILE 03 · CULT MANIFESTO',
    title: 'The Stasis Conspiracy of 450 BCE',
    subtitle: 'Why the Order fears curiosity above all weapons',
    body: [
      'Intercepted Cult tablet from the Agora Infiltrator: "Do not fear armies—armies eventually tire. Fear the question ‘Why?’. A single curious bird measuring Earth’s shadow in 450 BCE will one day build starships in 3026."',
      'To preserve their Eternal Amber Moment, the Order infiltrated the Classical Polis with violet Stasis Anchors—trying to lock philosophy, mathematics, and inquiry behind glass before humanity ever learned to ask what lies beyond the horizon.'
    ]
  },
  {
    id: 'lore-engineers',
    unlockChapter: 3,
    code: 'FILE 04 · LIEUTENANTS II & III',
    title: 'The Breaker of Wings & The Dynamo Phantom',
    subtitle: 'Why the Cult fears Flight (1505) and Lightning (1885)',
    body: [
      'The Clockwork Inquisitor was once an obsessive Florentine-era horologist who despised how fast the modern world spun—believing mortals lost their soul the day they left the ground. Temporis forged him brass pinion-wings so he could clip every wing after his own.',
      'Baron Volt-Wraith, an industrial-age physicist who lost his laboratory to a tragic arc-fire, joined the Cult believing he could invert alternating current to rewind entropy itself—turning 1.21 Gigafeathers of human ingenuity into a Time-Bomb meant to erase the 20th century.'
    ]
  },
  {
    id: 'lore-paradox',
    unlockChapter: 5,
    code: 'FILE 05 · FINAL TRANSCRIPT',
    title: 'The Relay of Life',
    subtitle: 'The truth Lord Temporis never saw in his star charts',
    body: [
      'Archivist Aurelius looked at the end of the universe and saw only loss. He never realized that the Entropy Seed inside Pip’s pod wasn’t a machine—it was the resonance of every bond Pip forged across 1.5 million years.',
      'Fire shared in the dark. Sunlight aligned by teamwork. Truth defended in the Agora. Wings built from wonder. Lightning illuminating the night. Time isn’t a thief—it is the canvas that lets finite creatures make something infinite together.'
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
        text: '"I cannot destroy your Entropy Seed, Pip—so I’ll bury you 1.5 million years in the past! While you freeze at the Dawn of Fire, my Cult will drain every era into eternal, painless amber!"'
      },
      {
        shot: 'crater',
        duration: 5.4,
        speaker: 'Chrono-Pip',
        text: '*Cough* My pod is wrecked in 1,500,000 BCE... and a Cult siphon just snuffed out this tribe’s First Flame! Sorry, Mentor—I’m climbing back through every century to stop you!'
      }
    ]
  },
  warp: [
    {
      title: 'TEMPORAL JUMP · 1,500,000 BCE → 2,500 BCE',
      speaker: 'Chrono-Pod Scanner',
      text: 'The First Flame burned away the Cult’s frost! Intercepted Cult transmission: former historian ANUBIS-CLAW is trying to freeze Egypt’s Golden Age in amber...'
    },
    {
      title: 'TEMPORAL JUMP · 2,500 BCE → 450 BCE',
      speaker: 'Chrono-Pod Scanner',
      text: 'Anubis-Claw’s Sand-Siphon shattered! Next Cult target: the Classical Agora of 450 BCE, where an infiltrator is freezing humanity’s first scientists in violet stasis...'
    },
    {
      title: 'TEMPORAL JUMP · 450 BCE → 1505 CE',
      speaker: 'Chrono-Pod Scanner',
      text: 'The Cult Spy is unmasked! Urgent resonance in Renaissance Florence: Cult Lieutenant #2—THE CLOCKWORK INQUISITOR—has descended to crush human flight before it begins!'
    },
    {
      title: 'TEMPORAL JUMP · 1505 CE → 1885 CE',
      speaker: 'Chrono-Pod Scanner',
      text: 'The Inquisitor has fallen and Aether Wings are online! Warning: Cult Lieutenant #3—BARON VOLT-WRAITH—is wiring a 1.21-Gigafeather Time-Bomb in 1885 CE!'
    },
    {
      title: 'FINAL LEAP · 1885 CE → 3026 CE',
      speaker: 'Chrono-Pod Scanner',
      text: 'ALL THREE LIEUTENANTS DEFEATED! Riding Nikola’s lightning wormhole back to Year 3026—time to confront my former mentor, LORD TEMPORIS, at Orbital Nexus!'
    }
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
        text: 'The Hollow Hourglass has shattered! Billions of stolen hours are rushing back into Earth’s timeline—and Aurelius finally lowered his mask, weeping at the light he almost froze.'
      },
      {
        shot: 'constellations',
        duration: 5.8,
        speaker: 'Commander Astra',
        text: 'Ignis’s hearth, Nefer-Cheep’s sun, Owl-crates’ academy, Leo’s wings, Nikola’s lightning... Temporis feared that fleeting things don’t matter. You proved they matter BECAUSE they are shared.'
      },
      {
        shot: 'celebration',
        duration: 5.5,
        speaker: 'Chrono-Pip',
        text: 'The stars will shine for billions of years yet, Commander—and every era we saved just added a new chapter. Chrono-Pod #07, reporting home!'
      }
    ]
  }
};

export const CHRONO_CHAPTERS = [
  // ==========================================================================
  // CHAPTER I: TORCH-BRAZIER RELAY & CULT FOG PURGE (1,500,000 BCE)
  // ==========================================================================
  {
    index: 0,
    id: 'fire-dawn',
    eraAudio: 'fire-dawn',
    missionType: 'braziers',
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
    shrineMeta: { x: 545, name: 'Tribal Stone Hearth', kind: 'hearth', actionVerb: 'Ignite the First Flame' },
    portalX: 2110,
    braziers: [
      { id: 'br1', x: 945, y: 248, label: 'West Ridge Brazier' },
      { id: 'br2', x: 1392, y: 226, label: 'Caldera Brazier' },
      { id: 'br3', x: 1822, y: 218, label: 'East Peak Brazier' }
    ],
    npc: {
      x: 455,
      name: 'Ignis',
      role: 'Elder Ember-Beak',
      colors: { body: '#BF3F2C', shadow: '#7D2018', belly: '#F5B587', wing: '#8F291E', accent: '#FFC857' },
      outfit: 'elder',
      dialogues: {
        intro: [
          { speaker: 'Ignis', text: 'SKY-BIRD! Hooded ravens wearing cracked hourglasses dropped out of a purple rift and STOLE our tribe’s fire—whispering that "nothing should ever change or burn out!"' },
          { speaker: 'Chrono-Pip', text: 'That’s the Order of the Stolen Hour! My own former mentor, Lord Temporis, exiled me here so I couldn’t stop them from freezing humanity before we even master fire!' },
          { speaker: 'Ignis', text: 'A world without fire doesn’t stay safe—it just freezes in the dark! One last ember still glows on my staff. Carry this **Live Ember Torch** east and **ignite all 3 Signal Braziers** to shatter their Chrono-Fog!' },
          { speaker: 'Ignis', text: 'Choose my tribal blessing before you run, little warrior:' }
        ],
        choices: [
          { label: '🔥 Ember-Speed Blessing (Rapid Chrono-Pulse!)', action: 'buff_speed' },
          { label: '🛡️ Obsidian Heart Blessing (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Ignis', text: 'Feel the wildfire in your wings! Sprint east, blast Cult drones with `[F]`, and light all 3 Signal Braziers!' }],
          buff_hearts: [{ speaker: 'Ignis', text: 'May volcanic stone guard your feathers (+2 Hearts)! Go ignite all 3 Signal Braziers and burn back the Cult’s frost!' }]
        },
        active: [
          { speaker: 'Ignis', text: 'Carry the Live Ember Torch east and ignite all 3 Signal Braziers! Blast Cult drones with `[F]` Chrono-Pulse!' }
        ],
        deliver: [
          { speaker: 'Chrono-Pip', text: 'All three Signal Braziers are roaring! The Cult’s Chrono-Fog just shattered!' },
          { speaker: 'Ignis', text: 'THE FIRST FLAME LIVES! Our hearth burns warm—and your pod’s Entropy Seed is glowing brighter from our fire!' },
          { speaker: 'Ignis', text: 'Leap into the eastern Temporal Rift, Sky-Bird! Show your lost mentor that a spark shared is never wasted!' }
        ],
        after: [
          { speaker: 'Ignis', text: 'Our valley burns warm and free! Chase the Order of the Stolen Hour through the eastern Temporal Rift!' }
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
    hazards: [
      { kind: 'geyser', x: 825, w: 34, h: 46, phase: 0.2 },
      { kind: 'patrol', subtype: 'cinder', x: 1140, minX: 1040, maxX: 1270, y: 362, spd: 85, destructible: true },
      { kind: 'geyser', x: 1495, w: 34, h: 48, phase: 2.1 },
      { kind: 'patrol', subtype: 'cinder', x: 1790, minX: 1680, maxX: 1960, y: 362, spd: 105, destructible: true }
    ],
    landmarks: [
      { kind: 'crashedPod', x: 135 },
      { kind: 'caveArt', x: 310 },
      { kind: 'volcano', x: 1220 },
      { kind: 'totemRocks', x: 1960 }
    ]
  },

  // ==========================================================================
  // CHAPTER II: BOSS FIGHT #1 — ANUBIS-CLAW, THE SAND-SIPHON (2,500 BCE)
  // ==========================================================================
  {
    index: 1,
    id: 'bronze-age',
    eraAudio: 'bronze-age',
    missionType: 'boss',
    chapterLabel: 'Chapter II · Boss I',
    name: 'Anubis-Claw’s Pyramid',
    year: '2,500 BCE',
    worldWidth: 1680,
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
    shrineMeta: { x: 550, name: 'Golden Sun Obelisk', kind: 'obeliskAltar', actionVerb: 'Unseal Nile Rift' },
    portalX: 1520,
    bossConfig: {
      id: 'anubis',
      name: 'ANUBIS-CLAW',
      title: 'Cult Lieutenant I · The Sand-Siphon',
      maxHp: 5,
      arenaMinX: 680,
      arenaMaxX: 1400,
      spawnX: 1180,
      spawnY: 225,
      color: '#9B5CFF',
      accent: '#FFD166',
      pylons: [
        { id: 'm1', x: 845, y: 270, kind: 'solarMirror', label: 'West Solar Mirror' },
        { id: 'm2', x: 1255, y: 270, kind: 'solarMirror', label: 'East Solar Mirror' }
      ],
      preFightDialogue: [
        { speaker: 'ANUBIS-CLAW', text: 'So Aurelius’s favorite little cadet crawled out of the Stone Age! I was Dr. Khepri once—I watched ten thousand kingdoms crumble into desert sand.' },
        { speaker: 'Chrono-Pip', text: 'Dr. Khepri?! You’re draining the builders’ lifespans into a Cult hourglass! That’s not preserving Egypt—that’s caging it!' },
        { speaker: 'ANUBIS-CLAW', text: 'Better eternal golden amber than watching Ra’s greatest monument decay! Give me that Entropy Seed, Pip!' }
      ],
      taunt: '"Better eternal golden amber than dust! Hand over the Entropy Seed!"',
      defeatLine: '"My Sand-Siphon—cracking! Perhaps... even pyramids were meant to see tomorrow. Warn the Agora, Pip—our Spy is already inside!"'
    },
    npc: {
      x: 455,
      name: 'Nefer-Cheep',
      role: 'Royal Pyramid Architect',
      colors: { body: '#1896A0', shadow: '#0E5D66', belly: '#FFEAB5', wing: '#12737D', accent: '#FFC857' },
      outfit: 'pharaoh',
      dialogues: {
        intro: [
          { speaker: 'Nefer-Cheep', text: 'By Ra’s wings! A jackal-masked Cult tyrant named **ANUBIS-CLAW** seized our Great Pyramid—he claims he’s "saving Egypt from ever growing old" by draining our decades!' },
          { speaker: 'Chrono-Pip', text: 'He used to be one of our Chrono-Corps historians before Lord Temporis twisted his grief! I have to shatter his Sand-Siphon!' },
          { speaker: 'Nefer-Cheep', text: 'Blast him with **`[F]` Chrono-Pulse** or **jump-stomp his head**—and trigger my **Golden Solar Mirrors (`[E]`)** on the arena ledges to fire a searing sun-beam through his armor!' }
        ],
        choices: [
          { label: '⚡ Overcharge Chrono-Pulse (Rapid Fire!)', action: 'buff_speed' },
          { label: '❤️ Drink Golden Nile Elixir (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Nefer-Cheep', text: 'Your Chrono-Pulse blazes with Ra’s noon sun! Step east into the Pyramid Arena and confront Anubis-Claw!' }],
          buff_hearts: [{ speaker: 'Nefer-Cheep', text: 'Vitality restored (+2 Hearts)! Step east past the Obelisk to confront Anubis-Claw!' }]
        },
        active: [
          { speaker: 'Nefer-Cheep', text: 'Anubis-Claw hovers east of the Obelisk! Blast him with `[F]`, stomp him, or fire my Solar Mirrors (`[E]`)!' }
        ],
        deliver: [
          { speaker: 'Nefer-Cheep', text: 'VICTORY!! Anubis-Claw’s hourglass shattered—stolen decades are flooding back to the Nile! 📖 (New Cult Dossier unlocked in Lore Codex!)' },
          { speaker: 'Chrono-Pip', text: 'He warned me a Cult Spy already infiltrated Classical Greece—450 BCE! I’m jumping in!' }
        ],
        after: [
          { speaker: 'Nefer-Cheep', text: 'Egypt owes you tomorrow, friend! Leap into the eastern Temporal Rift!' }
        ]
      }
    },
    platforms: [
      { x: 775, y: 270, w: 145, kind: 'sandstone' },
      { x: 985, y: 200, w: 140, kind: 'sandstone' },
      { x: 1185, y: 270, w: 145, kind: 'sandstone' }
    ],
    hazards: [],
    landmarks: [
      { kind: 'palmOasis', x: 250 },
      { kind: 'greatPyramid', x: 1050 },
      { kind: 'sphinxBird', x: 1410 }
    ]
  },

  // ==========================================================================
  // CHAPTER III: STASIS INVESTIGATION & CULT SPY UNMASKING (450 BCE)
  // ==========================================================================
  {
    index: 2,
    id: 'classical',
    eraAudio: 'classical',
    missionType: 'mystery',
    chapterLabel: 'Chapter III · Mystery',
    name: 'The Stasis Conspiracy',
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
    shrineMeta: { x: 555, name: 'Astrolabe Pedestal', kind: 'astrolabe', actionVerb: 'Break Agora Stasis' },
    portalX: 2110,
    suspects: [
      {
        id: 's1',
        x: 945,
        y: 240,
        name: 'Pythagoras-Finch',
        role: 'Geometer of Samos',
        colors: { body: '#2EC4B6', shadow: '#167D73', belly: '#FFF7DC', wing: '#1E9E91', accent: '#FFC857' },
        outfit: 'philosopher',
        isSpy: false,
        prompt: 'Pythagoras-Finch blinks out of violet stasis: "Thank Zeus! To prove I’m no Cult impostor, ask me my theorem—what connects the sides of a right triangle?"',
        options: [
          { label: '📐 a² + b² = c² (Free him!)', correct: true, reply: '"Exactamundo! Listen closely—one scholar eastward was whispering about ‘Lord Temporis’s Eternal Amber.’ He’s hiding a purple hourglass under his toga!"' },
          { label: '⏳ Steal time = infinite triangles', correct: false, reply: '"Nonsense! That sounds like Cult propaganda—try the real math!"' }
        ]
      },
      {
        id: 's2',
        x: 1410,
        y: 215,
        name: 'Archimedes-Crow',
        role: 'Inventor of Levers',
        colors: { body: '#4895EF', shadow: '#2759A8', belly: '#F1F8FF', wing: '#3474C9', accent: '#00F5D4' },
        outfit: 'philosopher',
        isSpy: false,
        prompt: 'Archimedes-Crow shakes off stasis frost: "Eureka! Quick—what did I shout when water overflowed my bathtub and proved buoyancy?"',
        options: [
          { label: '🛁 EUREKA! (Free him!)', correct: true, reply: '"YES! The Cult fears curiosity more than spears—because one question in 450 BCE builds starships in 3026! Unmask the spy near the Olive Grove!"' },
          { label: '🐊 CROCODILE!', correct: false, reply: '"Wrong river, little bird! Think Greek for ‘I found it!’"' }
        ]
      },
      {
        id: 's3',
        x: 1815,
        y: 248,
        name: '“Socrates-Raven”',
        role: 'Suspicious Scholar',
        colors: { body: '#7209B7', shadow: '#3A0CA3', belly: '#E0AAFF', wing: '#560BAD', accent: '#FF4D79' },
        outfit: 'elder',
        isSpy: true,
        prompt: '“Socrates-Raven” clutches a ticking violet hourglass: "Ah, Cadet Pip! Lord Temporis told us about you—why fight for a fleeting world when Eternal Amber hurts no one?"',
        options: [
          { label: '🕵️ UNMASK HIM! Curiosity can’t be caged!', correct: true, reply: '"CURSES! My Stasis Anchor is shattering! Wait till the Clockwork Inquisitor clips humanity’s wings in Florence, 1505!"' },
          { label: '🤝 Wait, Eternal Amber sounds peaceful...', correct: false, reply: 'Pip shakes his head: "No! A world where nobody learns or asks ‘Why?’ isn’t peace—it’s a museum! Unmask him!"' }
        ]
      }
    ],
    npc: {
      x: 455,
      name: 'Owl-crates',
      role: 'Philosopher of the Agora',
      colors: { body: '#5D4EC7', shadow: '#3A2D91', belly: '#F2EBFF', wing: '#4638A8', accent: '#FFC857' },
      outfit: 'philosopher',
      dialogues: {
        intro: [
          { speaker: 'Owl-crates', text: 'Chrono-Pip! The Order of the Stolen Hour locked our Academy in violet Stasis—their manifesto claims curiosity is the root of all sorrow!' },
          { speaker: 'Chrono-Pip', text: 'If they freeze Greek science and philosophy here, humanity never learns to measure the stars! And Anubis-Claw warned me a **Cult Spy** is disguised among your scholars!' },
          { speaker: 'Owl-crates', text: 'Traverse the marble colonnades to **interrogate all 3 figures (`[E]`)**—free my true thinkers and **UNMASK the Cult Infiltrator** to break the Stasis Seal!' }
        ],
        choices: [
          { label: '🕵️ Detective Pip is on the case!', action: 'accept' },
          { label: '❤️ Any wisdom (and bonus hearts) first?', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_hearts: [{ speaker: 'Owl-crates', text: 'A calm mind guards a strong heart (+2 Hearts)! Go unfreeze Pythagoras-Finch, Archimedes-Crow, and unmask the impostor!' }]
        },
        active: [
          { speaker: 'Owl-crates', text: 'Inspect all 3 figures across the marble temples (`[E]`), free the scholars, and unmask the disguised Cult Spy!' }
        ],
        deliver: [
          { speaker: 'Chrono-Pip', text: 'The Cult Spy fled and every scholar in the Agora is unfrozen! 📖 (Cult Manifesto unlocked in Lore Codex!)' },
          { speaker: 'Owl-crates', text: 'Brilliant deduction! My Astrolabe just locked onto the next Cult ambush: Renaissance Florence, 1505 CE!' }
        ],
        after: [
          { speaker: 'Owl-crates', text: 'Truth always outlasts tyranny! Step through the eastern Rift, Detective Pip!' }
        ]
      }
    },
    platforms: [
      { x: 685, y: 308, w: 140, kind: 'marble' },
      { x: 875, y: 240, w: 145, kind: 'marble' },
      { x: 1085, y: 295, w: 140, kind: 'marble' },
      { x: 1335, y: 215, w: 155, kind: 'marble' },
      { x: 1545, y: 280, w: 140, kind: 'marble' },
      { x: 1735, y: 248, w: 165, kind: 'marble' }
    ],
    hazards: [
      { kind: 'patrol', subtype: 'shield', x: 820, minX: 700, maxX: 990, y: 362, spd: 100, destructible: true },
      { kind: 'aerial', subtype: 'prism', x: 1190, baseY: 215, amp: 38, spd: 2.4, destructible: true },
      { kind: 'patrol', subtype: 'shield', x: 1560, minX: 1440, maxX: 1700, y: 362, spd: 110, destructible: true }
    ],
    landmarks: [
      { kind: 'amphitheater', x: 265 },
      { kind: 'parthenon', x: 1180 },
      { kind: 'oliveGrove', x: 1940 }
    ]
  },

  // ==========================================================================
  // CHAPTER IV: BOSS FIGHT #2 — THE CLOCKWORK INQUISITOR (1505 CE)
  // ==========================================================================
  {
    index: 3,
    id: 'renaissance',
    eraAudio: 'renaissance',
    missionType: 'boss',
    chapterLabel: 'Chapter IV · Boss II',
    name: 'Sky of the Inquisitor',
    year: '1505 CE',
    worldWidth: 1680,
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
    shrineMeta: { x: 555, name: 'Ornithopter Launch Rig', kind: 'ornithopter', actionVerb: 'Launch Ornithopter' },
    portalX: 1520,
    bossConfig: {
      id: 'inquisitor',
      name: 'CLOCKWORK INQUISITOR',
      title: 'Cult Lieutenant II · Breaker of Wings',
      maxHp: 6,
      arenaMinX: 680,
      arenaMaxX: 1410,
      spawnX: 1180,
      spawnY: 195,
      color: '#FF5E7E',
      accent: '#FFC857',
      pylons: [],
      preFightDialogue: [
        { speaker: 'CLOCKWORK INQUISITOR', text: 'Look at them—rushing toward airplanes, rockets, and a hurried future that forgets the craft of a single second! Lord Temporis gave me brass wings to end flight forever!' },
        { speaker: 'Chrono-Pip', text: 'You’re using wings to stop everyone ELSE from flying?! Leo’s dream isn’t about rushing—it’s about wonder!' },
        { speaker: 'CLOCKWORK INQUISITOR', text: 'Wonder ends in ash! Let my twin mainsprings clip your Entropy Seed out of the sky!' }
      ],
      taunt: '"Mortals were never meant to leave the ground! Taste brass gears!"',
      defeatLine: '"My mainsprings... unwinding! Go then, little bird—fly straight into Baron Volt-Wraith’s lightning trap in 1885!"'
    },
    npc: {
      x: 455,
      name: 'Leo da Finchi',
      role: 'Renaissance Polymath Finch',
      colors: { body: '#E63956', shadow: '#9E1B34', belly: '#FFE8CF', wing: '#B5223E', accent: '#FFC857' },
      outfit: 'renaissance',
      dialogues: {
        intro: [
          { speaker: 'Leo da Finchi', text: 'Mamma mia! A monstrous brass Cult dreadnought—the **CLOCKWORK INQUISITOR**—descended over Florence swearing to forbid human flight forever!' },
          { speaker: 'Chrono-Pip', text: 'Cult Lieutenant #2! Temporis knows if humanity never takes to the skies here, we never build Orbital Nexus in 3026!' },
          { speaker: 'Leo da Finchi', text: 'Take my **Aether Wing-Pack upgrade** RIGHT NOW (hold Jump mid-air to glide)! Leap onto the clocktower ledges and shatter his mainsprings with `[F]` Chrono-Pulse or head-stomps!' }
        ],
        choices: [
          { label: '⚡ Supercharge Aether Pulse! (Rapid Shots)', action: 'buff_speed' },
          { label: '🪶 Reinforce Wing Armor (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Leo da Finchi', text: 'Bellissimo! Rapid-fire Aether Pulse armed—head east and ground that Clockwork Inquisitor!' }],
          buff_hearts: [{ speaker: 'Leo da Finchi', text: 'Armored feathers (+2 Hearts) and Aether Glide online! Soar east and defeat the Inquisitor!' }]
        },
        active: [
          { speaker: 'Leo da Finchi', text: 'Use Aether Glide (hold Jump) and `[F]` Chrono-Pulse to shatter the Clockwork Inquisitor east of my Ornithopter!' }
        ],
        deliver: [
          { speaker: 'Leo da Finchi', text: 'MAGNIFICO!! Look at my Ornithopter soaring freely across Florence! 📖 (Lieutenants Dossier unlocked in Lore Codex!)' },
          { speaker: 'Chrono-Pip', text: 'Two Cult Lieutenants down—one left! Baron Volt-Wraith is waiting in 1885 CE!' }
        ],
        after: [
          { speaker: 'Leo da Finchi', text: 'Fly high, mio amico! The eastern Rift leads straight to the Age of Steam & Lightning!' }
        ]
      }
    },
    platforms: [
      { x: 760, y: 285, w: 145, kind: 'clockwork' },
      { x: 985, y: 215, w: 145, kind: 'clockwork' },
      { x: 1200, y: 285, w: 145, kind: 'clockwork' }
    ],
    hazards: [],
    landmarks: [
      { kind: 'easelStudio', x: 265 },
      { kind: 'duomoDome', x: 1060 },
      { kind: 'bellTower', x: 1420 }
    ]
  },

  // ==========================================================================
  // CHAPTER V: BOSS FIGHT #3 — BARON VOLT-WRAITH (1885 CE)
  // ==========================================================================
  {
    index: 4,
    id: 'industrial',
    eraAudio: 'industrial',
    missionType: 'boss',
    chapterLabel: 'Chapter V · Boss III',
    name: 'Baron Volt-Wraith',
    year: '1885 CE',
    worldWidth: 1680,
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
    shrineMeta: { x: 555, name: 'Twin Tesla Substation', kind: 'tesla', actionVerb: 'Discharge 1.21 Gigafeathers' },
    portalX: 1520,
    bossConfig: {
      id: 'voltwraith',
      name: 'BARON VOLT-WRAITH',
      title: 'Cult Lieutenant III · The Dynamo Phantom',
      maxHp: 7,
      arenaMinX: 680,
      arenaMaxX: 1410,
      spawnX: 1180,
      spawnY: 215,
      color: '#00F5D4',
      accent: '#FF8F4A',
      pylons: [
        { id: 't1', x: 840, y: 265, kind: 'teslaSwitch', label: 'West Tesla Switch' },
        { id: 't2', x: 1265, y: 265, kind: 'teslaSwitch', label: 'East Tesla Switch' }
      ],
      preFightDialogue: [
        { speaker: 'BARON VOLT-WRAITH', text: 'Ah, the Entropy Seed delivers itself! When my lab burned in 1885, I swore I would reverse entropy with alternating current—and Lord Temporis showed me how!' },
        { speaker: 'Chrono-Pip', text: 'Detonating a Time-Bomb won’t undo your grief—it’ll erase every hospital, song, and starship of the next eleven centuries!' },
        { speaker: 'BARON VOLT-WRAITH', text: '1.21 GIGAFEATHERS OF PURE VOLTAGE! Let’s see your tiny feathers survive the storm!' }
      ],
      taunt: '"1.21 Gigafeathers of stolen voltage—enough to erase the 20th century!"',
      defeatLine: '"ZAP—GAAAH! My Faraday coils overloaded! Look at that wormhole... Aurelius awaits you at Orbital Nexus, Pip!"'
    },
    npc: {
      x: 455,
      name: 'Nikola Spark-Wing',
      role: 'High-Voltage Dynamo Pigeon',
      colors: { body: '#3B5B8C', shadow: '#223759', belly: '#DCE8FA', wing: '#2A436B', accent: '#00F5D4' },
      outfit: 'industrial',
      dialogues: {
        intro: [
          { speaker: 'Nikola Spark-Wing', text: 'Emergency, Chrono-Pip! **BARON VOLT-WRAITH**, the Cult’s third Lieutenant, is draining our entire power grid to detonate an Entropy Time-Bomb!' },
          { speaker: 'Chrono-Pip', text: 'If we overload his suit, we can channel all 1.21 Gigafeathers into a wormhole straight back to Year 3026—where Lord Temporis is waiting!' },
          { speaker: 'Nikola Spark-Wing', text: 'Precisely! Dodge his arc-lightning, blast him with `[F]` Chrono-Pulse, AND flip my **2 Tesla Overcharge Switches (`[E]`)** on the iron girders!' }
        ],
        choices: [
          { label: '⚡ High-Voltage Rapid Pulse!', action: 'buff_speed' },
          { label: '🛡️ Copper Faraday Armor (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Nikola Spark-Wing', text: 'Alternating-current overdrive enabled! Head east across the iron bridge and short-circuit Baron Volt-Wraith!' }],
          buff_hearts: [{ speaker: 'Nikola Spark-Wing', text: 'Faraday plating locked (+2 Hearts)! Step east and stop Baron Volt-Wraith!' }]
        },
        active: [
          { speaker: 'Nikola Spark-Wing', text: 'Confront Baron Volt-Wraith east of the Substation! Flip the Tesla Switches (`[E]`) and fire `[F]` Chrono-Pulses!' }
        ],
        deliver: [
          { speaker: 'Nikola Spark-Wing', text: 'ELECTRIFYING VICTORY!! Volt-Wraith’s stolen power just opened a gleaming wormhole straight to **YEAR 3026**!' },
          { speaker: 'Chrono-Pip', text: 'All three Lieutenants have fallen. Time to face my former mentor—**Lord Temporis**—at Orbital Nexus!' }
        ],
        after: [
          { speaker: 'Nikola Spark-Wing', text: 'Give Lord Temporis a shock from 1885! Leap into the eastern Wormhole to Year 3026!' }
        ]
      }
    },
    platforms: [
      { x: 770, y: 265, w: 145, kind: 'iron' },
      { x: 990, y: 192, w: 140, kind: 'iron' },
      { x: 1195, y: 265, w: 145, kind: 'iron' }
    ],
    hazards: [],
    landmarks: [
      { kind: 'factoryPipes', x: 255 },
      { kind: 'ironBridge', x: 1060 },
      { kind: 'zeppelinSky', x: 1380 }
    ]
  },

  // ==========================================================================
  // CHAPTER VI: FINAL BOSS — LORD TEMPORIS, THE HOLLOW HOURGLASS (3026 CE)
  // ==========================================================================
  {
    index: 5,
    id: 'unwritten-future',
    eraAudio: 'unwritten-future',
    missionType: 'boss',
    chapterLabel: 'Chapter VI · FINAL BOSS',
    name: 'Lord Temporis (3026)',
    year: '3026 CE · Orbital Nexus',
    worldWidth: 1720,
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
    shrineMeta: { x: 555, name: 'Grand Chrono-Citadel Core', kind: 'citadelCore', actionVerb: 'Restore Timeline' },
    portalX: 1555,
    bossConfig: {
      id: 'temporis',
      name: 'LORD TEMPORIS',
      title: 'Sovereign of the Stolen Hour · FINAL BOSS',
      maxHp: 9,
      isFinalBoss: true,
      arenaMinX: 675,
      arenaMaxX: 1445,
      spawnX: 1210,
      spawnY: 195,
      color: '#9B5CFF',
      accent: '#FFC857',
      pylons: [
        { id: 'q1', x: 840, y: 265, kind: 'allyBeacon', label: 'Summon History Strike!' },
        { id: 'q2', x: 1280, y: 265, kind: 'allyBeacon', label: 'Summon History Strike!' }
      ],
      preFightDialogue: [
        { speaker: 'LORD TEMPORIS', text: 'You actually climbed back across 1.5 million years, Pip. You were always my bravest cadet... which is why I exiled you instead of hurting you.' },
        { speaker: 'Chrono-Pip', text: 'Archivist Aurelius—STOP! I read the 3021 star charts. I know you saw the stars die at the end of time. Freezing Earth in glass won’t save anyone!' },
        { speaker: 'LORD TEMPORIS', text: 'In my Eternal Amber, no flame ever goes out and no friend ever says goodbye! Why do you still fight for a fleeting world, Pip?!' }
      ],
      preFightChoices: [
        { label: '🔥 "Because a spark matters EVEN IF it fades—we pass it on!"', reply: '"Sentimental fool! Then let us see if 1.5 million years of fragile sparks can survive my Hollow Hourglass!"' },
        { label: '🌌 "You can’t save life by turning it into a statue, Mentor!"', reply: '"Then I will freeze this Nexus myself and carry the burden alone! Defend yourself, Cadet Pip!"' }
      ],
      taunt: '"Let us see if 1.5 million years of fleeting sparks can shatter my Hollow Hourglass!"',
      defeatLine: '"MY HOURGLASS... SHATTERING! Look at those holograms—Ignis, Nefer-Cheep, Owl-crates, Leo, Nikola... I was so afraid of the dark, Pip, I forgot how bright the relay was..."'
    },
    npc: {
      x: 455,
      name: 'Commander Astra',
      role: 'Director of the Chrono-Corps',
      colors: { body: '#7C4DFF', shadow: '#4823A6', belly: '#E4F9FF', wing: '#5B2CC9', accent: '#00F5D4' },
      outfit: 'future',
      dialogues: {
        intro: [
          { speaker: 'Commander Astra', text: 'CHRONO-PIP!! You actually made it home! **LORD TEMPORIS**—Archivist Aurelius—is hovering over the Citadel Plaza preparing to seal the Hollow Hourglass!' },
          { speaker: 'Chrono-Pip', text: 'Wait—look at the Hall of Ancestors! The Entropy Seed inside my pod is resonating with Ignis, Nefer-Cheep, Owl-crates, Leo, and Nikola!' },
          { speaker: 'Commander Astra', text: 'Every bond you forged across history is alive in the Nexus! Trigger the **History Beacons (`[E]`)** during the battle to summon their combined strike—and end the Order of the Stolen Hour!' }
        ],
        choices: [
          { label: '🌟 Chrono-Overdrive! (Hyper Pulse + Full Heal)', action: 'buff_speed' },
          { label: '🛡️ Starlight Aegis! (+3 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Commander Astra', text: 'Chrono-Overdrive engaged! All of history stands behind you—go confront Lord Temporis!' }],
          buff_hearts: [{ speaker: 'Commander Astra', text: 'Starlight Aegis online (+3 Hearts)! Step east and shatter Lord Temporis’s Hollow Hourglass!' }]
        },
        active: [
          { speaker: 'Commander Astra', text: 'Lord Temporis awaits east of the Citadel Core! Blast him with `[F]`, stomp his crown, and fire the History Beacons (`[E]`)!' }
        ],
        deliver: [
          { speaker: 'Commander Astra', text: 'LORD TEMPORIS HAS FALLEN!! The stolen centuries are streaming back across Earth’s history—and 📖 Final Transcript unlocked in Lore Codex!' }
        ],
        after: [
          { speaker: 'Commander Astra', text: 'Step into the Starlight Nexus Beacon to the east for the Grand Finale celebration!' }
        ]
      }
    },
    platforms: [
      { x: 770, y: 265, w: 145, kind: 'crystal' },
      { x: 995, y: 185, w: 150, kind: 'crystal' },
      { x: 1210, y: 265, w: 145, kind: 'crystal' }
    ],
    hazards: [],
    landmarks: [
      { kind: 'holoStatues', x: 755 },
      { kind: 'biodome', x: 1120 },
      { kind: 'chronoPodRestored', x: 1450 }
    ]
  }
];
