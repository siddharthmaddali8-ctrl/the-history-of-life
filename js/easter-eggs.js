// 18 Hidden Interactive Kurzgesagt Easter Eggs Scattered Across All 10 Eras!
// Each egg hides subtly inside its event diorama and rewards explorers with
// confetti, a meteor burst, extra secret history/science trivia, and collectible tracking.

export const EASTER_EGGS = [
  {
    id: 'marshmallow',
    eventId: 1,
    x: 222,
    y: 226,
    eraName: 'Dawn of Fire & Stone',
    hint: 'Someone brought a sweet snack to humanity’s very first campfire...',
    title: 'The First Roasted Marshmallow',
    subtitle: 'Secret #01 · Prehistoric Culinary Innovation',
    color: '#FFB800',
    fact: 'While Homo erectus definitely didn’t have s’mores, controlling fire unlocked cooked starch and protein—shrinking our guts and fueling the explosive growth of the human brain!',
    bonus: 'Real ancient Egyptians WERE the first to make marshmallow candy (~2,000 BCE) from marsh-mallow root sap and honey!',
    svg: `
      <line x1="-12" y1="10" x2="8" y2="-4" stroke="#8C4227" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="4" y="-11" width="11" height="10" rx="4.5" fill="#FFF8E7" transform="rotate(-32 9 -6)"/>
      <path d="M5 -8 Q9 -11 13 -7" stroke="#D97706" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    `
  },
  {
    id: 'cave-duck',
    eventId: 6,
    x: 214,
    y: 138,
    eraName: 'Dawn of Fire & Stone',
    hint: 'Look closely at the ochre cave wall—one animal painting looks suspiciously familiar...',
    title: 'The Primordial Kurzgesagt Duck',
    subtitle: 'Secret #02 · Paleolithic Fan Art',
    color: '#FF6B2B',
    fact: 'Over 45,000 years ago, Paleolithic artists in Sulawesi and Lascaux mixed red ochre, charcoal, and spit to paint animals that flickered like cinema in torchlight.',
    bonus: 'Archaeologists have actually found ancient Paleolithic bird carvings—including a 33,000-year-old ivory diving waterbird from Hohle Fels, Germany!',
    svg: `
      <circle cx="0" cy="0" r="9" fill="#FF6B2B" opacity="0.9"/>
      <circle cx="4" cy="-3" r="2.2" fill="#FFF8E7"/>
      <path d="M8 -2 Q14 -1 8 2 Z" fill="#FFE066"/>
      <path d="M-9 2 Q-14 -2 -8 -4 Z" fill="#FF4D79"/>
    `
  },
  {
    id: 'good-boy-bone',
    eventId: 9,
    x: 266,
    y: 234,
    eraName: 'Dawn of Fire & Stone',
    hint: 'A very good boy buried a glowing treasure near humanity’s oldest best friend.',
    title: 'The Very Good Boy’s Golden Bone',
    subtitle: 'Secret #03 · 15,000+ Years of Belly Rubs',
    color: '#FFE066',
    fact: 'Dogs were domesticated thousands of years BEFORE farming, pottery, or metal—making friendship literally older than civilization itself.',
    bonus: 'Dogs evolved a special facial muscle (the LAOM) that wolves lack, specifically so they can make "puppy-dog eyes" at humans!',
    svg: `
      <g transform="rotate(-18)">
        <rect x="-8" y="-3" width="16" height="6" rx="3" fill="#FFF8E7"/>
        <circle cx="-9" cy="-3.5" r="3.4" fill="#FFF8E7"/>
        <circle cx="-9" cy="3.5" r="3.4" fill="#FFF8E7"/>
        <circle cx="9" cy="-3.5" r="3.4" fill="#FFF8E7"/>
        <circle cx="9" cy="3.5" r="3.4" fill="#FFF8E7"/>
      </g>
    `
  },
  {
    id: 'time-watch',
    eventId: 13,
    x: 170,
    y: 224,
    eraName: 'Neolithic Revolution',
    hint: 'Something golden is ticking between the twin T-shaped megalith pillars...',
    title: 'Time-Traveler’s Pocket Watch',
    subtitle: 'Secret #04 · Oops, Dropped in 9,600 BCE',
    color: '#00F5D4',
    fact: 'Göbekli Tepe is so impossibly old that it was already 6,500 years old when the Great Pyramid of Giza was built—older to Cleopatra than Cleopatra is to us!',
    bonus: 'Builders intentionally buried the entire stone complex under tons of dirt around 8,000 BCE, preserving it like a time capsule.',
    svg: `
      <circle cx="0" cy="0" r="8.5" fill="#FFB800"/>
      <circle cx="0" cy="0" r="6.2" fill="#0B1730"/>
      <line x1="0" y1="0" x2="0" y2="-4" stroke="#00F5D4" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="3.5" y2="1.5" stroke="#FF4D79" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="0" cy="-10" r="2.2" fill="#FFE066"/>
    `
  },
  {
    id: 'rooftop-cat',
    eventId: 15,
    x: 190,
    y: 142,
    eraName: 'Neolithic Revolution',
    hint: 'A tiny furry napper is snoozing on a streetless mudbrick roof.',
    title: 'The Rooftop Mudbrick Cat',
    subtitle: 'Secret #05 · Self-Domesticated Roof Guardian',
    color: '#C49BFF',
    fact: 'As soon as Neolithic humans began storing grain in rooftops and silos, wildcats moved in to hunt mice—essentially domesticating themselves!',
    bonus: 'The oldest known pet cat burial was found in Cyprus dating to ~7,500 BCE—the exact same era as Çatalhöyük!',
    svg: `
      <ellipse cx="0" cy="3" rx="9" ry="5.5" fill="#9B5CFF"/>
      <circle cx="7" cy="-1" r="5" fill="#B57BFF"/>
      <path d="M4 -5 Q5 -10 8 -5 Z" fill="#9B5CFF"/>
      <path d="M8 -5 Q11 -10 11 -4 Z" fill="#9B5CFF"/>
      <path d="M-8 4 Q-14 0 -10 -5" stroke="#C49BFF" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    `
  },
  {
    id: 'square-wheel',
    eventId: 20,
    x: 68,
    y: 234,
    eraName: 'Neolithic Revolution',
    hint: 'Near the spinning wheel, an early prototype did NOT roll very well...',
    title: 'The Square Wheel Prototype',
    subtitle: 'Secret #06 · Version 0.1 (Bumpy Ride)',
    color: '#FF8C42',
    fact: 'Believe it or not, the wheel wasn’t invented for transport first! Humans used wheels as potter’s wheels for 300+ years before someone finally flipped one sideways and attached an axle.',
    bonus: 'Mathematically, a square wheel CAN roll smoothly—if you drive it over a road shaped like inverted catenary arches!',
    svg: `
      <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#B56E3E" stroke="#FFE066" stroke-width="1.6" transform="rotate(14)"/>
      <circle cx="0" cy="0" r="2.8" fill="#5C2D1E"/>
    `
  },
  {
    id: 'no-aliens-scroll',
    eventId: 27,
    x: 64,
    y: 224,
    eraName: 'Bronze Age & First Empires',
    hint: 'Near the Great Pyramid, a tiny scroll settles an internet conspiracy once and for all.',
    title: 'No Aliens—Just Brilliant Engineers!',
    subtitle: 'Secret #07 · Official Pyramid Blueprint',
    color: '#00E07A',
    fact: 'We actually have the Diary of Merer—4,500-year-old papyrus logbooks written by a real Egyptian inspector documenting boat shipments of white limestone to Giza!',
    bonus: 'Workers poured water onto wet desert sand in front of heavy sledges, cutting friction in half—pure Bronze Age physics!',
    svg: `
      <ellipse cx="0" cy="0" rx="10" ry="4.5" fill="#00F5D4"/>
      <path d="M-5 -1 Q0 -9 5 -1 Z" fill="#B8EEFF"/>
      <line x1="-8" y1="-7" x2="8" y2="7" stroke="#FF4D79" stroke-width="2.6" stroke-linecap="round"/>
    `
  },
  {
    id: 'olympic-medal-duck',
    eventId: 34,
    x: 266,
    y: 214,
    eraName: 'Iron Age & Classical World',
    hint: 'Check near the Olympic cauldron for a tiny champion hiding a shiny prize.',
    title: 'The Undefeated Laurel Duck',
    subtitle: 'Secret #08 · 776 BCE Gold Medalist',
    color: '#FFB800',
    fact: 'Ancient Olympians didn’t actually receive gold medals—winners received a simple wreath cut from a sacred wild olive tree (and lifelong free meals back home!).',
    bonus: 'The very first recorded Olympic event in 776 BCE was a single ~192-meter sprint called the "stadion," won by a cook named Coroebus of Elis!',
    svg: `
      <circle cx="0" cy="2" r="7.5" fill="#FFB800"/>
      <circle cx="0" cy="2" r="4.8" fill="#FFE066"/>
      <path d="M-4 -5 L-7 -12 L0 -9 L7 -12 L4 -5 Z" fill="#FF4D79"/>
    `
  },
  {
    id: 'caesar-duck',
    eventId: 41,
    x: 170,
    y: 214,
    eraName: 'Iron Age & Classical World',
    hint: 'Something bright yellow is peeking out of the central Roman archway...',
    title: 'Emperor Quackus Maximus',
    subtitle: 'Secret #09 · Gladiatorial Rubber Duck',
    color: '#FFE066',
    fact: 'The Colosseum could be flooded with water for mock naval battles (naumachiae) and had a giant retractable canvas sun-awning operated by Roman navy sailors!',
    bonus: 'Spectators entered through 76 numbered arches—the exact stadium seating system modern arenas still use 2,000 years later.',
    svg: `
      <circle cx="0" cy="1" r="7.5" fill="#FFE066"/>
      <path d="M6 0 Q12 1 6 3.5 Z" fill="#FF6B2B"/>
      <circle cx="3" cy="-1.5" r="1.5" fill="#071021"/>
      <path d="M-5 -6 Q0 -10 5 -6" stroke="#00E07A" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    `
  },
  {
    id: 'black-hole-zero',
    eventId: 44,
    x: 256,
    y: 122,
    eraName: 'Iron Age & Classical World',
    hint: 'Someone tried dividing by Zero near the golden numeral and tore a tiny hole in reality...',
    title: 'Divide-by-Zero Pocket Singularity',
    subtitle: 'Secret #10 · Please Do Not Poke',
    color: '#9B5CFF',
    fact: 'Indian mathematician Brahmagupta (628 CE) wrote the first rules for computing with zero—and was brave enough to ask what happens when you divide by it!',
    bonus: 'Without zero as a placeholder, binary code (0s and 1s) and modern computers could literally never exist.',
    svg: `
      <circle cx="0" cy="0" r="10" fill="#9B5CFF" opacity="0.35"/>
      <ellipse cx="0" cy="0" rx="11" ry="4" fill="none" stroke="#00F5D4" stroke-width="1.8" transform="rotate(-22)"/>
      <circle cx="0" cy="0" r="5" fill="#040914" stroke="#F15BB5" stroke-width="1.4"/>
    `
  },
  {
    id: 'sparkler-elixir',
    eventId: 49,
    x: 78,
    y: 146,
    eraName: 'Medieval & Golden Ages',
    hint: 'A fizzing emerald potion bottle floated up beside the fireworks!',
    title: 'The Accidental Immortality Elixir',
    subtitle: 'Secret #11 · Task Failed Successfully',
    color: '#00F5D4',
    fact: '9th-century Chinese Taoist alchemists weren’t trying to invent weapons—they were trying to brew an elixir of eternal life when their saltpeter, sulfur, and charcoal mixture exploded!',
    bonus: 'They called it "huoyao" (fire medicine) and used it for fireworks and bamboo rockets centuries before cannons.',
    svg: `
      <rect x="-3" y="-10" width="6" height="5" rx="2" fill="#FFE066"/>
      <circle cx="0" cy="2" r="8" fill="#00F5D4"/>
      <circle cx="-2.5" cy="0" r="2.2" fill="#FFFFFF" opacity="0.7"/>
      <circle cx="3" cy="-13" r="2.2" fill="#FF4D79"/>
      <circle cx="-4" cy="-14" r="1.6" fill="#FFE066"/>
    `
  },
  {
    id: 'angkor-monkey',
    eventId: 52,
    x: 266,
    y: 234,
    eraName: 'Medieval & Golden Ages',
    hint: 'A cheeky little golden creature is peeking by the reflection moat of the five lotus towers.',
    title: 'The Smiling Temple Macaque',
    subtitle: 'Secret #12 · Angkor’s Cheekiest Resident',
    color: '#FFB800',
    fact: 'Angkor Wat is the largest religious monument ever built on Earth—and its massive moat wasn’t just decorative; it stabilized the sandstone foundations during monsoon droughts!',
    bonus: 'Laser LiDAR scans from airplanes recently revealed a hidden mega-city surrounding Angkor that rivaled medieval London in size.',
    svg: `
      <circle cx="-7" cy="-2" r="3.5" fill="#D98A4E"/>
      <circle cx="7" cy="-2" r="3.5" fill="#D98A4E"/>
      <circle cx="0" cy="0" r="8" fill="#B56E3E"/>
      <ellipse cx="0" cy="2" rx="5.5" ry="4" fill="#F0C28A"/>
      <circle cx="-2.5" cy="-1.5" r="1.3" fill="#071021"/>
      <circle cx="2.5" cy="-1.5" r="1.3" fill="#071021"/>
      <path d="M-2.5 2.5 Q0 5 2.5 2.5" stroke="#5C2D1E" stroke-width="1.3" stroke-linecap="round" fill="none"/>
    `
  },
  {
    id: 'machu-llama',
    eventId: 61,
    x: 82,
    y: 212,
    eraName: 'Medieval & Golden Ages',
    hint: 'A fluffy white photobomber is chilling on the Andean stone terraces.',
    title: 'The Chillest Inca Llama',
    subtitle: 'Secret #13 · Peak Altitude Vibes',
    color: '#FFFFFF',
    fact: 'Inca master stonemasons carved Machu Picchu’s granite blocks so precisely without mortar that you can’t slip a credit card between them—and they dance back into place during earthquakes!',
    bonus: 'Llamas were the ultimate Andean GPS & cargo network, carrying supplies along 40,000 km of Qhapaq Ñan mountain highways.',
    svg: `
      <ellipse cx="0" cy="4" rx="8" ry="5" fill="#FFF8E7"/>
      <rect x="3" y="-8" width="5" height="12" rx="2.5" fill="#FFF8E7"/>
      <circle cx="6.5" cy="-8" r="4" fill="#FFF8E7"/>
      <ellipse cx="5" cy="-13" rx="1.4" ry="3.2" fill="#FFE066"/>
      <ellipse cx="8" cy="-13" rx="1.4" ry="3.2" fill="#FFE066"/>
      <circle cx="7.5" cy="-8.5" r="1.2" fill="#071021"/>
    `
  },
  {
    id: 'bonk-apple',
    eventId: 68,
    x: 248,
    y: 224,
    eraName: 'Renaissance & Scientific Spark',
    hint: 'Look under the gravity tree for a second tiny apple that left a comedic mark.',
    title: 'The Great "BONK!" of 1666',
    subtitle: 'Secret #14 · Universal Gravitation Origin',
    color: '#FF4D79',
    fact: 'Newton was actually sent home from Cambridge during the Great Plague of 1665–1666—and during quarantine he invented calculus, cracked optics, and formulated universal gravity!',
    bonus: 'The original Flower of Kent apple tree at Woolsthorpe Manor is STILL alive over 350 years later, and astronauts even flew a piece of its wood to the ISS!',
    svg: `
      <circle cx="0" cy="2" r="7.5" fill="#FF3D5A"/>
      <circle cx="-2.5" cy="-0.5" r="2.2" fill="#FF99B3" opacity="0.7"/>
      <path d="M0 -5 Q3 -11 7 -9 Q4 -4 0 -5 Z" fill="#00E07A"/>
    `
  },
  {
    id: 'balloon-sheep',
    eventId: 72,
    x: 254,
    y: 124,
    eraName: 'Age of Steam & Industry',
    hint: 'A fluffy cloud-like passenger is floating beside the Montgolfier hot air balloon...',
    title: 'Montauciel the Sky-Sheep!',
    subtitle: 'Secret #15 · First Living Aviator (1783)',
    color: '#B8EEFF',
    fact: 'Before humans dared fly in a hot air balloon, the Montgolfier brothers launched a sheep named Montauciel ("Climb-to-the-sky"), a duck, and a rooster in front of King Louis XVI!',
    bonus: 'All three landed safely 3 km away, and the sheep was rewarded with a VIP retirement at the Royal Menagerie of Versailles!',
    svg: `
      <circle cx="-4" cy="2" r="5.5" fill="#FFFFFF"/>
      <circle cx="3" cy="2" r="5.5" fill="#FFFFFF"/>
      <circle cx="0" cy="-2" r="5.5" fill="#FFFFFF"/>
      <circle cx="7" cy="0" r="3.8" fill="#1B2A4A"/>
      <circle cx="8" cy="-0.8" r="1.1" fill="#FFFFFF"/>
    `
  },
  {
    id: 'warp-banana',
    eventId: 87,
    x: 264,
    y: 108,
    eraName: 'Flight, Atoms & Global Upheaval',
    hint: 'Spacetime curvature bent a bright yellow snack near E = mc²!',
    title: 'The Relativistic Warp-Banana',
    subtitle: 'Secret #16 · Curved by Gravity',
    color: '#FFE066',
    fact: 'Einstein’s General Relativity isn’t just cosmic theory—your phone’s GPS satellites have to correct for 38 microseconds of relativistic time dilation every single day, or maps would drift by 11 km!',
    bonus: 'Because gravity slows time, your feet actually age a tiny fraction of a nanosecond slower than your head.',
    svg: `
      <path d="M-9 5 C-4 10 8 5 10 -8 C5 -2 -3 2 -9 5 Z" fill="#FFE066"/>
      <path d="M-7 5 C-2 8 6 4 8 -5" stroke="#FFB800" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    `
  },
  {
    id: 'lunar-golf',
    eventId: 99,
    x: 266,
    y: 234,
    eraName: 'Space Age & Digital Dawn',
    hint: 'Resting inside a lunar crater is a tiny white sports ball that flew "miles and miles"...',
    title: 'The Lunar Golf Ball',
    subtitle: 'Secret #17 · Longest Drive in History',
    color: '#FFFFFF',
    fact: 'In 1971, Apollo 14 astronaut Alan Shepard smuggled a makeshift 6-iron golf club head onto the Moon and hit two golf balls in 1/6th gravity!',
    bonus: 'Modern lunar orbiter photos actually located his second ball—it flew about 36 meters (40 yards) one-handed in a stiff spacesuit!',
    svg: `
      <circle cx="0" cy="0" r="7.5" fill="#F4F8FF"/>
      <circle cx="-2.5" cy="-2" r="1" fill="#9BB3DE"/>
      <circle cx="2" cy="-2.5" r="1" fill="#9BB3DE"/>
      <circle cx="0" cy="1.5" r="1" fill="#9BB3DE"/>
      <circle cx="3" cy="2" r="1" fill="#9BB3DE"/>
    `
  },
  {
    id: 'cyber-rubber-duck',
    eventId: 108,
    x: 268,
    y: 212,
    eraName: 'The AI & Cosmic Present',
    hint: 'At the very end of the timeline, a glowing golden debugger holds the secret of clean code...',
    title: 'The Sentient Rubber Duck Debugger',
    subtitle: 'Secret #18 · Final Boss of the Timeline',
    color: '#00F5D4',
    fact: 'Software engineers worldwide practice "Rubber Duck Debugging"—explaining code line-by-line to a rubber duck until the bug reveals itself!',
    bonus: 'You reached the edge of recorded history. Every era before us is written in stone—the next 100 milestones are ours to build!',
    svg: `
      <circle cx="0" cy="1" r="8.5" fill="#FFC800"/>
      <circle cx="0" cy="1" r="10.5" fill="none" stroke="#00F5D4" stroke-width="1.5" stroke-dasharray="3 3"/>
      <path d="M7 -0.5 Q13 0.5 7 3.5 Z" fill="#FF6B2B"/>
      <circle cx="3.5" cy="-1.5" r="1.6" fill="#00F5D4"/>
    `
  }
];

export const EGGS_BY_EVENT_ID = new Map(EASTER_EGGS.map((egg) => [egg.eventId, egg]));

export function renderDioramaEasterEgg(eventId) {
  const egg = EGGS_BY_EVENT_ID.get(eventId);
  if (!egg) return '';
  return `
    <g
      class="kz-easter-egg"
      data-egg-id="${egg.id}"
      transform="translate(${egg.x}, ${egg.y})"
      role="button"
      tabindex="0"
      aria-label="Hidden Easter Egg! Click to discover a secret"
    >
      <g class="kz-egg-glint">
        <!-- Invisible generous hit target so tiny eggs are effortless to click -->
        <circle cx="0" cy="0" r="19" fill="transparent"/>
        <circle class="kz-egg-halo" cx="0" cy="0" r="13" fill="${egg.color}" opacity="0.16"/>
        ${egg.svg}
        <circle class="kz-twinkle" cx="9" cy="-9" r="2.2" fill="#FFFFFF" opacity="0.85"/>
      </g>
    </g>
  `;
}

export function renderEggBadgeSVG(egg) {
  return `
    <svg viewBox="-18 -18 36 36" class="egg-badge-svg" aria-hidden="true">
      <circle cx="0" cy="0" r="15" fill="${egg.color}" opacity="0.18"/>
      ${egg.svg}
    </svg>
  `;
}
