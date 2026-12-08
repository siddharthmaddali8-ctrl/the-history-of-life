# The History of Life — Interactive Timeline

An interactive, **Kurzgesagt-inspired** serpentine timeline website tracing **108 defining milestones of human history** from the **Control of Fire (~1,500,000 BCE)** to the **AI & Clean Energy Present**.

## Features

- **108 Curated Historical Events** across **10 Major Eras** (Prehistory, Neolithic Revolution, Bronze Age, Classical World, Medieval & Golden Ages, Renaissance, Industrial Revolution, Early 20th Century, Space & Digital Dawn, and the 21st Century).
- **Winding Cyan Serpentine River Layout** inspired by the Kurzgesagt *Timeline of Human History* poster, complete with alternating left-to-right / right-to-left U-turn bends and era divider banners.
- **Kurzgesagt-Style Animated SVG Illustrations**: Every event features a vibrant, flat-vector animated SVG vignette with flickering flames, orbiting planets, pulsing microbes, spinning gears, mainframe robots, and signature Kurzgesagt birds.
- **Interactive Event Deep-Dive**: Click any illustration or card to zoom into a rich narrative view featuring *What Happened*, *Why It Changed Everything*, *Key Breakthroughs & Facts*, an *In a Nutshell* perspective, animation Play/Pause, and Previous/Next keyboard navigation (`←`, `→`, `Esc`).
- **Search, Era Filters & Exploration Progress**: Filter by era, search across all 108 events in real time, jump to a random moment, and track your explored milestones (`localStorage` persisted).
- **Global Civilizations Overview Chart**: Interactive horizontal bar chart at the bottom spanning Africa, Middle East, Asia, Europe, Americas, and Oceania.

## Running Locally

Because the site uses native ES Modules (`<script type="module">`) with zero build steps or external dependencies, serve the folder with any static HTTP server:

```bash
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.
