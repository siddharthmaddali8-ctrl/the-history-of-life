// Events 1–22: Dawn of Fire & Stone + Neolithic Revolution
export const PREHISTORY_EVENTS = [
  {
    id: 1,
    date: '~1,500,000 BCE',
    title: 'Control of Fire',
    era: 'fire-dawn',
    location: 'East Africa',
    scene: 'fire',
    palette: ['#FF6B2B', '#FFB800', '#FF3D68'],
    brief: 'Homo erectus tames wildfire, unlocking cooked food, warmth, and nighttime safety.',
    details: {
      whatHappened: 'Early hominins in Africa learned to capture, tend, and eventually ignite fire. Instead of fleeing lightning-sparked blazes, they turned flames into humanity’s first great technology—illuminating caves, warding off predators, and transforming raw roots and meat into calorie-rich meals.',
      whyItMatters: 'Cooking broke down tough fibers and killed parasites, dramatically reducing the energy needed for digestion. Those surplus calories fueled the rapid expansion of the human brain and created the campfire—humanity’s original social network where stories were born.',
      keyFacts: [
        'Cooked food delivers up to 30–50% more usable energy than raw food.',
        'Early hearth evidence appears at Koobi Fora (Kenya) and Wonderwerk Cave (South Africa).',
        'Extended waking hours after sunset sparked complex social bonding.'
      ],
      kurzgesagtNote: 'Fire was our very first external stomach—it digested food before it even reached our mouths, paying the biological bill for our massive brains.'
    }
  },
  {
    id: 2,
    date: '~500,000 BCE',
    title: 'Stone-Tipped Spears',
    era: 'fire-dawn',
    location: 'Southern Africa',
    scene: 'tools',
    palette: ['#FF8C42', '#00D4E6', '#FFB800'],
    brief: 'Hafting sharpened stone points onto wooden shafts creates composite hunting weapons.',
    details: {
      whatHappened: 'Early humans moved beyond hand-held rocks by binding carefully knapped stone blades onto wooden spears using tree resin and animal sinew. This "hafting" technique required multi-step planning and combining completely different materials into a single engineered tool.',
      whyItMatters: 'Composite tools multiplied human physical reach and hunting success while lowering the risk of fatal injury from large prey. It proved early humans could hold abstract multi-stage designs in their minds.',
      keyFacts: [
        'Discovered at Kathu Pan in South Africa, predating Homo sapiens by 200,000 years.',
        'Required harvesting wood, shaping stone, and manufacturing adhesive pitch.',
        'Laid the engineering mindset behind every multi-part machine ever built.'
      ],
      kurzgesagtNote: 'Gluing a sharp rock to a stick might sound simple, but cognitively it was the Stone Age equivalent of building a spacecraft.'
    }
  },
  {
    id: 3,
    date: '~300,000 BCE',
    title: 'Emergence of Homo Sapiens',
    era: 'fire-dawn',
    location: 'Pan-African (Jebel Irhoud)',
    scene: 'earth-climate',
    palette: ['#00E07A', '#00D4E6', '#FFB800'],
    brief: 'Anatomically modern humans appear across Africa with agile minds and social cooperation.',
    details: {
      whatHappened: 'Fossils from Jebel Irhoud in Morocco and Omo Kibish in Ethiopia show that Homo sapiens evolved not in one single valley, but across a connected network of African populations who traded genes, tools, and ideas over tens of thousands of years.',
      whyItMatters: 'Our species combined nimble hands, vocal anatomy suited for nuanced speech, and an extraordinary capacity for shared imagination—allowing groups far larger than a single family to cooperate.',
      keyFacts: [
        'Early Homo sapiens coexisted with Neanderthals, Denisovans, and Homo floresiensis.',
        'Average brain volume reached ~1,350 cubic centimeters.',
        'Every person alive today shares African ancestry.'
      ],
      kurzgesagtNote: 'For 95% of our species’ existence, we were just another clever primate foraging on the savanna—with no idea we’d one day walk on the Moon.'
    }
  },
  {
    id: 4,
    date: '~170,000 BCE',
    title: 'Invention of Clothing',
    era: 'fire-dawn',
    location: 'Africa',
    scene: 'culture',
    palette: ['#FF4D79', '#FFB800', '#9B5CFF'],
    brief: 'Tailored animal hides allow humans to survive freezing climates far from the equator.',
    details: {
      whatHappened: 'Genetic studies of human body lice—which live exclusively in clothing—reveal that humans began wearing regular garments around 170,000 years ago. Using bone awls and sinew thread, early tailors turned pelts into insulated coats and footwear.',
      whyItMatters: 'Clothing acted as portable shelter. Without it, tropical-adapted Homo sapiens could never have crossed Ice Age Eurasia, Siberia, or the Arctic.',
      keyFacts: [
        'Body lice diverged from head lice ~170,000 years ago, dating the birth of clothes.',
        'Eyed sewing needles appeared by ~50,000 BCE, enabling fitted thermal layers.',
        'Early beads and ochre dyes turned clothing into personal identity.'
      ],
      kurzgesagtNote: 'We literally know when humans started wearing pants because of the evolutionary family tree of lice.'
    }
  },
  {
    id: 5,
    date: '~100,000 BCE',
    title: 'Symbolic Language & Ochre',
    era: 'fire-dawn',
    location: 'Blombos Cave, South Africa',
    scene: 'cave-art',
    palette: ['#FF3D68', '#FFB800', '#00D4E6'],
    brief: 'Engraved ochre, shell beads, and complex language signal the Cognitive Revolution.',
    details: {
      whatHappened: 'In coastal caves of southern Africa, humans began grinding red ochre into paint, piercing snail shells for necklaces, and carving geometric cross-hatch patterns onto stone. Alongside this artistic explosion, recursive spoken language blossomed.',
      whyItMatters: 'Symbolic thought allowed humans to talk about things that don’t physically exist—myths, future plans, rules, and alliances—unlocking cumulative culture where each generation builds on the last.',
      keyFacts: [
        'A 73,000-year-old ochre crayon drawing from Blombos Cave is the oldest known drawing.',
        'Shell beads were traded hundreds of kilometers inland.',
        'Complex language enabled teaching intricate skills across generations.'
      ],
      kurzgesagtNote: 'Once humans could gossip, tell stories, and imagine tomorrow, information began evolving thousands of times faster than DNA.'
    }
  },
  {
    id: 6,
    date: '~70,000 BCE',
    title: 'Great Out-of-Africa Migration',
    era: 'fire-dawn',
    location: 'Africa to Eurasia & Beyond',
    scene: 'migration',
    palette: ['#00D4E6', '#00E07A', '#FFB800'],
    brief: 'Waves of Homo sapiens cross into Arabia, Asia, Australia, and Europe.',
    details: {
      whatHappened: 'Following coastal routes and shifting monsoon corridors, bands of Homo sapiens expanded out of Africa across the Arabian Peninsula and South Asia. Within millennia, they reached Australia (~65,000 BCE) by watercraft and pushed into Ice Age Europe (~45,000 BCE).',
      whyItMatters: 'Humanity became a truly global species, adapting to deserts, rainforests, tundras, and islands—and occasionally interbreeding with Neanderthals and Denisovans along the way.',
      keyFacts: [
        'Reaching Australia required crossing ~90 km of open ocean even at Ice Age sea levels.',
        'Most non-African humans carry 1–2% Neanderthal DNA.',
        'Aboriginal Australian cultures represent the longest continuous cultural heritage on Earth.'
      ],
      kurzgesagtNote: 'A few thousand curious wanderers walked across the horizon—and ended up populating every continent on the planet.'
    }
  },
  {
    id: 7,
    date: '~45,000 BCE',
    title: 'Masterpieces of Cave Art',
    era: 'fire-dawn',
    location: 'Sulawesi, Chauvet & Lascaux',
    scene: 'cave-art',
    palette: ['#FF6B2B', '#FFE066', '#9B5CFF'],
    brief: 'Artists illuminate deep caverns with charcoal and ochre murals of wildlife and handprints.',
    details: {
      whatHappened: 'From Sulawesi in Indonesia to Chauvet and Lascaux in France, prehistoric artists painted charging bison, wild pigs, lions, and stenciled handprints deep inside dark caves, using flickering animal-fat lamps that made the animals seem to move in the shadows.',
      whyItMatters: 'Cave art represents humanity’s earliest surviving cinema and visual storytelling—combining anatomy, perspective, mineral chemistry, and spiritual ritual.',
      keyFacts: [
        'Sulawesi’s Leang Karampuang narrative cave painting dates back over 51,000 years.',
        'Artists used charcoal, manganese oxide, and red/yellow iron ochre.',
        'Some cave chambers were chosen specifically for their dramatic echo acoustics.'
      ],
      kurzgesagtNote: 'Before screens or books, humans painted animated stories onto stone walls lit by dancing firelight.'
    }
  },
  {
    id: 8,
    date: '~40,000 BCE',
    title: 'First Musical Instruments',
    era: 'fire-dawn',
    location: 'Swabian Jura, Germany',
    scene: 'culture',
    palette: ['#9B5CFF', '#00D4E6', '#FF4D79'],
    brief: 'Bone and ivory flutes prove music was already central to Ice Age life.',
    details: {
      whatHappened: 'Craftspeople in Ice Age Europe carefully hollowed out vulture wing bones and carved mammoth ivory into five-hole flutes capable of playing recognizable pentatonic melodies.',
      whyItMatters: 'Music synchronized emotions across entire tribes, reinforced shared memory, and turned storytelling into unforgettable communal rituals.',
      keyFacts: [
        'The Hohle Fels vulture-bone flute is over 40,000 years old.',
        'Modern replicas produce clear, hauntingly melodic notes.',
        'Drums, rattles, and singing likely existed tens of thousands of years earlier.'
      ],
      kurzgesagtNote: 'Long before humanity invented farming or math, we were already jamming around the fire.'
    }
  },
  {
    id: 9,
    date: '~30,000 BCE',
    title: 'Domestication of the Dog',
    era: 'fire-dawn',
    location: 'Eurasia',
    scene: 'farming',
    palette: ['#FFB800', '#00E07A', '#FF6B2B'],
    brief: 'Gray wolves become humanity’s first domesticated companions and hunting partners.',
    details: {
      whatHappened: 'Less-fearful wolves began scavenging near human campsites during the Last Ice Age. Over generations, mutual trust blossomed into partnership: humans shared food and warmth, while proto-dogs offered early warning, tracking, and protection.',
      whyItMatters: 'Dogs were our first domesticated species—predating agriculture by over 15,000 years—and transformed hunting, herding, sledding, and human emotional companionship.',
      keyFacts: [
        'Dogs evolved eyebrow muscles specifically to make expressive faces at humans.',
        'Burials like Bonn-Oberkassel show Ice Age humans caring for sick puppies.',
        'Wolves and humans co-evolved to read each other’s pointing gestures.'
      ],
      kurzgesagtNote: 'The greatest alliance in mammalian history started when a brave wolf sat a little closer to a campfire.'
    }
  },
  {
    id: 10,
    date: '~20,000 BCE',
    title: 'Invention of Pottery',
    era: 'fire-dawn',
    location: 'Xianrendong Cave, China',
    scene: 'pottery',
    palette: ['#FF6B2B', '#00D4E6', '#FFB800'],
    brief: 'Fire-hardened clay vessels enable boiling stews, brewing, and storing surplus food.',
    details: {
      whatHappened: 'Long before farming began, hunter-gatherers in East Asia discovered that shaping wet clay and baking it in hot fires created waterproof, heat-resistant containers.',
      whyItMatters: 'Pottery allowed people to boil bones for nutritious broth, detoxify wild plants, store grains safely from rodents, and later transport wine and olive oil across empires.',
      keyFacts: [
        'Xianrendong pottery shards in Jiangxi, China date to ~20,000 years ago.',
        'Jōmon pottery in Japan also emerged independently around 16,000 BCE.',
        'Broken potsherds became the ultimate time capsule for modern archaeologists.'
      ],
      kurzgesagtNote: 'Turning mud into waterproof rock using fire was humanity’s very first leap into materials science.'
    }
  },
  {
    id: 11,
    date: '~15,000 BCE',
    title: 'Peopling of the Americas',
    era: 'fire-dawn',
    location: 'Beringia to Tierra del Fuego',
    scene: 'migration',
    palette: ['#00D4E6', '#9B5CFF', '#00E07A'],
    brief: 'Ice Age explorers cross Beringia and coastal routes to settle two vast continents.',
    details: {
      whatHappened: 'When glaciers locked up ocean water, a wide grassland bridge called Beringia connected Siberia to Alaska. Families traveled by foot and coastal canoes southward along the Pacific "kelp highway," eventually reaching the southern tip of South America.',
      whyItMatters: 'Humans completed the settlement of every habitable continent on Earth, giving rise to thousands of rich Indigenous cultures, languages, and agricultural innovations like maize and potatoes.',
      keyFacts: [
        'Footprints at White Sands, New Mexico suggest human presence as early as 21,000–23,000 years ago.',
        'Settlers rapidly adapted from Arctic tundra to Amazon rainforest and Andes peaks.',
        'Americas remained mostly isolated from Afro-Eurasia for over 14,000 years.'
      ],
      kurzgesagtNote: 'Two entire continents were explored and settled by people carrying nothing more than stone tools, canoes, and determination.'
    }
  },
  {
    id: 12,
    date: '~10,000 BCE',
    title: 'The Neolithic Revolution',
    era: 'neolithic',
    location: 'Fertile Crescent & Worldwide',
    scene: 'farming',
    palette: ['#00E07A', '#FFB800', '#00D4E6'],
    brief: 'Humans shift from nomadic foraging to cultivating wheat, rice, maize, and livestock.',
    details: {
      whatHappened: 'As the Ice Age ended and Earth warmed, people in the Fertile Crescent, China, Mesoamerica, the Andes, and Africa independently began sowing wild seeds—wheat, barley, rice, millet, squash, and maize—and domesticating sheep, goats, pigs, and cattle.',
      whyItMatters: 'Agriculture could feed 10 to 100 times more people per square kilometer than foraging. Permanent villages grew into towns, food surpluses supported specialized artisans, and human population skyrocketed.',
      keyFacts: [
        'Farming emerged independently in at least 7–10 regions worldwide.',
        'World population jumped from ~5 million to ~50 million within a few millennia.',
        'Surplus grain led directly to property, taxes, kings, and written records.'
      ],
      kurzgesagtNote: 'Did humans domesticate wheat, or did wheat domesticate humans into clearing forests and watering fields all day? A bit of both!'
    }
  },
  {
    id: 13,
    date: '~9,600 BCE',
    title: 'Göbekli Tepe Megaliths',
    era: 'neolithic',
    location: 'Southeastern Anatolia (Turkey)',
    scene: 'temple',
    palette: ['#FFB800', '#FF6B2B', '#00D4E6'],
    brief: 'Hunter-gatherers carve massive 16-ton T-shaped stone pillars into the world’s oldest sanctuary.',
    details: {
      whatHappened: 'Before pottery or full-scale cities existed, large gatherings of people quarried, transported, and carved towering limestone T-pillars decorated with foxes, cranes, boars, and scorpions atop a hill in modern Turkey.',
      whyItMatters: 'Göbekli Tepe flipped archaeology upside down: it showed that shared myth, ritual, and monumental architecture may have inspired humans to settle down and farm—not just the other way around.',
      keyFacts: [
        'Built ~6,500 years before Stonehenge and ~7,000 years before the Great Pyramid.',
        'Some pillars weigh up to 20 metric tons and stand 5.5 meters tall.',
        'Coordinating hundreds of workers required organized feasts and leadership.'
      ],
      kurzgesagtNote: 'First came the temple, then came the city—shared stories were the glue that held civilization together.'
    }
  },
  {
    id: 14,
    date: '~9,000 BCE',
    title: 'Walled Town of Jericho',
    era: 'neolithic',
    location: 'Jordan Valley',
    scene: 'city',
    palette: ['#FF8C42', '#00E07A', '#FFB800'],
    brief: 'One of Earth’s oldest continuously inhabited settlements erects a massive stone watchtower.',
    details: {
      whatHappened: 'Beside a reliable desert oasis spring, Neolithic farmers built round mudbrick homes encircled by a thick stone wall and an 8.5-meter stone tower with an internal staircase.',
      whyItMatters: 'Jericho demonstrates the dawn of permanent urban defense, flood engineering, and communal civic planning.',
      keyFacts: [
        'Home to roughly 1,000–2,000 early inhabitants.',
        'The Tower of Jericho aligned with the summer solstice sunset.',
        'Traded Dead Sea salt and Anatolian obsidian across long networks.'
      ],
      kurzgesagtNote: 'When you store a year’s worth of grain in one place, suddenly building walls becomes a very popular idea.'
    }
  },
  {
    id: 15,
    date: '~7,400 BCE',
    title: 'Çatalhöyük Rooftop City',
    era: 'neolithic',
    location: 'Central Anatolia (Turkey)',
    scene: 'city',
    palette: ['#FF6B2B', '#9B5CFF', '#FFB800'],
    brief: 'Up to 8,000 people live in a streetless honeycomb of mudbrick homes entered through roofs.',
    details: {
      whatHappened: 'In Çatalhöyük, families built houses wall-to-wall with no streets at all. Residents walked across the rooftops and climbed down wooden ladders into plaster-walled interiors painted with bull murals and geometric art.',
      whyItMatters: 'This egalitarian proto-city reveals how humans first experimented with dense urban living—sharing ovens, burying ancestors beneath floors, and maintaining community order without palaces.',
      keyFacts: [
        'Occupied continuously for more than 1,400 years.',
        'Contains one of the world’s earliest known landscape murals (showing a volcano).',
        'No clear palace or royal tomb has ever been found there.'
      ],
      kurzgesagtNote: 'Imagine a city of 8,000 neighbors where your front door is a hatch in the ceiling and everyone’s roof is the sidewalk.'
    }
  },
  {
    id: 16,
    date: '~7,000 BCE',
    title: 'Brewing & Fermentation',
    era: 'neolithic',
    location: 'Jiahu, China & Mesopotamia',
    scene: 'pottery',
    palette: ['#FFB800', '#FF4D79', '#00E07A'],
    brief: 'Early farmers harness wild yeast to make fermented rice beverages, beer, bread, and yogurt.',
    details: {
      whatHappened: 'Chemical residues on 9,000-year-old jars from Jiahu, China reveal a fermented beverage of rice, honey, and hawthorn fruit. Meanwhile, Middle Eastern farmers brewed barley beer and baked leavened bread.',
      whyItMatters: 'Fermentation was humanity’s first biotechnology—harnessing microscopic yeast and bacteria long before we knew microbes existed, making water safer to drink and preserving nutrients.',
      keyFacts: [
        'Sumerians later worshipped Ninkasi, the goddess of brewing, with a recipe hymn.',
        'Fermented dairy allowed herding cultures to evolve adult lactose tolerance.',
        'Sourdough bread and beer both relied on the same wild yeast strains.'
      ],
      kurzgesagtNote: 'Humans accidentally domesticated trillions of microscopic yeast cells—and they’ve been working tirelessly in our kitchens ever since.'
    }
  },
  {
    id: 17,
    date: '~6,000 BCE',
    title: 'Irrigation & Canal Farming',
    era: 'neolithic',
    location: 'Mesopotamia & Nile Valley',
    scene: 'farming',
    palette: ['#00D4E6', '#00E07A', '#FFB800'],
    brief: 'Engineered ditches and levees channel river water across arid plains to triple harvests.',
    details: {
      whatHappened: 'Farmers along the Tigris, Euphrates, and Nile rivers dug networks of canals, sluice gates, and reservoirs to capture seasonal floods and direct water to dry fields.',
      whyItMatters: 'Large-scale irrigation required hundreds of villages to cooperate on maintenance and water-sharing schedules—giving rise to centralized governments, civil engineering, and early states.',
      keyFacts: [
        'Turned arid river valleys into the breadbaskets of the ancient world.',
        'Sparked early surveying geometry to redraw flooded field boundaries.',
        'Enabled cities of 50,000+ people to thrive in desert climates.'
      ],
      kurzgesagtNote: 'Digging a canal is easy; getting 10,000 farmers to agree on who gets water on Tuesday is how government was invented.'
    }
  },
  {
    id: 18,
    date: '~5,000 BCE',
    title: 'Copper Smelting Begins',
    era: 'neolithic',
    location: 'Balkans & Near East',
    scene: 'fire',
    palette: ['#FF6B2B', '#00E07A', '#FFB800'],
    brief: 'Superheated kilns melt ore into liquid metal, launching the Chalcolithic (Copper) Age.',
    details: {
      whatHappened: 'Craftsmen in Vinča (modern Serbia) and Anatolia discovered that heating colorful green malachite rocks in charcoal-fed furnaces above 1,085°C yielded glowing liquid copper that could be cast into axes, chisels, and ornaments.',
      whyItMatters: 'Metallurgy unlocked materials that could be melted, recycled, and molded into any shape—ending millions of years of sole reliance on chipped stone.',
      keyFacts: [
        'Belovode in Serbia holds the oldest confirmed copper smelting site (~5,000 BCE).',
        'Required pottery kiln innovations capable of sustaining extreme heat.',
        'Long-distance trade routes exploded in search of copper and tin ores.'
      ],
      kurzgesagtNote: 'Humans figured out how to turn colorful rocks into liquid lightning and pour them into molds.'
    }
  },
  {
    id: 19,
    date: '~4,000 BCE',
    title: 'Domestication of the Horse',
    era: 'neolithic',
    location: 'Eurasian Steppe',
    scene: 'migration',
    palette: ['#FFB800', '#FF6B2B', '#00D4E6'],
    brief: 'Taming wild steppe horses shatters the speed limit of human travel and communication.',
    details: {
      whatHappened: 'Pastoralists on the Pontic-Caspian steppe tamed wild horses for milk, herding, and eventually riding and pulling chariots. Overnight, human travel speed leaped from a walking pace to 50+ km/h.',
      whyItMatters: 'Horses shrank continents, spread Indo-European languages across Eurasia, revolutionized warfare, and served as humanity’s fastest land transport for nearly 6,000 years—until the steam train.',
      keyFacts: [
        'Before horses, humans could travel ~30 km a day; on horseback, over 100 km.',
        'Horsepower literally remains our unit for measuring engine strength today.',
        'Steppe nomads connected distant East and West civilizations.'
      ],
      kurzgesagtNote: 'For 6,000 years, the speed of a galloping horse was the absolute speed limit of empires, messages, and trade.'
    }
  },
  {
    id: 20,
    date: '~3,500 BCE',
    title: 'Invention of the Wheel',
    era: 'neolithic',
    location: 'Mesopotamia & Carpathians',
    scene: 'wheel',
    palette: ['#FFB800', '#00D4E6', '#FF4D79'],
    brief: 'The wheel-and-axle revolutionizes pottery first, then carts, chariots, and machinery.',
    details: {
      whatHappened: 'Surprisingly, the wheel appeared first as a fast-spinning potter’s wheel in Mesopotamia around 3,500 BCE. Within centuries, engineers solved the tricky wheel-and-axle joint to build heavy wooden wagons.',
      whyItMatters: 'By converting sliding friction into rolling motion, the wheel unlocked bulk land transport, watermills, gears, clocks, and virtually every rotating machine in modern physics.',
      keyFacts: [
        'The oldest surviving wooden wheel (Ljubljana Marshes Wheel) is ~5,200 years old.',
        'The hardest engineering part wasn’t the circle—it was the snug, low-friction axle.',
        'Requires flat roads, which in turn inspired highway engineering.'
      ],
      kurzgesagtNote: 'Nature never evolved a macroscopic wheel-and-axle—so humans had to invent one ourselves, and we started by making better bowls.'
    }
  },
  {
    id: 21,
    date: '~3,500 BCE',
    title: 'Rise of Uruk, First Metropolis',
    era: 'neolithic',
    location: 'Sumer (Southern Iraq)',
    scene: 'city',
    palette: ['#FFB800', '#FF6B2B', '#00D4E6'],
    brief: 'Sumerian Uruk grows to 50,000 citizens with ziggurats, canals, and the Epic of Gilgamesh.',
    details: {
      whatHappened: 'Along the Euphrates, Uruk swelled into humanity’s first true metropolis—complete with massive mudbrick temple complexes, bustling craft districts, paved avenues, and complex administration.',
      whyItMatters: 'Uruk established the blueprint of urban civilization: division of labor, monumental architecture, taxation, diplomacy, and recorded literature.',
      keyFacts: [
        'Its legendary king Gilgamesh inspired humanity’s oldest surviving epic poem.',
        'Surrounded by a 9-kilometer defensive wall with 900 semicircular towers.',
        'Birthplace of cuneiform writing and standardized weights.'
      ],
      kurzgesagtNote: 'If you walked into Uruk 5,500 years ago, you’d see street vendors, accountants, temples, and traffic—the modern world in beta.'
    }
  },
  {
    id: 22,
    date: '~3,400 BCE',
    title: 'Invention of Writing',
    era: 'neolithic',
    location: 'Sumer & Ancient Egypt',
    scene: 'writing',
    palette: ['#00D4E6', '#FFB800', '#FF4D79'],
    brief: 'Cuneiform clay tablets and Egyptian hieroglyphs let human thoughts outlive their speakers.',
    details: {
      whatHappened: 'To track grain shipments, sheep herds, and beer rations in growing cities, Sumerian scribes pressed reed styluses into wet clay tablets, evolving pictographs into wedge-shaped cuneiform. Around the same time, Egypt developed hieroglyphs.',
      whyItMatters: 'Writing ended "prehistory" and began recorded history. Knowledge was no longer trapped inside fragile human memories—it could be copied, mailed across empires, and read thousands of years later.',
      keyFacts: [
        'One of the oldest named people in history is "Kushim," a Sumerian barley accountant.',
        'Writing was invented independently in Mesopotamia, Egypt, China, and Mesoamerica.',
        'Allowed laws, science, poetry, and history to accumulate exponentially.'
      ],
      kurzgesagtNote: 'Writing is essentially telepathy across time: right now, you are hearing thoughts from minds that lived centuries ago.'
    }
  }
];
