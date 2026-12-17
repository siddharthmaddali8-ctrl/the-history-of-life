// Historical Telemetry, Daily Life, Culture Shock & Time-Paradox Data
// Powers the "Compare Any Two Moments" Kurzgesagt Studio across all 3 Atlas Scales (Cosmic, Human, Future).

export const COMPARE_PRESETS = [
  { label: '🏜️ Pyramids vs Apollo 11', a: 27, b: 99, paradox: 'The Great Pyramid was already 4,500 years old when Neil Armstrong stepped onto the Moon—yet humans went from bronze chisels to lunar spacecraft!' },
  { label: '✈️ Kitty Hawk vs Moon (66 yrs!)', a: 86, b: 99, paradox: 'Only 66 years separate the Wright Brothers’ 12-second hop from landing humans on the Moon—less than a single human lifetime!' },
  { label: '🖨️ Printing Press vs AI', a: 60, b: 108, paradox: 'Gutenberg mechanized copying words onto paper; 580 years later, humanity built silicon minds that synthesize all of human writing in seconds.' },
  { label: '🦖 Dinosaurs vs Smartphone', a: 209, b: 104, paradox: 'Dinosaurs ruled Earth for 165 million years without ever building a wheel—yet their feathered descendants still sit outside your window today!' },
  { label: '🔥 Control of Fire vs Dyson Swarm', a: 1, b: 114, paradox: 'Humanity began by nursing a fragile wood flame in East Africa—and dreams of harvesting the entire energy output of our Sun.' },
  { label: '🌌 Big Bang vs World Wide Web', a: 201, b: 102, paradox: '13.8 billion years after hydrogen burst into existence, atoms arranged themselves into humans who invented cat videos and global fiber optics.' }
];

// Rich era-calibrated telemetry & daily life profiles for all 15 eras
export const ERA_TELEMETRY = {
  'cosmic-origin': {
    pop: 0, popLabel: '0 (No life yet)',
    travelKmh: 0, travelLabel: 'Solar nebula drift',
    msg1000kmSec: 0.0033, msgLabel: 'Starlight (0.003s)',
    lifeExp: 0, literacy: 0, energyKwh: 0, energySource: 'Gravitational & Fusion Collapse',
    ate: 'Molten silicate rock & primordial hydrogen gas',
    light: 'Blazing proto-stars & incandescent lava oceans',
    danger: 'Planet-shattering asteroid impacts (like Theia)',
    fun: 'Watching the Moon coalesce out of glowing debris',
    shock: 'A cosmos of pure physics—no oceans, no air, and not a single living cell yet.'
  },
  'primordial-life': {
    pop: 0, popLabel: 'Trillions of microbes / sea life',
    travelKmh: 2, travelLabel: 'Ocean currents & fins (~2 km/h)',
    msg1000kmSec: 18000000, msgLabel: 'Chemical drift in seawater',
    lifeExp: 1, literacy: 0, energyKwh: 0.01, energySource: 'Hydrothermal Vents & Sunlight',
    ate: 'Dissolved minerals, algae mats & early marine plankton',
    light: 'Filtered sunlight through turquoise ancient seas',
    danger: 'Snowball Earth ice ages & giant Cambrian predators',
    fun: 'Evolving the world’s first compound eyes & fins',
    shock: 'Tiny microbes accidentally invented oxygen and painted Earth’s sky blue.'
  },
  'age-of-giants': {
    pop: 0, popLabel: '0 humans (Dinosaurs & early mammals)',
    travelKmh: 45, travelLabel: 'Sprinting theropods (~45 km/h)',
    msg1000kmSec: 360000, msgLabel: 'Roars across Pangaea valleys',
    lifeExp: 25, literacy: 0, energyKwh: 0.5, energySource: 'Photosynthetic Super-Forests',
    ate: 'Giant ferns, cycads, early fruits & unsuspecting lizards',
    light: 'Unpolluted starry skies & distant volcanic glow',
    danger: 'Apex T-Rex hunters & one very bad 10km asteroid',
    fun: 'Feathered dinosaurs discovering powered flight',
    shock: 'More time separated Stegosaurus from T-Rex than separates T-Rex from your smartphone.'
  },
  'fire-dawn': {
    pop: 150000, popLabel: '~150 Thousand',
    travelKmh: 6, travelLabel: 'Walking on foot (~6 km/h)',
    msg1000kmSec: 1200000, msgLabel: '~14 days (foot runner)',
    lifeExp: 26, literacy: 0, energyKwh: 4, energySource: 'Wood Campfires & Muscle',
    ate: 'Roasted tubers, wild berries, nuts & fire-cooked game',
    light: 'Crackling hearth campfires & full-moon starlight',
    danger: 'Infections, saber-toothed predators & harsh winters',
    fun: 'Storytelling around fire, bone flutes & cave paintings',
    shock: 'A hunter from the Dawn of Fire would think a pocket lighter is literal sun-magic.'
  },
  'neolithic': {
    pop: 5000000, popLabel: '~5 Million',
    travelKmh: 8, travelLabel: 'Foot & river canoe (~8 km/h)',
    msg1000kmSec: 950000, msgLabel: '~11 days (river & trail)',
    lifeExp: 28, literacy: 0.1, energyKwh: 8, energySource: 'Domesticated Animals & Firewood',
    ate: 'Fresh flatbread, lentils, porridge, figs & early fermented ale',
    light: 'Clay oil lamps & hearth embers inside mudbrick homes',
    danger: 'Droughts, crop blight & livestock-borne fevers',
    fun: 'Harvest feasts, pottery painting & stone-circle solstices',
    shock: 'The first farmers would be floored that one modern supermarket feeds more people than an entire Neolithic valley.'
  },
  'bronze-age': {
    pop: 35000000, popLabel: '~35 Million',
    travelKmh: 28, travelLabel: 'Horse chariot & sail (~28 km/h)',
    msg1000kmSec: 432000, msgLabel: '~5 days (royal chariot relay)',
    lifeExp: 30, literacy: 1.5, energyKwh: 14, energySource: 'Oxen, Wind Sails & Charcoal',
    ate: 'Barley bread, onions, dates, salted fish & spiced beer',
    light: 'Sesame-oil terracotta lamps & courtyard braziers',
    danger: 'Famine, chariot raids & untreatable wound infections',
    fun: 'The Royal Game of Ur, lyre music & temple festivals',
    shock: 'A Giza pyramid architect would be astonished that we lift heavier loads with a single diesel crane in minutes.'
  },
  'classical': {
    pop: 190000000, popLabel: '~190 Million',
    travelKmh: 34, travelLabel: 'Relay riders & triremes (~34 km/h)',
    msg1000kmSec: 260000, msgLabel: '~3 days (imperial road relay)',
    lifeExp: 32, literacy: 5, energyKwh: 20, energySource: 'Watermills, Draft Animals & Wood',
    ate: 'Olive oil, wheat bread, chickpeas, wine & spiced curries',
    light: 'Bronze olive-oil lamps & beeswax tapers',
    danger: 'Plagues, sieges & childbirth complications',
    fun: 'Amphitheatre plays, Olympic Games & philosophy debates',
    shock: 'An Athenian philosopher would lose their mind seeing the Library of Alexandria fit inside a glowing glass rectangle.'
  },
  'medieval': {
    pop: 360000000, popLabel: '~360 Million',
    travelKmh: 36, travelLabel: 'Warhorse & ocean caravel (~36 km/h)',
    msg1000kmSec: 216000, msgLabel: '~2.5 days (mounted courier / pigeon)',
    lifeExp: 33, literacy: 8, energyKwh: 24, energySource: 'Windmills, Waterwheels & Timber',
    ate: 'Rye pottage, spiced stews, rice, cheese & orchard fruit',
    light: 'Tallow candles, rushlights & cathedral stained-glass sun',
    danger: 'Pandemics (Black Death), winter famine & feudal wars',
    fun: 'Bazaars, chess, lute ballads & illuminated manuscripts',
    shock: 'A medieval scholar who copied one book per year would weep seeing instant Ctrl+C / Ctrl+V.'
  },
  'renaissance': {
    pop: 550000000, popLabel: '~550 Million',
    travelKmh: 40, travelLabel: 'Galleon & coach (~40 km/h)',
    msg1000kmSec: 172800, msgLabel: '~2 days (postal stagecoach)',
    lifeExp: 35, literacy: 15, energyKwh: 30, energySource: 'Wind, Water, Peat & Early Coal',
    ate: 'Roast meats, pasta, newly arrived tomatoes, chocolate & coffee',
    light: 'Beeswax candles & brass lanterns',
    danger: 'Smallpox, scurvy at sea & religious conflicts',
    fun: 'Printed books, opera, stargazing through brass telescopes',
    shock: 'Galileo would grin ear-to-ear seeing James Webb Space Telescope images of galaxies 13 billion light-years away.'
  },
  'industrial': {
    pop: 1450000000, popLabel: '~1.45 Billion',
    travelKmh: 110, travelLabel: 'Express steam locomotive (~110 km/h)',
    msg1000kmSec: 1.5, msgLabel: '~1.5 sec (Morse telegraph wire!)',
    lifeExp: 42, literacy: 28, energyKwh: 65, energySource: 'Coal, Steam Engines & Gas',
    ate: 'Tinned foods, bread, tea, sugar & rail-shipped produce',
    light: 'Gas streetlamps & the first glowing Edison bulbs',
    danger: 'Factory smog, cholera & industrial accidents',
    fun: 'Daily newspapers, photography, early cinema & world fairs',
    shock: 'A Victorian telegraph operator would be stunned that every pocket now streams live HD video wirelessly.'
  },
  'atomic-flight': {
    pop: 2500000000, popLabel: '~2.5 Billion',
    travelKmh: 920, travelLabel: 'Commercial jetliner (~920 km/h)',
    msg1000kmSec: 0.004, msgLabel: '0.004 sec (global radio waves)',
    lifeExp: 54, literacy: 52, energyKwh: 115, energySource: 'Oil, Hydroelectric & Early Nuclear',
    ate: 'Refrigerated groceries, frozen dinners & global spice trade',
    light: 'Electric incandescent & neon city skylines',
    danger: 'World wars, polio (pre-vaccine) & Cold War tension',
    fun: 'Jazz radio, Hollywood cinema, vinyl records & early TV',
    shock: 'A 1940s computer engineer filling a whole room with vacuum tubes would faint seeing a smartwatch.'
  },
  'space-digital': {
    pop: 4800000000, popLabel: '~4.8 Billion',
    travelKmh: 39900, travelLabel: 'Apollo Saturn V (39,900 km/h)',
    msg1000kmSec: 0.0033, msgLabel: '0.003 sec (satellite & fiber)',
    lifeExp: 65, literacy: 74, energyKwh: 155, energySource: 'Fossil Grids, Nuclear & Early Solar',
    ate: 'Supermarket abundance & fast global cold-chain food',
    light: 'Fluorescent offices & satellite-lit megacities',
    danger: 'Heart disease, smog & geopolitical nuclear standoffs',
    fun: 'Arcade games, MTV, personal computers & Moon broadcasts',
    shock: 'An Apollo 11 programmer would marvel that a budget phone now has 100,000× more computing power than the Lunar Module.'
  },
  'hypermodern': {
    pop: 8100000000, popLabel: '~8.1 Billion',
    travelKmh: 61500, travelLabel: 'Voyager / Deep-Space Probes (61,500 km/h)',
    msg1000kmSec: 0.0033, msgLabel: '0.003 sec (global 5G & fiber)',
    lifeExp: 73, literacy: 87, energyKwh: 195, energySource: 'Renewables, Nuclear & Grid Storage',
    ate: 'Global fusion cuisine, plant-based tech & precision farms',
    light: 'High-efficiency LEDs & glowing OLED screens everywhere',
    danger: 'Climate change, cyber threats & algorithmic overload',
    fun: 'Streaming universes, VR, indie games & instant global chat',
    shock: 'Anyone from 1995 would be shocked that you carry the world’s maps, music, encyclopedias, and an AI assistant in your pocket.'
  },
  'unwritten-future': {
    pop: 10500000000, popLabel: '~10.5 Billion (Earth + Orbit + Mars)',
    travelKmh: 216000000, travelLabel: 'Laser-Sail Probes (20% light speed!)',
    msg1000kmSec: 0.0033, msgLabel: '0.003 sec (quantum laser relay)',
    lifeExp: 120, literacy: 99, energyKwh: 2400, energySource: 'Compact Fusion & Dyson Solar Swarms',
    ate: 'Vertical-farmed delicacies & zero-footprint cellular cuisine',
    light: 'Bioluminescent parks & orbital mirror daylight',
    danger: 'Deep-space cosmic rays & alignment of superintelligence',
    fun: 'Low-gravity lunar sports, rewilded Earth safaris & holo-art',
    shock: 'A 21st-century visitor would be blown away by clean fusion cities and green domes glowing on the Martian horizon.'
  },
  'deep-future': {
    pop: 1000000000000, popLabel: 'Trillions across Ringworlds',
    travelKmh: 540000000, travelLabel: 'Relativistic Starships (50% c)',
    msg1000kmSec: 0.0033, msgLabel: '0.003 sec (galactic laser mesh)',
    lifeExp: 10000, literacy: 100, energyKwh: 950000, energySource: 'Dyson Stars & Spinning Black Holes',
    ate: 'Programmable matter & starlight-synthesized nectar',
    light: 'Colossal Ringworld arches & Hawking-radiation halos',
    danger: 'Cosmic entropy & the slow dimming of the last red dwarfs',
    fun: 'Simulating entire universes & sailing between star clusters',
    shock: 'Even a 2026 futurist couldn’t fathom civilizations warming themselves by spinning black holes after the last stars fade.'
  }
};

// Parse any milestone date string ("13.8 Billion YA", "2560 BCE", "~1,500,000 BCE", "1969 CE", "10^40 Years") into numeric year relative to 0 CE
export function parseMilestoneYear(ev) {
  if (!ev || !ev.date) return 0;
  const d = String(ev.date).trim();
  if (/10[⁴4]0/i.test(d)) return 1e40;
  if (/10[¹1]00/i.test(d)) return 1e100;
  const numMatch = d.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
  const val = numMatch ? parseFloat(numMatch[1]) : 0;
  if (/billion\s*ya/i.test(d)) return -val * 1e9;
  if (/million\s*ya|m\s*–/i.test(d)) return -val * 1e6;
  if (/bce/i.test(d)) return -val;
  return val; // CE
}

export function formatYearsGap(years) {
  const abs = Math.abs(years);
  if (abs >= 1e90) return '~10¹⁰⁰ years';
  if (abs >= 1e35) return '~10⁴⁰ years';
  if (abs >= 1e9) return `${(abs / 1e9).toFixed(2)} Billion years`;
  if (abs >= 1e6) return `${(abs / 1e6).toFixed(1)} Million years`;
  if (abs >= 10000) return `${Math.round(abs).toLocaleString()} years`;
  return `${Math.round(abs).toLocaleString()} year${Math.round(abs) === 1 ? '' : 's'}`;
}

export function formatLifetimes(years) {
  const abs = Math.abs(years);
  if (abs >= 1e9) return `${(abs / 75e6).toFixed(0)} Million lifetimes`;
  if (abs >= 1e6) return `${Math.round(abs / 75).toLocaleString()} lifetimes`;
  const life = abs / 75;
  if (life < 1) return `< 1 human lifetime (${(life * 100).toFixed(0)}% of a life!)`;
  return `~${Math.round(life).toLocaleString()} human lifetimes`;
}

export function formatCircleEarthTime(kmh) {
  if (!kmh || kmh <= 0) return 'N/A';
  const hours = 40075 / kmh;
  if (hours < 0.01) return `${(hours * 3600).toFixed(2)} seconds!`;
  if (hours < 1) return `${Math.round(hours * 60)} minutes`;
  if (hours < 48) return `${hours.toFixed(1)} hours`;
  return `${Math.round(hours / 24).toLocaleString()} days`;
}

export function formatMultiplier(a, b, unitWord = 'more') {
  if (a <= 0 && b <= 0) return 'Cosmic scale';
  if (a <= 0) return '∞ leap!';
  if (b <= 0) return 'Pre-human era';
  const ratio = b / a;
  if (Math.abs(ratio - 1) < 0.08) return 'Roughly equal';
  if (ratio > 1) {
    const r = ratio >= 1000 ? `${Math.round(ratio).toLocaleString()}×` : ratio >= 10 ? `${Math.round(ratio)}×` : `${ratio.toFixed(1)}×`;
    return `${r} ${unitWord}`;
  }
  const inv = 1 / ratio;
  const r = inv >= 1000 ? `${Math.round(inv).toLocaleString()}×` : inv >= 10 ? `${Math.round(inv)}×` : `${inv.toFixed(1)}×`;
  return `${r} less`;
}
