// "Chrono-Bird: Odyssey Through Time" — Storyline, Cult of the Stolen Hour Lore,
// 6 Completely Distinct Chapter Missions, Interactive Choices, Cutscenes & 4 Boss Fights!

export const CHRONO_CUTSCENES = {
  intro: {
    id: 'intro',
    title: 'PROLOGUE · THE STOLEN HOUR',
    eraId: 'fire-dawn',
    beats: [
      {
        shot: 'orbit',
        duration: 5.0,
        speaker: 'Chrono-Pip (Patrol Log 3026)',
        text: 'Year 3026. Orbital Nexus alarms just screamed red—masked zealots of the ORDER OF THE STOLEN HOUR are siphoning centuries out of Earth’s timeline!'
      },
      {
        shot: 'plunge',
        duration: 5.2,
        speaker: 'Lord Temporis (Transmission)',
        text: '"Foolish little patrol-bird! My Cult Lieutenants will harvest fire, sun, wisdom, flight, and lightning until time belongs ONLY to me!" *BOOM!*'
      },
      {
        shot: 'crater',
        duration: 5.2,
        speaker: 'Chrono-Pip',
        text: '*Cough* Temporis blasted my Chrono-Pod back to 1,500,000 BCE! Look—a Cult Siphon just snuffed out this tribe’s sacred fire. Time to fight back!'
      }
    ]
  },
  warp: [
    {
      title: 'TEMPORAL JUMP · 1,500,000 BCE → 2,500 BCE',
      speaker: 'Chrono-Pod Scanner',
      text: 'The First Flame burned away the Cult’s frost! Tracking Cult Lieutenant #1 — ANUBIS-CLAW — draining the Nile Kingdom in 2,500 BCE...'
    },
    {
      title: 'TEMPORAL JUMP · 2,500 BCE → 450 BCE',
      speaker: 'Chrono-Pod Scanner',
      text: 'Anubis-Claw defeated! Stolen decades returned to Egypt! Next Cult signal: a Stasis-Lock freezing philosophers in Classical Greece, 450 BCE...'
    },
    {
      title: 'TEMPORAL JUMP · 450 BCE → 1505 CE',
      speaker: 'Chrono-Pod Scanner',
      text: 'The Cult Spy in the Agora unmasked! Detecting massive brass wingbeats over Renaissance Florence — Cult Lieutenant #2: THE CLOCKWORK INQUISITOR!'
    },
    {
      title: 'TEMPORAL JUMP · 1505 CE → 1885 CE',
      speaker: 'Chrono-Pod Scanner',
      text: 'Clockwork Inquisitor grounded! Aether Wing-Pack online! Urgent spike in 1885 CE: Cult Lieutenant #3 — BARON VOLT-WRAITH — is arming a Time-Bomb!'
    },
    {
      title: 'FINAL LEAP · 1885 CE → 3026 CE',
      speaker: 'Chrono-Pod Scanner',
      text: '1.21 GIGAFEATHERS ENGAGED! All three Cult Lieutenants have fallen—breaking into Orbital Nexus 3026 to confront LORD TEMPORIS himself!'
    }
  ],
  finale: {
    id: 'finale',
    title: 'EPILOGUE · THE RETURNED CENTURIES',
    eraId: 'unwritten-future',
    beats: [
      {
        shot: 'citadel',
        duration: 5.2,
        speaker: 'Commander Astra',
        text: 'Lord Temporis’s Hollow Hourglass shattered! Billions of stolen hours are flooding back across 1.5 million years of human history!'
      },
      {
        shot: 'constellations',
        duration: 5.8,
        speaker: 'Commander Astra',
        text: 'Ignis’s flame, Nefer-Cheep’s solar mirrors, Owl-crates’ scholars, Leo’s wings, Nikola’s lightning... the Order of the Stolen Hour forgot that time belongs to EVERYONE.'
      },
      {
        shot: 'celebration',
        duration: 5.5,
        speaker: 'Chrono-Pip',
        text: 'My Chrono-Pod is whole, the Cult is history, and every era shines brighter than ever. Mission accomplished, Commander!'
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
    // 3 Ancient Signal Braziers to ignite with Pip's Live Ember Torch!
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
          { speaker: 'Ignis', text: 'SKY-BIRD! Purple-masked ravens swooped out of a cracked hourglass in the sky and STOLE our tribe’s flame—leaving freezing Chrono-Fog over the valley!' },
          { speaker: 'Chrono-Pip', text: 'The Order of the Stolen Hour! If they extinguish humanity’s First Fire here in 1,500,000 BCE, civilization never even begins!' },
          { speaker: 'Ignis', text: 'Wait—one tiny spark still glows on my staff! Take this **Live Ember Torch**, climb the volcanic ridges, and **ignite all 3 Signal Braziers** (`[E]` or touch them) to burn away the Cult’s frost!' },
          { speaker: 'Ignis', text: 'Choose my tribal blessing before you run, little warrior:' }
        ],
        choices: [
          { label: '🔥 Ember-Speed Blessing (+Faster Sprint & Pulse!)', action: 'buff_speed' },
          { label: '🛡️ Obsidian Heart Blessing (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Ignis', text: 'Feel the wildfire in your wings! Sprint east, blast Cult drones with `[F]`, and light all 3 Signal Braziers!' }],
          buff_hearts: [{ speaker: 'Ignis', text: 'May volcanic stone guard your feathers (+2 Hearts)! Go ignite all 3 Signal Braziers and burn back the Cult’s frost!' }]
        },
        active: [
          { speaker: 'Ignis', text: 'Carry the Live Ember Torch east and ignite all 3 Signal Braziers! Blast any Cult drones in your way with `[F]` Chrono-Pulse!' }
        ],
        deliver: [
          { speaker: 'Chrono-Pip', text: 'All three Signal Braziers are roaring! The Cult’s purple Chrono-Fog just evaporated!' },
          { speaker: 'Ignis', text: 'THE FIRST FLAME LIVES! Our hearth is blazing again, and the Cult’s siphon fled east through time!' },
          { speaker: 'Ignis', text: 'Go, Sky-Bird! Leap into the glowing eastern Rift and stop whoever leads those time-thieves!' }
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
      taunt: '"Your centuries taste like desert honey, Chrono-Pip! Kneel before the Order of the Stolen Hour!"',
      defeatLine: '"No—my Sand-Siphon is cracking! Lord Temporis will erase your entire future for this!"'
    },
    npc: {
      x: 455,
      name: 'Nefer-Cheep',
      role: 'Royal Pyramid Architect',
      colors: { body: '#1896A0', shadow: '#0E5D66', belly: '#FFEAB5', wing: '#12737D', accent: '#FFC857' },
      outfit: 'pharaoh',
      dialogues: {
        intro: [
          { speaker: 'Nefer-Cheep', text: 'Praise the sun—another sky-warrior! A jackal-masked Cult tyrant named **ANUBIS-CLAW** just seized the Great Pyramid and is draining decades from our builders!' },
          { speaker: 'Chrono-Pip', text: 'Cult Lieutenant #1! I’m not letting him turn Egypt into an empty hourglass. How do we break his Sand-Siphon shield?' },
          { speaker: 'Nefer-Cheep', text: 'Blast him with your **`[F]` Chrono-Pulse** or **jump-stomp his head**—AND trigger my **Golden Solar Mirrors** (`[E]`) on the arena ledges to fire a searing sun-beam straight through his armor!' },
          { speaker: 'Nefer-Cheep', text: 'Pick your royal battle prep, Chrono-Pip:' }
        ],
        choices: [
          { label: '⚡ Overcharge Chrono-Pulse (Rapid Fire!)', action: 'buff_speed' },
          { label: '❤️ Drink Golden Nile Elixir (+2 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Nefer-Cheep', text: 'Your Chrono-Pulse is blazing with Ra’s sunlight! Head east into the Pyramid Arena and take down Anubis-Claw!' }],
          buff_hearts: [{ speaker: 'Nefer-Cheep', text: 'Vitality restored (+2 Hearts)! Step east past the Obelisk to confront Anubis-Claw!' }]
        },
        active: [
          { speaker: 'Nefer-Cheep', text: 'Anubis-Claw is hovering east of the Obelisk! Blast him with `[F]`, stomp him, or fire my Solar Mirrors (`[E]`)!' }
        ],
        deliver: [
          { speaker: 'Nefer-Cheep', text: 'YOU DID IT!! Anubis-Claw’s siphon shattered—golden years are pouring back into the Nile Valley!' },
          { speaker: 'Chrono-Pip', text: 'One Cult Lieutenant down! My scanner just locked onto a massive Stasis Anomaly in Classical Greece—450 BCE!' }
        ],
        after: [
          { speaker: 'Nefer-Cheep', text: 'Egypt owes you eternity, friend! Leap into the eastern Temporal Rift!' }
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
    // 3 Interactive Stasis-Trapped Citizens (2 real scholars + 1 disguised Cult Spy to unmask!)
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
          { label: '📐 a² + b² = c² (Free him!)', correct: true, reply: '"Exactamundo! By the way, I saw one of our scholars hiding a purple cracked hourglass under their toga!"' },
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
          { label: '🛁 EUREKA! (Free him!)', correct: true, reply: '"YES! Careful eastward—someone near the Olive Grove didn’t freeze when the Cult struck. They’re a SPY!"' },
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
        prompt: '“Socrates-Raven” hides a glowing violet hourglass behind his wing: "Oh, uh, hello fellow philosopher! Don’t mind my ticking cloak—history is overrated anyway, right?"',
        options: [
          { label: '🕵️ UNMASK HIM! You’re a Cult Infiltrator!', correct: true, reply: '"CURSES! Exposed by a time-traveling pigeon! My Stasis Anchor is shattering—Lord Temporis will hear of this!"' },
          { label: '🤝 Seems totally legit to me.', correct: false, reply: 'Wait—his cloak is literally leaking purple Cult hourglass sand! Look closer and UNMASK him!' }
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
          { speaker: 'Owl-crates', text: 'Chrono-Pip! The Order of the Stolen Hour froze our entire Academy in violet Stasis Bubbles—AND slipped a **disguised Cult Spy** among my scholars!' },
          { speaker: 'Chrono-Pip', text: 'A Cult Spy?! If they keep the Agora frozen, geometry, medicine, and astronomy get erased from human memory!' },
          { speaker: 'Owl-crates', text: 'Platform across the temple roofs to **interrogate & unfreeze all 3 figures** (`[E]`). Free the true thinkers and **UNMASK the Cult Infiltrator** to shatter the Stasis Seal!' }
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
          { speaker: 'Chrono-Pip', text: 'The Cult Spy fled and every scholar in the Agora is unfrozen! Logic and science live on!' },
          { speaker: 'Owl-crates', text: 'Magnificent deduction! My Astrolabe just aligned a Temporal Rift straight to Renaissance Florence—1505 CE!' }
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
      taunt: '"Mortals were never meant to fly! My brass gears will shred your dreams and steal the Renaissance!"',
      defeatLine: '"Impossible! My clockwork mainspring—shattered by a tiny feathered rebel?!"'
    },
    npc: {
      x: 455,
      name: 'Leo da Finchi',
      role: 'Renaissance Polymath Finch',
      colors: { body: '#E63956', shadow: '#9E1B34', belly: '#FFE8CF', wing: '#B5223E', accent: '#FFC857' },
      outfit: 'renaissance',
      dialogues: {
        intro: [
          { speaker: 'Leo da Finchi', text: 'Mamma mia! Just as I unveiled my Ornithopter, a monstrous brass dreadnought—the **CLOCKWORK INQUISITOR**—descended to forbid human flight!' },
          { speaker: 'Chrono-Pip', text: 'Cult Lieutenant #2! If they crush aviation here, humanity never reaches the stars in Year 3026!' },
          { speaker: 'Leo da Finchi', text: 'Take my **Aether Wing-Pack upgrade** RIGHT NOW (hold Jump mid-air to glide)! Leap onto the clocktower ledges, dodge his brass saw-gears, and blast him with `[F]` Chrono-Pulse or head-stomps!' }
        ],
        choices: [
          { label: '⚡ Supercharge Aether Pulse! (Faster Shots)', action: 'buff_speed' },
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
          { speaker: 'Leo da Finchi', text: 'MAGNIFICO!! Look at my Ornithopter soaring freely across the Florentine sky! Flight belongs to the future!' },
          { speaker: 'Chrono-Pip', text: 'Two Cult Lieutenants down—one left! My chrono-radar is screaming high-voltage alerts in 1885 CE!' }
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
      taunt: '"1.21 Gigafeathers of stolen electricity—enough to detonate a Time-Bomb and erase the 20th century!"',
      defeatLine: '"ZAP—GAAAH! My Faraday exosuit overloaded! Lord Temporis awaits you in 3026, little pest!"'
    },
    npc: {
      x: 455,
      name: 'Nikola Spark-Wing',
      role: 'High-Voltage Dynamo Pigeon',
      colors: { body: '#3B5B8C', shadow: '#223759', belly: '#DCE8FA', wing: '#2A436B', accent: '#00F5D4' },
      outfit: 'industrial',
      dialogues: {
        intro: [
          { speaker: 'Nikola Spark-Wing', text: 'Emergency, Chrono-Pip! **BARON VOLT-WRAITH**, the Cult’s third Lieutenant, is draining our entire power grid to detonate a Time-Bomb!' },
          { speaker: 'Chrono-Pip', text: 'Not on my watch! If we overload his suit, can we redirect that 1.21 Gigafeather surge to punch straight back to Year 3026?' },
          { speaker: 'Nikola Spark-Wing', text: 'Precisely! Dodge his arc-lightning, blast him with `[F]` Chrono-Pulse, AND flip my **2 Tesla Overcharge Switches (`[E]`)** on the iron girders to fry his suit!' }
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
          { speaker: 'Chrono-Pip', text: 'Every Cult Lieutenant has fallen. Now it’s just me and **Lord Temporis** at Orbital Nexus!' }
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
      taunt: '"Welcome home, Chrono-Pip—just in time to watch me pour ALL 1.5 MILLION YEARS into my Hollow Hourglass!"',
      phase2Line: '"ENOUGH! Feel the weight of frozen millennia! ...Wait—WHO ARE THOSE HOLOGRAMS?!"',
      phase3Line: '"IMPOSSIBLE! Fire, Pyramids, Philosophy, Wings, Lightning—the entire timeline is fighting back?!"',
      defeatLine: '"NOOO! MY HOURGLASS IS SHATTERING! TIME... CANNOT BE OWNED!!"'
    },
    npc: {
      x: 455,
      name: 'Commander Astra',
      role: 'Director of the Chrono-Corps',
      colors: { body: '#7C4DFF', shadow: '#4823A6', belly: '#E4F9FF', wing: '#5B2CC9', accent: '#00F5D4' },
      outfit: 'future',
      dialogues: {
        intro: [
          { speaker: 'Commander Astra', text: 'CHRONO-PIP!! You actually fought your way across 1.5 million years! **LORD TEMPORIS** himself is hovering over the Citadel Plaza right now!' },
          { speaker: 'Chrono-Pip', text: 'I’m ending the Order of the Stolen Hour once and for all! Wait—look at the Hall of Ancestors... Ignis, Nefer-Cheep, Owl-crates, Leo, and Nikola are glowing!' },
          { speaker: 'Commander Astra', text: 'Your friendships across history created a Quantum Echo! Trigger the **History Beacons (`[E]`)** during the battle to summon your allies’ combined strike—and blast Temporis with `[F]` Chrono-Pulse!' }
        ],
        choices: [
          { label: '🌟 Chrono-Overdrive! (Hyper Pulse + Full Heal)', action: 'buff_speed' },
          { label: '🛡️ Starlight Aegis! (+3 Bonus Hearts!)', action: 'buff_hearts' }
        ],
        buffReplies: {
          buff_speed: [{ speaker: 'Commander Astra', text: 'Chrono-Overdrive engaged! All of history stands behind you—go defeat Lord Temporis!' }],
          buff_hearts: [{ speaker: 'Commander Astra', text: 'Starlight Aegis online (+3 Hearts)! Step east and shatter Lord Temporis’s Hollow Hourglass!' }]
        },
        active: [
          { speaker: 'Commander Astra', text: 'Lord Temporis awaits east of the Citadel Core! Blast him with `[F]`, stomp his crown, and fire the History Beacons (`[E]`)!' }
        ],
        deliver: [
          { speaker: 'Commander Astra', text: 'LORD TEMPORIS HAS FALLEN!! The stolen centuries are streaming back across Earth’s history—you saved every era, Captain Pip!' }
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
