# The History of Life — Interactive Kurzgesagt Panorama

An interactive, **Kurzgesagt-inspired** seamless side-scrolling panoramic timeline website tracing **108 defining milestones of human history** from the **Control of Fire (~1,500,000 BCE)** to the **AI & Clean Energy Present**.

## Features

- **108 Curated Historical Events** across **10 Major Eras** (Prehistory, Neolithic Revolution, Bronze Age, Classical World, Medieval & Golden Ages, Renaissance, Industrial Revolution, Early 20th Century, Space & Digital Dawn, and the 21st Century).
- **Seamless Side-Scrolling Panoramic Mural**: Zero boxed grids — overlapping borderless animated dioramas interlock directly atop a glowing multi-colored Kurzgesagt era ribbon with staggered floating sky callout pins and an interactive bottom rainbow minimap scrubber.
- **Scroll-Reactive Cosmic Effects (`js/effects.js`)**: Multi-layer parallax stars, glowing era-tinted nebulae, distant ringed planets, and dynamic falling meteors & sparks triggered as you scroll side-to-side (plus a one-click Meteor Shower button).
- **Modular Layered Kurzgesagt SVG Dioramas**: Upgraded 340×260 flat-vector animated scenes split across `js/scenes/` (`helpers.js`, `prehistory.js`, `ancient.js`, `medieval.js`, `modern.js`) with bespoke 21st-century landmarks, layered landscapes, and prop-wearing Kurzgesagt birds.
- **Interactive Event Deep-Dive**: Click any illustrated milestone to open its full narrative view featuring *What Happened*, *Why It Changed Everything*, *Key Breakthroughs & Facts*, an *In a Nutshell* perspective, animation Play/Pause, and Previous/Next keyboard navigation (`←`, `→`, `Esc`).
- **Search, Era Quick-Glide & Exploration Progress**: Glide smoothly to any era, search across all 108 events in real time, jump to a random moment, and track your explored milestones (`localStorage` persisted).
- **Global Civilizations Overview Chart**: Interactive horizontal bar chart spanning Africa, Middle East, Asia, Europe, Americas, and Oceania.

## Running Locally

Because the site uses native ES Modules (`<script type="module">`) with zero build steps or external dependencies, serve the folder with Python on dedicated port `5505`:

```bash
python -m http.server 5505 --bind 127.0.0.1
```

Then open [http://127.0.0.1:5505](http://127.0.0.1:5505) in your browser.
