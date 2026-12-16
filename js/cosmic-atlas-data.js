// "The History of Everything" — 3-Scale Cosmic Atlas Data
// Scale 1: Cosmic & Life (13.8 Billion YA -> 2 Million YA, 12 milestones across 3 eras)
// Scale 3: Deep Future Expansion (100,000 CE -> 10^100 Years, 3 far-horizon milestones)

export const COSMIC_ERAS = [
  {
    id: 'cosmic-origin',
    name: 'The Cosmic Dawn',
    shortName: 'Cosmic Dawn',
    range: '13.8B – 4.5B YA',
    color: '#A855F7',
    accent: '#00F5D4',
    bgTint: 'rgba(168, 85, 247, 0.16)',
    description: 'From the Big Bang and the first stars to the swirling Milky Way and the molten birth of Planet Earth.'
  },
  {
    id: 'primordial-life',
    name: 'Oceans & Early Life',
    shortName: 'Early Life',
    range: '3.8B – 375M YA',
    color: '#00F5D4',
    accent: '#5FC47A',
    bgTint: 'rgba(0, 245, 212, 0.16)',
    description: 'Microbes ignite in deep-sea vents, cyanobacteria paint the sky blue with oxygen, and life crawls onto land.'
  },
  {
    id: 'age-of-giants',
    name: 'Dinosaurs & Mammals',
    shortName: 'Age of Giants',
    range: '230M – 2M YA',
    color: '#FF8F4A',
    accent: '#FFC857',
    bgTint: 'rgba(255, 143, 74, 0.16)',
    description: 'Dinosaurs rule for 165 million years, birds take flight, an asteroid resets the world, and mammals rise.'
  }
];

export const DEEP_FUTURE_ERA = {
  id: 'deep-future',
  name: 'Galactic & Entropic Horizon',
  shortName: 'Deep Time',
  range: '100,000 CE – 10¹⁰⁰ YA',
  color: '#F15BB5',
  accent: '#00F5D4',
  bgTint: 'rgba(241, 91, 181, 0.16)',
  isSpeculative: true,
  description: 'Ringworlds, black-hole civilizations, and the quiet quantum twilight of the universe.'
};

export const COSMIC_SKY_PALETTES = {
  'cosmic-origin':   { top: '#07041A', mid: '#1B0D42', bot: '#0B0624' },
  'primordial-life': { top: '#041824', mid: '#0A3348', bot: '#051526' },
  'age-of-giants':   { top: '#1A0D28', mid: '#3A1A36', bot: '#120A20' },
  'deep-future':     { top: '#050314', mid: '#180932', bot: '#04020E' }
};

export const COSMIC_EVENTS = [
  {
    id: 201,
    date: '13.8 Billion YA',
    title: 'The Big Bang',
    era: 'cosmic-origin',
    location: 'Everywhere at Once',
    scene: 'big-bang',
    palette: ['#FFE066', '#FF5E7E', '#A855F7'],
    brief: 'Space, time, energy, and the laws of physics erupt from an unimaginably dense, hot state.',
    details: {
      whatHappened: 'In a tiny fraction of a second, cosmic inflation stretched space faster than light, cooling primordial energy into quarks, electrons, and eventually the first hydrogen and helium atoms.',
      whyItMatters: 'Every atom in your body, every star in the sky, and time itself began in this single expansion event.',
      keyFacts: [
        'The Big Bang did not explode into empty space—it was the expansion of space itself.',
        'After 380,000 years, light finally broke free, creating the Cosmic Microwave Background we still detect today.',
        'About 75% of normal matter began as hydrogen and 25% as helium.'
      ],
      kurzgesagtNote: 'Nothing exploded into everything—and 13.8 billion years later, a piece of it is reading this sentence.'
    }
  },
  {
    id: 202,
    date: '13.6 Billion YA',
    title: 'First Stars & Cosmic Dawn',
    era: 'cosmic-origin',
    location: 'Primordial Gas Clouds',
    scene: 'first-stars',
    palette: ['#4DC7EB', '#FFF7DC', '#9B5CFF'],
    brief: 'Gravity collapses vast hydrogen clouds into colossal blue stars that end the Cosmic Dark Ages.',
    details: {
      whatHappened: 'Giant Population III stars—hundreds of times heavier than our Sun—ignited nuclear fusion, forging carbon, oxygen, and iron in their cores before detonating as supernovae.',
      whyItMatters: 'Without these first stellar furnaces, the universe would contain only hydrogen and helium—no rocky planets and no biology.',
      keyFacts: [
        'The earliest stars burned brilliantly blue and lived for only a few million years.',
        'Supernovae seeded the cosmos with heavy elements needed for planets and DNA.',
        'The James Webb Space Telescope directly observes galaxies from this era.'
      ],
      kurzgesagtNote: 'You are literally recycled stardust from ancient blue giants that died billions of years before Earth existed.'
    }
  },
  {
    id: 203,
    date: '13.2 Billion YA',
    title: 'Birth of the Milky Way',
    era: 'cosmic-origin',
    location: 'Local Group',
    scene: 'milky-way',
    palette: ['#00F5D4', '#A855F7', '#FFC857'],
    brief: 'Billions of stars and dark-matter halos merge into our spiral home galaxy.',
    details: {
      whatHappened: 'Smaller protogalaxies collided and merged over billions of years, spinning into a barred spiral disk spanning 100,000 light-years around a central supermassive black hole, Sagittarius A*.',
      whyItMatters: 'Our Solar System orbits peacefully in the Orion Arm, far enough from the violent galactic core to let complex life evolve.',
      keyFacts: [
        'The Milky Way contains between 100 and 400 billion stars.',
        'It takes our Sun roughly 230 million years to complete one full galactic orbit.',
        'In about 4.5 billion years, the Milky Way will merge with the Andromeda Galaxy.'
      ],
      kurzgesagtNote: 'A cosmic island of 200 billion suns—and we haven’t even left our own backyard yet.'
    }
  },
  {
    id: 204,
    date: '4.54 Billion YA',
    title: 'Birth of the Sun, Earth & Moon',
    era: 'cosmic-origin',
    location: 'Inner Solar System',
    scene: 'earth-birth',
    palette: ['#FF6B2B', '#FFC857', '#4DC7EB'],
    brief: 'A collapsing nebula ignites our Sun while violent planetary collisions forge Earth and the Moon.',
    details: {
      whatHappened: 'Dust and rock accreted in the solar nebula to form molten proto-Earth. A Mars-sized body named Theia slammed into early Earth, blasting debris into orbit that coalesced into our Moon.',
      whyItMatters: 'The Moon stabilized Earth’s axial tilt, giving our planet steady seasons and ocean tides that helped kickstart life.',
      keyFacts: [
        'Early Earth spun so fast that a day lasted only about 6 hours.',
        'Comets and water-rich asteroids delivered much of Earth’s early oceans.',
        'Earth’s liquid iron core generated a magnetic shield protecting the atmosphere from solar wind.'
      ],
      kurzgesagtNote: 'Earth started as a glowing lava ball hit by another planet—and somehow ended up with puppies and coffee.'
    }
  },
  {
    id: 205,
    date: '3.8 Billion YA',
    title: 'First Microbial Life (LUCA)',
    era: 'primordial-life',
    location: 'Deep-Sea Hydrothermal Vents',
    scene: 'first-life',
    palette: ['#00F5D4', '#7CFF6B', '#3A86FF'],
    brief: 'Chemistry crosses the threshold into biology as self-replicating cells emerge in warm ocean vents.',
    details: {
      whatHappened: 'Around mineral-rich alkaline hydrothermal vents on the dark ocean floor, organic molecules assembled into lipid membranes and genetic code, giving rise to LUCA—the Last Universal Common Ancestor.',
      whyItMatters: 'Every bacterium, oak tree, blue whale, and human on Earth descends from this single unbroken genetic lineage.',
      keyFacts: [
        'Life appeared remarkably fast—almost as soon as Earth’s oceans cooled enough to stay liquid.',
        'LUCA used RNA, DNA, and ATP energy chemistry still shared by every living cell today.',
        'For the next 3 billion years, Earth belonged exclusively to single-celled organisms.'
      ],
      kurzgesagtNote: 'Once chemistry figured out how to copy itself, the universe gained an unstoppable plot twist.'
    }
  },
  {
    id: 206,
    date: '2.4 Billion YA',
    title: 'The Great Oxidation Event',
    era: 'primordial-life',
    location: 'Global Oceans & Sky',
    scene: 'great-oxidation',
    palette: ['#4DC7EB', '#00F5D4', '#FFC857'],
    brief: 'Photosynthetic cyanobacteria flood Earth’s atmosphere with oxygen, turning the skies blue.',
    details: {
      whatHappened: 'Tiny blue-green microbes learned to harvest sunlight and release oxygen as waste. Oxygen rusted the iron-rich oceans and built the protective ozone layer—while triggering a massive Ice Age.',
      whyItMatters: 'Oxygen-powered respiration unlocked 15× more cellular energy, making large, complex animals physically possible.',
      keyFacts: [
        'Before cyanobacteria, Earth’s atmosphere had almost zero free oxygen.',
        'Rusting ocean iron left behind the banded iron formations we mine for steel today.',
        'The new ozone layer shielded shallow seas and land from lethal UV radiation.'
      ],
      kurzgesagtNote: 'Microscopic pond scum accidentally terraformed an entire planet so you could breathe.'
    }
  },
  {
    id: 207,
    date: '541 Million YA',
    title: 'The Cambrian Explosion',
    era: 'primordial-life',
    location: 'Ancient Tropical Seas',
    scene: 'cambrian',
    palette: ['#FF5E7E', '#00F5D4', '#FFC857'],
    brief: 'In an evolutionary blink, eyes, shells, predators, and nearly every animal body plan appear.',
    details: {
      whatHappened: 'Complex multicellular animals rapidly diversified across shallow seas—spawning armored trilobites, five-eyed Opabinia, apex predator Anomalocaris, and the earliest tiny chordates with backbones.',
      whyItMatters: 'The invention of vision sparked an evolutionary arms race between predators and prey that still drives nature today.',
      keyFacts: [
        'Nearly all modern animal phyla—arthropods, mollusks, vertebrates—originated during this burst.',
        'Compound eyes evolved independently and transformed ocean ecosystems overnight.',
        'Our own earliest vertebrate ancestors were tiny thumb-sized swimmers like Pikaia.'
      ],
      kurzgesagtNote: 'Nature suddenly turned on hard mode: eyes, claws, armor, and the first wild ocean arms race.'
    }
  },
  {
    id: 208,
    date: '375 Million YA',
    title: 'Life Conquers the Land',
    era: 'primordial-life',
    location: 'Devonian River Deltas',
    scene: 'land-walk',
    palette: ['#5FC47A', '#00D4E6', '#FFC857'],
    brief: 'Lush forests carpet the continents as lobe-finned fish like Tiktaalik take the first steps ashore.',
    details: {
      whatHappened: 'Mosses and towering ferns transformed barren rock into green soil, while fish with muscular, wrist-boned fins pushed themselves out of shallow swamps to gulp air and hunt insects.',
      whyItMatters: 'Every amphibian, reptile, dinosaur, bird, and mammal—including every hand and foot on Earth—traces back to those first muddy footsteps.',
      keyFacts: [
        'Tiktaalik had both fish gills and a mobile neck with primitive shoulder and wrist bones.',
        'Giant Carboniferous dragonflies grew wingspans over 70 cm in oxygen-rich ancient forests.',
        'Those buried Devonian and Carboniferous forests became much of Earth’s coal.'
      ],
      kurzgesagtNote: 'One ambitious fish did a push-up on a riverbank, and now we have to pay taxes.'
    }
  },
  {
    id: 209,
    date: '230 Million YA',
    title: 'Age of the Dinosaurs',
    era: 'age-of-giants',
    location: 'Supercontinent Pangaea',
    scene: 'dinosaurs',
    palette: ['#00E07A', '#FF8F4A', '#FFC857'],
    brief: 'Dinosaurs dominate Earth for 165 million years across the Triassic, Jurassic, and Cretaceous.',
    details: {
      whatHappened: 'Rising from the aftermath of the Permian extinction, dinosaurs evolved into towering sauropods, armored Triceratops, and agile theropod hunters like Tyrannosaurus rex.',
      whyItMatters: 'Dinosaurs shaped global plant ecosystems, invented hollow bones and feathers, and proved reptiles could be warm-blooded, social, and spectacularly diverse.',
      keyFacts: [
        'More time separates Stegosaurus from T. rex than separates T. rex from smartphones.',
        'Dinosaurs lived on every continent, including forested prehistoric Antarctica.',
        'Many theropod dinosaurs were covered in colorful insulating feathers.'
      ],
      kurzgesagtNote: 'Human civilization is 10,000 years old. Dinosaurs ran the planet for 165 MILLION years.'
    }
  },
  {
    id: 210,
    date: '150 Million YA',
    title: 'First Birds & Flowering Worlds',
    era: 'age-of-giants',
    location: 'Jurassic & Cretaceous Skies',
    scene: 'first-birds',
    palette: ['#00D4E6', '#FF4D79', '#FFE066'],
    brief: 'Feathered theropods take to the skies as flowering plants and pollinators paint Earth in color.',
    details: {
      whatHappened: 'Small feathered dinosaurs like Archaeopteryx glided and flapped into powered flight, while angiosperms (flowering plants) co-evolved with bees and birds to create vibrant forests and fruit.',
      whyItMatters: 'Birds are living avian dinosaurs—the only dinosaur branch to survive the asteroid and brighten every Kurzgesagt diorama today.',
      keyFacts: [
        'Archaeopteryx still had teeth, clawed wings, and a long bony tail alongside modern flight feathers.',
        'Flowering plants exploded across the Cretaceous, creating seeds, fruits, and nectar.',
        'Today there are over 11,000 species of living dinosaurs—we just call them birds.'
      ],
      kurzgesagtNote: 'Dinosaurs never really went extinct—they just shrank, grew beaks, and started hosting science videos.'
    }
  },
  {
    id: 211,
    date: '66 Million YA',
    title: 'The Chicxulub Asteroid Impact',
    era: 'age-of-giants',
    location: 'Yucatán Peninsula, Earth',
    scene: 'asteroid',
    palette: ['#FF4D6D', '#FF8F4A', '#FFE066'],
    brief: 'A 10-kilometer mountain of rock strikes Earth at 20 km/s, ending the reign of non-avian dinosaurs.',
    details: {
      whatHappened: 'The asteroid carved a 180-kilometer crater, unleashing mega-tsunamis, global firestorms, and a years-long impact winter of soot and sulfur that collapsed photosynthesis across Earth.',
      whyItMatters: 'Roughly 75% of all species vanished—clearing ecological niches that allowed tiny burrowing mammals to flourish.',
      keyFacts: [
        'The impact released energy equivalent to roughly 10 billion Hiroshima bombs.',
        'A thin iridium-rich clay layer marks the exact day of impact in rocks all around the globe.',
        'Birds, crocodilians, turtles, and small mammals survived by sheltering and eating seeds or insects.'
      ],
      kurzgesagtNote: 'One bad Tuesday for the dinosaurs became the greatest opening act in mammal history.'
    }
  },
  {
    id: 212,
    date: '55M – 2M YA',
    title: 'Rise of Mammals & Early Hominins',
    era: 'age-of-giants',
    location: 'Global Savannas & Forests',
    scene: 'mammals',
    palette: ['#FFC857', '#5FC47A', '#4DC7EB'],
    brief: 'Warm-blooded mammals diversify into whales, elephants, primates—and upright African hominins.',
    details: {
      whatHappened: 'Freed from giant reptilian predators, mammals rapidly evolved big brains, social bonds, and diverse forms. In East Africa, shifting grasslands nudged early primates to walk upright on two legs.',
      whyItMatters: 'Bipedal walking freed our ancestors’ hands to carry tools, gesture, and eventually strike the very first spark of fire.',
      keyFacts: [
        'Within 10 million years of the asteroid, mammals had already evolved bats, whales, and early primates.',
        'Australopithecus ("Lucy") walked upright in East Africa over 3.2 million years ago.',
        'This final cosmic chapter hands the baton directly to Human History (#001 Control of Fire).'
      ],
      kurzgesagtNote: 'From stardust to microbes to upright apes gazing at the horizon—now zoom into Human History!'
    }
  }
];

export const DEEP_FUTURE_EVENTS = [
  {
    id: 116,
    date: '100,000 CE',
    title: 'Galactic Civilization & Ringworlds',
    era: 'deep-future',
    location: 'Milky Way Galaxy',
    scene: 'ringworld',
    palette: ['#00F5D4', '#FFC857', '#A855F7'],
    isSpeculative: true,
    horizonTag: 'Type III Horizon',
    brief: 'Spinning orbital megastructures and thousands of star-systems link into a peaceful galactic tapestry.',
    details: {
      whatHappened: 'Across tens of millennia of sub-light voyages, humanity and its descendants construct rotating O’Neill habitats and colossal Ringworlds encircling distant suns, sharing art and science by laser relay.',
      whyItMatters: 'Consciousness becomes resilient against any planetary disaster, asteroid, or dying star.',
      keyFacts: [
        'Even at just 1% the speed of light, probes could cross the entire Milky Way in 10 million years.',
        'A single rotating ring habitat can provide the living surface area of millions of Earths.',
        'Communication across the galaxy still obeys the speed of light, turning each star cluster into a unique culture.'
      ],
      kurzgesagtNote: 'A species that began around a single savanna campfire now warms its hands by a thousand suns.'
    }
  },
  {
    id: 117,
    date: '10⁴⁰ Years',
    title: 'The Black Hole Era',
    era: 'deep-future',
    location: 'Darkening Cosmos',
    scene: 'black-hole-era',
    palette: ['#FF8F4A', '#A855F7', '#4DC7EB'],
    isSpeculative: true,
    horizonTag: 'Stellar Twilight',
    brief: 'After the last red dwarfs fade, civilizations harvest rotational energy from spinning black holes.',
    details: {
      whatHappened: 'Trillions of years from now, star formation ends and galaxies grow dark. Advanced minds could orbit supermassive black holes, extracting Hawking radiation and Penrose rotational energy to keep thinking for eons.',
      whyItMatters: 'Black holes are the longest-lived batteries in physics, offering an unimaginable stretch of slow, deep-time existence.',
      keyFacts: [
        'Red dwarf stars can burn for up to 10 trillion years—nearly 1,000× the current age of the universe.',
        'A spinning black hole can convert up to 29% of infalling mass directly into usable energy.',
        'Because colder computers run far more efficiently, minds could think trillions of subjective years on tiny power.'
      ],
      kurzgesagtNote: 'When the last star goes out, the darkest monsters in the universe become the final campfires.'
    }
  },
  {
    id: 118,
    date: '10¹⁰⁰ Years',
    title: 'Heat Death & Quantum Echoes',
    era: 'deep-future',
    location: 'Maximum Entropy',
    scene: 'heat-death',
    palette: ['#4DC7EB', '#A855F7', '#FFF7DC'],
    isSpeculative: true,
    horizonTag: 'The Final Horizon',
    brief: 'Even the largest black holes evaporate away, leaving a serene sea of faint photons and quantum stillness.',
    details: {
      whatHappened: 'Over googols of years, Hawking radiation dissolves the final supermassive black holes. Space expands into near-absolute-zero equilibrium—where nothing changes, except perhaps rare quantum fluctuations over eternity.',
      whyItMatters: 'Knowing that the cosmos is finite in usable energy makes our bright, star-filled cosmic morning extraordinarily precious.',
      keyFacts: [
        'We live in the Stelliferous Era—a golden window when stars are abundant and life is possible.',
        'A supermassive black hole takes roughly 10¹⁰⁰ years to evaporate completely.',
        'In the grand timeline of the universe, 13.8 billion years is still the very first millisecond of dawn.'
      ],
      kurzgesagtNote: 'We are not late to the universe. We are alive at the very beginning of its brightest morning.'
    }
  }
];
