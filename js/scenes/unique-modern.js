// 20 Bespoke Kurzgesagt Dioramas — Industrial, Atomic, Space Age & 21st Century (#079–#110)
// Eliminates all shared-template clones so every single event has its own one-of-a-kind scene!
import { kzBird, kzCloud, kzGlow, kzMountainRange, kzSparkles, kzTree, seamlessGround } from './helpers.js?v=19';

export function renderUniqueModernScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #079 First Computer Algorithm — Ada Lovelace's Brass Analytical Engine Gears & Punch Cards
    case 79:
      return `
        ${kzGlow(uid, 170, 140, 96, '#9B5CFF', 0.32)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', id)}
        <!-- Ground contact shadow -->
        <ellipse cx="170" cy="222" rx="96" ry="8" fill="#0B0920" opacity="0.42"/>
        <!-- Cast-Iron & Mahogany Analytical Engine Pedestal Plinth -->
        <g transform="translate(170, 206)">
          <rect x="-82" y="-12" width="164" height="24" rx="8" fill="#2A2454"/>
          <rect x="-82" y="-12" width="164" height="6" rx="4" fill="#52468C"/>
          <rect x="14" y="-12" width="68" height="24" rx="7" fill="#171333" opacity="0.58"/>
          <!-- Brass plinth trim & corner rivets -->
          <rect x="-74" y="-4" width="148" height="5" rx="2.5" fill="#D98A1A"/>
          <rect x="-74" y="-4" width="84" height="2.2" rx="1" fill="#FFF7DC" opacity="0.7"/>
          ${[-68, -42, 42, 68].map((rx) => `<circle cx="${rx}" cy="5" r="2.2" fill="#FFE066"/>`).join('')}
        </g>
        <!-- Vertical Babbage Brass "Store" Number-Wheel Columns (Left & Right) -->
        ${[-60, 60].map((ox, ci) => `
          <g transform="translate(${170 + ox}, 148)">
            <!-- Steel axle shaft -->
            <rect x="-5" y="-58" width="10" height="106" rx="4" fill="#3B4E78"/>
            <rect x="-5" y="-58" width="3.5" height="106" rx="2" fill="#9BB3DE" opacity="0.7"/>
            <!-- Stacked 3-tone brass numeral drums -->
            ${[-36, -12, 12, 34].map((dy, di) => `
              <rect x="-16" y="${dy - 8}" width="32" height="16" rx="5" fill="${ci === 0 ? '#E89B1C' : '#00B8CC'}"/>
              <rect x="-16" y="${dy - 8}" width="10" height="16" rx="4" fill="${ci === 0 ? '#FFF7DC' : '#B8EEFF'}" opacity="0.55"/>
              <rect x="4" y="${dy - 8}" width="12" height="16" rx="4" fill="${ci === 0 ? '#7A4312' : '#103D5C'}" opacity="0.52"/>
              <rect x="-12" y="${dy - 2}" width="6" height="3" rx="1.5" fill="#1E1A40" opacity="0.65"/>
              <rect x="-2" y="${dy - 2}" width="6" height="3" rx="1.5" fill="#1E1A40" opacity="0.65"/>
              <circle cx="9" cy="${dy}" r="1.6" fill="#FFF7DC" opacity="0.75"/>
            `).join('')}
            <!-- Top finial cap -->
            <ellipse cx="0" cy="-58" rx="11" ry="4.5" fill="#FFB800"/>
            <ellipse cx="-3" cy="-59" rx="5" ry="2" fill="#FFF7DC" opacity="0.8"/>
          </g>
        `).join('')}
        <!-- Left Large Golden Spur Gear (3-tone cel-shaded) -->
        <g transform="translate(124, 152)">
          <g class="kz-spin-slow">
            <!-- Outer gear teeth ring -->
            <circle cx="0" cy="0" r="35" fill="none" stroke="#B86B11" stroke-width="11" stroke-dasharray="10 5.7"/>
            <circle cx="0" cy="0" r="34" fill="none" stroke="#FFB800" stroke-width="9" stroke-dasharray="9 6.7"/>
            <!-- Main wheel rim -->
            <circle cx="0" cy="0" r="28" fill="#FFB800"/>
            <path d="M-24 -14 A28 28 0 0 1 16 -23 L10 -15 A19 19 0 0 0 -17 -9 Z" fill="#FFF7DC" opacity="0.75"/>
            <path d="M16 -23 A28 28 0 0 1 -16 23 L-11 15 A19 19 0 0 0 10 -15 Z" fill="#8C4A10" opacity="0.48"/>
            <!-- Cutout spokes -->
            <circle cx="0" cy="0" r="19" fill="#2A2454"/>
            <rect x="-20" y="-3.5" width="40" height="7" rx="3" fill="#FFB800"/>
            <rect x="-3.5" y="-20" width="7" height="40" rx="3" fill="#FFB800"/>
            <!-- Center axle hub & rivets -->
            <circle cx="0" cy="0" r="10" fill="#FFE066"/>
            <circle cx="-3" cy="-3" r="3.5" fill="#FFF7DC"/>
            <circle cx="0" cy="0" r="4.2" fill="#2A2454"/>
          </g>
        </g>
        <!-- Right Interlocking Cyan-Bronze Gear -->
        <g transform="translate(216, 174)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="27" fill="none" stroke="#0B5C78" stroke-width="10" stroke-dasharray="8.5 5.6"/>
            <circle cx="0" cy="0" r="26" fill="none" stroke="#00D4E6" stroke-width="8" stroke-dasharray="8 6.1"/>
            <circle cx="0" cy="0" r="21" fill="#00D4E6"/>
            <path d="M-18 -10 A21 21 0 0 1 12 -17 L7 -10 A13 13 0 0 0 -12 -6 Z" fill="#E0FCFF" opacity="0.8"/>
            <path d="M12 -17 A21 21 0 0 1 -12 17 L-8 10 A13 13 0 0 0 8 -11 Z" fill="#0A3B5C" opacity="0.5"/>
            <circle cx="0" cy="0" r="13" fill="#1E1A40"/>
            <rect x="-14" y="-2.8" width="28" height="5.6" rx="2.5" fill="#6BF0FF"/>
            <rect x="-2.8" y="-14" width="5.6" height="28" rx="2.5" fill="#6BF0FF"/>
            <circle cx="0" cy="0" r="7" fill="#FFB800"/>
            <circle cx="0" cy="0" r="3" fill="#1E1A40"/>
          </g>
        </g>
        <!-- Upper Crimson-Gold Idler Pinion -->
        <g transform="translate(170, 74)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="15" fill="none" stroke="#FF4D79" stroke-width="6" stroke-dasharray="5 4.4"/>
            <circle cx="0" cy="0" r="11" fill="#FF4D79"/>
            <circle cx="-3" cy="-3" r="4" fill="#FFD1DE" opacity="0.7"/>
            <circle cx="0" cy="0" r="4.5" fill="#FFE066"/>
          </g>
        </g>
        <!-- Brass Guide Rollers & Flowing Ribbon of Jacquard Punch Cards -->
        <g transform="translate(170, 134)">
          <g class="kz-bob">
            <!-- Rear folded card tail for depth -->
            <path d="M-32 -38 L36 -48 L44 38 L-26 48 Z" fill="#B59B6F" opacity="0.72"/>
            <!-- Main 3-tone Jacquard Punch Card -->
            <rect x="-38" y="-44" width="76" height="92" rx="10" fill="#F8E7BE"/>
            <!-- Sunlit top-left highlight strip -->
            <path d="M-38 -34 C-38 -40 -34 -44 -28 -44 L22 -44 L-38 14 Z" fill="#FFF7DC" opacity="0.75"/>
            <!-- Cool right/bottom terminator shadow -->
            <path d="M18 -44 L28 -44 C34 -44 38 -40 38 -34 L38 38 C38 44 34 48 28 48 L-28 48 C-34 48 -38 44 -38 38 L-38 34 L22 34 Z" fill="#C9A875" opacity="0.48"/>
            <!-- Violet-brass header bar with brass feed pins -->
            <rect x="-38" y="-44" width="76" height="16" rx="8" fill="#7B43E0"/>
            <rect x="-38" y="-44" width="44" height="7" rx="4" fill="#B794FF" opacity="0.55"/>
            <circle cx="-26" cy="-36" r="3" fill="#FFE066"/>
            <circle cx="26" cy="-36" r="3" fill="#FFE066"/>
            <rect x="-14" y="-38" width="28" height="4" rx="2" fill="#FFF7DC" opacity="0.85"/>
            <!-- Sprocket feed holes on left & right margins -->
            ${[-16, -2, 12, 26].map((py) => `
              <circle cx="-30" cy="${py}" r="2.2" fill="#2A2454" opacity="0.75"/>
              <circle cx="30" cy="${py}" r="2.2" fill="#2A2454" opacity="0.75"/>
            `).join('')}
            <!-- Algorithm binary punch grid (Bernoulli numbers pattern) -->
            <rect x="-20" y="-19" width="10" height="7" rx="3" fill="#182C54"/>
            <rect x="-5" y="-19" width="10" height="7" rx="3" fill="#FF4D79"/>
            <rect x="10" y="-19" width="10" height="7" rx="3" fill="#D4C096"/>
            <rect x="-20" y="-5" width="10" height="7" rx="3" fill="#D4C096"/>
            <rect x="-5" y="-5" width="10" height="7" rx="3" fill="#00D4E6"/>
            <rect x="10" y="-5" width="10" height="7" rx="3" fill="#182C54"/>
            <rect x="-20" y="9" width="10" height="7" rx="3" fill="#9B5CFF"/>
            <rect x="-5" y="9" width="10" height="7" rx="3" fill="#182C54"/>
            <rect x="10" y="9" width="10" height="7" rx="3" fill="#FFB800"/>
            <rect x="-20" y="23" width="10" height="7" rx="3" fill="#182C54"/>
            <rect x="-5" y="23" width="10" height="7" rx="3" fill="#D4C096"/>
            <rect x="10" y="23" width="10" height="7" rx="3" fill="#00E07A"/>
            <!-- Brass bottom roller bar -->
            <rect x="-42" y="42" width="84" height="8" rx="4" fill="#FFB800"/>
            <rect x="-42" y="42" width="48" height="3.5" rx="2" fill="#FFF7DC" opacity="0.75"/>
          </g>
        </g>
        <!-- Storytelling prop: Mini brass oil-can on right plinth -->
        <g transform="translate(226, 192)">
          <path d="M-8 10 L8 10 L5 -2 L-5 -2 Z" fill="#FFB800"/>
          <path d="M-8 10 L0 10 L-1 -2 L-5 -2 Z" fill="#FFF7DC" opacity="0.6"/>
          <path d="M2 -2 L10 -12" stroke="#FFE066" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        ${kzBird(74, 218, 0.85, '#9B5CFF', '#FF4D79', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #080 Surgical Anesthesia — Morton's Glowing Ether Glass Inhaler Dome & Dreamy Star Cloud
    case 80:
      return `
        ${kzGlow(uid, 170, 136, 98, '#6BF0FF', 0.34)}
        ${kzCloud(112, 76, 0.9, '#FFFFFF', 0.3)}
        ${kzCloud(236, 86, 0.85, '#B8EEFF', 0.28)}
        ${seamlessGround(uid, '#1B4965', '#0D2647', 'hills', id)}
        <!-- Dreamy crescent moon & sleep sparkles -->
        <g transform="translate(96, 108)" opacity="0.88">
          <path d="M0 -10 A10 10 0 1 0 10 4 A7.5 7.5 0 1 1 0 -10 Z" fill="#FFE066"/>
        </g>
        <circle class="kz-pulse-soft" cx="248" cy="116" r="4" fill="#FFF7DC"/>
        <circle class="kz-pulse-soft" style="animation-delay:0.5s" cx="260" cy="102" r="2.8" fill="#6BF0FF"/>
        <!-- Ground shadow under inhaler stand -->
        <ellipse cx="170" cy="222" rx="68" ry="7" fill="#07152B" opacity="0.45"/>
        <!-- Polished Mahogany & Brass Medical Stand -->
        <g transform="translate(170, 206)">
          <rect x="-54" y="0" width="108" height="16" rx="7" fill="#6E3629"/>
          <rect x="-54" y="0" width="60" height="6" rx="4" fill="#A6553E"/>
          <rect x="10" y="0" width="44" height="16" rx="6" fill="#3B1A19" opacity="0.62"/>
          <!-- Brass cradle feet & pressure gauge -->
          <rect x="-36" y="-8" width="72" height="10" rx="4" fill="#D98A1A"/>
          <rect x="-36" y="-8" width="38" height="4" rx="2" fill="#FFF7DC" opacity="0.72"/>
          <circle cx="-38" cy="8" r="7" fill="#FFB800"/>
          <circle cx="-38" cy="8" r="4.8" fill="#FFF7DC"/>
          <line x1="-38" y1="8" x2="-35" y2="5" stroke="#E63946" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="38" cy="8" r="3" fill="#FFE066"/>
        </g>
        <!-- Iconic Morton's Glass Ether Dome Inhaler & Braided Breathing Tube -->
        <g transform="translate(170, 150)">
          <g class="kz-bob">
            <!-- Curved braided breathing tube & brass mouthpiece exiting right -->
            <path d="M44 4 C74 4 82 28 74 46 C68 58 56 60 52 54" fill="none" stroke="#182C54" stroke-width="10" stroke-linecap="round"/>
            <path d="M44 4 C74 4 82 28 74 46 C68 58 56 60 52 54" fill="none" stroke="#6BF0FF" stroke-width="6" stroke-dasharray="5 5" stroke-linecap="round"/>
            <!-- Brass valve flange on side -->
            <rect x="38" y="-6" width="14" height="20" rx="5" fill="#FFB800"/>
            <rect x="38" y="-6" width="6" height="20" rx="3" fill="#FFF7DC" opacity="0.65"/>
            <!-- Brass mouthpiece cone -->
            <path d="M46 46 L60 56 L52 64 L40 54 Z" fill="#FFB800"/>
            <path d="M46 46 L53 51 L47 58 L40 54 Z" fill="#FFF7DC" opacity="0.6"/>
            <!-- Gentle floating ether vapor puffs from mouthpiece -->
            <circle class="kz-float-up" cx="42" cy="40" r="5" fill="#B8EEFF" opacity="0.65"/>
            <circle class="kz-float-up" style="animation-delay:0.55s" cx="34" cy="28" r="7" fill="#FFFFFF" opacity="0.45"/>

            <!-- Blown-Glass Spherical Ether Chamber (3-tone translucent cel shading) -->
            <circle cx="0" cy="0" r="48" fill="#194B6E"/>
            <circle cx="0" cy="0" r="45" fill="#2A7EA6" opacity="0.75"/>
            <!-- Cool deep-indigo right/bottom interior rim shadow -->
            <path d="M20 -40 A45 45 0 0 1 -32 32 A38 38 0 0 0 20 -40 Z" fill="#0B2242" opacity="0.58"/>
            <!-- Internal porous golden sea-sponge soaked in ether -->
            <path d="M-24 6 C-26 -10 -12 -18 0 -14 C14 -18 26 -8 22 8 C26 20 12 28 0 24 C-14 28 -26 20 -24 6 Z" fill="#F4A261" opacity="0.82"/>
            <path d="M-20 4 C-20 -8 -10 -14 0 -11 C6 -12 10 -8 10 -2 C4 2 -12 8 -20 4 Z" fill="#FFE066" opacity="0.65"/>
            <circle cx="-8" cy="2" r="3" fill="#B85D19" opacity="0.5"/>
            <circle cx="6" cy="8" r="3.5" fill="#B85D19" opacity="0.5"/>
            <circle cx="2" cy="-5" r="2.2" fill="#B85D19" opacity="0.5"/>
            <!-- Glowing emerald-cyan liquid ether pool at bottom -->
            <path d="M-40 16 Q0 28 40 16 C32 42 -32 42 -40 16 Z" fill="#00E0C6" opacity="0.88"/>
            <ellipse cx="0" cy="16" rx="39" ry="7" fill="#6BF0FF" opacity="0.85"/>
            <ellipse cx="-10" cy="15" rx="16" ry="3" fill="#FFF7DC" opacity="0.72"/>
            <!-- Rising luminous ether bubbles inside dome -->
            <circle class="kz-float-up" cx="-12" cy="4" r="3.5" fill="#FFF7DC" opacity="0.85"/>
            <circle class="kz-float-up" style="animation-delay:0.4s" cx="10" cy="-4" r="2.8" fill="#B8EEFF" opacity="0.85"/>
            <circle class="kz-float-up" style="animation-delay:0.8s" cx="-2" cy="-16" r="4" fill="#6BF0FF" opacity="0.75"/>
            <!-- Crisp glass dome rim highlight & bright specular arc -->
            <path d="M-34 -18 A38 38 0 0 1 6 -37" stroke="#FFF7DC" stroke-width="5.5" stroke-linecap="round" fill="none" opacity="0.85"/>
            <circle cx="-36" cy="-4" r="3" fill="#FFF7DC" opacity="0.85"/>

            <!-- Brass Neck Collar & Fluted Stopper -->
            <rect x="-18" y="-56" width="36" height="12" rx="4" fill="#E89B1C"/>
            <rect x="-18" y="-56" width="14" height="12" rx="4" fill="#FFF7DC" opacity="0.62"/>
            <rect x="6" y="-56" width="12" height="12" rx="4" fill="#8C4A10" opacity="0.55"/>
            <rect x="-12" y="-68" width="24" height="14" rx="5" fill="#FFB800"/>
            <rect x="-12" y="-68" width="9" height="14" rx="4" fill="#FFF7DC" opacity="0.7"/>
            <circle cx="-11" cy="-50" r="1.8" fill="#1E1A40" opacity="0.6"/>
            <circle cx="0" cy="-50" r="1.8" fill="#1E1A40" opacity="0.6"/>
            <circle cx="11" cy="-50" r="1.8" fill="#1E1A40" opacity="0.6"/>
          </g>
        </g>
        ${kzBird(76, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(264, 218, 0.82, '#7CFF6B', '#00A878', '#FFB800', true, 'none')}
      `;

    // #081 Darwin's Theory of Evolution — Glowing Branching Tree of Life & Diverse Finches
    case 81:
      return `
        ${kzGlow(uid, 170, 128, 102, '#00E07A', 0.32)}
        ${kzSparkles(id, '#7CFF6B', '#FFE066')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- Ground shadow under Tree of Life -->
        <ellipse cx="170" cy="236" rx="56" ry="7" fill="#06332D" opacity="0.45"/>
        <!-- Sculpted 3-Tone Cel-Shaded Tree of Life Trunk & Cladogram Branches -->
        <g>
          <!-- Sweeping root buttresses & main trunk -->
          <path d="M138 238 C154 228 160 210 161 182 L162 152 L179 152 L180 182 C182 210 188 228 204 238 Z" fill="#9C4E2B"/>
          <!-- Warm sunlit left bark highlight -->
          <path d="M144 236 C157 224 162 208 163 182 L164 152 L170 152 L169 194 C168 214 162 228 152 236 Z" fill="#D98A4E" opacity="0.82"/>
          <!-- Deep cool right bark terminator shadow -->
          <path d="M174 152 L179 152 L180 182 C182 210 188 228 204 238 L184 238 C177 224 175 208 174 182 Z" fill="#4E2326" opacity="0.65"/>
          <!-- Sweeping organic primary & secondary evolutionary branches -->
          <path d="M166 184 Q126 164 96 124" stroke="#8C4227" stroke-width="10" stroke-linecap="round" fill="none"/>
          <path d="M166 182 Q128 162 98 124" stroke="#D98A4E" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.72"/>
          <path d="M174 184 Q214 164 244 124" stroke="#6E3122" stroke-width="10" stroke-linecap="round" fill="none"/>
          <path d="M174 182 Q212 162 242 124" stroke="#B86238" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.7"/>
          <path d="M168 162 Q150 128 136 92" stroke="#9C4E2B" stroke-width="8" stroke-linecap="round" fill="none"/>
          <path d="M172 162 Q190 128 204 92" stroke="#7A3824" stroke-width="8" stroke-linecap="round" fill="none"/>
          <path d="M170 156 L170 78" stroke="#9C4E2B" stroke-width="7" stroke-linecap="round" fill="none"/>
          <!-- Golden evolutionary cladogram connector arcs -->
          <path d="M104 126 Q136 146 170 144 Q204 146 236 126" stroke="#FFE066" stroke-width="2" stroke-dasharray="4 4" fill="none" opacity="0.55"/>
        </g>
        <!-- Multi-Layered 3-Tone Glowing Species Canopy Medallions -->
        <!-- Node 1: Emerald Marine/Fern Ancestor (Left) -->
        <g transform="translate(96, 118)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="24" fill="#00C875"/>
            <path d="M-20 -12 A24 24 0 0 1 14 -19 A18 18 0 0 0 -18 -4 Z" fill="#A8FF9E" opacity="0.75"/>
            <path d="M14 -19 A24 24 0 0 1 -14 19 A18 18 0 0 0 10 -12 Z" fill="#065F46" opacity="0.5"/>
            <!-- Mini spiral shell / ammonite icon -->
            <circle cx="0" cy="0" r="10" fill="#FFF7DC" opacity="0.9"/>
            <path d="M0 -6 A6 6 0 1 1 -5 3 A3.5 3.5 0 1 1 2 1" stroke="#065F46" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Node 2: Lime Canopy & Leaf-Eater Finch Beak (Mid-Left) -->
        <g transform="translate(136, 86)">
          <g class="kz-bob" style="animation-delay:0.25s">
            <circle cx="0" cy="0" r="25" fill="#52E55A"/>
            <path d="M-21 -12 A25 25 0 0 1 15 -20 A19 19 0 0 0 -18 -4 Z" fill="#E8FFBF" opacity="0.8"/>
            <path d="M15 -20 A25 25 0 0 1 -14 20 A19 19 0 0 0 11 -13 Z" fill="#0B7A4B" opacity="0.48"/>
            <!-- Mini silhouette leaf & seed -->
            <path d="M-9 7 C-8 -5 2 -11 10 -8 C9 3 1 10 -9 7 Z" fill="#FFF7DC"/>
            <line x1="-8" y1="6" x2="6" y2="-5" stroke="#0B7A4B" stroke-width="2" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Node 3: Crown Crimson-Gold Apex Blossom (Top Center) -->
        <g transform="translate(170, 62)">
          <g class="kz-bob" style="animation-delay:0.5s">
            <circle cx="0" cy="0" r="22" fill="#FF4D79"/>
            <path d="M-18 -10 A22 22 0 0 1 12 -18 A16 16 0 0 0 -15 -3 Z" fill="#FFC2D4" opacity="0.78"/>
            <path d="M12 -18 A22 22 0 0 1 -12 18 A16 16 0 0 0 9 -11 Z" fill="#9E1B4F" opacity="0.52"/>
            <!-- Golden Darwin finch crown star -->
            <circle cx="0" cy="0" r="8" fill="#FFE066"/>
            <circle cx="-2.5" cy="-2.5" r="3" fill="#FFF7DC"/>
          </g>
        </g>
        <!-- Node 4: Cyan Winged/Aquatic Lineage (Mid-Right) -->
        <g transform="translate(204, 86)">
          <g class="kz-bob" style="animation-delay:0.75s">
            <circle cx="0" cy="0" r="25" fill="#00C4E0"/>
            <path d="M-21 -12 A25 25 0 0 1 15 -20 A19 19 0 0 0 -18 -4 Z" fill="#C4FAFF" opacity="0.8"/>
            <path d="M15 -20 A25 25 0 0 1 -14 20 A19 19 0 0 0 11 -13 Z" fill="#0B4F7A" opacity="0.52"/>
            <!-- Mini stylized finch silhouette -->
            <circle cx="-2" cy="1" r="7" fill="#FFF7DC"/>
            <path d="M4 -1 L12 1 L4 4 Z" fill="#FFB800"/>
            <circle cx="0" cy="-1" r="1.6" fill="#0B4F7A"/>
          </g>
        </g>
        <!-- Node 5: Amber Terrestrial/Mammal Lineage (Right) -->
        <g transform="translate(244, 118)">
          <g class="kz-bob" style="animation-delay:1s">
            <circle cx="0" cy="0" r="24" fill="#FFB800"/>
            <path d="M-20 -12 A24 24 0 0 1 14 -19 A18 18 0 0 0 -18 -4 Z" fill="#FFF7DC" opacity="0.8"/>
            <path d="M14 -19 A24 24 0 0 1 -14 19 A18 18 0 0 0 10 -12 Z" fill="#B85D10" opacity="0.52"/>
            <!-- Mini glowing DNA / branching twig icon -->
            <path d="M0 9 L0 -8 M0 1 L-7 -5 M0 -1 L7 -6" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Storytelling prop: Darwin's open field notebook & brass magnifying glass at roots -->
        <g transform="translate(170, 224)">
          <path d="M-22 4 L0 8 L22 4 L20 -10 L0 -6 L-20 -10 Z" fill="#FFF7DC"/>
          <path d="M0 8 L22 4 L20 -10 L0 -6 Z" fill="#E6D5B8"/>
          <path d="M-13 -4 L-6 -1 M-13 1 L-6 3 M6 -2 L14 -4 M6 2 L14 0" stroke="#7A4312" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        ${kzBird(88, 218, 0.84, '#00E07A', '#009E60', '#FFB800', false, 'none', 'parrot')}
        ${kzBird(252, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none', 'hoopoe')}
      `;

    // #082 Germ Theory of Disease — Pasteur's Iconic Curved Swan-Neck Flask & Trapped Microbes
    case 82:
      return `
        ${kzGlow(uid, 170, 148, 96, '#00F5D4', 0.32)}
        ${kzSparkles(id, '#7CFF6B', '#00F5D4')}
        ${seamlessGround(uid, '#0D5C54', '#082E38', 'cosmic', id)}
        <!-- Ground shadow under lab apparatus -->
        <ellipse cx="164" cy="238" rx="74" ry="7" fill="#041820" opacity="0.48"/>
        <!-- Cast-Iron Lab Tripod Stand & Glowing Bunsen Burner -->
        <g transform="translate(152, 218)">
          <!-- Tripod legs -->
          <path d="M-38 20 L-26 -8 L26 -8 L38 20" stroke="#3B4E78" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <path d="M-36 18 L-26 -8 L0 -8" stroke="#7A94C4" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.7"/>
          <!-- Wire gauze ring -->
          <rect x="-34" y="-12" width="68" height="7" rx="3.5" fill="#526996"/>
          <rect x="-34" y="-12" width="38" height="3" rx="1.5" fill="#B8D0EB" opacity="0.7"/>
          <!-- Brass Bunsen burner & pulsing blue flame -->
          <rect x="-12" y="14" width="24" height="6" rx="3" fill="#FFB800"/>
          <rect x="-4" y="0" width="8" height="16" rx="2.5" fill="#D98A1A"/>
          <path class="kz-pulse-soft" d="M0 -14 C6 -6 6 1 0 2 C-6 1 -6 -6 0 -14 Z" fill="#00F5D4"/>
          <path d="M0 -9 C3 -4 3 0 0 1 C-3 0 -3 -4 0 -9 Z" fill="#FFF7DC"/>
        </g>
        <!-- Iconic Curved Swan-Neck Glass Flask (Multi-Layered Borosilicate Glass) -->
        <g>
          <!-- Outer glass swan-neck tube -->
          <path d="M152 132 L152 114 C152 80 206 78 220 118 C234 156 266 156 274 122 C277 110 284 106 290 108" fill="none" stroke="#3FA9C7" stroke-width="15" stroke-linecap="round"/>
          <!-- Inner hollow glass lumen -->
          <path d="M152 132 L152 114 C152 80 206 78 220 118 C234 156 266 156 274 122 C277 110 284 106 290 108" fill="none" stroke="#0C2E45" stroke-width="9" stroke-linecap="round"/>
          <!-- Sunlit top glass reflection along the S-curve -->
          <path d="M150 112 C152 82 200 80 216 114" fill="none" stroke="#FFF7DC" stroke-width="2.8" stroke-linecap="round" opacity="0.82"/>
          <!-- Condensed sterile water/dust trap pool in the lower U-bend -->
          <path d="M228 136 C238 154 264 154 271 134 C260 144 240 144 228 136 Z" fill="#00F5D4" opacity="0.82"/>
          <!-- Glass flask rim & collar -->
          <rect x="139" y="124" width="26" height="8" rx="4" fill="#6BF0FF"/>
          <rect x="139" y="124" width="13" height="3.5" rx="2" fill="#FFF7DC" opacity="0.8"/>

          <!-- Round-Bottom Flask Bulb (3-tone glass cel shading) -->
          <circle cx="152" cy="176" r="46" fill="#164A66"/>
          <circle cx="152" cy="176" r="42" fill="#236E8F" opacity="0.65"/>
          <!-- Cool right/bottom glass shadow -->
          <path d="M172 138 A42 42 0 0 1 122 206 A36 36 0 0 0 172 138 Z" fill="#082438" opacity="0.58"/>
          <!-- Sterile Golden Nutrient Broth inside flask -->
          <path d="M112 182 Q152 194 192 182 C184 218 120 218 112 182 Z" fill="#FFB800"/>
          <path d="M156 184 Q174 186 192 182 C186 208 168 214 150 215 Z" fill="#D97706" opacity="0.58"/>
          <ellipse cx="152" cy="182" rx="40" ry="7" fill="#FFE066"/>
          <ellipse cx="140" cy="181" rx="18" ry="3" fill="#FFF7DC" opacity="0.78"/>
          <!-- Rising sterile convection bubbles -->
          <circle class="kz-float-up" cx="142" cy="172" r="3.5" fill="#FFF7DC" opacity="0.8"/>
          <circle class="kz-float-up" style="animation-delay:0.5s" cx="164" cy="166" r="2.8" fill="#B8EEFF" opacity="0.8"/>
          <!-- Bright glass specular highlight crescent -->
          <path d="M120 162 A36 36 0 0 1 146 140" stroke="#FFF7DC" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.85"/>
          <circle cx="118" cy="174" r="2.8" fill="#FFF7DC" opacity="0.85"/>
        </g>
        <!-- Trapped Spiky & Rod-Shaped Microbes safely stuck in the swan-neck bend! -->
        <g transform="translate(244, 140)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="8" fill="#FF4D79"/>
            <circle cx="-2.5" cy="-2.5" r="3" fill="#FFD1DE" opacity="0.75"/>
            <circle cx="-8" cy="-5" r="2.2" fill="#FF4D79"/>
            <circle cx="8" cy="-4" r="2.2" fill="#FF4D79"/>
            <circle cx="5" cy="7" r="2.2" fill="#FF4D79"/>
            <circle cx="-6" cy="6" r="2.2" fill="#FF4D79"/>
            <circle cx="-2" cy="0" r="1.4" fill="#182C54"/>
            <circle cx="3" cy="0" r="1.4" fill="#182C54"/>
          </g>
        </g>
        <g transform="translate(264, 130)">
          <g class="kz-bob" style="animation-delay:0.45s">
            <rect x="-8" y="-4" width="16" height="8" rx="4" fill="#7CFF6B" transform="rotate(-24)"/>
            <rect x="-5" y="-3" width="6" height="3" rx="1.5" fill="#FFF7DC" opacity="0.75" transform="rotate(-24)"/>
          </g>
        </g>
        <!-- Storytelling prop: Rack of corked glass test tubes on right -->
        <g transform="translate(256, 206)">
          <rect x="-24" y="12" width="48" height="8" rx="3" fill="#8C4227"/>
          <rect x="-24" y="-2" width="48" height="4" rx="2" fill="#B86238"/>
          ${[-12, 0, 12].map((tx, ti) => `
            <rect x="${tx - 3.5}" y="-14" width="7" height="26" rx="3.5" fill="#6BF0FF" opacity="0.65"/>
            <rect x="${tx - 3.5}" y="0" width="7" height="12" rx="3" fill="${ti === 0 ? '#00F5D4' : ti === 1 ? '#FFB800' : '#FF4D79'}"/>
            <rect x="${tx - 2.5}" y="-18" width="5" height="5" rx="1.5" fill="#D4A373"/>
          `).join('')}
        </g>
        ${kzBird(76, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #085 X-Rays, Radio & Cinema — Vintage Dual-Reel Movie Projector, X-Ray Tube & Radio Tower
    case 85:
      return `
        ${kzGlow(uid, 170, 134, 98, '#6BF0FF', 0.34)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#1C3564', '#0D1B36', 'city', id)}
        <!-- Marconi Radio Mast & Concentric Pulsed Waves -->
        <line x1="170" y1="126" x2="170" y2="56" stroke="#9BB3DE" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="170" cy="54" r="5" fill="#00F5D4"/>
        <circle cx="168.5" cy="52.5" r="2" fill="#FFF7DC"/>
        <path class="kz-pulse-soft" d="M126 62 Q170 38 214 62" stroke="#00F5D4" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path class="kz-pulse-soft" style="animation-delay:0.35s" d="M102 46 Q170 16 238 46" stroke="#6BF0FF" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path class="kz-pulse-soft" style="animation-delay:0.7s" d="M82 32 Q170 -2 258 32" stroke="#FFE066" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>

        <!-- Ground shadow under projector tripod -->
        <ellipse cx="170" cy="236" rx="58" ry="6" fill="#050B18" opacity="0.45"/>
        <!-- Heavy Steel Tripod Pedestal -->
        <path d="M150 198 L128 234 M190 198 L212 234 M170 198 L170 236" stroke="#25365C" stroke-width="7" stroke-linecap="round"/>
        <path d="M150 198 L128 234" stroke="#647AA3" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
        <rect x="148" y="194" width="44" height="10" rx="4" fill="#FFB800"/>
        <rect x="148" y="194" width="22" height="4" rx="2" fill="#FFF7DC" opacity="0.7"/>

        <!-- Glowing Cinema Projection Cone & Film Frames -->
        <path d="M228 154 L314 118 L314 212 L228 184 Z" fill="#FFE066" opacity="0.22"/>
        <path d="M228 162 L314 140 L314 192 L228 176 Z" fill="#FFF7DC" opacity="0.18"/>
        <!-- Subtle projected cinema frame inside the beam -->
        <g transform="translate(274, 164)" opacity="0.65">
          <rect x="-18" y="-14" width="36" height="28" rx="4" fill="#FFF7DC" opacity="0.25"/>
          <circle cx="-4" cy="-2" r="5" fill="#FFE066"/>
          <path d="M-12 10 L-2 2 L6 8 L12 0 L15 10 Z" fill="#6BF0FF"/>
        </g>

        <!-- Twin Spoked Vintage Film Reels -->
        <g transform="translate(140, 114)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="29" fill="#FFB800"/>
            <circle cx="0" cy="0" r="24" fill="#182C54"/>
            <path d="M-22 -14 A26 26 0 0 1 16 -22" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
            <circle cx="0" cy="-13" r="5.5" fill="#6BF0FF"/>
            <circle cx="0" cy="13" r="5.5" fill="#6BF0FF"/>
            <circle cx="-13" cy="0" r="5.5" fill="#6BF0FF"/>
            <circle cx="13" cy="0" r="5.5" fill="#6BF0FF"/>
            <circle cx="0" cy="0" r="6" fill="#FFE066"/>
            <circle cx="0" cy="0" r="2.5" fill="#182C54"/>
          </g>
        </g>
        <g transform="translate(200, 114)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="29" fill="#FF4D79"/>
            <circle cx="0" cy="0" r="24" fill="#182C54"/>
            <path d="M-22 -14 A26 26 0 0 1 16 -22" stroke="#FFD1DE" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
            <circle cx="0" cy="-13" r="5.5" fill="#FFE066"/>
            <circle cx="0" cy="13" r="5.5" fill="#FFE066"/>
            <circle cx="-13" cy="0" r="5.5" fill="#FFE066"/>
            <circle cx="13" cy="0" r="5.5" fill="#FFE066"/>
            <circle cx="0" cy="0" r="6" fill="#FFB800"/>
            <circle cx="0" cy="0" r="2.5" fill="#182C54"/>
          </g>
        </g>
        <!-- Celluloid film ribbon connecting reels into projector body -->
        <path d="M138 143 Q170 132 202 143" stroke="#0B1730" stroke-width="5" fill="none"/>

        <!-- 3-Tone Cel-Shaded Vintage Projector Chassis + Crookes X-Ray Glow Window -->
        <g transform="translate(170, 168)">
          <!-- Main cast-metal body -->
          <rect x="-50" y="-28" width="100" height="58" rx="12" fill="#3B4E78"/>
          <!-- Sunlit top-left panel highlight -->
          <path d="M-50 -16 C-50 -23 -45 -28 -38 -28 L34 -28 L-50 8 Z" fill="#6B85BA" opacity="0.65"/>
          <!-- Deep indigo right/bottom terminator -->
          <path d="M14 -28 L38 -28 C45 -28 50 -23 50 -16 L50 18 C50 25 45 30 38 30 L-38 30 C-45 30 -50 25 -50 18 L14 18 Z" fill="#1A294D" opacity="0.62"/>
          <!-- Brass top rail & rivets -->
          <rect x="-46" y="-28" width="92" height="6" rx="3" fill="#FFB800"/>
          <rect x="-46" y="-28" width="52" height="2.6" rx="1.5" fill="#FFF7DC" opacity="0.75"/>
          ${[-40, -18, 18, 40].map((rx) => `<circle cx="${rx}" cy="22" r="2" fill="#9BB3DE"/>`).join('')}
          <!-- Louvered lamphouse vents glowing warm amber on left -->
          ${[-12, -4, 4, 12].map((vy) => `<rect x="-38" y="${vy}" width="18" height="4" rx="2" fill="#FFE066" opacity="0.85"/>`).join('')}
          <!-- Integrated Glowing Cyan Crookes X-Ray Inspection Bulb in Center -->
          <rect x="-10" y="-14" width="38" height="28" rx="8" fill="#0B1730"/>
          <circle class="kz-pulse-soft" cx="9" cy="0" r="11" fill="#00F5D4" opacity="0.35"/>
          <path d="M1 -6 L17 -6 M9 -6 L9 8 M4 0 L14 0 M5 5 L13 5" stroke="#6BF0FF" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Brass Condenser Lens Barrel on Right -->
          <rect x="46" y="-12" width="14" height="24" rx="4" fill="#FFB800"/>
          <rect x="46" y="-12" width="14" height="8" rx="3" fill="#FFF7DC" opacity="0.65"/>
          <ellipse cx="60" cy="0" rx="5" ry="12" fill="#6BF0FF"/>
          <ellipse cx="59" cy="-4" rx="2" ry="4" fill="#FFF7DC" opacity="0.9"/>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #088 Haber-Bosch Fertilizer Synthesis — High-Pressure Steel Reactor Tower & N₂ Molecules
    case 88:
      return `
        ${kzGlow(uid, 170, 140, 98, '#00F5D4', 0.3)}
        ${kzSparkles(id, '#00F5D4', '#7CFF6B')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- Ground shadow under reactor tower -->
        <ellipse cx="170" cy="238" rx="64" ry="7" fill="#053830" opacity="0.45"/>
        <!-- Intake & Output High-Pressure Manifold Pipes -->
        <path d="M96 140 L132 140 L132 152" stroke="#1E355E" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M96 140 L132 140" stroke="#00D4E6" stroke-width="5" stroke-dasharray="6 5" class="kz-dash" fill="none"/>
        <path d="M244 140 L208 140 L208 152" stroke="#1E355E" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M244 140 L208 140" stroke="#7CFF6B" stroke-width="5" stroke-dasharray="6 5" class="kz-dash" fill="none"/>
        <!-- Steel Structural Ladder on Left Side -->
        <g stroke="#9BB3DE" stroke-width="2.5" stroke-linecap="round" opacity="0.85">
          <line x1="122" y1="112" x2="122" y2="232"/>
          <line x1="130" y1="112" x2="130" y2="232"/>
          ${[124, 140, 156, 172, 188, 204, 220].map((ly) => `<line x1="122" y1="${ly}" x2="130" y2="${ly}"/>`).join('')}
        </g>
        <!-- Massive High-Pressure Steel Reactor Tower (3-Tone Cylindrical Cel Shading) -->
        <g transform="translate(170, 166)">
          <!-- Safety relief valve & dome cap -->
          <rect x="-8" y="-92" width="16" height="16" rx="4" fill="#FFB800"/>
          <rect x="-14" y="-94" width="28" height="5" rx="2.5" fill="#FF4D79"/>
          <!-- Main cylindrical steel pressure vessel -->
          <rect x="-38" y="-76" width="76" height="148" rx="24" fill="#3B5482"/>
          <!-- Warm sunlit left vertical reflection band -->
          <rect x="-34" y="-72" width="20" height="140" rx="12" fill="#8FB4E3" opacity="0.62"/>
          <rect x="-30" y="-66" width="7" height="126" rx="3.5" fill="#FFF7DC" opacity="0.55"/>
          <!-- Deep indigo right terminator shadow -->
          <path d="M8 -76 L14 -76 C28 -76 38 -66 38 -52 L38 48 C38 62 28 72 14 72 L8 72 Z" fill="#18284A" opacity="0.68"/>
          <!-- Heavy Bolted Compression Rings with Rivets -->
          ${[-42, 16, 52].map((ry, ri) => `
            <rect x="-46" y="${ry}" width="92" height="14" rx="7" fill="${ri === 0 ? '#00D4E6' : ri === 1 ? '#00E07A' : '#25365C'}"/>
            <rect x="-46" y="${ry}" width="52" height="5" rx="3" fill="#FFF7DC" opacity="0.55"/>
            <rect x="14" y="${ry}" width="32" height="14" rx="6" fill="#0B1E3D" opacity="0.45"/>
            ${[-36, -18, 0, 18, 36].map((rx) => `<circle cx="${rx}" cy="${ry + 7}" r="2" fill="#FFF7DC" opacity="0.85"/>`).join('')}
          `).join('')}
          <!-- Central Illuminated Catalytic Sight-Glass Chamber -->
          <circle cx="0" cy="-10" r="20" fill="#102242"/>
          <circle class="kz-pulse-soft" cx="0" cy="-10" r="15" fill="#FFE066"/>
          <circle cx="0" cy="-10" r="8" fill="#FFF7DC"/>
          <path d="M-11 -18 A14 14 0 0 1 6 -22" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.85"/>
          <!-- Round High-Pressure Gauge Dial (200 atm) -->
          <g transform="translate(22, 42)">
            <circle cx="0" cy="0" r="10" fill="#FFB800"/>
            <circle cx="0" cy="0" r="7.5" fill="#FFF7DC"/>
            <path d="M-4 3 A5 5 0 1 1 5 2" stroke="#00C875" stroke-width="1.8" fill="none"/>
            <line x1="0" y1="0" x2="4" y2="-4" stroke="#E63946" stroke-width="2" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Atmospheric N₂ (Left) & H₂ (Right) Diatomic Molecules with 3-Tone Shading -->
        <g class="kz-bob">
          <!-- N₂ triple bond -->
          <line x1="86" y1="110" x2="108" y2="110" stroke="#FFF7DC" stroke-width="5"/>
          <circle cx="84" cy="110" r="12" fill="#00D4E6"/>
          <circle cx="80" cy="106" r="4.5" fill="#FFF7DC" opacity="0.75"/>
          <circle cx="106" cy="110" r="12" fill="#3A86FF"/>
          <circle cx="102" cy="106" r="4.5" fill="#B8EEFF" opacity="0.75"/>
          <!-- H₂ / NH₃ emerald synthesis molecules -->
          <line x1="234" y1="110" x2="256" y2="110" stroke="#FFF7DC" stroke-width="4"/>
          <circle cx="234" cy="110" r="11" fill="#7CFF6B"/>
          <circle cx="230" cy="106" r="4" fill="#FFF7DC" opacity="0.8"/>
          <circle cx="256" cy="110" r="11" fill="#00E07A"/>
          <circle cx="252" cy="106" r="4" fill="#C4FFD1" opacity="0.8"/>
        </g>
        <!-- Golden wheat stalks sprouting from fertilized soil -->
        ${[116, 126, 214, 224].map((wx) => `
          <line x1="${wx}" y1="236" x2="${wx}" y2="212" stroke="#FFE066" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="${wx - 3}" cy="216" rx="2.5" ry="4.5" fill="#FFB800" transform="rotate(-24 ${wx - 3} 216)"/>
          <ellipse cx="${wx + 3}" cy="214" rx="2.5" ry="4.5" fill="#FFE066" transform="rotate(24 ${wx + 3} 214)"/>
        `).join('')}
        ${kzBird(80, 218, 0.84, '#00E07A', '#00A878', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #089 World War I & The Modern Era — Flat-Geometric Kurzgesagt Mark I WWI Tank & Bird Soldiers
    case 89:
      return `
        ${kzGlow(uid, 170, 140, 96, '#FF8C42', 0.28)}
        ${kzCloud(82, 62, 0.85, '#FFD6A5', 0.2)}
        ${kzMountainRange(12, 168, '#263248', '#354663', '#CBD5E1')}
        ${seamlessGround(uid, '#5C6B57', '#2B352A', 'hills', id)}
        <!-- Flat-geometric Kurzgesagt Mark I rhomboid WWI Tank -->
        <g transform="translate(174, 196) rotate(-2.2)">
          <!-- Ground contact shadow -->
          <ellipse cx="0" cy="40" rx="76" ry="7.5" fill="#050B18" opacity="0.4"/>
          <!-- Rising exhaust smoke puffs -->
          <circle class="kz-float-up" cx="-42" cy="-38" r="6.5" fill="#CBD5E1" opacity="0.58"/>
          <circle class="kz-float-up" style="animation-delay:0.55s" cx="-54" cy="-52" r="9" fill="#94A3B8" opacity="0.42"/>
          <!-- Exhaust stack with brass collar -->
          <rect x="-45" y="-32" width="7" height="16" rx="3" fill="#2A3447"/>
          <rect x="-46" y="-28" width="9" height="3.5" rx="1.5" fill="#FFB800"/>
          <g class="kz-bob">
            <!-- Rear steering tail wheel assembly (iconic Mark I detail) -->
            <line x1="-54" y1="22" x2="-74" y2="26" stroke="#2A3447" stroke-width="5" stroke-linecap="round"/>
            <circle cx="-75" cy="28" r="9" fill="#1C2538"/>
            <circle cx="-75" cy="28" r="4.5" fill="#475569"/>
            <circle cx="-75" cy="28" r="2" fill="#CBD5E1"/>

            <!-- Side-mounted 6-pounder cannon barrel with recoil cylinder & brass band -->
            <rect x="26" y="-14" width="46" height="8.5" rx="4" fill="#2A3447"/>
            <rect x="26" y="-14" width="42" height="3" rx="1.5" fill="#64748B" opacity="0.7"/>
            <rect x="26" y="-6" width="22" height="4.5" rx="2" fill="#1C2538"/>
            <rect x="42" y="-15" width="6" height="10.5" rx="2" fill="#FFB800"/>
            <circle cx="72" cy="-9.5" r="4.5" fill="#1C2538"/>

            <!-- Upper Commander Cupola with Periscope Hood & Glow Slit -->
            <rect x="-24" y="-36" width="42" height="18" rx="7" fill="#4E7052"/>
            <rect x="-24" y="-36" width="20" height="7" rx="4" fill="#8EB88B" opacity="0.72"/>
            <rect x="2" y="-36" width="16" height="18" rx="5" fill="#233A2E" opacity="0.62"/>
            <rect x="-15" y="-30" width="16" height="4.5" rx="2.2" fill="#FFE066" opacity="0.9"/>
            <!-- Wooden unditching beam strapped to roof -->
            <rect x="-36" y="-28" width="16" height="6" rx="2" fill="#9C4E2B"/>
            <rect x="-32" y="-28" width="3" height="6" fill="#CBD5E1"/>
            <rect x="-25" y="-28" width="3" height="6" fill="#CBD5E1"/>

            <!-- Iconic 3-Tone Cel-Shaded Rhomboid Armored Hull -->
            <path d="M-58 12 L-43 -18 C-41 -22 -36 -24 -30 -24 L36 -22 C44 -22 50 -16 56 -4 L63 12 C65 20 58 28 48 28 L-46 28 C-56 28 -61 20 -58 12 Z" fill="#527356"/>
            <!-- Warm sunlit top-left armor bevel -->
            <path d="M-42 -18 C-40 -22 -36 -24 -30 -24 L34 -22 L28 -14 L-34 -14 L-48 8 L-56 8 Z" fill="#9AB895" opacity="0.75"/>
            <!-- Cool deep-pine/indigo lower hull shadow -->
            <path d="M-54 14 L60 14 C58 23 52 28 44 28 L-46 28 C-52 28 -56 22 -54 14 Z" fill="#233A2E" opacity="0.68"/>
            <!-- Armor plate seam lines & crisp rivets -->
            <line x1="-22" y1="-22" x2="-22" y2="14" stroke="#233A2E" stroke-width="2" opacity="0.5"/>
            <line x1="22" y1="-21" x2="22" y2="14" stroke="#233A2E" stroke-width="2" opacity="0.5"/>
            ${[-34, -14, 8, 28].map((rx) => `<circle cx="${rx}" cy="-17" r="1.6" fill="#CBD5E1" opacity="0.8"/>`).join('')}
            <!-- WWI geometric nose identification stripes -->
            <path d="M36 -21 L44 -20 L54 8 L46 8 Z" fill="#FFF7DC" opacity="0.92"/>
            <path d="M44 -20 L50 -18 L59 8 L54 8 Z" fill="#E63946" opacity="0.92"/>
            <!-- Side Sponson Gun Casemate (3-tone) -->
            <rect x="-16" y="-11" width="34" height="23" rx="7" fill="#3B5940"/>
            <rect x="-16" y="-11" width="14" height="8" rx="4" fill="#6F9471" opacity="0.65"/>
            <rect x="6" y="-11" width="12" height="23" rx="5" fill="#233A2E" opacity="0.55"/>
            <circle cx="1" cy="1" r="6.5" fill="#1C2538"/>
            <circle cx="1" cy="1" r="3" fill="#94A3B8"/>
            <circle cx="-11" cy="-6" r="1.5" fill="#CBD5E1"/>
            <circle cx="13" cy="-6" r="1.5" fill="#CBD5E1"/>
            <circle cx="-11" cy="7" r="1.5" fill="#CBD5E1"/>
            <circle cx="13" cy="7" r="1.5" fill="#CBD5E1"/>

            <!-- Wrap-Around Armored Caterpillar Track Loop -->
            <rect x="-66" y="14" width="132" height="24" rx="12" fill="#182236"/>
            <rect x="-60" y="18" width="120" height="16" rx="8" fill="#2E3C56"/>
            <path class="kz-dash" d="M-54 26 L54 26" stroke="#94A3B8" stroke-width="3.5" stroke-dasharray="6 8"/>
            <!-- Clean Circular Kurzgesagt Track Rollers -->
            ${[-46, -23, 0, 23, 46].map((rx) => `
              <circle cx="${rx}" cy="26" r="6.5" fill="#475569"/>
              <path d="M${rx - 5} ${24} A6 6 0 0 1 ${rx + 3} ${21}" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.75"/>
              <circle cx="${rx}" cy="26" r="2.6" fill="#CBD5E1"/>
            `).join('')}
          </g>
        </g>
        <!-- Kurzgesagt Bird Soldiers with Brodie helmets & rifles -->
        ${kzBird(74, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'soldier')}
        ${kzBird(270, 218, 0.84, '#FF6B2B', '#E63946', '#FFB800', true, 'soldier')}
      `;

    // #109 World War II & Naval Aviation — Flat-Geometric Kurzgesagt Aircraft Carrier & Pilot Birds
    case 109:
      return `
        ${kzGlow(uid, 170, 140, 98, '#00D4E6', 0.3)}
        ${kzCloud(84, 58, 0.9, '#B8EEFF', 0.22)}
        ${kzCloud(264, 72, 0.75, '#FFE066', 0.16)}
        ${seamlessGround(uid, '#0096C7', '#023E8A', 'ocean', id)}
        <!-- Launching Vintage Kurzgesagt WWII Propeller Fighter -->
        <g transform="translate(106, 106) rotate(-18)">
          <g class="kz-bob">
            <!-- Wingtip contrails -->
            <path d="M-66 7 Q-42 5 -22 6" stroke="#E0F7FF" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.55"/>
            <path d="M-54 11 Q-38 9 -24 9" stroke="#6BF0FF" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.45"/>
            <!-- 3-Tone Cel-Shaded Fuselage -->
            <path d="M-26 0 L18 -4 C24 -4 29 -1 29 2.5 C29 6 24 9 18 9 L-26 6 Z" fill="#3A86FF"/>
            <path d="M-24 0 L18 -4 L16 -1 L-24 2 Z" fill="#90E0EF" opacity="0.75"/>
            <path d="M-24 3.5 L25 3.5 C23 7.5 18 9 14 9 L-24 6 Z" fill="#1D4ED8" opacity="0.62"/>
            <!-- Swept Wing & Tail Fin with Star Roundel -->
            <path d="M-5 -4 L9 -17 L15 -15 L7 -3 Z" fill="#6BF0FF"/>
            <circle cx="6" cy="-10" r="2.2" fill="#FFF7DC"/>
            <path d="M-25 0 L-32 -11 L-23 -11 L-18 0 Z" fill="#FF4D79"/>
            <!-- Framed Glass Cockpit Canopy -->
            <ellipse cx="4" cy="-5" rx="7" ry="3.8" fill="#FFE066"/>
            <ellipse cx="2" cy="-6" rx="3.5" ry="1.6" fill="#FFF7DC" opacity="0.88"/>
            <!-- Engine Cowling & Spinning Propeller Disc -->
            <rect x="21" y="-3.5" width="7" height="12" rx="3" fill="#1E3A8A"/>
            <circle cx="29" cy="2.5" r="3" fill="#FF4D79"/>
            <ellipse cx="31" cy="2.5" rx="2.4" ry="12" fill="#FFFFFF" opacity="0.65"/>
            <line x1="31" y1="-9" x2="31" y2="14" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round"/>
          </g>
        </g>
        <!-- Flat-Geometric Kurzgesagt WWII Aircraft Carrier -->
        <g transform="translate(174, 198) rotate(1.2)">
          <!-- Ocean Wake & Bow Spray -->
          <ellipse cx="0" cy="40" rx="112" ry="8.5" fill="#023E8A" opacity="0.45"/>
          <path d="M-118 34 Q-96 24 -78 34" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.85"/>
          <path d="M-108 39 Q-86 33 -64 39" stroke="#B8EEFF" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.65"/>
          <g class="kz-bob">
            <!-- Multi-Deck Island Superstructure on Starboard Side (3-Tone Cel-Shaded) -->
            <rect x="26" y="-46" width="36" height="46" rx="6" fill="#475569"/>
            <rect x="26" y="-46" width="12" height="46" rx="5" fill="#94A3B8" opacity="0.55"/>
            <rect x="46" y="-46" width="16" height="46" rx="5" fill="#1E293B" opacity="0.65"/>
            <!-- Tiered Conning Bridge & Glazed Windows -->
            <rect x="22" y="-38" width="28" height="10" rx="3.5" fill="#64748B"/>
            <rect x="26" y="-35" width="18" height="5" rx="2.5" fill="#6BF0FF"/>
            <rect x="28" y="-34.5" width="8" height="2" rx="1" fill="#FFF7DC" opacity="0.85"/>
            <!-- Angled Smokestack Funnel with Warning Stripe & Smoke -->
            <rect x="36" y="-58" width="12" height="16" rx="3" fill="#334155"/>
            <rect x="36" y="-54" width="12" height="4.5" fill="#FFB800"/>
            <!-- Lattice Tripod Radar Mast & Spinning Dish -->
            <path d="M50 -46 L50 -68 M44 -46 L50 -62 M56 -46 L50 -62" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
            <g transform="translate(50, -68)">
              <g class="kz-spin-slow">
                <rect x="-12" y="-3" width="24" height="6" rx="3" fill="#00F5D4"/>
                <rect x="-10" y="-2" width="10" height="2" rx="1" fill="#FFF7DC" opacity="0.8"/>
                <circle cx="0" cy="0" r="3" fill="#FFFFFF"/>
              </g>
            </g>
            <!-- Anti-aircraft gun tub on island edge -->
            <rect x="60" y="-22" width="10" height="8" rx="3" fill="#334155"/>
            <line x1="66" y1="-22" x2="74" y2="-28" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>

            <!-- Two Parked Mini Carrier Fighters on Deck -->
            <g transform="translate(-52, -8)">
              <rect x="-13" y="-4" width="25" height="7" rx="3.5" fill="#FFB800"/>
              <rect x="-11" y="-4" width="12" height="2.5" rx="1" fill="#FFF7DC" opacity="0.7"/>
              <rect x="-4" y="-9" width="8" height="6" rx="2.5" fill="#6BF0FF"/>
              <path d="M-13 -3 L-18 -9 L-12 -9 L-9 -3 Z" fill="#FF4D79"/>
            </g>
            <g transform="translate(-10, -8)">
              <rect x="-12" y="-4" width="22" height="6.5" rx="3" fill="#00E07A"/>
              <rect x="-3" y="-8.5" width="7" height="5.5" rx="2" fill="#B8EEFF"/>
              <path d="M-12 -3 L-16 -8 L-11 -8 L-8 -3 Z" fill="#FFE066"/>
            </g>

            <!-- Wide Flat Flight Deck with Crisp Runway Markings & Arresting Wires -->
            <rect x="-108" y="-4" width="216" height="12" rx="6" fill="#334155"/>
            <rect x="-104" y="-4" width="208" height="4.5" rx="2.2" fill="#64748B"/>
            <path d="M-92 1 L76 1" stroke="#FFF7DC" stroke-width="2.2" stroke-dasharray="10 8" opacity="0.9"/>
            <line x1="-96" y1="-1" x2="-96" y2="5" stroke="#FFE066" stroke-width="3.5"/>
            <line x1="78" y1="-1" x2="78" y2="5" stroke="#FF4D79" stroke-width="2.5"/>
            <line x1="86" y1="-1" x2="86" y2="5" stroke="#FF4D79" stroke-width="2.5"/>

            <!-- Sculpted 3-Tone Naval Hull + Hangar Bay + Crimson Waterline -->
            <path d="M-98 8 L98 8 L84 36 C81 40 74 42 66 42 L-66 42 C-76 42 -88 36 -94 24 Z" fill="#2B4263"/>
            <path d="M-96 8 L-28 8 L-40 31 L-84 31 Z" fill="#4B6A94" opacity="0.5"/>
            <path d="M12 8 L98 8 L84 36 C81 40 74 42 66 42 L12 42 Z" fill="#15243D" opacity="0.6"/>
            <!-- Warm-lit Open Hangar Bay & Deck Elevator Recess -->
            <rect x="-24" y="13" width="28" height="13" rx="3" fill="#0F172A"/>
            <rect x="-21" y="15" width="22" height="9" rx="2" fill="#FFB800" opacity="0.65"/>
            <!-- Crimson Anti-Fouling Waterline Band -->
            <path d="M-86 31 L87 31 L84 36 C81 40 74 42 66 42 L-66 42 C-74 42 -82 38 -86 31 Z" fill="#E63946"/>
            <path d="M14 31 L87 31 L84 36 C81 40 74 42 66 42 L14 42 Z" fill="#9B1B30" opacity="0.55"/>
            <!-- Hull Portholes & Anchor Hawsepipe -->
            ${[-68, -54, -40, 24, 38, 52].map((px) => `<circle cx="${px}" cy="20" r="2.8" fill="#6BF0FF" opacity="0.85"/>`).join('')}
            <circle cx="-82" cy="18" r="3.5" fill="#15243D"/>
          </g>
        </g>
        <!-- Kurzgesagt Pilot Birds (aviator goggles & fluttering scarves!) -->
        ${kzBird(248, 126, 0.84, '#00D4E6', '#3A86FF', '#FFB800', true, 'pilot', 'flapping')}
        ${kzBird(72, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', false, 'pilot')}
      `;

    // #110 Fall of the Berlin Wall — Brandenburg Gate & Graffiti Wall Cracking into Rainbow Bricks
    case 110:
      return `
        ${kzGlow(uid, 170, 140, 98, '#FF4D79', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#334155', '#0F172A', 'city', id)}
        <!-- Warm celebratory floodlight beams behind Brandenburg Gate -->
        <path d="M126 186 L86 42 L134 42 Z" fill="#FFE066" opacity="0.1"/>
        <path d="M214 186 L206 42 L254 42 Z" fill="#00F5D4" opacity="0.1"/>
        <!-- Detailed 3-Tone Cel-Shaded Brandenburg Gate in Background -->
        <g transform="translate(170, 140)" opacity="0.95">
          <!-- Bronze Quadriga Chariot & Winged Victory Silhouette -->
          <rect x="-18" y="-44" width="36" height="6" rx="2" fill="#00B8A9"/>
          <circle cx="-11" cy="-48" r="4" fill="#00F5D4"/>
          <circle cx="-4" cy="-49" r="4" fill="#00F5D4"/>
          <circle cx="4" cy="-49" r="4" fill="#00F5D4"/>
          <circle cx="11" cy="-48" r="4" fill="#00F5D4"/>
          <path d="M-4 -50 L0 -60 L4 -50 Z" fill="#FFE066"/>
          <!-- Stepped Attic Pediment & Entablature -->
          <rect x="-34" y="-38" width="68" height="14" rx="4" fill="#E9B949"/>
          <rect x="-34" y="-38" width="34" height="5" rx="2.5" fill="#FFF7DC" opacity="0.65"/>
          <rect x="8" y="-38" width="26" height="14" rx="4" fill="#B57B24" opacity="0.5"/>
          <rect x="-62" y="-26" width="124" height="16" rx="4" fill="#E9C46A"/>
          <rect x="-62" y="-26" width="70" height="5.5" rx="2.5" fill="#FFF7DC" opacity="0.65"/>
          <rect x="20" y="-26" width="42" height="16" rx="4" fill="#B8833B" opacity="0.52"/>
          <!-- Triglyph frieze detail -->
          ${[-50, -34, -18, -2, 14, 30, 46].map((tx) => `<rect x="${tx}" y="-21" width="5" height="7" rx="1.5" fill="#9C6621" opacity="0.55"/>`).join('')}
          <!-- Six Fluted Doric Columns (3-tone) -->
          ${[-52, -32, -12, 8, 28, 48].map((cx) => `
            <rect x="${cx - 4.5}" y="-10" width="9" height="58" rx="3" fill="#D4A373"/>
            <rect x="${cx - 4.5}" y="-10" width="3.5" height="58" rx="2" fill="#FFF7DC" opacity="0.58"/>
            <rect x="${cx + 1}" y="-10" width="3.5" height="58" rx="2" fill="#8A5A32" opacity="0.55"/>
            <rect x="${cx - 6}" y="-11" width="12" height="4" rx="1.5" fill="#E9C46A"/>
          `).join('')}
        </g>
        <!-- Left & Right Painted Berlin Wall Sections Breaking Open in the Center -->
        <g transform="translate(170, 214)">
          <!-- Ground shadows -->
          <ellipse cx="-74" cy="26" rx="48" ry="5" fill="#050B18" opacity="0.45"/>
          <ellipse cx="74" cy="26" rx="48" ry="5" fill="#050B18" opacity="0.45"/>

          <!-- Left Concrete Wall Segment with Jagged Broken Edge & Rebar -->
          <path d="M-118 -24 L-34 -24 L-26 -10 L-36 4 L-28 24 L-118 24 Z" fill="#64748B"/>
          <path d="M-118 -24 L-34 -24 L-38 -12 L-118 -12 Z" fill="#94A3B8" opacity="0.65"/>
          <path d="M-118 12 L-32 12 L-28 24 L-118 24 Z" fill="#334155" opacity="0.62"/>
          <!-- Iconic Rounded Concrete Top Pipe Barrier -->
          <rect x="-120" y="-30" width="88" height="12" rx="6" fill="#94A3B8"/>
          <rect x="-120" y="-30" width="84" height="4.5" rx="2.5" fill="#E2E8F0" opacity="0.8"/>
          <!-- Exposed bent rebar rods -->
          <line x1="-30" y1="-12" x2="-18" y2="-15" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="-34" y1="6" x2="-22" y2="9" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Vibrant Street-Art Graffiti Mural (Left) -->
          <circle cx="-94" cy="-2" r="11" fill="#FF4D79"/>
          <circle cx="-97" cy="-5" r="4" fill="#FFD1DE" opacity="0.7"/>
          <circle cx="-68" cy="5" r="10" fill="#00F5D4"/>
          <rect x="-86" y="-13" width="28" height="6.5" rx="3" fill="#FFE066"/>
          <path d="M-110 12 L-96 2 L-82 14" stroke="#9B5CFF" stroke-width="4" stroke-linecap="round" fill="none"/>

          <!-- Right Concrete Wall Segment with Jagged Broken Edge & Rebar -->
          <path d="M34 -24 L118 -24 L118 24 L28 24 L38 6 L28 -8 Z" fill="#52627A"/>
          <path d="M34 -24 L118 -24 L118 -12 L34 -12 Z" fill="#8294AD" opacity="0.55"/>
          <path d="M32 12 L118 12 L118 24 L28 24 Z" fill="#1E293B" opacity="0.62"/>
          <rect x="32" y="-30" width="88" height="12" rx="6" fill="#94A3B8"/>
          <rect x="32" y="-30" width="84" height="4.5" rx="2.5" fill="#E2E8F0" opacity="0.75"/>
          <line x1="30" y1="-10" x2="18" y2="-13" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="34" y1="8" x2="22" y2="5" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Vibrant Street-Art Graffiti Mural (Right) -->
          <circle cx="62" cy="3" r="11" fill="#9B5CFF"/>
          <circle cx="59" cy="0" r="4" fill="#DDD6FE" opacity="0.7"/>
          <circle cx="92" cy="-5" r="10" fill="#FFB800"/>
          <rect x="52" y="-13" width="28" height="6.5" rx="3" fill="#00E07A"/>
          <circle cx="84" cy="12" r="5" fill="#FF4D79"/>

          <!-- Floating Colorful Breaking Bricks & Concrete Chunks from the Breach -->
          <g class="kz-bob">
            <rect x="-17" y="-28" width="18" height="10" rx="3" fill="#FF4D79" transform="rotate(-14 -8 -23)"/>
            <rect x="-15" y="-27" width="9" height="3.5" rx="1.5" fill="#FFD1DE" opacity="0.75" transform="rotate(-14 -8 -23)"/>
            <rect x="4" y="-14" width="16" height="9" rx="3" fill="#00F5D4" transform="rotate(18 12 -9)"/>
            <rect x="-12" y="4" width="16" height="9" rx="3" fill="#FFB800" transform="rotate(-8 -4 8)"/>
            <rect x="8" y="10" width="12" height="7" rx="2.5" fill="#94A3B8" transform="rotate(24 14 13)"/>
          </g>
        </g>
        ${kzBird(170, 198, 0.88, '#00F5D4', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(92, 174, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', false, 'none')}
        ${kzBird(248, 174, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #090 Discovery of Penicillin — Glowing Emerald Petri Dish with Antibiotic Halo
    case 90:
      return `
        ${kzGlow(uid, 170, 142, 98, '#7CFF6B', 0.36)}
        ${kzSparkles(id, '#7CFF6B', '#00F5D4')}
        ${seamlessGround(uid, '#0D5C54', '#082E38', 'cosmic', id)}
        <!-- Ground shadow under Petri dish -->
        <ellipse cx="170" cy="230" rx="68" ry="7" fill="#041820" opacity="0.45"/>
        <!-- Giant Laboratory Glass Petri Dish showing the famous clear inhibition zone! -->
        <g transform="translate(170, 146)">
          <g class="kz-bob">
            <!-- Outer glass dish rim with 3-tone refraction -->
            <circle cx="0" cy="0" r="76" fill="#3FA9C7"/>
            <path d="M-64 -42 A76 76 0 0 1 46 -60 L38 -50 A64 64 0 0 0 -54 -34 Z" fill="#FFF7DC" opacity="0.82"/>
            <path d="M46 -60 A76 76 0 0 1 -46 60 L-38 50 A64 64 0 0 0 38 -50 Z" fill="#0B3B59" opacity="0.58"/>
            <!-- Inner glass step & agar nutrient bed -->
            <circle cx="0" cy="0" r="66" fill="#0F2D4A"/>
            <circle cx="0" cy="0" r="60" fill="#17466E"/>
            <path d="M36 -48 A60 60 0 0 1 -36 48 A52 52 0 0 0 36 -48 Z" fill="#0A223B" opacity="0.52"/>

            <!-- Clear Glowing Antibiotic Inhibition Halo around Penicillium Mold -->
            <circle class="kz-pulse-soft" cx="-16" cy="-12" r="40" fill="#00F5D4" opacity="0.24"/>
            <circle cx="-16" cy="-12" r="34" fill="none" stroke="#6BF0FF" stroke-width="2" stroke-dasharray="5 5" opacity="0.65"/>

            <!-- Layered Penicillium notatum Mold Colony (3-tone velvety rings) -->
            <circle cx="-16" cy="-12" r="22" fill="#00C875"/>
            <circle cx="-16" cy="-12" r="17" fill="#7CFF6B"/>
            <circle cx="-18" cy="-14" r="11" fill="#D4FFD1"/>
            <circle cx="-20" cy="-16" r="6" fill="#FFF7DC"/>
            <!-- Tiny spore dots around mold fringe -->
            ${[[-36, -18], [-28, -32], [-2, -26], [-32, 4], [-6, 8]].map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="2.2" fill="#7CFF6B" opacity="0.85"/>`).join('')}

            <!-- Retreating Staphylococcus Bacterial Colonies at the Far Right Edge -->
            <g transform="translate(36, 18)">
              <circle cx="0" cy="0" r="6.5" fill="#FF4D79"/>
              <circle cx="7" cy="5" r="5" fill="#FF4D79"/>
              <circle cx="-4" cy="7" r="4.5" fill="#FF8C42"/>
              <circle cx="-2" cy="-2" r="2.2" fill="#FFD1DE" opacity="0.8"/>
            </g>
            <g transform="translate(18, 38)">
              <circle cx="0" cy="0" r="5.5" fill="#FF8C42"/>
              <circle cx="7" cy="-2" r="4.5" fill="#FF4D79"/>
              <circle cx="-2" cy="-1.5" r="2" fill="#FFF7DC" opacity="0.8"/>
            </g>
            <g transform="translate(42, -6)">
              <circle cx="0" cy="0" r="5.5" fill="#FF4D79"/>
              <circle cx="4" cy="-6" r="4" fill="#FFB800"/>
              <circle cx="-1.5" cy="-1.5" r="1.8" fill="#FFD1DE" opacity="0.8"/>
            </g>

            <!-- Bright Glass Lid Specular Highlight Crescent -->
            <path d="M-46 -32 A56 56 0 0 1 12 -54" stroke="#FFF7DC" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.78"/>
            <!-- Crisp Lab Paper Label Tape on Rim -->
            <g transform="translate(46, -54) rotate(36)">
              <rect x="-18" y="-7" width="36" height="14" rx="4" fill="#FFF7DC"/>
              <rect x="-12" y="-2" width="24" height="3.5" rx="1.5" fill="#0F2D4A" opacity="0.7"/>
            </g>
          </g>
        </g>
        ${kzBird(72, 218, 0.85, '#7CFF6B', '#00A878', '#FFB800', false, 'glasses')}
        ${kzBird(268, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #091 Hubble's Expanding Universe — Swirling Spiral Galaxies Drifting Apart on Cosmic Grid
    case 91:
      return `
        ${kzGlow(uid, 170, 134, 102, '#9B5CFF', 0.36)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#3A0CA3', '#12082E', 'cosmic', id)}
        <!-- Curved Expanding Spacetime Coordinate Grid -->
        <g stroke="#6BF0FF" stroke-width="1.4" opacity="0.22" fill="none">
          <path d="M24 96 Q170 68 316 96"/>
          <path d="M24 140 Q170 124 316 140"/>
          <path d="M24 184 Q170 176 316 184"/>
          <path d="M94 36 Q114 134 94 224"/>
          <path d="M170 30 L170 226"/>
          <path d="M246 36 Q226 134 246 224"/>
        </g>
        <!-- Expanding Spacetime Velocity Vectors with Arrowheads -->
        <path class="kz-dash" d="M170 134 L94 88 M170 134 L248 86 M170 134 L98 182 M170 134 L250 180" stroke="#00F5D4" stroke-width="3" stroke-dasharray="8 6" opacity="0.75"/>
        <!-- Central Milky Way & Receding Redshifted Spiral Galaxies -->
        ${[
          [170, 134, 1.08, '#6BF0FF', '#F15BB5', '#FFF7DC'],
          [92, 86, 0.72, '#FFB800', '#FF4D79', '#FFE066'],
          [250, 86, 0.72, '#FF8C42', '#FF3D68', '#FFE066'],
          [252, 180, 0.66, '#FF4D79', '#9B5CFF', '#FFD1DE'],
        ].map(([gx, gy, sc, cOuter, cInner, cCore]) => `
          <g transform="translate(${gx}, ${gy}) scale(${sc})">
            <g class="kz-spin-slow">
              <!-- Soft galactic halo -->
              <ellipse cx="0" cy="0" rx="40" ry="18" fill="${cInner}" opacity="0.18" transform="rotate(-24)"/>
              <!-- Layered spiral arms -->
              <ellipse cx="0" cy="0" rx="34" ry="14" fill="none" stroke="${cOuter}" stroke-width="5" stroke-dasharray="48 16" transform="rotate(-24)"/>
              <ellipse cx="0" cy="0" rx="23" ry="9.5" fill="none" stroke="${cInner}" stroke-width="4.5" stroke-dasharray="34 12" transform="rotate(-24)"/>
              <!-- Star-forming knots -->
              <circle cx="-24" cy="10" r="3" fill="${cCore}"/>
              <circle cx="24" cy="-10" r="3" fill="${cOuter}"/>
              <!-- Luminous 3-tone galactic bulge -->
              <circle cx="0" cy="0" r="10.5" fill="${cOuter}" opacity="0.5"/>
              <circle cx="0" cy="0" r="7.5" fill="${cCore}"/>
              <circle cx="-2" cy="-2" r="3.2" fill="#FFFFFF"/>
            </g>
          </g>
        `).join('')}
        <!-- Mini Doppler Redshift Spectral Bar on Cosmic Horizon -->
        <g transform="translate(226, 220)">
          <rect x="-46" y="-8" width="92" height="16" rx="8" fill="#12082E" opacity="0.88"/>
          <rect x="-40" y="-4" width="16" height="8" rx="3" fill="#3A86FF"/>
          <rect x="-24" y="-4" width="16" height="8" fill="#00F5D4"/>
          <rect x="-8" y="-4" width="16" height="8" fill="#FFE066"/>
          <rect x="8" y="-4" width="16" height="8" fill="#FF8C42"/>
          <rect x="24" y="-4" width="16" height="8" rx="3" fill="#FF3D68"/>
          <line x1="-10" y1="-4" x2="-10" y2="4" stroke="#0B0920" stroke-width="2"/>
          <line x1="16" y1="-4" x2="16" y2="4" stroke="#0B0920" stroke-width="2"/>
        </g>
        ${kzBird(80, 218, 0.85, '#9B5CFF', '#3A86FF', '#FFB800', false, 'astronaut')}
      `;

    // #092 Alan Turing & Birth of Computing — Infinite Binary Tape Machine & Read/Write Head
    case 92:
      return `
        ${kzGlow(uid, 170, 140, 96, '#00D4E6', 0.32)}
        ${kzSparkles(id, '#00F5D4', '#FFE066')}
        ${seamlessGround(uid, '#1C3564', '#0B1730', 'city', id)}
        <!-- Ground shadow -->
        <ellipse cx="170" cy="226" rx="96" ry="7" fill="#050B18" opacity="0.45"/>
        <!-- Heavy 3-Tone Electromechanical Tape-Drive Chassis & Spools -->
        <g transform="translate(170, 186)">
          <!-- Left & Right Tape Feed Spools -->
          <g transform="translate(-112, -26)">
            <g class="kz-spin-slow">
              <circle cx="0" cy="0" r="24" fill="#3B4E78"/>
              <circle cx="0" cy="0" r="18" fill="#182C54"/>
              <circle cx="0" cy="-10" r="4" fill="#00D4E6"/>
              <circle cx="0" cy="10" r="4" fill="#00D4E6"/>
              <circle cx="-10" cy="0" r="4" fill="#00D4E6"/>
              <circle cx="10" cy="0" r="4" fill="#00D4E6"/>
              <circle cx="0" cy="0" r="5" fill="#FFB800"/>
            </g>
          </g>
          <g transform="translate(112, -26)">
            <g class="kz-spin-slow">
              <circle cx="0" cy="0" r="24" fill="#3B4E78"/>
              <circle cx="0" cy="0" r="18" fill="#182C54"/>
              <circle cx="0" cy="-10" r="4" fill="#FFB800"/>
              <circle cx="0" cy="10" r="4" fill="#FFB800"/>
              <circle cx="-10" cy="0" r="4" fill="#FFB800"/>
              <circle cx="10" cy="0" r="4" fill="#FFB800"/>
              <circle cx="0" cy="0" r="5" fill="#00F5D4"/>
            </g>
          </g>
          <!-- Lower Console Base with Vacuum-Tube Indicator Lamps -->
          <rect x="-86" y="4" width="172" height="30" rx="10" fill="#2A4270"/>
          <rect x="-86" y="4" width="96" height="8" rx="4" fill="#5272AD" opacity="0.65"/>
          <rect x="20" y="4" width="66" height="30" rx="8" fill="#142342" opacity="0.62"/>
          ${[-60, -36, -12, 12, 36, 60].map((lx, li) => `
            <circle cx="${lx}" cy="19" r="5" fill="${li % 3 === 0 ? '#00F5D4' : li % 3 === 1 ? '#FFB800' : '#FF4D79'}"/>
            <circle cx="${lx - 1.5}" cy="17.5" r="1.8" fill="#FFF7DC"/>
          `).join('')}
        </g>

        <!-- Infinite Segmented Binary Tape Passing Through Brass Alignment Guides -->
        <rect x="34" y="138" width="272" height="46" rx="14" fill="#182C54"/>
        <rect x="34" y="138" width="272" height="6" rx="3" fill="#00D4E6" opacity="0.85"/>
        <rect x="34" y="178" width="272" height="6" rx="3" fill="#0B1730" opacity="0.75"/>
        ${[68, 118, 170, 222, 272].map((tx, i) => `
          <rect x="${tx - 21}" y="146" width="42" height="30" rx="8" fill="${i === 2 ? '#00F5D4' : '#0D1B36'}"/>
          ${i === 2 ? `<rect x="${tx - 19}" y="147" width="38" height="8" rx="4" fill="#FFF7DC" opacity="0.55"/>` : ''}
          <text x="${tx}" y="168" text-anchor="middle" fill="${i === 2 ? '#071021' : '#6BF0FF'}" font-size="20" font-weight="800" font-family="Fredoka,sans-serif">${i % 2 === 0 ? '1' : '0'}</text>
        `).join('')}

        <!-- Articulated Overhead Read/Write Scanner Head & Live Oscilloscope Screen -->
        <g transform="translate(170, 96)">
          <g class="kz-bob">
            <!-- Brass piston mount -->
            <rect x="-10" y="-36" width="20" height="18" rx="4" fill="#3B4E78"/>
            <rect x="-6" y="-36" width="5" height="18" rx="2" fill="#9BB3DE" opacity="0.75"/>
            <!-- 3-Tone Golden-Amber Armored Scanner Housing -->
            <rect x="-34" y="-20" width="68" height="42" rx="12" fill="#FFB800"/>
            <path d="M-34 -8 C-34 -15 -29 -20 -22 -20 L18 -20 L-34 8 Z" fill="#FFF7DC" opacity="0.65"/>
            <path d="M12 -20 L22 -20 C29 -20 34 -15 34 -8 L34 10 C34 17 29 22 22 22 L-22 22 C-29 22 -34 17 -34 10 L12 10 Z" fill="#B86B11" opacity="0.52"/>
            <!-- Mini Oscilloscope Logic Pulse Display -->
            <rect x="-24" y="-12" width="48" height="22" rx="6" fill="#0B1730"/>
            <path d="M-19 2 L-11 2 L-11 -6 L-2 -6 L-2 2 L6 2 L6 -6 L14 -6 L14 2 L19 2" stroke="#00F5D4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <!-- Optical Read/Write Prism Nozzle & Scan Beam -->
            <path d="M-12 22 L12 22 L0 39 Z" fill="#FF4D79"/>
            <path d="M-12 22 L0 22 L0 39 Z" fill="#FF85A1" opacity="0.65"/>
            <path class="kz-pulse-soft" d="M-4 39 L4 39 L14 48 L-14 48 Z" fill="#00F5D4" opacity="0.45"/>
          </g>
        </g>
        ${kzBird(80, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #094 Invention of the Transistor — Giant Glowing 3-Leg Semiconductor Switch & Electron Flow
    case 94:
      return `
        ${kzGlow(uid, 170, 134, 98, '#00F5D4', 0.34)}
        ${kzSparkles(id, '#00F5D4', '#FFB800')}
        ${seamlessGround(uid, '#182C54', '#0A152C', 'cosmic', id)}
        <!-- Three 3-Tone Metallic Transistor Leads (Emitter, Base, Collector) with Ceramic Collars & Electron Flow -->
        ${[
          [134, '#9BB3DE', '#D8E6FF', '#475E8C', '#00F5D4'],
          [170, '#FFB800', '#FFF7DC', '#9C5B10', '#FFE066'],
          [206, '#9BB3DE', '#D8E6FF', '#475E8C', '#FF4D79'],
        ].map(([px, cMid, cHi, cSh, cPulse]) => `
          <rect x="${px - 6}" y="172" width="12" height="70" rx="5" fill="${cMid}"/>
          <rect x="${px - 6}" y="172" width="4.5" height="70" rx="2.5" fill="${cHi}" opacity="0.8"/>
          <rect x="${px + 1.5}" y="172" width="4.5" height="70" rx="2.5" fill="${cSh}" opacity="0.6"/>
          <!-- Ceramic insulator collar -->
          <rect x="${px - 9}" y="172" width="18" height="10" rx="4" fill="#2A467D"/>
          <!-- Flowing electron pulse -->
          <line class="kz-dash" x1="${px}" y1="234" x2="${px}" y2="180" stroke="${cPulse}" stroke-width="3" stroke-dasharray="6 10"/>
        `).join('')}

        <!-- Iconic Cutaway TO-Can Domed Transistor Housing (3-Tone Cel-Shaded) -->
        <g transform="translate(170, 134)">
          <!-- Bolted base flange -->
          <rect x="-64" y="28" width="128" height="14" rx="7" fill="#3B5482"/>
          <rect x="-64" y="28" width="76" height="5" rx="3" fill="#9BB3DE" opacity="0.72"/>
          <rect x="18" y="28" width="46" height="14" rx="6" fill="#142342" opacity="0.6"/>
          ${[-52, -30, 30, 52].map((rx) => `<circle cx="${rx}" cy="35" r="2.2" fill="#FFF7DC" opacity="0.85"/>`).join('')}

          <!-- Main domed metallic cap -->
          <path d="M-56 30 L-56 -14 C-56 -56 56 -56 56 -14 L56 30 Z" fill="#253E6E"/>
          <!-- Warm sunlit left dome highlight -->
          <path d="M-52 28 L-52 -14 C-52 -46 -12 -52 0 -52 C-24 -46 -34 -28 -34 -10 L-34 28 Z" fill="#6B8EC9" opacity="0.7"/>
          <path d="M-44 -12 C-44 -34 -24 -44 -10 -46" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.8"/>
          <!-- Deep indigo right terminator shadow -->
          <path d="M12 -50 C38 -46 56 -32 56 -14 L56 30 L22 30 L22 -14 C22 -30 18 -42 12 -50 Z" fill="#0F1C38" opacity="0.68"/>

          <!-- Cutaway Sapphire Silicon Window revealing N-P-N Crystal Sandwich -->
          <circle cx="0" cy="-2" r="34" fill="#09152B"/>
          <circle cx="0" cy="-2" r="30" fill="#10294F"/>
          <!-- Glowing N-P-N semiconductor wafer layers -->
          <rect x="-20" y="6" width="40" height="8" rx="3" fill="#3A86FF"/>
          <rect x="-18" y="-4" width="36" height="8" rx="3" fill="#00F5D4"/>
          <rect x="-14" y="-14" width="28" height="8" rx="3" fill="#FF4D79"/>
          <!-- Micro gold bond wires -->
          <path d="M-24 14 Q-16 -2 -8 -10 M24 14 Q16 -2 8 -10" stroke="#FFE066" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <!-- Pulsing Quantum Junction Core -->
          <circle class="kz-pulse-soft" cx="0" cy="-2" r="18" fill="#00F5D4" opacity="0.35"/>
          <circle cx="0" cy="-2" r="7.5" fill="#FFF7DC"/>
          <!-- Glass window specular arc -->
          <path d="M-22 -16 A26 26 0 0 1 6 -27" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.82"/>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #096 Sputnik Opens the Space Age — Iconic Silver Orbital Sphere with 4 Swept Radio Antennas
    case 96:
      return `
        ${kzGlow(uid, 170, 126, 98, '#6BF0FF', 0.36)}
        ${kzSparkles(id, '#FFFFFF', '#6BF0FF')}
        ${seamlessGround(uid, '#1B3A75', '#0B1730', 'cosmic', id)}
        <!-- Lush Multi-Layered Earth Horizon Curve & Atmospheric Limb -->
        <path d="M18 248 Q170 192 322 248 Z" fill="#1D63DC"/>
        <path d="M90 232 Q170 206 240 232 Q200 242 130 242 Z" fill="#00C875" opacity="0.72"/>
        <path d="M58 236 Q102 222 146 230" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.5"/>
        <path d="M196 226 Q234 220 272 232" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.45"/>
        <path d="M18 248 Q170 192 322 248" fill="none" stroke="#6BF0FF" stroke-width="5" opacity="0.9"/>

        <!-- Pulsing "BEEP... BEEP..." Radio Telemetry Arcs -->
        <g transform="translate(170, 120) rotate(-22)">
          <path class="kz-pulse-soft" d="M-46 -22 A52 52 0 0 0 -46 22" stroke="#00F5D4" stroke-width="3.5" stroke-linecap="round" fill="none"/>
          <path class="kz-pulse-soft" style="animation-delay:0.45s" d="M-62 -32 A70 70 0 0 0 -62 32" stroke="#FFE066" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        </g>

        <!-- Iconic Gleaming Sputnik 1 Satellite -->
        <g transform="translate(170, 120) rotate(-22)">
          <g class="kz-bob">
            <!-- Four Swept Tapered Whip Antennas with Knuckle Mounts -->
            <line x1="22" y1="-18" x2="102" y2="-48" stroke="#E2EEFF" stroke-width="4" stroke-linecap="round"/>
            <line x1="24" y1="-5" x2="112" y2="-13" stroke="#D8E6FF" stroke-width="4" stroke-linecap="round"/>
            <line x1="24" y1="8" x2="110" y2="21" stroke="#B8CEEE" stroke-width="4" stroke-linecap="round"/>
            <line x1="20" y1="19" x2="98" y2="54" stroke="#9BB3DE" stroke-width="4" stroke-linecap="round"/>
            <!-- Antenna tip beacons -->
            <circle cx="102" cy="-48" r="2.8" fill="#00F5D4"/>
            <circle cx="112" cy="-13" r="2.8" fill="#FFE066"/>
            <circle cx="110" cy="21" r="2.8" fill="#00F5D4"/>
            <circle cx="98" cy="54" r="2.8" fill="#FFE066"/>
            <!-- Articulated brass/steel mounting knuckles -->
            <circle cx="26" cy="-16" r="5" fill="#4B648F"/>
            <circle cx="28" cy="-4" r="5" fill="#4B648F"/>
            <circle cx="28" cy="8" r="5" fill="#3B4E78"/>
            <circle cx="24" cy="18" r="5" fill="#3B4E78"/>

            <!-- Polished Aluminum Sphere (3-Tone Metallic Cel Shading) -->
            <circle cx="0" cy="0" r="36" fill="#D8E6FF"/>
            <!-- Warm sunlit top-left crescent -->
            <path d="M-28 -22 A36 36 0 0 1 18 -31 A28 28 0 0 0 -26 -4 Z" fill="#FFF7DC" opacity="0.88"/>
            <!-- Cool deep slate-indigo right/bottom terminator shadow -->
            <path d="M4 -35 A36 36 0 0 1 4 35 A20 35 0 0 0 4 -35 Z" fill="#5E78A8" opacity="0.82"/>
            <path d="M16 -32 A36 36 0 0 1 16 32 A12 32 0 0 0 16 -32 Z" fill="#2A3F6B" opacity="0.55"/>
            <!-- Equatorial Bolted Flange Seam & Rivets -->
            <ellipse cx="4" cy="0" rx="8" ry="36" fill="none" stroke="#475E8C" stroke-width="3.5"/>
            ${[-24, -12, 0, 12, 24].map((ry) => `<circle cx="9" cy="${ry}" r="1.8" fill="#FFF7DC" opacity="0.9"/>`).join('')}
            <!-- Bright Polished Specular Glint -->
            <ellipse cx="-14" cy="-14" rx="9" ry="6" fill="#FFFFFF" opacity="0.88" transform="rotate(-32 -14 -14)"/>
            <circle cx="-21" cy="-3" r="2.5" fill="#FFFFFF" opacity="0.8"/>
          </g>
        </g>
        ${kzBird(80, 214, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'astronaut')}
      `;

    // #097 Invention of the Laser — Ruby Crystal Emitter Firing a Razor-Bright Neon Beam
    case 97:
      return `
        ${kzGlow(uid, 170, 140, 98, '#FF3D68', 0.36)}
        ${kzSparkles(id, '#FF85A1', '#00F5D4')}
        ${seamlessGround(uid, '#2D1633', '#120A1E', 'cosmic', id)}
        <!-- Optical Breadboard Bench & Mounting Posts -->
        <rect x="34" y="196" width="272" height="14" rx="5" fill="#25365C"/>
        <rect x="34" y="196" width="160" height="4.5" rx="2.5" fill="#526D9E" opacity="0.72"/>
        ${[56, 86, 116, 212, 242, 272].map((bx) => `<circle cx="${bx}" cy="203" r="2" fill="#0B1730"/>`).join('')}
        <!-- Emitter mounting pedestal & braided power cable -->
        <rect x="66" y="176" width="24" height="22" rx="4" fill="#3B4E78"/>
        <path d="M44 160 C24 160 22 192 44 196" stroke="#FFB800" stroke-width="5" stroke-dasharray="4 4" fill="none" stroke-linecap="round"/>

        <!-- Cutaway 1960 Ruby Laser Emitter Housing (3-Tone Cel Shading) -->
        <g transform="translate(78, 154)">
          <rect x="-38" y="-22" width="76" height="44" rx="12" fill="#3B4E78"/>
          <path d="M-38 -10 C-38 -17 -33 -22 -26 -22 L24 -22 L-38 4 Z" fill="#6B85BA" opacity="0.65"/>
          <path d="M14 -22 L26 -22 C33 -22 38 -17 38 -10 L38 10 C38 17 33 22 26 22 L-26 22 C-33 22 -38 17 -38 10 L14 10 Z" fill="#182747" opacity="0.65"/>
          <!-- Cooling fins on top -->
          ${[-24, -14, -4, 6, 16].map((fx) => `<rect x="${fx}" y="-28" width="5" height="8" rx="2" fill="#9BB3DE"/>`).join('')}
          <!-- Recessed Chamber with Faceted Glowing Ruby Crystal Rod & Helical Flashlamp -->
          <rect x="-26" y="-12" width="52" height="24" rx="7" fill="#120A1E"/>
          <rect x="-22" y="-7" width="44" height="14" rx="5" fill="#FF3D68"/>
          <rect x="-22" y="-7" width="44" height="5" rx="3" fill="#FF9EB5" opacity="0.75"/>
          <!-- Helical Xenon Flashlamp Coils -->
          ${[-14, -4, 6, 16].map((cx) => `<line x1="${cx - 3}" y1="-10" x2="${cx + 3}" y2="10" stroke="#FFF7DC" stroke-width="2.6" stroke-linecap="round"/>`).join('')}
          <!-- Front Brass/Cyan Aperture Nozzle -->
          <rect x="34" y="-12" width="10" height="24" rx="4" fill="#6BF0FF"/>
          <rect x="34" y="-12" width="10" height="8" rx="3" fill="#FFF7DC" opacity="0.7"/>
        </g>

        <!-- Multi-Layered Coherent Ruby-to-Cyan Laser Beam -->
        <line x1="122" y1="154" x2="232" y2="154" stroke="#FF3D68" stroke-width="14" opacity="0.32"/>
        <line x1="122" y1="154" x2="232" y2="154" stroke="#FF3D68" stroke-width="7" opacity="0.78"/>
        <line x1="122" y1="154" x2="232" y2="154" stroke="#FFF7DC" stroke-width="3"/>
        <line x1="232" y1="154" x2="294" y2="78" stroke="#00F5D4" stroke-width="14" opacity="0.32"/>
        <line x1="232" y1="154" x2="294" y2="78" stroke="#00F5D4" stroke-width="7" opacity="0.78"/>
        <line x1="232" y1="154" x2="294" y2="78" stroke="#FFFFFF" stroke-width="3"/>

        <!-- Precision Gimbal-Mounted Dichroic Optical Mirror & Impact Flare -->
        <rect x="226" y="166" width="12" height="32" rx="4" fill="#3B4E78"/>
        <circle cx="232" cy="176" r="5" fill="#FFB800"/>
        <g transform="translate(232, 154) rotate(34)">
          <rect x="-8" y="-26" width="16" height="52" rx="6" fill="#3B4E78"/>
          <rect x="-8" y="-26" width="8" height="52" rx="4" fill="#B8EEFF"/>
          <rect x="-8" y="-24" width="3.5" height="44" rx="2" fill="#FFF7DC" opacity="0.9"/>
        </g>
        <circle class="kz-pulse-soft" cx="232" cy="154" r="12" fill="#FFF7DC" opacity="0.65"/>
        <circle cx="232" cy="154" r="5.5" fill="#FFFFFF"/>
        ${kzBird(156, 218, 0.85, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
      `;

    // #098 The Green Revolution — Abundant Golden Harvest Silos, Modern Tractor & Lush Sunrise
    case 98:
      return `
        ${kzGlow(uid, 252, 74, 72, '#FFB800', 0.36)}
        <circle cx="252" cy="74" r="28" fill="#FFB800"/>
        <circle cx="244" cy="66" r="10" fill="#FFF7DC" opacity="0.55"/>
        ${seamlessGround(uid, '#7CFF6B', '#0B6E4F', 'hills', id)}
        <!-- Twin Corrugated Steel Grain Silos with Grain Auger Pipe -->
        <g transform="translate(96, 184)">
          <!-- Secondary smaller silo behind -->
          <rect x="18" y="-22" width="38" height="72" rx="8" fill="#9BB3DE"/>
          <path d="M18 -18 Q37 -44 56 -18 Z" fill="#00A878"/>
          <!-- Main 3-tone cylindrical corrugated grain silo -->
          <rect x="-28" y="-48" width="56" height="98" rx="10" fill="#D8E6FF"/>
          <rect x="-28" y="-48" width="18" height="98" rx="8" fill="#FFF7DC" opacity="0.65"/>
          <rect x="8" y="-48" width="20" height="98" rx="8" fill="#7E97C2" opacity="0.58"/>
          <!-- Corrugated steel panel seams -->
          ${[-30, -14, 2, 18, 34].map((sy) => `<line x1="-26" y1="${sy}" x2="26" y2="${sy}" stroke="#7E97C2" stroke-width="2" opacity="0.65"/>`).join('')}
          <!-- Conical Emerald Dome Roof (3-tone) -->
          <path d="M-30 -44 Q0 -84 30 -44 Z" fill="#00E07A"/>
          <path d="M-30 -44 Q-10 -74 0 -64 L-6 -44 Z" fill="#A8FF9E" opacity="0.72"/>
          <path d="M0 -64 Q16 -70 30 -44 L4 -44 Z" fill="#0B7A4B" opacity="0.52"/>
          <circle cx="0" cy="-65" r="4" fill="#FFE066"/>
          <!-- Exterior safety ladder -->
          <line x1="-20" y1="-42" x2="-20" y2="46" stroke="#3B4E78" stroke-width="2.2"/>
          <line x1="-14" y1="-42" x2="-14" y2="46" stroke="#3B4E78" stroke-width="2.2"/>
          ${[-32, -20, -8, 4, 16, 28, 40].map((ly) => `<line x1="-20" y1="${ly}" x2="-14" y2="${ly}" stroke="#3B4E78" stroke-width="1.8"/>`).join('')}
          <!-- Angled Grain Auger Conveyor Pipe -->
          <line x1="22" y1="-50" x2="54" y2="10" stroke="#FFB800" stroke-width="6" stroke-linecap="round"/>
          <line x1="22" y1="-50" x2="54" y2="10" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
        </g>

        <!-- Detailed 3-Tone Kurzgesagt Modern Harvest Tractor -->
        <g transform="translate(194, 204)">
          <ellipse cx="2" cy="30" rx="52" ry="6.5" fill="#063D2D" opacity="0.45"/>
          <!-- Vertical chrome exhaust stack & puff -->
          <rect x="16" y="-44" width="6" height="22" rx="3" fill="#CBD5E1"/>
          <circle class="kz-float-up" cx="19" cy="-52" r="5" fill="#FFF7DC" opacity="0.65"/>
          <g class="kz-bob">
            <!-- Panoramic Glass Cab with 3-Tone Roof -->
            <rect x="-34" y="-52" width="38" height="30" rx="8" fill="#00A878"/>
            <rect x="-29" y="-47" width="28" height="20" rx="5" fill="#B8EEFF"/>
            <path d="M-27 -45 L-11 -45 L-23 -31 L-27 -31 Z" fill="#FFF7DC" opacity="0.8"/>
            <!-- Cab roof overhang -->
            <rect x="-38" y="-56" width="46" height="8" rx="4" fill="#00E07A"/>
            <rect x="-38" y="-56" width="26" height="3.5" rx="2" fill="#A8FF9E" opacity="0.8"/>
            <!-- Sculpted 3-Tone Emerald Engine Hood -->
            <rect x="-38" y="-26" width="72" height="34" rx="10" fill="#00E07A"/>
            <rect x="-38" y="-26" width="72" height="10" rx="6" fill="#7CFF6B" opacity="0.75"/>
            <path d="M-38 -2 L34 -2 L34 2 C34 6 30 8 24 8 L-28 8 C-34 8 -38 4 -38 -2 Z" fill="#0B7A4B" opacity="0.58"/>
            <!-- Yellow racing stripe, radiator louvers & warm headlight -->
            <rect x="-6" y="-16" width="38" height="5" rx="2.5" fill="#FFE066"/>
            <rect x="6" y="-8" width="18" height="3" rx="1.5" fill="#0B5C4E"/>
            <rect x="6" y="-3" width="18" height="3" rx="1.5" fill="#0B5C4E"/>
            <circle cx="34" cy="-14" r="5" fill="#FFF7DC"/>
            <circle cx="34" cy="-14" r="2.8" fill="#FFB800"/>
            <!-- Heavy Rear & Front Deep-Tread Tractor Wheels -->
            <g transform="translate(-20, 12)">
              <circle cx="0" cy="0" r="20" fill="#182C54"/>
              <circle cx="0" cy="0" r="19" fill="none" stroke="#0B1730" stroke-width="5" stroke-dasharray="6 5"/>
              <circle cx="0" cy="0" r="11" fill="#FFB800"/>
              <circle cx="-3" cy="-3" r="4" fill="#FFF7DC" opacity="0.75"/>
              <circle cx="0" cy="0" r="4.5" fill="#182C54"/>
            </g>
            <g transform="translate(24, 18)">
              <circle cx="0" cy="0" r="13" fill="#182C54"/>
              <circle cx="0" cy="0" r="12" fill="none" stroke="#0B1730" stroke-width="4" stroke-dasharray="5 4"/>
              <circle cx="0" cy="0" r="7" fill="#FFE066"/>
              <circle cx="0" cy="0" r="3" fill="#182C54"/>
            </g>
          </g>
        </g>
        <!-- Abundant Golden Wheat Sheaves in Foreground -->
        ${[42, 52, 62, 146, 154].map((wx) => `
          <line x1="${wx}" y1="242" x2="${wx + 3}" y2="216" stroke="#FFE066" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="${wx + 1}" cy="220" rx="2.8" ry="5" fill="#FFB800" transform="rotate(-18 ${wx + 1} 220)"/>
          <ellipse cx="${wx + 5}" cy="218" rx="2.8" ry="5" fill="#FFE066" transform="rotate(18 ${wx + 5} 218)"/>
        `).join('')}
        ${kzBird(276, 218, 0.84, '#00E07A', '#00A878', '#FFB800', true, 'none')}
      `;

    // #100 ARPANET & Birth of the Internet — 4 Glowing University IMP Mainframe Nodes & Packet Streams
    case 100:
      return `
        ${kzGlow(uid, 170, 140, 98, '#00F5D4', 0.34)}
        ${kzSparkles(id, '#00F5D4', '#3A86FF')}
        ${seamlessGround(uid, '#1B3A75', '#0B1730', 'cosmic', id)}
        <!-- Glowing Packet-Switched Network Conduits -->
        <g stroke="#3A86FF" stroke-width="7" opacity="0.25" stroke-linecap="round">
          <line x1="82" y1="130" x2="170" y2="76"/>
          <line x1="170" y1="76" x2="258" y2="130"/>
          <line x1="82" y1="130" x2="170" y2="186"/>
          <line x1="258" y1="130" x2="170" y2="186"/>
          <line x1="82" y1="130" x2="258" y2="130"/>
        </g>
        <g stroke="#00F5D4" stroke-width="3.5" stroke-dasharray="9 7" class="kz-dash" stroke-linecap="round">
          <line x1="82" y1="130" x2="170" y2="76"/>
          <line x1="170" y1="76" x2="258" y2="130"/>
          <line x1="82" y1="130" x2="170" y2="186"/>
          <line x1="258" y1="130" x2="170" y2="186"/>
          <line x1="82" y1="130" x2="258" y2="130"/>
        </g>
        <!-- Central Glowing Packet-Switching Hub Node -->
        <circle class="kz-pulse-soft" cx="170" cy="130" r="14" fill="#00F5D4" opacity="0.28"/>
        <circle cx="170" cy="130" r="6" fill="#FFF7DC"/>

        <!-- 4 Iconic 1969 ARPANET IMP Mainframe Cabinets (UCLA, SRI, UCSB, UTAH) -->
        ${[
          [82, 130, '#FF4D79', '#FFD1DE', 'UCLA'],
          [170, 76, '#FFB800', '#FFF7DC', 'SRI'],
          [258, 130, '#00F5D4', '#C4FAFF', 'UCSB'],
          [170, 186, '#9B5CFF', '#DDD6FE', 'UTAH'],
        ].map(([nx, ny, col, hi, label]) => `
          <g transform="translate(${nx}, ${ny})">
            <!-- 3-Tone Mainframe IMP Rack Cabinet -->
            <rect x="-24" y="-22" width="48" height="44" rx="9" fill="#1C3564"/>
            <path d="M-24 -13 C-24 -18 -20 -22 -15 -22 L12 -22 L-24 6 Z" fill="#3A5B99" opacity="0.65"/>
            <path d="M8 -22 L15 -22 C20 -22 24 -18 24 -13 L24 13 C24 18 20 22 15 22 L-15 22 C-20 22 -24 18 -24 13 L8 13 Z" fill="#0C1933" opacity="0.62"/>
            <!-- Colored top header bar -->
            <rect x="-24" y="-22" width="48" height="8" rx="4" fill="${col}"/>
            <rect x="-24" y="-22" width="26" height="3.5" rx="2" fill="${hi}" opacity="0.72"/>
            <!-- Twin miniature magnetic tape reels -->
            <circle cx="-9" cy="-3" r="6.5" fill="#0B1730"/>
            <circle cx="-9" cy="-3" r="3" fill="${col}"/>
            <circle cx="9" cy="-3" r="6.5" fill="#0B1730"/>
            <circle cx="9" cy="-3" r="3" fill="${hi}"/>
            <!-- Blinking status LEDs & node label -->
            <circle cx="-12" cy="9" r="2.2" fill="#00E07A"/>
            <circle cx="-5" cy="9" r="2.2" fill="#FFE066"/>
            <rect x="2" y="7" width="14" height="4" rx="2" fill="${col}" opacity="0.8"/>
            <text x="0" y="19" text-anchor="middle" fill="#FFF7DC" font-size="7.5" font-weight="800" font-family="Fredoka,sans-serif">${label}</text>
          </g>
        `).join('')}
        ${kzBird(80, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #101 Personal Computers & Voyager Probes — Iconic Voyager Dish Spacecraft & Golden Record
    case 101:
      return `
        ${kzGlow(uid, 170, 134, 98, '#FFB800', 0.34)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#1B3A75', '#0B1730', 'cosmic', id)}
        <!-- Iconic Voyager Deep-Space Probe -->
        <g transform="translate(170, 136) rotate(-14)">
          <g class="kz-bob">
            <!-- Left RTG Nuclear Power Boom (Triple Cylinders with Cooling Fins) -->
            <line x1="-22" y1="14" x2="-98" y2="40" stroke="#9BB3DE" stroke-width="5.5" stroke-linecap="round"/>
            <g transform="translate(-70, 30) rotate(-19)">
              <rect x="-24" y="-6" width="48" height="12" rx="4" fill="#25365C"/>
              <rect x="-24" y="-6" width="48" height="4" rx="2" fill="#647AA3" opacity="0.7"/>
              ${[-16, -8, 0, 8, 16].map((fx) => `<rect x="${fx}" y="-8" width="3" height="16" rx="1" fill="#FFB800"/>`).join('')}
            </g>

            <!-- Right Lattice Magnetometer Truss Boom -->
            <path d="M22 14 L104 44 M24 22 L102 48" stroke="#9BB3DE" stroke-width="2.4" stroke-linecap="round"/>
            ${[36, 52, 68, 84].map((bx, bi) => `<line x1="${bx}" y1="${19 + bi * 6}" x2="${bx + 6}" y2="${26 + bi * 6}" stroke="#6BF0FF" stroke-width="1.8"/>`).join('')}
            <circle cx="104" cy="46" r="4.5" fill="#00F5D4"/>

            <!-- Science Scan Platform & Camera Optics on Left Shoulder -->
            <line x1="-24" y1="4" x2="-58" y2="-4" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
            <rect x="-70" y="-14" width="18" height="16" rx="4" fill="#3B4E78"/>
            <circle cx="-68" cy="-6" r="4.5" fill="#6BF0FF"/>
            <circle cx="-69" cy="-7" r="1.8" fill="#FFF7DC"/>

            <!-- Giant 3.7m Parabolic High-Gain Antenna Dish (3-Tone Cel-Shaded) -->
            <ellipse cx="0" cy="-14" rx="60" ry="23" fill="#D8E6FF"/>
            <ellipse cx="0" cy="-16" rx="58" ry="21" fill="#F4F8FF"/>
            <!-- Sunlit top-left dish highlight & concave inner shadow -->
            <path d="M-54 -18 A56 20 0 0 1 12 -36 A46 18 0 0 0 -46 -12 Z" fill="#FFF7DC" opacity="0.85"/>
            <ellipse cx="2" cy="-11" rx="44" ry="14" fill="#C4D7F5"/>
            <path d="M12 -24 A44 14 0 0 1 -22 2 A38 12 0 0 0 12 -24 Z" fill="#8AA4D1" opacity="0.55"/>
            <!-- Radial structural ribs & tripod feed-horn struts -->
            <line x1="-30" y1="-10" x2="0" y2="-34" stroke="#647AA3" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="30" y1="-10" x2="0" y2="-34" stroke="#475E8C" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="0" y1="2" x2="0" y2="-34" stroke="#9BB3DE" stroke-width="2.6" stroke-linecap="round"/>
            <!-- Sub-reflector cap -->
            <ellipse cx="0" cy="-34" rx="11" ry="6" fill="#3A86FF"/>
            <ellipse cx="-3" cy="-36" rx="5" ry="2.2" fill="#B8EEFF"/>

            <!-- Decagonal Spacecraft Bus Wrapped in Gold & Slate Thermal Blankets -->
            <path d="M-28 8 L28 8 L22 42 L-22 42 Z" fill="#2A4270"/>
            <path d="M-28 8 L-6 8 L-8 42 L-22 42 Z" fill="#4E6EA8" opacity="0.65"/>
            <path d="M6 8 L28 8 L22 42 L6 42 Z" fill="#142342" opacity="0.62"/>
            <!-- Iconic Gleaming Golden Record Mounted on Spacecraft Side -->
            <circle cx="0" cy="25" r="14" fill="#FFB800"/>
            <path d="M-11 -6 A14 14 0 0 1 6 -12" transform="translate(0, 25)" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.9"/>
            <circle cx="0" cy="25" r="10.5" fill="none" stroke="#FFE066" stroke-width="1.5" opacity="0.85"/>
            <circle cx="0" cy="25" r="7" fill="none" stroke="#B86B11" stroke-width="1.2" opacity="0.7"/>
            <circle cx="0" cy="25" r="3.8" fill="#0B1730"/>
            <circle cx="-1" cy="24" r="1.2" fill="#FFF7DC"/>
          </g>
        </g>
        ${kzBird(82, 216, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'astronaut')}
      `;

    // #102 Invention of the World Wide Web — Glowing Browser Window, Hyperlinks & Connected Earth
    case 102:
      return `
        ${kzGlow(uid, 170, 140, 98, '#3A86FF', 0.34)}
        ${kzSparkles(id, '#00F5D4', '#FFE066')}
        ${seamlessGround(uid, '#1B3A75', '#0A152C', 'city', id)}
        <!-- Orbiting Hyperlink Data Nodes Behind Browser -->
        <path class="kz-dash" d="M44 126 Q86 82 124 106 M296 126 Q254 82 216 106" stroke="#00F5D4" stroke-width="3" stroke-dasharray="6 6" fill="none" opacity="0.7"/>
        <circle cx="44" cy="126" r="7" fill="#FF4D79"/>
        <circle cx="296" cy="126" r="7" fill="#FFB800"/>

        <!-- Retro-Futuristic Floating WWW Browser Window (3-Tone Cel-Shaded) -->
        <g transform="translate(170, 140)">
          <g class="kz-bob">
            <!-- Soft drop shadow -->
            <rect x="-78" y="-50" width="164" height="114" rx="16" fill="#071021" opacity="0.48"/>
            <!-- Outer glassmorphic chassis -->
            <rect x="-82" y="-56" width="164" height="114" rx="16" fill="#182C54"/>
            <rect x="-82" y="-56" width="164" height="114" rx="16" fill="none" stroke="#00F5D4" stroke-width="4"/>
            <!-- Title Bar with Glossy Window Controls & URL Bar -->
            <path d="M-82 -40 C-82 -49 -75 -56 -66 -56 L66 -56 C75 -56 82 -49 82 -40 L82 -30 L-82 -30 Z" fill="#2A467D"/>
            <path d="M-78 -44 C-78 -50 -73 -54 -66 -54 L28 -54 L20 -44 Z" fill="#5275B8" opacity="0.6"/>
            <circle cx="-66" cy="-43" r="4.5" fill="#FF4D79"/>
            <circle cx="-52" cy="-43" r="4.5" fill="#FFB800"/>
            <circle cx="-38" cy="-43" r="4.5" fill="#00E07A"/>
            <!-- URL Address Pill -->
            <rect x="-24" y="-50" width="96" height="14" rx="7" fill="#0D1B36"/>
            <circle cx="-15" cy="-43" r="3" fill="#00F5D4"/>
            <text x="26" y="-40" text-anchor="middle" fill="#B8EEFF" font-size="8.5" font-weight="700" font-family="Fredoka,sans-serif">http://info.cern.ch</text>

            <!-- Viewport Content: Mini Connected Wireframe Earth Globe + WWW Masthead -->
            <g transform="translate(-44, 6)">
              <circle cx="0" cy="0" r="24" fill="#1D63DC"/>
              <path d="M-18 -14 A24 24 0 0 1 12 -20 A18 18 0 0 0 -16 -4 Z" fill="#6BF0FF" opacity="0.65"/>
              <ellipse cx="0" cy="0" rx="12" ry="24" fill="none" stroke="#00F5D4" stroke-width="2" opacity="0.8"/>
              <line x1="-24" y1="0" x2="24" y2="0" stroke="#00F5D4" stroke-width="2" opacity="0.8"/>
              <path d="M-18 -11 Q0 -4 18 -11 M-18 11 Q0 4 18 11" stroke="#6BF0FF" stroke-width="1.6" fill="none" opacity="0.7"/>
              <circle cx="-8" cy="-8" r="3" fill="#FFE066"/>
              <circle cx="10" cy="6" r="3" fill="#FF4D79"/>
            </g>

            <!-- Right Column: Glowing WWW Headline & Hyperlink Cards -->
            <text x="28" y="-4" text-anchor="middle" fill="#00F5D4" font-size="26" font-weight="800" font-family="Fredoka,sans-serif">WWW</text>
            <rect x="-10" y="6" width="76" height="10" rx="5" fill="#3A86FF"/>
            <rect x="-10" y="6" width="44" height="4" rx="2" fill="#B8EEFF" opacity="0.6"/>
            <rect x="-10" y="22" width="52" height="8" rx="4" fill="#FF4D79"/>
            <rect x="46" y="22" width="20" height="8" rx="4" fill="#FFB800"/>

            <!-- Crisp Hovering Pointer Cursor -->
            <path d="M44 26 L44 46 L50 40 L56 48 L60 45 L54 38 L62 37 Z" fill="#FFF7DC"/>
          </g>
        </g>
        ${kzBird(72, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(268, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'phone')}
      `;

    // #103 Human Genome Sequenced — Vibrant Illuminated A-T-C-G Genetic Barcode Ring & Double Helix
    case 103:
      return `
        ${kzGlow(uid, 170, 140, 102, '#00F5D4', 0.36)}
        ${kzSparkles(id, '#00F5D4', '#F15BB5')}
        ${seamlessGround(uid, '#0F4C5C', '#0A1D36', 'cosmic', id)}
        <!-- Optical Laser Sequencer Read-Heads Scanning the Genome Ring -->
        <g transform="translate(88, 140)">
          <rect x="-14" y="-10" width="20" height="20" rx="5" fill="#3B4E78"/>
          <rect x="-14" y="-10" width="10" height="7" rx="3" fill="#9BB3DE" opacity="0.7"/>
          <path class="kz-pulse-soft" d="M6 -3 L22 -8 L22 8 L6 3 Z" fill="#00F5D4" opacity="0.55"/>
        </g>
        <g transform="translate(252, 140)">
          <rect x="-6" y="-10" width="20" height="20" rx="5" fill="#3B4E78"/>
          <rect x="-6" y="-10" width="10" height="7" rx="3" fill="#9BB3DE" opacity="0.7"/>
          <path class="kz-pulse-soft" style="animation-delay:0.4s" d="M-6 -3 L-22 -8 L-22 8 L-6 3 Z" fill="#F15BB5" opacity="0.55"/>
        </g>

        <!-- Glowing Concentric Sanger Sequencing Ring + Sculpted Core Double Helix -->
        <g transform="translate(170, 140)">
          <!-- Dark instrument backing dial -->
          <circle cx="0" cy="0" r="72" fill="#091B33" opacity="0.72"/>
          <!-- Spinning Multi-Channel Fluorescent Nucleotide Arcs (A-T-C-G) -->
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="64" fill="none" stroke="#00F5D4" stroke-width="11" stroke-dasharray="28 14" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="64" fill="none" stroke="#FFF7DC" stroke-width="3" stroke-dasharray="14 28" opacity="0.65"/>
            <circle cx="0" cy="0" r="49" fill="none" stroke="#F15BB5" stroke-width="9" stroke-dasharray="20 12" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="36" fill="none" stroke="#FFB800" stroke-width="7.5" stroke-dasharray="14 10" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="26" fill="none" stroke="#7CFF6B" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
          </g>
          <!-- Central Translucent Medallion with Glowing Mini DNA Double Helix -->
          <circle cx="0" cy="0" r="24" fill="#0D2647"/>
          <circle cx="0" cy="0" r="22" fill="#143A66" opacity="0.8"/>
          <g>
            <path d="M-9 -16 C9 -8 -9 8 9 16" stroke="#00F5D4" stroke-width="3.2" stroke-linecap="round" fill="none"/>
            <path d="M9 -16 C-9 -8 9 8 -9 16" stroke="#F15BB5" stroke-width="3.2" stroke-linecap="round" fill="none"/>
            <line x1="-6" y1="-10" x2="6" y2="-10" stroke="#FFE066" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="-7" y1="0" x2="7" y2="0" stroke="#7CFF6B" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="-6" y1="10" x2="6" y2="10" stroke="#FFF7DC" stroke-width="2.4" stroke-linecap="round"/>
          </g>
          <!-- Crisp Floating ATCG Sequence Pill -->
          <rect x="-26" y="34" width="52" height="18" rx="9" fill="#0B1730" opacity="0.92"/>
          <text x="0" y="47" text-anchor="middle" fill="#FFF7DC" font-size="11.5" font-weight="800" font-family="Fredoka,sans-serif">A T C G</text>
        </g>
        ${kzBird(74, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#F15BB5', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    default:
      return null;
  }
}
