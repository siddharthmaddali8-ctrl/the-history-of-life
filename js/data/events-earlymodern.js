// Events 65–84: Scientific Revolution & Age of Steam & Industry
export const EARLY_MODERN_EVENTS = [
  {
    id: 65,
    date: '1609 CE',
    title: 'Galileo’s Telescope',
    era: 'renaissance',
    location: 'Padua, Italy',
    scene: 'telescope',
    palette: ['#00D4E6', '#9B5CFF', '#FFB800'],
    brief: 'Galileo points a 20x refracting telescope skyward and discovers craters on the Moon and moons around Jupiter.',
    details: {
      whatHappened: 'Hearing of Dutch spyglasses, Galileo ground his own high-power lenses and turned them toward the night sky. He revealed jagged mountains on the Moon, phases of Venus, sunspots, and four moons orbiting Jupiter.',
      whyItMatters: 'Observational evidence shattered the dogma of an unchanging "perfect" heaven and established controlled experiment and measurement as the heart of physics.',
      keyFacts: [
        'Galileo’s four Jovian moons—Io, Europa, Ganymede, Callisto—are still called Galilean moons.',
        'Revealed that the Milky Way is made of countless individual faint stars.',
        'Also discovered the law of falling bodies and pendulum regularity.'
      ],
      kurzgesagtNote: 'One night with a cardboard tube and two glass lenses blew the roof off the ancient sky.'
    }
  },
  {
    id: 66,
    date: '1628 CE',
    title: 'Circulation of the Blood',
    era: 'renaissance',
    location: 'London, England',
    scene: 'medicine',
    palette: ['#FF3D68', '#FF8C42', '#00D4E6'],
    brief: 'William Harvey proves the heart is a mechanical pump circulating blood in a closed loop.',
    details: {
      whatHappened: 'Through careful dissection and quantitative measurement, physician William Harvey demonstrated that the heart pumps the body’s entire blood supply every minute through arteries and back via veins with one-way valves.',
      whyItMatters: 'Harvey overturned 1,500 years of Galenic medical error, laying the foundation for modern cardiology, surgery, and physiology.',
      keyFacts: [
        'Predicted microscopic capillaries connecting arteries and veins before microscopes spotted them.',
        'Calculated that the heart pumps far too much blood per hour for the liver to manufacture fresh.',
        'Opened the door to viewing the human body through quantitative biology.'
      ],
      kurzgesagtNote: 'Your heart beats ~100,000 times a day—and until 1628, nobody realized it was running a closed recycling loop.'
    }
  },
  {
    id: 67,
    date: '1676 CE',
    title: 'Discovery of Bacteria',
    era: 'renaissance',
    location: 'Delft, Netherlands',
    scene: 'microscope',
    palette: ['#00E07A', '#00D4E6', '#FF4D79'],
    brief: 'Antonie van Leeuwenhoek peers through tiny handmade glass beads and discovers a hidden microbial universe.',
    details: {
      whatHappened: 'A Dutch cloth merchant with a passion for lens-making crafted tiny single-lens microscopes capable of 270x magnification. Looking at rainwater and pond droplets, he gasped at swarming microscopic "animalcules"—bacteria and protozoa.',
      whyItMatters: 'Revealing the invisible biosphere revolutionized medicine, biology, sanitation, and ecology—proving that most of Earth’s life is too small for the naked eye to see.',
      keyFacts: [
        'Robert Hooke had coined the word "cell" just a decade earlier (1665) looking at cork.',
        'Leeuwenhoek also first observed red blood cells and human sperm cells.',
        'His secret lens-making technique wasn’t surpassed for over a century.'
      ],
      kurzgesagtNote: 'In a single drop of pond water, a curious cloth merchant discovered an invisible jungle teeming with billions of tiny aliens.'
    }
  },
  {
    id: 68,
    date: '1687 CE',
    title: 'Newton’s Laws & Gravity',
    era: 'renaissance',
    location: 'Cambridge, England',
    scene: 'science',
    palette: ['#3A86FF', '#FFB800', '#00D4E6'],
    brief: 'Isaac Newton publishes Principia Mathematica, uniting falling apples and orbiting planets under universal laws.',
    details: {
      whatHappened: 'In one of the most influential books ever written, Isaac Newton formulated the three laws of motion, universal gravitation, and (alongside Gottfried Leibniz) calculus—showing the exact same math governs a tossed pebble and the Moon.',
      whyItMatters: 'Newtonian mechanics became the engine of engineering, bridges, artillery, spaceflight, and the Enlightenment conviction that the universe obeys discoverable mathematical laws.',
      keyFacts: [
        'NASA still uses Newtonian mechanics to plot trajectories to Mars and Pluto.',
        'Newton also proved white sunlight splits into a rainbow spectrum using a prism.',
        'Invented the reflecting telescope using curved mirrors.'
      ],
      kurzgesagtNote: 'Newton realized the universe isn’t split into Earthly rules and Heavenly rules—it runs on one single, breathtaking physics engine.'
    }
  },
  {
    id: 69,
    date: '1712 CE',
    title: 'First Practical Steam Engine',
    era: 'renaissance',
    location: 'Britain',
    scene: 'steam',
    palette: ['#FF8C42', '#FFB800', '#00D4E6'],
    brief: 'Newcomen and later James Watt convert coal heat into continuous mechanical power.',
    details: {
      whatHappened: 'Thomas Newcomen built the first atmospheric steam engine to pump water out of flooded coal mines. Decades later (1769), Scottish engineer James Watt added a separate condenser, quadrupling efficiency and converting up-and-down pistons into rotary motion.',
      whyItMatters: 'For the first time in history, humanity decoupled mechanical power from muscles, wind, and rivers—igniting the Industrial Revolution.',
      keyFacts: [
        'The SI unit of power—the Watt—is named after James Watt.',
        'Watt also coined "horsepower" to explain his engine’s strength to mine owners.',
        'Unlocked factories, steamships, and locomotives worldwide.'
      ],
      kurzgesagtNote: 'We figured out how to burn ancient fossilized sunlight (coal) to boil water and push pistons—multiplying human muscle power by a million.'
    }
  },
  {
    id: 70,
    date: '1760 CE',
    title: 'The Industrial Revolution',
    era: 'industrial',
    location: 'Great Britain to Worldwide',
    scene: 'steam',
    palette: ['#FF6B2B', '#FFB800', '#9B5CFF'],
    brief: 'Mechanized looms, iron foundries, and factories transform agrarian societies into urban industrial powerhouses.',
    details: {
      whatHappened: 'Starting in British textile mills with the Spinning Jenny and Water Frame, mechanized production spread rapidly to steel, chemicals, mining, and transport across Europe, North America, and Japan.',
      whyItMatters: 'The Industrial Revolution sparked unprecedented economic growth, urbanization, rising life expectancy, and mass consumer goods—while also initiating the rapid rise of atmospheric greenhouse gases.',
      keyFacts: [
        'Global GDP per capita stayed nearly flat for 10,000 years—then went vertical after 1760.',
        'Also drove child labor reform, public schooling, and modern labor movements.',
        'Marked the start of the human-shaped Anthropocene era.'
      ],
      kurzgesagtNote: 'If you plot human living standards on a graph over 12,000 years, the line is flat—until 1760, when it shoots straight up like a rocket.'
    }
  },
  {
    id: 71,
    date: '1776 CE',
    title: 'Age of Democratic Revolutions',
    era: 'industrial',
    location: 'Americas, France & Haiti',
    scene: 'scroll',
    palette: ['#3A86FF', '#FF4D79', '#FFB800'],
    brief: 'The American, French, and Haitian revolutions champion constitutional rights and popular sovereignty.',
    details: {
      whatHappened: 'Enlightenment ideals of liberty, equality, and natural rights erupted into political action: the U.S. Declaration of Independence (1776), France’s Declaration of the Rights of Man (1789), and the Haitian Revolution (1791)—the only successful slave revolt to found an independent republic.',
      whyItMatters: 'These upheavals dismantled absolute monarchies, birthed modern constitutional republics, and ignited global movements for abolition and universal suffrage.',
      keyFacts: [
        'France also gave the world the Metric System (1795) during the Revolution.',
        'Haiti became the first independent Black republic in 1804.',
        'Inspired Latin American independence movements across the 1810s–1820s.'
      ],
      kurzgesagtNote: 'A radical idea swept the Atlantic: governments don’t own citizens—citizens hire governments.'
    }
  },
  {
    id: 72,
    date: '1783 CE',
    title: 'First Human Flight (Hot Air Balloon)',
    era: 'industrial',
    location: 'Paris, France',
    scene: 'flight',
    palette: ['#FF4D79', '#00D4E6', '#FFB800'],
    brief: 'The Montgolfier brothers’ silk-and-paper balloon lifts humans untethered into the sky for the first time.',
    details: {
      whatHappened: 'Before a stunned crowd of 100,000 Parisians (including Benjamin Franklin), Pilâtre de Rozier and the Marquis d’Arlandes floated 9 km across Paris in a gilded Montgolfier hot-air balloon—after an earlier test flight carrying a sheep, a duck, and a rooster!',
      whyItMatters: 'Humanity broke the grip of gravity for the very first time, proving the sky was no longer off-limits to terrestrial creatures.',
      keyFacts: [
        'Days later, Jacques Charles flew the first hydrogen gas balloon.',
        'When asked what use a balloon was, Franklin quipped: "What good is a newborn baby?"',
        'Opened the field of atmospheric meteorology.'
      ],
      kurzgesagtNote: 'Earth’s very first astronauts were a sheep, a duck, and a rooster floating over Versailles.'
    }
  },
  {
    id: 73,
    date: '1796 CE',
    title: 'Invention of Vaccination',
    era: 'industrial',
    location: 'Berkeley, England',
    scene: 'medicine',
    palette: ['#00E07A', '#00D4E6', '#9B5CFF'],
    brief: 'Edward Jenner uses cowpox to confer immunity against deadly smallpox, saving hundreds of millions of lives.',
    details: {
      whatHappened: 'Building on centuries of Asian and Ottoman variolation practices, country doctor Edward Jenner noticed milkmaids who caught mild cowpox never got smallpox. By inoculating a young boy with cowpox, he proved safe artificial immunity worked.',
      whyItMatters: 'Vaccination is the single greatest lifesaving invention in medical history—culminating in the complete global eradication of smallpox in 1980.',
      keyFacts: [
        'The word "vaccine" comes from Latin vacca (cow).',
        'Smallpox killed an estimated 300 million people in the 20th century alone before eradication.',
        'Louis Pasteur later expanded vaccines to rabies and anthrax in the 1880s.'
      ],
      kurzgesagtNote: 'Vaccines hand your immune system a "Wanted" poster of a deadly virus—so your cells crush it before it even unpacks.'
    }
  },
  {
    id: 74,
    date: '1800 CE',
    title: 'Volta’s Electric Battery',
    era: 'industrial',
    location: 'Como, Italy',
    scene: 'electricity',
    palette: ['#FFB800', '#00D4E6', '#FF4D79'],
    brief: 'Alessandro Volta stacks zinc and copper discs to generate the first continuous electric current.',
    details: {
      whatHappened: 'Before 1800, scientists could only create brief static sparks. Alessandro Volta stacked alternating zinc and copper plates separated by brine-soaked cardboard—creating the "Voltaic Pile," the world’s first chemical battery.',
      whyItMatters: 'Steady electric current immediately unlocked electrochemistry (discovering sodium, potassium, and calcium), electromagnetism, telegraphs, and our entire electrified civilization.',
      keyFacts: [
        'The unit of electrical potential—the Volt—honors Alessandro Volta.',
        'Within weeks of Volta’s letter, chemists used batteries to split water into hydrogen and oxygen.',
        'Direct ancestor of the lithium-ion battery powering your device right now.'
      ],
      kurzgesagtNote: 'Stacking wet cardboard between metal coins turned lightning from a wild sky monster into a tame, steady river of electrons.'
    }
  },
  {
    id: 75,
    date: '1804 CE',
    title: 'Steam Locomotives & Railways',
    era: 'industrial',
    location: 'Wales & Worldwide',
    scene: 'steam',
    palette: ['#FF6B2B', '#00D4E6', '#FFB800'],
    brief: 'Iron rails and steam trains shatter the 6,000-year speed limit of the horse and create standard time zones.',
    details: {
      whatHappened: 'Richard Trevithick’s 1804 locomotive and George Stephenson’s iconic "Rocket" (1829) launched a railway mania. Steel tracks soon crisscrossed continents, hauling coal, grain, and passengers at 60–100 km/h.',
      whyItMatters: 'Railways unified national economies, enabled fresh food to reach big cities daily, and forced nations to invent synchronized standard time zones so trains wouldn’t collide.',
      keyFacts: [
        'Before railways, every single town kept its own slightly different local solar time.',
        'The Transcontinental Railroad (1869) cut U.S. coast-to-coast travel from 6 months to 6 days.',
        'Inspired the world’s first underground metro (London Underground, 1863).'
      ],
      kurzgesagtNote: 'Trains were so fast that humanity literally had to reorganize how time worked on Planet Earth just to print a timetable.'
    }
  },
  {
    id: 76,
    date: '1826 CE',
    title: 'Invention of Photography',
    era: 'industrial',
    location: 'France & Britain',
    scene: 'culture',
    palette: ['#9B5CFF', '#00D4E6', '#FFB800'],
    brief: 'Nicéphore Niépce and Louis Daguerre freeze light on chemistry, capturing real moments forever.',
    details: {
      whatHappened: 'Using a camera obscura and light-sensitive bitumen on a pewter plate, Nicéphore Niépce captured the first permanent photograph ("View from the Window at Le Gras") in 1826. Daguerre and Talbot soon made sharp portraits and paper negatives practical.',
      whyItMatters: 'Photography democratized memory, revolutionized journalism, astronomy, and science, and directly evolved into cinema and digital video.',
      keyFacts: [
        'Niépce’s very first photo required an 8-hour exposure—sunlight lit both sides of the buildings!',
        'The first photo of a human (1838) happened only because a man stopped to get his shoes shined.',
        'George Eastman’s Kodak (1888) put cameras into everyday family hands.'
      ],
      kurzgesagtNote: 'For the first time in history, light itself became a paintbrush that never forgot a face.'
    }
  },
  {
    id: 77,
    date: '1831 CE',
    title: 'Electromagnetic Induction',
    era: 'industrial',
    location: 'London, England',
    scene: 'electricity',
    palette: ['#00D4E6', '#FFB800', '#9B5CFF'],
    brief: 'Michael Faraday discovers that spinning magnets generate electricity—inventing the electric generator.',
    details: {
      whatHappened: 'Self-taught bookbinder’s apprentice Michael Faraday moved a magnet through a coil of copper wire and watched a needle twitch. He had discovered electromagnetic induction, uniting electricity and magnetism into one force.',
      whyItMatters: 'Every power plant on Earth today—hydro, wind, nuclear, or steam—still uses Faraday’s principle of spinning magnets near wire coils to power modern civilization.',
      keyFacts: [
        'James Clerk Maxwell later wrote four equations uniting electricity, magnetism, and light.',
        'Faraday also built the very first electric motor in 1821.',
        'Albert Einstein kept a portrait of Michael Faraday hanging on his study wall.'
      ],
      kurzgesagtNote: 'Spin a magnet inside a coil of wire, and electrons start dancing—that simple trick powers almost every watt of electricity on Earth.'
    }
  },
  {
    id: 78,
    date: '1837 CE',
    title: 'The Electric Telegraph',
    era: 'industrial',
    location: 'Britain, USA & Atlantic',
    scene: 'internet',
    palette: ['#00D4E6', '#00E07A', '#FFB800'],
    brief: 'Morse code pulses race along copper wires at light speed, detaching communication from physical travel.',
    details: {
      whatHappened: 'Samuel Morse, Alfred Vail, and British pioneers Cooke & Wheatstone sent coded electrical clicks across miles of wire. By 1866, an undersea transatlantic cable connected London and New York in seconds instead of two weeks by ship.',
      whyItMatters: 'For the first time in human history, a message traveled faster than a human, horse, or ship—creating real-time global news, weather forecasting, and financial markets.',
      keyFacts: [
        'Morse’s first public message in 1844 was "What hath God wrought."',
        'Morse code (dots and dashes) was an early binary encoding system.',
        'Often called the "Victorian Internet."'
      ],
      kurzgesagtNote: 'Before the telegraph, news of a distant treaty took weeks to cross an ocean; after 1866, it took minutes.'
    }
  },
  {
    id: 79,
    date: '1843 CE',
    title: 'First Computer Algorithm',
    era: 'industrial',
    location: 'London, England',
    scene: 'computer',
    palette: ['#9B5CFF', '#00D4E6', '#FF4D79'],
    brief: 'Ada Lovelace writes the first published algorithm for Charles Babbage’s Analytical Engine.',
    details: {
      whatHappened: 'While translating notes on Charles Babbage’s planned mechanical Analytical Engine, mathematician Ada Lovelace wrote a detailed step-by-step program to compute Bernoulli numbers—and prophetically envisioned computers composing music and manipulating symbols beyond mere math.',
      whyItMatters: 'A full century before electronic silicon computers existed, Lovelace grasped the revolutionary distinction between a calculator and a general-purpose programmable computer.',
      keyFacts: [
        'Babbage’s engine used punch cards inspired by Jacquard’s silk-weaving looms.',
        'Lovelace’s "Note G" is widely recognized as history’s first computer program.',
        'The programming language Ada is named in her honor.'
      ],
      kurzgesagtNote: 'In 1843, Ada Lovelace saw past spinning brass gears and imagined software, digital music, and creative computing.'
    }
  },
  {
    id: 80,
    date: '1846 CE',
    title: 'Surgical Anesthesia',
    era: 'industrial',
    location: 'Boston, USA',
    scene: 'medicine',
    palette: ['#00E07A', '#9B5CFF', '#00D4E6'],
    brief: 'Ether and chloroform make painless surgery possible, transforming medicine from agony to precision.',
    details: {
      whatHappened: 'In October 1846 at Massachusetts General Hospital’s "Ether Dome," dentist William Morton administered inhaled sulfuric ether while surgeon John Collins Warren painlessly removed a neck tumor.',
      whyItMatters: 'Combined with Joseph Lister’s antiseptic surgery (1867), anesthesia ended the brutal race for speed in operating rooms and unlocked intricate internal, cardiac, and brain surgeries.',
      keyFacts: [
        'Before anesthesia, the best surgeons were simply the fastest—amputating in under 60 seconds.',
        'News of painless surgery spread worldwide in record time.',
        'Paired with germ theory, surgical survival rates soared.'
      ],
      kurzgesagtNote: 'Being able to gently turn off pain for an hour is one of the quietest mercies modern science ever gave humanity.'
    }
  },
  {
    id: 81,
    date: '1859 CE',
    title: 'Darwin’s Theory of Evolution',
    era: 'industrial',
    location: 'Down House, England',
    scene: 'dna',
    palette: ['#00E07A', '#FFB800', '#00D4E6'],
    brief: 'Charles Darwin and Alfred Russel Wallace unveil natural selection—explaining the entire Tree of Life.',
    details: {
      whatHappened: 'Drawing on his five-year voyage aboard HMS Beagle and Galápagos finch observations (and independently conceived by Alfred Russel Wallace), Charles Darwin published On the Origin of Species, showing how all life shares common ancestry shaped by natural selection.',
      whyItMatters: 'Evolution unified all of biology—linking bacteria, oak trees, whales, and humans into one single 3.8-billion-year family tree.',
      keyFacts: [
        'The first print run of 1,250 copies sold out on its very first day.',
        'Gregor Mendel published his pea-plant genetics laws just 7 years later (1866).',
        'Every branch of modern medicine, ecology, and genetics rests on evolution.'
      ],
      kurzgesagtNote: 'You, a banana, a blue whale, and a mushroom are all distant cousins sharing the exact same ancient molecular ancestor.'
    }
  },
  {
    id: 82,
    date: '1861 CE',
    title: 'Germ Theory of Disease',
    era: 'industrial',
    location: 'Paris & Berlin',
    scene: 'microscope',
    palette: ['#00E07A', '#FF4D79', '#00D4E6'],
    brief: 'Louis Pasteur and Robert Koch prove microscopic pathogens—not "bad air"—cause infectious disease.',
    details: {
      whatHappened: 'Using swan-neck flasks, Louis Pasteur disproved spontaneous generation and showed microbes spoil food and cause illness. Robert Koch then isolated the exact bacteria behind tuberculosis, cholera, and anthrax.',
      whyItMatters: 'Germ theory sparked handwashing, pasteurized milk, sterile hospitals, clean municipal water, and antibiotics—nearly doubling global human life expectancy.',
      keyFacts: [
        'Ignaz Semmelweis had already shown in 1847 that handwashing slashed maternity deaths.',
        'Clean water and sanitation alone eliminated half of all child mortality.',
        'Pasteurization still keeps billions of liters of milk and juice safe daily.'
      ],
      kurzgesagtNote: 'Realizing that tiny invisible germs—not evil vapors—made us sick saved more lives than any army ever could.'
    }
  },
  {
    id: 83,
    date: '1869 CE',
    title: 'The Periodic Table of Elements',
    era: 'industrial',
    location: 'St. Petersburg, Russia',
    scene: 'atom',
    palette: ['#9B5CFF', '#00D4E6', '#FFB800'],
    brief: 'Dmitri Mendeleev arranges all chemical elements by pattern—and predicts undiscovered elements.',
    details: {
      whatHappened: 'Playing "chemical solitaire" with element cards, Russian chemist Dmitri Mendeleev arranged the 63 known elements by atomic weight and repeating properties—boldly leaving blank gaps for elements humanity hadn’t found yet.',
      whyItMatters: 'When gallium, scandium, and germanium were discovered matching Mendeleev’s exact predicted weights and melting points, chemistry became a predictive exact science.',
      keyFacts: [
        'Mendeleev predicted germanium’s density as 5.5 g/cm³; actual value is 5.32 g/cm³.',
        'Today’s Periodic Table holds 118 confirmed elements.',
        'Maps the fundamental LEGO bricks of everything in the universe.'
      ],
      kurzgesagtNote: 'Mendeleev wrote the ultimate cheat sheet of matter—and even filled in blanks for atoms nobody had ever seen.'
    }
  },
  {
    id: 84,
    date: '1876 CE',
    title: 'Telephone & Electric Light',
    era: 'industrial',
    location: 'North America & Europe',
    scene: 'electricity',
    palette: ['#FFB800', '#FF6B2B', '#00D4E6'],
    brief: 'Alexander Graham Bell transmits human speech; Edison, Swan, and Tesla electrify the night.',
    details: {
      whatHappened: 'In 1876, Alexander Graham Bell’s telephone carried the first live human voice over wire. Just three years later (1879), Thomas Edison and Joseph Swan perfected practical incandescent light bulbs, while Nikola Tesla’s alternating current (AC) enabled city-wide power grids.',
      whyItMatters: 'Electric grids banished darkness from homes and streets, powered factories, refrigerators, and appliances, and connected voices across continents.',
      keyFacts: [
        'The world’s first central power station (Pearl Street, NYC) switched on in 1882.',
        'Nikola Tesla’s polyphase AC induction motor became the backbone of global power transmission.',
        'By 1886, Karl Benz had also patented the first internal-combustion automobile.'
      ],
      kurzgesagtNote: 'At the flip of a switch, humanity conquered the night—something our fire-tending ancestors could only dream of.'
    }
  }
];
