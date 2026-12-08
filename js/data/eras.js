// 10 Major Eras of Human History — from the Discovery of Fire to Today
export const ERAS = [
  {
    id: 'fire-dawn',
    name: 'Dawn of Fire & Stone',
    shortName: 'Prehistory',
    range: '1,500,000 – 12,000 BCE',
    color: '#FF6B2B',
    accent: '#FFB800',
    bgTint: 'rgba(255, 107, 43, 0.16)',
    description: 'From the first controlled spark of fire to language, art, and the global migration of Homo sapiens.'
  },
  {
    id: 'neolithic',
    name: 'Neolithic Revolution',
    shortName: 'Neolithic',
    range: '12,000 – 3,300 BCE',
    color: '#00E07A',
    accent: '#7CFF6B',
    bgTint: 'rgba(0, 224, 122, 0.15)',
    description: 'Humans domesticate plants and animals, build the first temples and cities, and invent pottery and the wheel.'
  },
  {
    id: 'bronze-age',
    name: 'Bronze Age & First Empires',
    shortName: 'Bronze Age',
    range: '3,300 – 1,200 BCE',
    color: '#FFB800',
    accent: '#FFE066',
    bgTint: 'rgba(255, 184, 0, 0.15)',
    description: 'Writing is born, pyramids rise, bronze metallurgy reshapes trade, and written laws bind vast kingdoms.'
  },
  {
    id: 'classical',
    name: 'Iron Age & Classical World',
    shortName: 'Classical',
    range: '1,200 BCE – 500 CE',
    color: '#FF4D79',
    accent: '#FF85A1',
    bgTint: 'rgba(255, 77, 121, 0.15)',
    description: 'Philosophy, democracy, algebra’s roots, paper, the Silk Road, and transcontinental empires flourish.'
  },
  {
    id: 'medieval',
    name: 'Medieval & Golden Ages',
    shortName: 'Medieval',
    range: '500 – 1450 CE',
    color: '#9B5CFF',
    accent: '#C49BFF',
    bgTint: 'rgba(155, 92, 255, 0.16)',
    description: 'Universities, optics, algebra, movable type, gunpowder, and maritime navigation connect hemispheres.'
  },
  {
    id: 'renaissance',
    name: 'Renaissance & Scientific Spark',
    shortName: 'Renaissance',
    range: '1450 – 1750 CE',
    color: '#00D4E6',
    accent: '#6BF0FF',
    bgTint: 'rgba(0, 212, 230, 0.15)',
    description: 'The printing press ignites literacy; telescopes, microscopes, and calculus rewrite humanity’s view of reality.'
  },
  {
    id: 'industrial',
    name: 'Age of Steam & Industry',
    shortName: 'Industrial',
    range: '1750 – 1900 CE',
    color: '#FF8C42',
    accent: '#FFD166',
    bgTint: 'rgba(255, 140, 66, 0.16)',
    description: 'Steam engines, railways, vaccines, electricity, evolution, and instant telegraphs transform daily life.'
  },
  {
    id: 'atomic-flight',
    name: 'Flight, Atoms & Global Upheaval',
    shortName: 'Early 20th C.',
    range: '1900 – 1955 CE',
    color: '#FF3D68',
    accent: '#FF7B9C',
    bgTint: 'rgba(255, 61, 104, 0.16)',
    description: 'Powered flight, relativity, antibiotics, television, nuclear energy, and the structure of DNA emerge.'
  },
  {
    id: 'space-digital',
    name: 'Space Age & Digital Dawn',
    shortName: 'Space & Digital',
    range: '1955 – 2000 CE',
    color: '#3A86FF',
    accent: '#72EFDD',
    bgTint: 'rgba(58, 134, 255, 0.16)',
    description: 'Humanity walks on the Moon, builds microchips, connects the World Wide Web, and maps the human genome.'
  },
  {
    id: 'hypermodern',
    name: 'The AI & Cosmic Present',
    shortName: '21st Century',
    range: '2000 – Present',
    color: '#00F5D4',
    accent: '#F15BB5',
    bgTint: 'rgba(0, 245, 212, 0.15)',
    description: 'Smartphones, CRISPR gene editing, reusable rockets, gravitational waves, mRNA vaccines, and artificial intelligence.'
  }
];

// Bottom Poster Chart: Overview of Selected Human Cultures & Civilizations (matching Kurzgesagt poster)
export const CIVILIZATION_BARS = [
  {
    region: 'AFRICA',
    color: '#00E07A',
    spans: [
      { label: 'Early Hominins & Fire', start: 0, end: 22 },
      { label: 'Ancient Egypt & Nubia', start: 23, end: 52 },
      { label: 'Axum, Mali & Great Zimbabwe', start: 53, end: 76 },
      { label: 'Modern African Nations', start: 78, end: 100 }
    ]
  },
  {
    region: 'MIDDLE EAST',
    color: '#00D4E6',
    spans: [
      { label: 'Fertile Crescent & Göbekli Tepe', start: 10, end: 25 },
      { label: 'Sumer, Babylon & Persia', start: 26, end: 54 },
      { label: 'Islamic Golden Age', start: 56, end: 74 },
      { label: 'Modern Middle East', start: 76, end: 100 }
    ]
  },
  {
    region: 'ASIA',
    color: '#FFB800',
    spans: [
      { label: 'Indus Valley & Shang China', start: 20, end: 42 },
      { label: 'Maurya, Han & Silk Road', start: 43, end: 64 },
      { label: 'Tang, Song, Khmer & Mughal', start: 65, end: 82 },
      { label: 'Modern Tech & Space Powers', start: 83, end: 100 }
    ]
  },
  {
    region: 'EUROPE',
    color: '#3A86FF',
    spans: [
      { label: 'Cave Artists & Megaliths', start: 8, end: 30 },
      { label: 'Greece & Roman Empire', start: 34, end: 55 },
      { label: 'Renaissance & Enlightenment', start: 63, end: 80 },
      { label: 'Industrial & Modern Europe', start: 81, end: 100 }
    ]
  },
  {
    region: 'AMERICAS',
    color: '#FF4D79',
    spans: [
      { label: 'First Peoples & Maize', start: 12, end: 36 },
      { label: 'Olmec, Maya & Teotihuacan', start: 38, end: 66 },
      { label: 'Inca & Aztec Empires', start: 67, end: 77 },
      { label: 'Modern Americas', start: 78, end: 100 }
    ]
  },
  {
    region: 'OCEANIA',
    color: '#9B5CFF',
    spans: [
      { label: 'Aboriginal Songlines (65,000+ yrs)', start: 5, end: 60 },
      { label: 'Polynesian Wayfinding', start: 61, end: 82 },
      { label: 'Modern Pacific Nations', start: 83, end: 100 }
    ]
  }
];
