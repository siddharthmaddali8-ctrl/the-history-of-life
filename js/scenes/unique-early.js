// 18 Bespoke Kurzgesagt Dioramas — Prehistory, Neolithic, Bronze Age & Classical (#003–#047)
// Eliminates all shared-template clones so every single event has its own one-of-a-kind scene!
import { kzBird, kzCloud, kzGlow, kzMountainRange, kzSparkles, kzTree, seamlessGround } from './helpers.js?v=19';
import { kzHorse } from './horse.js?v=6';

export function renderUniqueEarlyScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #003 Emergence of Homo Sapiens — Luminous Savanna Acacia Tree of Humanity & Starlit Horizon
    case 3:
      return `
        ${kzGlow(uid, 170, 124, 102, '#FFB800', 0.36)}
        <!-- Layered Savanna Sunrise Disc, Distant Rift Plateaus & Atmospheric Halo -->
        <circle cx="170" cy="116" r="64" fill="#FF8C42" opacity="0.14"/>
        <circle cx="170" cy="116" r="46" fill="#FFB800" opacity="0.26"/>
        <circle cx="170" cy="116" r="29" fill="#FFE066" opacity="0.68"/>
        <circle cx="170" cy="116" r="37" fill="none" stroke="#FFE066" stroke-width="1.2" stroke-dasharray="4 7" opacity="0.45"/>
        <path d="M148 106 A26 26 0 0 1 182 94" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.75"/>
        <!-- Distant East African Rift Valley plateaus & warm golden sunbeams filtering past canopy -->
        <path d="M22 234 L62 192 L116 192 L144 222 L212 200 L264 200 L294 222 L322 234 Z" fill="#4A2136" opacity="0.64"/>
        <polygon points="122,146 154,146 130,236 86,236" fill="#FFE066" opacity="0.12"/>
        <polygon points="184,146 214,146 248,236 204,236" fill="#FFB800" opacity="0.11"/>
        <!-- Tiny distant savanna silhouette gazelles on the golden horizon -->
        <g fill="#2A1228" opacity="0.72">
          <ellipse cx="78" cy="190" rx="5.5" ry="2.6"/>
          <line x1="75" y1="191" x2="74" y2="197" stroke="#2A1228" stroke-width="1.2"/>
          <line x1="81" y1="191" x2="82" y2="197" stroke="#2A1228" stroke-width="1.2"/>
          <ellipse cx="242" cy="198" rx="5" ry="2.4"/>
          <line x1="239" y1="199" x2="238" y2="205" stroke="#2A1228" stroke-width="1.2"/>
          <line x1="244" y1="199" x2="245" y2="205" stroke="#2A1228" stroke-width="1.2"/>
        </g>
        <!-- Iconic Flat-Topped African Acacia Tree with 3-Tone Bark, Buttress Roots & Layered Foliage -->
        <g>
          <!-- Ground contact shadow -->
          <ellipse cx="170" cy="241" rx="46" ry="6" fill="#2A120E" opacity="0.38"/>
          <!-- Sculpted trunk with buttress roots, sunlit left rim & deep shadow right -->
          <path d="M150 242 C160 228 162 198 163 172 L177 172 C178 198 182 228 192 242 Z" fill="#5E2B1E"/>
          <path d="M152 242 C161 226 164 198 165 172 L169 172 C168 198 166 226 160 242 Z" fill="#8C4730"/>
          <path d="M171 172 L177 172 C178 198 182 228 192 242 L176 242 C174 222 172 198 171 172 Z" fill="#321414" opacity="0.82"/>
          <!-- Bark texture ridges -->
          <path d="M166 196 Q165 212 162 226 M172 188 Q174 206 177 224" stroke="#3D1A14" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.55"/>
          <!-- Spreading primary & secondary boughs -->
          <path d="M167 176 Q146 160 120 146" stroke="#5E2B1E" stroke-width="7" stroke-linecap="round" fill="none"/>
          <path d="M166 174 Q146 159 122 146" stroke="#8C4730" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <path d="M173 174 Q194 158 220 145" stroke="#421C16" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <path d="M170 172 L170 140 M154 162 L144 142 M186 160 L198 142" stroke="#5E2B1E" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <!-- Deep underside canopy shadow clusters -->
          <ellipse cx="170" cy="144" rx="74" ry="16" fill="#084C3E"/>
          <ellipse cx="128" cy="146" rx="34" ry="11" fill="#0A5C48"/>
          <ellipse cx="212" cy="146" rx="34" ry="11" fill="#063B32"/>
          <!-- Mid-tone lush layered acacia foliage pads -->
          <ellipse cx="170" cy="135" rx="68" ry="15" fill="#009E60"/>
          <ellipse cx="132" cy="137" rx="38" ry="12" fill="#00B86B"/>
          <ellipse cx="206" cy="136" rx="36" ry="11" fill="#008F58"/>
          <ellipse cx="170" cy="127" rx="48" ry="11" fill="#00D47E"/>
          <!-- Sunlit top-left foliage highlight clusters & rim sheen -->
          <ellipse cx="138" cy="129" rx="26" ry="7.5" fill="#7CFF6B" opacity="0.85"/>
          <ellipse cx="168" cy="122" rx="32" ry="6.5" fill="#A6FF8F" opacity="0.88"/>
          <ellipse cx="200" cy="129" rx="20" ry="5.5" fill="#5CE87E" opacity="0.72"/>
          <path d="M116 124 Q152 114 196 118" stroke="#FFF7DC" stroke-width="2.8" stroke-linecap="round" fill="none" opacity="0.72"/>
          <!-- Golden acacia blossoms -->
          <circle cx="122" cy="134" r="3" fill="#FFE066"/>
          <circle cx="156" cy="129" r="2.8" fill="#FFF7DC"/>
          <circle cx="188" cy="132" r="3" fill="#FFE066"/>
          <circle cx="218" cy="136" r="2.5" fill="#FFB800"/>
        </g>
        <!-- Glowing Human Mind-Constellation Halo Above the Acacia -->
        <g transform="translate(170, 78)">
          <g class="kz-pulse-soft" opacity="0.92">
            <path d="M-36 12 Q-18 -6 0 -10 Q18 -6 36 12" stroke="#6BF0FF" stroke-width="2" fill="none" opacity="0.75"/>
            <path d="M-22 18 L0 -10 L22 18" stroke="#FFE066" stroke-width="1.6" fill="none" opacity="0.6"/>
            <circle cx="-36" cy="12" r="4" fill="#00F5D4"/>
            <circle cx="-22" cy="18" r="3.2" fill="#6BF0FF"/>
            <circle cx="0" cy="-10" r="6" fill="#FFB800"/>
            <circle cx="0" cy="-10" r="3" fill="#FFF7DC"/>
            <circle cx="22" cy="18" r="3.2" fill="#FF85A1"/>
            <circle cx="36" cy="12" r="4" fill="#FF4D79"/>
          </g>
        </g>
        ${seamlessGround(uid, '#FF8C42', '#7D3B24', 'desert', id)}
        <!-- Shimmering savanna watering hole reflecting the golden sunrise + wildflower tufts -->
        <ellipse cx="170" cy="244" rx="58" ry="6.5" fill="#1C6B8A" opacity="0.78"/>
        <ellipse cx="170" cy="243.5" rx="36" ry="3.2" fill="#6BF0FF" opacity="0.58"/>
        <ellipse cx="170" cy="243" rx="18" ry="1.8" fill="#FFE066" opacity="0.82"/>
        <g stroke="#7CFF6B" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.82">
          <path d="M118 242 Q114 232 108 234 M122 242 Q122 230 128 232"/>
          <path d="M220 242 Q216 232 212 234 M224 242 Q226 230 232 232"/>
        </g>
        <circle cx="114" cy="233" r="2.2" fill="#FFE066"/>
        <circle cx="226" cy="232" r="2.2" fill="#FF5E7E"/>
        ${kzBird(94, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(248, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #005 Symbolic Language & Ochre — Carved Blombos Ochre Stone, Pigment Bowl & Acoustic Rings
    case 5:
      return `
        ${kzGlow(uid, 170, 140, 94, '#FF6B2B', 0.32)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(44, 240, 0.86, '#6B3423', '#FF8C42', '#9B2226', 'round')}
        ${seamlessGround(uid, '#B55239', '#4A1D2A', 'desert', id)}
        <!-- Ground shadow under floating ochre plaque -->
        <ellipse cx="170" cy="224" rx="52" ry="7" fill="#220C14" opacity="0.38"/>
        <!-- Carved Blombos Cross-Hatched Ochre Stone (3-Tone Beveled Slab + Chipped Edges) -->
        <g transform="translate(170, 150)">
          <g class="kz-bob">
            <!-- Rear dark stone bevel thickness -->
            <path d="M-46 -46 L38 -48 C52 -48 60 -36 58 -18 L54 32 C52 46 40 52 24 52 L-38 50 C-52 50 -58 38 -56 22 L-54 -28 C-54 -40 -50 -46 -46 -46 Z" fill="#6E1E1B"/>
            <!-- Main warm red-ochre face -->
            <path d="M-50 -48 L32 -50 C46 -50 54 -38 52 -20 L48 28 C46 42 34 48 18 48 L-42 46 C-54 46 -60 34 -58 18 L-56 -30 C-56 -42 -54 -48 -50 -48 Z" fill="#D14932"/>
            <!-- Terminator shadow slice on right/bottom -->
            <path d="M12 -49 L32 -50 C46 -50 54 -38 52 -20 L48 28 C46 42 34 48 18 48 L-10 47 C12 36 22 2 12 -49 Z" fill="#9E2B22" opacity="0.62"/>
            <!-- Warm sunlit top-left bevel highlight -->
            <path d="M-48 -44 L24 -46 C14 -38 -16 -38 -44 -34 C-48 -14 -48 14 -46 34 C-54 28 -55 12 -54 -28 C-54 -38 -52 -44 -48 -44 Z" fill="#FF8C5A" opacity="0.52"/>
            <path d="M-44 -43 L16 -45" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
            <!-- Chipped stone facets & mineral flecks -->
            <polygon points="-50,-16 -40,-24 -44,-6" fill="#FF9E6D" opacity="0.45"/>
            <polygon points="36,34 48,22 44,40" fill="#591516" opacity="0.6"/>
            <circle cx="-38" cy="30" r="2.5" fill="#FFE066" opacity="0.5"/>
            <circle cx="34" cy="-32" r="2" fill="#FFF7DC" opacity="0.5"/>
            <!-- Engraved recessed dark-ochre shadow lines + glowing golden Blombos cross-hatch -->
            <g stroke="#591516" stroke-width="4.5" stroke-linecap="round" opacity="0.5" transform="translate(1.5, 2)">
              <line x1="-32" y1="-18" x2="28" y2="16"/>
              <line x1="-32" y1="16" x2="28" y2="-18"/>
              <line x1="-36" y1="-1" x2="32" y2="-1"/>
              <line x1="-16" y1="-26" x2="14" y2="24"/>
              <line x1="14" y1="-26" x2="-16" y2="24"/>
            </g>
            <g stroke="#FFE066" stroke-width="3.2" stroke-linecap="round" opacity="0.95">
              <line x1="-32" y1="-18" x2="28" y2="16"/>
              <line x1="-32" y1="16" x2="28" y2="-18"/>
              <line x1="-36" y1="-1" x2="32" y2="-1"/>
              <line x1="-16" y1="-26" x2="14" y2="24"/>
              <line x1="14" y1="-26" x2="-16" y2="24"/>
            </g>
            <circle cx="-2" cy="-1" r="4" fill="#FFF7DC"/>
          </g>
        </g>
        <!-- Carved Stone Pigment Mortar Bowl, Iridescent Shell Palettes & Grinding Pestle at Base -->
        <g transform="translate(116, 232)">
          <ellipse cx="0" cy="3" rx="14" ry="5" fill="#2A1A36" opacity="0.5"/>
          <ellipse cx="0" cy="0" rx="13" ry="4.5" fill="#B8EEFF"/>
          <ellipse cx="0" cy="-0.5" rx="9" ry="2.8" fill="#FFE066"/>
        </g>
        <g transform="translate(226, 232)">
          <ellipse cx="0" cy="3" rx="14" ry="5" fill="#2A1A36" opacity="0.5"/>
          <ellipse cx="0" cy="0" rx="13" ry="4.5" fill="#E8D8FF"/>
          <ellipse cx="0" cy="-0.5" rx="9" ry="2.8" fill="#FF4D79"/>
        </g>
        <g transform="translate(170, 224)">
          <path d="M-28 -4 C-26 12 -14 16 0 16 C14 16 26 12 28 -4 Z" fill="#4B3B52"/>
          <path d="M0 -4 L28 -4 C26 12 14 16 0 16 Z" fill="#2A1F33" opacity="0.65"/>
          <ellipse cx="0" cy="-4" rx="28" ry="6.5" fill="#7D6A87"/>
          <ellipse cx="0" cy="-4" rx="22" ry="4.5" fill="#FF5A36"/>
          <ellipse cx="-6" cy="-5" rx="10" ry="2" fill="#FFE066" opacity="0.65"/>
          <!-- Bone pestle resting in pigment -->
          <rect x="4" y="-22" width="7" height="22" rx="3.5" fill="#FFF7DC" transform="rotate(28 8 -10)"/>
        </g>
        <!-- Glowing Spoken-Language Acoustic Soundwave Rings & Floating Symbolic Pictographs -->
        <g class="kz-pulse-soft" fill="none" stroke-linecap="round">
          <path d="M234 134 Q248 150 234 166" stroke="#00F5D4" stroke-width="4"/>
          <path d="M248 122 Q268 150 248 178" stroke="#6BF0FF" stroke-width="3.5" opacity="0.85"/>
          <path d="M262 112 Q286 150 262 188" stroke="#FFF7DC" stroke-width="2.5" opacity="0.55"/>
          <!-- Floating prehistoric pictographs (sun spiral, wave, crescent) -->
          <circle cx="94" cy="114" r="9" stroke="#FFE066" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.85"/>
          <circle cx="94" cy="114" r="3.5" fill="#FFE066" stroke="none"/>
          <path d="M254 96 Q262 90 270 96 T286 96" stroke="#00F5D4" stroke-width="2.2" opacity="0.85"/>
          <path d="M84 156 A8 8 0 1 0 84 170 A6 6 0 1 1 84 156 Z" fill="#FF85A1" stroke="none" opacity="0.85"/>
        </g>
        ${kzBird(84, 218, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(256, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #011 Peopling of the Americas — Glacial Ice-Bridge Arch, Aurora & Stitched Hide Kayak
    case 11:
      return `
        ${kzGlow(uid, 170, 114, 98, '#6BF0FF', 0.34)}
        <!-- Shimmering Beringia Polar Aurora Ribbon -->
        <path class="kz-pulse-soft" d="M24 78 C92 42 184 96 316 54" stroke="#00F5D4" stroke-width="9" stroke-linecap="round" fill="none" opacity="0.32"/>
        <path class="kz-pulse-soft" style="animation-delay:0.5s" d="M36 72 C100 40 190 88 304 50" stroke="#9B5CFF" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.48"/>
        ${kzMountainRange(14, 158, '#1B3B6F', '#2C5E9E', '#FFFFFF')}
        ${kzMountainRange(162, 166, '#142C54', '#234C82', '#E0F7FF')}
        <!-- Multi-Faceted Ice-Age Glacial Bridge with Crevasses & Sunlit Rim -->
        <g>
          <path d="M18 242 C72 186 132 174 196 186 C252 196 290 214 324 242 Z" fill="#9EE8FF"/>
          <path d="M18 242 C72 186 132 174 172 182 C136 190 92 208 58 242 Z" fill="#E6FAFF" opacity="0.9"/>
          <path d="M172 182 C226 190 282 210 324 242 L262 242 C230 214 196 202 172 182 Z" fill="#4CC9F0" opacity="0.72"/>
          <!-- Deep blue glacial arch undercut & crevasse cracks -->
          <path d="M68 242 C114 202 224 202 276 242 Z" fill="#1C5D99" opacity="0.65"/>
          <path d="M88 242 C126 212 212 212 254 242 Z" fill="#0B3366" opacity="0.55"/>
          <path d="M114 190 L124 202 L118 210 M214 194 L206 206 L212 214" stroke="#0E4D8A" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.5"/>
          <path d="M66 196 Q130 176 192 186" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.85"/>
        </g>
        <!-- Detailed Stitched-Hide Beringia Coastal Kayak with Ribs, Cockpit Coaming & Double Paddle -->
        <g transform="translate(170, 210)">
          <g class="kz-bob">
            <!-- Water wake ripple -->
            <ellipse cx="0" cy="18" rx="54" ry="5" fill="#B8EEFF" opacity="0.45"/>
            <!-- Outer hull (3-tone warm hide leather) -->
            <path d="M-58 -2 C-38 20 38 20 58 -2 C48 16 30 20 0 20 C-30 20 -48 16 -58 -2 Z" fill="#9E4B2B"/>
            <!-- Sunlit top-left hull sheer -->
            <path d="M-56 -2 C-36 12 0 14 20 12 C-4 10 -34 6 -56 -2 Z" fill="#E0915B"/>
            <!-- Cool underside hull terminator shadow -->
            <path d="M-2 14 C24 14 44 8 58 -2 C48 16 30 20 0 20 C-14 20 -26 18 -36 15 Z" fill="#59221A" opacity="0.68"/>
            <!-- Stitched deck & curved bone ribs -->
            <path d="M-52 -2 Q0 8 52 -2 Q0 2 -52 -2 Z" fill="#D48C5E"/>
            <path d="M-32 4 Q-30 12 -28 16 M-14 7 Q-13 14 -12 18 M14 7 Q13 14 12 18 M32 4 Q30 12 28 16" stroke="#6B2D18" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.6"/>
            <!-- Oval cockpit coaming rim -->
            <ellipse cx="0" cy="1" rx="16" ry="5" fill="#4A1E15"/>
            <ellipse cx="0" cy="0" rx="16" ry="5" fill="none" stroke="#FFE066" stroke-width="2.5"/>
            <!-- Prow bone lashings -->
            <circle cx="-48" cy="1" r="2.2" fill="#FFF7DC"/>
            <circle cx="48" cy="1" r="2.2" fill="#FFF7DC"/>
            <!-- Double-bladed carved wooden paddle -->
            <line x1="-34" y1="-16" x2="36" y2="14" stroke="#FFE066" stroke-width="3.2" stroke-linecap="round"/>
            <ellipse cx="-38" cy="-18" rx="9" ry="4" fill="#FF8C42" transform="rotate(23 -38 -18)"/>
            <ellipse cx="40" cy="16" rx="9" ry="4" fill="#FF8C42" transform="rotate(23 40 16)"/>
          </g>
        </g>
        ${seamlessGround(uid, '#00B4D8', '#023E8A', 'ocean', id)}
        ${kzBird(94, 206, 0.82, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(248, 208, 0.8, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #016 Brewing & Fermentation — Coopered Oak Vat, Riveted Brass Hoops, Spigot, Barley & Bubbling Foam
    case 16:
      return `
        ${kzGlow(uid, 170, 146, 96, '#FFB800', 0.34)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#D4A373', '#6B3F23', 'hills', id)}
        <!-- Coopered Oak Fermentation Barrel with Staves, Riveted Brass Hoops, Tap Spigot & Foam Crown -->
        <g transform="translate(170, 166)">
          <!-- Ground contact shadow -->
          <ellipse cx="0" cy="68" rx="58" ry="9" fill="#1C0E18" opacity="0.38"/>
          <!-- Main oak barrel body -->
          <path d="M-46 -48 C-62 -12 -62 28 -46 64 L46 64 C62 28 62 -12 46 -48 Z" fill="#A65A33"/>
          <!-- Warm sunlit left stave highlight -->
          <path d="M-46 -48 C-62 -12 -62 28 -46 64 L-22 64 C-34 28 -34 -12 -22 -48 Z" fill="#D4844A"/>
          <path d="M-40 -44 C-52 -12 -52 24 -40 58" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.42"/>
          <!-- Cool indigo-umber right terminator shadow -->
          <path d="M12 -48 L46 -48 C62 -12 62 28 46 64 L12 64 C28 28 28 -12 12 -48 Z" fill="#59281C" opacity="0.72"/>
          <!-- Vertical coopered wood stave seams -->
          <path d="M-24 -48 C-34 -12 -34 28 -24 64 M0 -48 L0 64 M24 -48 C34 -12 34 28 24 64" stroke="#4A1F16" stroke-width="2.2" fill="none" opacity="0.48"/>
          <!-- Top barrel rim -->
          <ellipse cx="0" cy="-48" rx="46" ry="9" fill="#59281C"/>
          <!-- Two 3-tone riveted brass hoops -->
          <path d="M-54 -22 Q0 -15 54 -22 L56 -12 Q0 -5 -56 -12 Z" fill="#FFB800"/>
          <path d="M-54 -22 Q0 -15 16 -17 L16 -13 Q0 -11 -55 -18 Z" fill="#FFF7DC" opacity="0.65"/>
          <path d="M18 -17 Q38 -19 54 -22 L56 -12 Q38 -9 18 -7 Z" fill="#C97600" opacity="0.6"/>
          <path d="M-56 26 Q0 33 56 26 L54 36 Q0 43 -54 36 Z" fill="#FFB800"/>
          <path d="M-56 26 Q0 33 16 31 L16 35 Q0 37 -55 30 Z" fill="#FFF7DC" opacity="0.65"/>
          <path d="M18 31 Q38 29 56 26 L54 36 Q38 39 18 41 Z" fill="#C97600" opacity="0.6"/>
          <!-- Brass rivets -->
          ${[-40, -14, 14, 40].map((rx) => `
            <circle cx="${rx}" cy="-14" r="2.2" fill="#59281C"/>
            <circle cx="${rx - 0.6}" cy="-14.6" r="1" fill="#FFF7DC"/>
            <circle cx="${rx}" cy="34" r="2.2" fill="#59281C"/>
            <circle cx="${rx - 0.6}" cy="33.4" r="1" fill="#FFF7DC"/>
          `).join('')}
          <!-- Brass bunghole & tap spigot with golden droplet -->
          <circle cx="0" cy="10" r="10" fill="#73391E"/>
          <circle cx="0" cy="10" r="7" fill="#FFB800"/>
          <rect x="-4" y="8" width="22" height="7" rx="3.5" fill="#FFE066"/>
          <rect x="14" y="10" width="6" height="12" rx="3" fill="#FFB800"/>
          <circle cx="17" cy="28" r="3" fill="#FFE066" class="kz-bob"/>
          <!-- Golden Barley Stalks Flanking the Vat -->
          <g transform="translate(-60, 44) rotate(-18)">
            <line x1="0" y1="20" x2="0" y2="-22" stroke="#FFB800" stroke-width="2.5" stroke-linecap="round"/>
            <ellipse cx="-4" cy="-6" rx="3" ry="6" fill="#FFE066" transform="rotate(-24 -4 -6)"/>
            <ellipse cx="4" cy="-12" rx="3" ry="6" fill="#FFB800" transform="rotate(24 4 -12)"/>
            <ellipse cx="-4" cy="-18" rx="3" ry="6" fill="#FFF7DC" transform="rotate(-24 -4 -18)"/>
          </g>
          <!-- Bubbling Golden Foam Crown with Overflowing Drips -->
          <g class="kz-bob">
            <path d="M-36 -44 C-42 -26 -30 -18 -26 -34 C-22 -22 -14 -24 -12 -40 Z" fill="#FFF8E7"/>
            <circle cx="-30" cy="-48" r="15" fill="#FFF3D1"/>
            <circle cx="-8" cy="-58" r="20" fill="#FFFFFF"/>
            <circle cx="18" cy="-54" r="17" fill="#FFF8E7"/>
            <circle cx="34" cy="-44" r="12" fill="#FFE066"/>
            <circle cx="-14" cy="-64" r="7" fill="#FFF7DC"/>
            <circle cx="8" cy="-46" r="10" fill="#FFE8A3" opacity="0.65"/>
          </g>
          <circle class="kz-float-up" cx="-14" cy="-80" r="5" fill="#FFE066"/>
          <circle class="kz-float-up" style="animation-delay:0.7s" cx="16" cy="-86" r="4" fill="#FFF8E7"/>
          <circle class="kz-float-up" style="animation-delay:1.2s" cx="2" cy="-76" r="3" fill="#00F5D4"/>
        </g>
        ${kzBird(80, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(264, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #017 Irrigation & Canal Farming — Stone Voussoir Aqueduct, Turning Noria Waterwheel & Splashes
    case 17:
      return `
        ${kzGlow(uid, 170, 144, 96, '#00D4E6', 0.32)}
        ${kzTree(44, 238, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(296, 238, 0.86, '#6B3423', '#7CFF6B', '#00B86B', 'round')}
        <!-- Multi-Arched Stone Aqueduct with Carved Voussoirs & Sparkling Water Trough -->
        <g>
          <!-- Aqueduct shadow piers & arches -->
          <path d="M56 196 L284 196 L284 244 L256 244 L256 226 C256 212 224 212 224 226 L224 244 L186 244 L186 226 C186 212 154 212 154 226 L154 244 L116 244 L116 226 C116 212 84 212 84 226 L84 244 L56 244 Z" fill="#C9A882"/>
          <!-- Right-side cool stone shadow on piers -->
          <rect x="74" y="212" width="10" height="32" fill="#9E7B56" opacity="0.65"/>
          <rect x="144" y="212" width="10" height="32" fill="#9E7B56" opacity="0.65"/>
          <rect x="214" y="212" width="10" height="32" fill="#9E7B56" opacity="0.65"/>
          <rect x="272" y="196" width="12" height="48" fill="#9E7B56" opacity="0.65"/>
          <!-- Sunlit sandstone cornice & keystone voussoir arches -->
          <rect x="52" y="194" width="236" height="8" rx="3" fill="#E8D2B0"/>
          <rect x="52" y="194" width="236" height="3" rx="1.5" fill="#FFF7DC" opacity="0.7"/>
          ${[100, 170, 240].map((ax) => `
            <path d="M${ax - 17} 226 C${ax - 17} 210 ${ax + 17} 210 ${ax + 17} 226" fill="none" stroke="#E8D2B0" stroke-width="4"/>
            <rect x="${ax - 3.5}" y="208" width="7" height="8" rx="1.5" fill="#FFF7DC"/>
          `).join('')}
          <!-- Sparkling Canal Water Channel -->
          <path d="M58 186 Q170 180 282 186 L282 196 L58 196 Z" fill="#00D4E6"/>
          <path d="M58 186 Q170 180 282 186 L282 190 L58 190 Z" fill="#6BF0FF" opacity="0.75"/>
          <path class="kz-dash" d="M66 190 L274 190" stroke="#FFFFFF" stroke-width="2.8" stroke-dasharray="12 8" stroke-linecap="round"/>
        </g>
        <!-- Detailed Turning Wooden Noria Waterwheel with Paddles, Buckets & Splashing Droplets -->
        <g transform="translate(170, 148)">
          <!-- Timber A-frame axle support -->
          <path d="M-24 46 L0 0 L24 46" stroke="#59281C" stroke-width="7" stroke-linecap="round" fill="none"/>
          <path d="M-22 46 L0 0" stroke="#8C4227" stroke-width="3" stroke-linecap="round" fill="none"/>
          <g class="kz-spin-slow">
            <!-- Outer & inner wooden rims with 3-tone depth -->
            <circle cx="0" cy="0" r="48" fill="none" stroke="#59281C" stroke-width="11"/>
            <circle cx="0" cy="0" r="48" fill="none" stroke="#9E4F2C" stroke-width="8"/>
            <circle cx="0" cy="0" r="34" fill="none" stroke="#D48C5E" stroke-width="3.5"/>
            <!-- 8 Spokes + Paddle Buckets -->
            ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `
              <g transform="rotate(${a})">
                <line x1="0" y1="0" x2="46" y2="0" stroke="#A65332" stroke-width="4.5" stroke-linecap="round"/>
                <rect x="44" y="-6" width="12" height="12" rx="3" fill="#73341D"/>
                <rect x="45" y="-5" width="9" height="4" rx="1.5" fill="#D48C5E"/>
                <circle cx="52" cy="1" r="2.5" fill="#6BF0FF"/>
              </g>
            `).join('')}
            <!-- Iron-bound central hub -->
            <circle cx="0" cy="0" r="13" fill="#59281C"/>
            <circle cx="0" cy="0" r="9.5" fill="#FFB800"/>
            <circle cx="-2.5" cy="-2.5" r="3.5" fill="#FFF7DC"/>
          </g>
          <!-- Animated water splashes & falling droplets -->
          <circle class="kz-float-up" cx="-46" cy="24" r="4" fill="#6BF0FF"/>
          <circle class="kz-float-up" style="animation-delay:0.4s" cx="48" cy="18" r="3.5" fill="#FFFFFF"/>
          <circle class="kz-float-up" style="animation-delay:0.8s" cx="38" cy="34" r="3" fill="#00F5D4"/>
        </g>
        ${seamlessGround(uid, '#00D4E6', '#0077B6', 'ocean', id)}
        ${kzBird(88, 220, 0.84, '#00E07A', '#00A878', '#FFB800', false, 'none')}
        ${kzBird(254, 220, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #019 Domestication of the Horse — Stylized Kurzgesagt Galloping Steppe Horse, Sunlit Steppe & Breeze
    case 19:
      return `
        ${kzGlow(uid, 170, 138, 98, '#FF8C42', 0.32)}
        ${kzCloud(94, 58, 0.9, '#FFE066', 0.26)}
        ${kzCloud(246, 74, 0.72, '#FFF7DC', 0.2)}
        <!-- Warm Eurasian Steppe Sun Disc -->
        <circle cx="256" cy="94" r="24" fill="#FFB800" opacity="0.34"/>
        <circle cx="256" cy="94" r="15" fill="#FFE066" opacity="0.72"/>
        ${kzMountainRange(16, 168, '#1C3564', '#2A4E8C', '#FFF3D1')}
        ${seamlessGround(uid, '#7CFF6B', '#0B6E4F', 'hills', id)}
        <!-- Sculpted Steppe Corral Timber Fence in Midground -->
        <g opacity="0.88">
          <rect x="24" y="198" width="7" height="32" rx="3" fill="#73391E"/>
          <rect x="78" y="202" width="7" height="28" rx="3" fill="#73391E"/>
          <rect x="262" y="202" width="7" height="28" rx="3" fill="#73391E"/>
          <rect x="308" y="198" width="7" height="32" rx="3" fill="#73391E"/>
          <rect x="22" y="206" width="66" height="5" rx="2.5" fill="#B5653B"/>
          <rect x="258" y="208" width="58" height="5" rx="2.5" fill="#B5653B"/>
        </g>
        <!-- Soft Curved Kurzgesagt Steppe Breeze Swirls & Hoof Dust Clouds -->
        <g opacity="0.52" fill="none" stroke-linecap="round">
          <path d="M22 140 C48 128 70 134 92 126 C102 122 106 114 98 110 C92 108 88 114 92 118" stroke="#FFF7DC" stroke-width="2.8"/>
          <path d="M34 166 C56 160 74 168 94 158" stroke="#6BF0FF" stroke-width="2.2"/>
          <path d="M236 148 C258 142 278 146 302 136" stroke="#FFE066" stroke-width="2.2"/>
        </g>
        <!-- Kicked-up sunlit steppe dust puffs behind hooves -->
        <g class="kz-pulse-soft" opacity="0.55">
          <circle cx="116" cy="222" r="9" fill="#FFF7DC"/>
          <circle cx="128" cy="226" r="6" fill="#FFE066"/>
          <circle cx="106" cy="226" r="5" fill="#FFF7DC"/>
        </g>
        ${kzHorse(166, 178, c3)}
        ${kzBird(80, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #023 Dawn of the Bronze Age — Molten Crucible, Glowing Pour, Stone Mold, Sun-Shield & Forge Anvil
    case 23:
      return `
        ${kzGlow(uid, 170, 148, 100, '#FFB800', 0.36)}
        ${kzSparkles(id, '#FFE066', '#FF6B2B')}
        ${seamlessGround(uid, '#B56E3E', '#4A2115', 'volcanic', id)}
        <!-- Forging Iron Tongs & Tilted 3-Tone Crucible Pouring Liquid Bronze -->
        <g transform="translate(132, 114) rotate(32)">
          <g class="kz-tilt">
            <!-- Long wrought-iron foundry tongs gripping crucible -->
            <path d="M-54 -14 L-20 -10 M-54 -4 L-20 -4" stroke="#2B364D" stroke-width="5" stroke-linecap="round"/>
            <path d="M-54 -14 L-20 -10" stroke="#5D7299" stroke-width="1.8" stroke-linecap="round"/>
            <!-- Graphite crucible body (3-tone cel shaded) -->
            <path d="M-26 -24 L26 -24 C30 12 20 30 0 30 C-20 30 -30 12 -26 -24 Z" fill="#46546E"/>
            <path d="M-26 -24 L-8 -24 C-12 8 -8 24 -2 29 C-18 28 -29 10 -26 -24 Z" fill="#7084A8"/>
            <path d="M8 -24 L26 -24 C30 12 20 30 0 30 C10 24 14 8 8 -24 Z" fill="#1F283B" opacity="0.78"/>
            <!-- Pouring lip & molten bronze pool -->
            <ellipse cx="0" cy="-24" rx="26" ry="8" fill="#FF6B2B"/>
            <ellipse cx="2" cy="-24" rx="20" ry="5.5" fill="#FFB800"/>
            <ellipse cx="6" cy="-24" rx="11" ry="3" fill="#FFF7DC"/>
          </g>
        </g>
        <!-- Layered Glowing Molten Bronze Pour Stream -->
        <path d="M161 124 Q173 160 170 202" stroke="#FF6B2B" stroke-width="12" stroke-linecap="round" fill="none" opacity="0.55"/>
        <path class="kz-dash" d="M161 124 Q173 160 170 202" stroke="#FFE066" stroke-width="7" stroke-dasharray="14 6" stroke-linecap="round" fill="none"/>
        <path d="M161 124 Q171 160 169 200" stroke="#FFF7DC" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.9"/>
        <!-- Carved Stone Casting Mold & Gleaming Bronze Sun-Shield -->
        <g>
          <ellipse cx="170" cy="238" rx="68" ry="8" fill="#1A0B0E" opacity="0.4"/>
          <!-- Mold stone block (3-tone beveled) -->
          <rect x="104" y="204" width="132" height="34" rx="10" fill="#3B4E78"/>
          <rect x="104" y="204" width="132" height="9" rx="5" fill="#5D75A6"/>
          <rect x="176" y="204" width="60" height="34" rx="8" fill="#202D4D" opacity="0.72"/>
          <!-- Side stone mold handles -->
          <rect x="94" y="214" width="12" height="12" rx="4" fill="#5D75A6"/>
          <rect x="234" y="214" width="12" height="12" rx="4" fill="#202D4D"/>
          <!-- Cast bronze sun-shield glowing hot in the mold -->
          <ellipse cx="170" cy="204" rx="52" ry="13" fill="#FF6B2B"/>
          <ellipse cx="170" cy="203" rx="44" ry="10.5" fill="#FFB800"/>
          <ellipse cx="170" cy="202" rx="28" ry="6.5" fill="#FFE066"/>
          <ellipse cx="164" cy="201" rx="14" ry="3" fill="#FFF7DC"/>
          <!-- Bronze ingots stacked beside mold -->
          <polygon points="244,236 254,224 274,224 282,236" fill="#D97706"/>
          <polygon points="244,236 254,224 264,224 256,236" fill="#FFB800"/>
        </g>
        <!-- Rising Forge Sparks -->
        <circle class="kz-float-up" cx="154" cy="184" r="3.8" fill="#FFF7DC"/>
        <circle class="kz-float-up" style="animation-delay:0.45s" cx="188" cy="178" r="3.2" fill="#FF6B2B"/>
        <circle class="kz-float-up" style="animation-delay:0.9s" cx="174" cy="172" r="2.6" fill="#FFE066"/>
        ${kzBird(76, 218, 0.86, '#FFB800', '#FF6B2B', '#FF4D79', false, 'helmet')}
        ${kzBird(264, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #024 Unification of Ancient Egypt — Twin Hieroglyph Obelisks & Ornate Double Crown (Pschent)
    case 24:
      return `
        ${kzGlow(uid, 170, 124, 98, '#FFB800', 0.36)}
        ${kzTree(42, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(298, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#9E622B', 'desert', id)}
        <!-- Twin Carved Limestone Obelisks with Golden Electrum Pyramidions & Hieroglyphs -->
        ${[98, 242].map((ox) => `
          <g>
            <!-- Stepped pedestal base -->
            <rect x="${ox - 20}" y="230" width="40" height="12" rx="3" fill="#C9964D"/>
            <rect x="${ox}" y="230" width="20" height="12" rx="2" fill="#9E6B2B" opacity="0.7"/>
            <!-- Obelisk shaft (3-tone faceted) -->
            <path d="M${ox - 14} 232 L${ox - 8} 118 L${ox} 102 L${ox + 8} 118 L${ox + 14} 232 Z" fill="#E8BE74"/>
            <path d="M${ox - 14} 232 L${ox - 8} 118 L${ox} 102 L${ox} 232 Z" fill="#F5D799"/>
            <path d="M${ox} 102 L${ox + 8} 118 L${ox + 14} 232 L${ox} 232 Z" fill="#B57E38"/>
            <!-- Gilded electrum pyramidion tip -->
            <polygon points="${ox - 8},118 ${ox},102 ${ox + 8},118" fill="#FFB800"/>
            <polygon points="${ox - 8},118 ${ox},102 ${ox},118" fill="#FFF7DC" opacity="0.75"/>
            <!-- Carved hieroglyph cartouches -->
            <rect x="${ox - 5}" y="132" width="10" height="16" rx="5" fill="#9E6B2B" opacity="0.55"/>
            <circle cx="${ox}" cy="138" r="2.2" fill="#00D4E6"/>
            <line x1="${ox - 3.5}" y1="158" x2="${ox + 3.5}" y2="158" stroke="#9E6B2B" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="${ox - 4}" y1="168" x2="${ox + 4}" y2="168" stroke="#00D4E6" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="${ox - 3.5}" y1="178" x2="${ox + 3.5}" y2="178" stroke="#9E6B2B" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="${ox}" cy="190" r="3" fill="#FF4D79" opacity="0.75"/>
          </g>
        `).join('')}
        <!-- Floating Pschent Double Crown of Unified Upper & Lower Egypt with Golden Uraeus Cobra -->
        <g transform="translate(170, 150)">
          <g class="kz-bob">
            <!-- White Crown of Upper Egypt (Hedjet) with 3-tone shading -->
            <path d="M-24 22 C-27 -16 -15 -50 0 -58 C15 -50 27 -16 24 22 Z" fill="#FFF8E7"/>
            <path d="M-22 18 C-24 -14 -13 -44 -2 -54 C-10 -36 -14 -6 -12 18 Z" fill="#FFFFFF"/>
            <path d="M0 -58 C15 -50 27 -16 24 22 L0 22 Z" fill="#D8CEBC" opacity="0.62"/>
            <circle cx="0" cy="-58" r="6" fill="#FFF8E7"/>
            <circle cx="-1.5" cy="-59.5" r="2.5" fill="#FFFFFF"/>
            <!-- Red Crown of Lower Egypt (Deshret) with 3-tone crimson shading -->
            <path d="M-38 34 L-32 -10 L-10 8 L28 8 L38 -4 L34 34 Z" fill="#FF3D5A"/>
            <path d="M-38 34 L-32 -10 L-22 -2 L-24 34 Z" fill="#FF758F" opacity="0.65"/>
            <path d="M4 8 L28 8 L38 -4 L34 34 L4 34 Z" fill="#B5172E" opacity="0.65"/>
            <!-- Golden Diadem Band with Lapis & Turquoise Inlays -->
            <rect x="-36" y="24" width="72" height="11" rx="5" fill="#FFB800"/>
            <rect x="-34" y="25" width="44" height="4" rx="2" fill="#FFF7DC" opacity="0.65"/>
            ${[-22, -7, 8, 23].map((jx, i) => `<circle cx="${jx}" cy="29.5" r="2.6" fill="${i % 2 === 0 ? '#00D4E6' : '#1D4ED8'}"/>`).join('')}
            <!-- Iconic Golden Spiral Coil (Lituus) & Hooded Uraeus Cobra -->
            <path d="M22 -14 C44 -32 48 -4 34 4 C26 8 22 2 28 -3" stroke="#FFB800" stroke-width="4.5" stroke-linecap="round" fill="none"/>
            <path d="M22 -14 C42 -30 46 -6 34 2" stroke="#FFF7DC" stroke-width="1.6" stroke-linecap="round" fill="none"/>
            <path d="M-16 24 C-20 8 -14 -4 -8 -2 C-2 0 -6 10 -12 10" stroke="#FFE066" stroke-width="4" stroke-linecap="round" fill="none"/>
            <circle cx="-8" cy="-2" r="3" fill="#00F5D4"/>
          </g>
        </g>
        ${kzBird(132, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'crown')}
        ${kzBird(210, 220, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #028 Oldest Board Games — Royal Game of Ur Inlaid Lapis/Shell Board, Rosettes & Pyramidal Dice
    case 28:
      return `
        ${kzGlow(uid, 170, 146, 94, '#FF4D79', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#C98A54', '#5C2D1E', 'desert', id)}
        <ellipse cx="170" cy="224" rx="76" ry="8" fill="#240E0C" opacity="0.38"/>
        <!-- Iconic Royal Game of Ur Board with Beveled Cedar Frame, Lapis & Shell Inlays, Rosettes & Dice -->
        <g transform="translate(170, 152)">
          <g class="kz-bob">
            <!-- 3D extruded cedarwood base slab -->
            <rect x="-88" y="-32" width="176" height="74" rx="15" fill="#421C14"/>
            <!-- Main inlaid cedar frame -->
            <rect x="-88" y="-38" width="176" height="74" rx="15" fill="#7D3B24"/>
            <rect x="-88" y="-38" width="176" height="74" rx="15" fill="none" stroke="#FFB800" stroke-width="4"/>
            <!-- Warm sunlit top rim -->
            <path d="M-74 -37 L74 -37" stroke="#FFF7DC" stroke-width="2.5" stroke-linecap="round" opacity="0.72"/>
            <!-- Recessed dark bitumen tray -->
            <rect x="-80" y="-30" width="160" height="58" rx="10" fill="#2A1412"/>
            <!-- 10 Inlaid Lapis-Lazuli & Mother-of-Pearl Squares -->
            ${[-64, -32, 0, 32, 64].map((gx, i) => `
              <rect x="${gx - 13}" y="-25" width="26" height="23" rx="5" fill="${i % 2 === 0 ? '#1D4ED8' : '#FFF3D1'}"/>
              <rect x="${gx - 11}" y="-23" width="10" height="5" rx="2" fill="#FFFFFF" opacity="${i % 2 === 0 ? '0.25' : '0.65'}"/>
              <rect x="${gx - 13}" y="2" width="26" height="23" rx="5" fill="${i % 2 === 1 ? '#1D4ED8' : '#FFF3D1'}"/>
              <rect x="${gx - 11}" y="4" width="10" height="5" rx="2" fill="#FFFFFF" opacity="${i % 2 === 1 ? '0.25' : '0.65'}"/>
            `).join('')}
            <!-- Ornate 8-Petal Sumerian Rosettes on Bonus Squares -->
            <g transform="translate(-64, -13.5)">
              <circle cx="0" cy="0" r="8" fill="#FF4D79"/>
              <path d="M-6 0 L6 0 M0 -6 L0 6 M-4 -4 L4 4 M-4 4 L4 -4" stroke="#FFE066" stroke-width="2" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="2.8" fill="#FFF7DC"/>
            </g>
            <g transform="translate(64, 13.5)">
              <circle cx="0" cy="0" r="8" fill="#00F5D4"/>
              <path d="M-6 0 L6 0 M0 -6 L0 6 M-4 -4 L4 4 M-4 4 L4 -4" stroke="#182C54" stroke-width="2" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="2.8" fill="#FFF7DC"/>
            </g>
            <!-- 3-Tone Carved Shell & Lapis Playing Discs with 5-Dot Inlays -->
            <g transform="translate(0, -14)">
              <ellipse cx="1" cy="3" rx="9" ry="8" fill="#182C54" opacity="0.4"/>
              <circle cx="0" cy="0" r="8.5" fill="#FFB800"/>
              <circle cx="-2" cy="-2" r="5" fill="#FFE066"/>
              <circle cx="0" cy="0" r="2" fill="#59221A"/>
            </g>
            <g transform="translate(32, 13)">
              <ellipse cx="1" cy="3" rx="9" ry="8" fill="#182C54" opacity="0.4"/>
              <circle cx="0" cy="0" r="8.5" fill="#00D4E6"/>
              <circle cx="-2" cy="-2" r="5" fill="#6BF0FF"/>
              <circle cx="0" cy="0" r="2" fill="#FFF7DC"/>
            </g>
            <!-- Floating Tetrahedral White-Tipped Ur Dice -->
            <g transform="translate(-32, -52) rotate(-14)">
              <polygon points="0,-10 10,8 -10,8" fill="#1E293B"/>
              <polygon points="0,-10 -2,8 -10,8" fill="#475569"/>
              <circle cx="0" cy="-8" r="2.5" fill="#FFF7DC"/>
            </g>
            <g transform="translate(36, -50) rotate(18)">
              <polygon points="0,-10 10,8 -10,8" fill="#FF4D79"/>
              <polygon points="0,-10 0,8 -10,8" fill="#FF85A1"/>
              <circle cx="0" cy="-8" r="2.5" fill="#FFE066"/>
            </g>
          </g>
        </g>
        ${kzBird(74, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(266, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #029 First Empire: Akkad — Crenellated Lapis Gate Towers & Ornate Bronze Sun-Disc Royal Standard
    case 29:
      return `
        ${kzGlow(uid, 170, 124, 98, '#FFB800', 0.34)}
        ${kzSparkles(id, '#FFE066', '#FF6B2B')}
        ${seamlessGround(uid, '#D49A6A', '#6B3423', 'desert', id)}
        <!-- Twin Crenellated Mesopotamian Mudbrick Gate Towers with Lapis-Glazed Battlements -->
        ${[60, 224].map((tx) => `
          <g>
            <!-- Main tower body (3-tone cel shaded) -->
            <rect x="${tx + 4}" y="136" width="48" height="106" rx="5" fill="#C97E50"/>
            <rect x="${tx + 4}" y="136" width="16" height="106" rx="3" fill="#E39D6B"/>
            <rect x="${tx + 34}" y="136" width="18" height="106" rx="3" fill="#8C4B2B" opacity="0.72"/>
            <!-- Glazed Lapis-Blue Frieze Band & Crenellations -->
            <rect x="${tx}" y="126" width="56" height="14" rx="4" fill="#00B4D8"/>
            <rect x="${tx}" y="126" width="56" height="4.5" rx="2" fill="#6BF0FF" opacity="0.7"/>
            <rect x="${tx + 4}" y="116" width="11" height="12" rx="2.5" fill="#00D4E6"/>
            <rect x="${tx + 22.5}" y="116" width="11" height="12" rx="2.5" fill="#00D4E6"/>
            <rect x="${tx + 41}" y="116" width="11" height="12" rx="2.5" fill="#0096C7"/>
            <!-- Recessed arched arrow slits & gold rosettes -->
            <path d="M${tx + 22} 178 L${tx + 22} 158 C${tx + 22} 152 ${tx + 34} 152 ${tx + 34} 158 L${tx + 34} 178 Z" fill="#3B1D14"/>
            <rect x="${tx + 4}" y="192" width="48" height="5" fill="#FFB800" opacity="0.75"/>
            <circle cx="${tx + 28}" cy="208" r="4" fill="#FFE066"/>
          </g>
        `).join('')}
        <!-- Ornate Bronze Akkadian Sun-Disc Royal Standard with Crimson Tassels -->
        <g>
          <!-- Stepped bronze pedestal -->
          <rect x="148" y="228" width="44" height="14" rx="4" fill="#73391E"/>
          <rect x="156" y="218" width="28" height="12" rx="4" fill="#FFB800"/>
          <!-- Standard pole with bronze rings -->
          <rect x="166" y="116" width="8" height="108" rx="4" fill="#73391E"/>
          <rect x="166" y="116" width="3" height="108" rx="1.5" fill="#C97E50"/>
          <rect x="152" y="156" width="36" height="5" rx="2.5" fill="#FFB800"/>
          <!-- Hanging royal crimson & gold tassels -->
          <path d="M156 161 L152 184 M184 161 L188 184" stroke="#FF4D79" stroke-width="4" stroke-linecap="round"/>
          <circle cx="152" cy="186" r="4" fill="#FFE066"/>
          <circle cx="188" cy="186" r="4" fill="#FFE066"/>
          <!-- Spinning Radiant Solar Emblem -->
          <g transform="translate(170, 118)">
            <g class="kz-spin-slow">
              ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `
                <polygon points="0,-42 4,-26 -4,-26" fill="${a % 60 === 0 ? '#FFE066' : '#FFB800'}" transform="rotate(${a})"/>
              `).join('')}
              <circle cx="0" cy="0" r="30" fill="none" stroke="#FFB800" stroke-width="3.5" stroke-dasharray="10 5"/>
            </g>
            <!-- Central 3-tone solar boss -->
            <circle cx="0" cy="0" r="24" fill="#FFB800"/>
            <path d="M-18 -14 A22 22 0 0 1 16 -16" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.8"/>
            <circle cx="0" cy="0" r="15" fill="#FF3D5A"/>
            <circle cx="0" cy="0" r="8" fill="#FFE066"/>
            <circle cx="-2.5" cy="-2.5" r="3" fill="#FFF7DC"/>
          </g>
        </g>
        ${kzBird(94, 220, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'crown')}
        ${kzBird(248, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'helmet')}
      `;

    // #030 Code of Hammurabi — Glazed Ishtar Pillars, Stepped Plinth, Sculpted Basalt Stele & Scales
    case 30:
      return `
        ${kzGlow(uid, 170, 138, 98, '#FFB800', 0.34)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#D4A373', '#5C3A28', 'desert', id)}
        <!-- Flanking Cobalt-Blue Ishtar Glazed-Brick Pillars with Relief Rosettes & Gold Trim -->
        ${[88, 252].map((px) => `
          <g transform="translate(${px}, 176)">
            <rect x="-15" y="-32" width="30" height="96" rx="4" fill="#1D4ED8"/>
            <rect x="-15" y="-32" width="9" height="96" rx="3" fill="#3B82F6" opacity="0.65"/>
            <rect x="3" y="-32" width="12" height="96" rx="3" fill="#172554" opacity="0.72"/>
            <!-- Glazed capital -->
            <rect x="-20" y="-42" width="40" height="12" rx="4" fill="#00D4E6"/>
            <rect x="-20" y="-42" width="40" height="4" rx="2" fill="#B8EEFF" opacity="0.75"/>
            <!-- Golden glazed tile bands & rosette medallions -->
            <rect x="-15" y="-14" width="30" height="5" fill="#FFB800"/>
            <rect x="-15" y="26" width="30" height="5" fill="#FFB800"/>
            <circle cx="0" cy="6" r="7" fill="#FFB800"/>
            <circle cx="0" cy="6" r="3.5" fill="#FFF7DC"/>
          </g>
        `).join('')}
        <!-- Stepped Sandstone Plaza Plinth with 3-Tone Bevels -->
        <rect x="108" y="228" width="124" height="16" rx="5" fill="#E9C46A"/>
        <rect x="170" y="228" width="62" height="16" rx="4" fill="#C9964D" opacity="0.6"/>
        <rect x="122" y="216" width="96" height="14" rx="4" fill="#F4A261"/>
        <rect x="122" y="216" width="96" height="4" rx="2" fill="#FFF7DC" opacity="0.55"/>
        <!-- Sculpted Diorite Basalt Stele of Hammurabi with Sunlit Rim & Relief Arch -->
        <path d="M136 220 L141 100 C143 68 197 68 199 100 L204 220 Z" fill="#1E293B"/>
        <!-- Sunlit top-left edge highlight -->
        <path d="M141 218 L145 102 C147 80 162 74 170 74 C158 78 151 88 150 104 L147 218 Z" fill="#475569" opacity="0.72"/>
        <path d="M148 94 C152 78 164 74 172 74" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.75"/>
        <!-- Right-side deep obsidian terminator shadow -->
        <path d="M170 73 C186 73 197 84 199 100 L204 220 L170 220 Z" fill="#0B1120" opacity="0.78"/>
        <!-- Recessed Relief Arch & Golden Shamash Solar Crest -->
        <path d="M150 128 L150 104 C150 86 190 86 190 104 L190 128 Z" fill="#0F172A"/>
        <circle cx="170" cy="108" r="17" fill="#FFB800"/>
        <circle cx="170" cy="108" r="11" fill="#FFF3B0"/>
        <circle cx="170" cy="108" r="5" fill="#1D4ED8"/>
        <circle cx="168.5" cy="106.5" r="2" fill="#FFF7DC"/>
        <!-- Glowing Carved Cuneiform Law Columns -->
        ${[138, 150, 162, 174, 186, 198, 208].map((ly, idx) => `
          <line x1="${idx % 2 === 0 ? 148 : 152}" y1="${ly}" x2="${idx % 2 === 0 ? 192 : 188}" y2="${ly}" stroke="#FFE066" stroke-width="2.5" stroke-dasharray="10 4 6 4" stroke-linecap="round" opacity="0.88"/>
        `).join('')}
        <!-- Floating Golden Scales of Justice Above the Stele -->
        <g transform="translate(170, 52)">
          <g class="kz-bob">
            <rect x="-2" y="-8" width="4" height="14" rx="2" fill="#FFB800"/>
            <line x1="-28" y1="0" x2="28" y2="0" stroke="#FFB800" stroke-width="4" stroke-linecap="round"/>
            <line x1="-26" y1="-1" x2="26" y2="-1" stroke="#FFF7DC" stroke-width="1.4" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="5" fill="#00F5D4"/>
            <circle cx="-1.5" cy="-1.5" r="2" fill="#FFFFFF"/>
            <!-- Scale chains & golden pans -->
            <path d="M-28 0 L-35 16 M-28 0 L-21 16 M28 0 L21 16 M28 0 L35 16" stroke="#FFE066" stroke-width="1.6"/>
            <path d="M-37 16 Q-28 25 -19 16 Z" fill="#FFB800"/>
            <path d="M19 16 Q28 25 37 16 Z" fill="#FFB800"/>
            <line x1="-35" y1="16" x2="-21" y2="16" stroke="#FFF7DC" stroke-width="1.8"/>
            <line x1="21" y1="16" x2="35" y2="16" stroke="#FFF7DC" stroke-width="1.8"/>
          </g>
        </g>
        ${kzBird(62, 220, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'crown')}
        ${kzBird(276, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #031 Shang Dynasty & Oracle Bones — Multi-Tiered Imperial Palace, Dougong Brackets & Glowing Oracle Bone
    case 31:
      return `
        ${kzGlow(uid, 170, 144, 96, '#FFB800', 0.32)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${seamlessGround(uid, '#7A9E7E', '#1E3A3A', 'hills', id)}
        <!-- Stepped White-Jade Palace Terrace with Balustrade & Imperial Crimson Staircase -->
        <rect x="62" y="224" width="216" height="22" rx="6" fill="#E2E8F0"/>
        <rect x="74" y="210" width="192" height="16" rx="5" fill="#F8FAFC"/>
        <rect x="170" y="210" width="96" height="36" rx="5" fill="#94A3B8" opacity="0.45"/>
        <!-- Jade balustrade posts -->
        ${[78, 102, 126, 214, 238, 262].map((bx) => `
          <rect x="${bx - 2.5}" y="202" width="5" height="10" rx="2" fill="#FFFFFF"/>
        `).join('')}
        <!-- Central Imperial Dragon Staircase -->
        <path d="M148 246 L155 210 L185 210 L192 246 Z" fill="#FFB800"/>
        <path d="M155 210 L170 210 L170 246 L148 246 Z" fill="#FFE066" opacity="0.55"/>
        <line x1="153" y1="220" x2="187" y2="220" stroke="#B5172E" stroke-width="2.5"/>
        <line x1="151" y1="230" x2="189" y2="230" stroke="#B5172E" stroke-width="2.5"/>
        <line x1="149" y1="240" x2="191" y2="240" stroke="#B5172E" stroke-width="2.5"/>
        <!-- Lower Palace Hall (Crimson Wall, Lacquered Pillars, Dougong Brackets & Archway) -->
        <rect x="92" y="158" width="156" height="54" rx="4" fill="#9B1B30"/>
        <rect x="170" y="158" width="78" height="54" rx="4" fill="#590D1B" opacity="0.6"/>
        ${[102, 126, 214, 238].map((px) => `
          <rect x="${px - 4.5}" y="158" width="9" height="54" rx="3" fill="#E63946"/>
          <rect x="${px - 4.5}" y="158" width="3" height="54" rx="1.5" fill="#FF758F" opacity="0.55"/>
          <rect x="${px - 6}" y="158" width="12" height="5" rx="2" fill="#FFB800"/>
        `).join('')}
        <!-- Grand Palace Arch Doorway with Warm Interior Glow -->
        <path d="M152 212 L152 176 C152 164 188 164 188 176 L188 212 Z" fill="#1E1B4B"/>
        <path d="M157 212 L157 179 C157 170 183 170 183 179 L183 212 Z" fill="#FFB800" opacity="0.34"/>
        <!-- Lower Sweeping Upturned Chinese Palace Roof (3-Tone Glazed Imperial Gold & Jade Eaves) -->
        <path d="M58 162 C90 156 106 144 114 134 L226 134 C234 144 250 156 282 162 C266 169 242 167 226 164 L114 164 C98 167 74 169 58 162 Z" fill="#FFB800"/>
        <path d="M68 160 C94 154 108 144 116 136 L170 136 L170 144 L112 146 C96 154 82 159 68 160 Z" fill="#FFF7DC" opacity="0.55"/>
        <path d="M170 134 L226 134 C234 144 250 156 282 162 C266 169 242 167 226 164 L170 164 Z" fill="#C97600" opacity="0.62"/>
        <path d="M66 162 Q170 155 274 162" stroke="#00A896" stroke-width="5" stroke-linecap="round" fill="none"/>
        <!-- Upper Pagoda Pavilion Tier with Inscribed Plaque -->
        <rect x="122" y="102" width="96" height="34" rx="4" fill="#B5172E"/>
        <rect x="170" y="102" width="48" height="34" rx="4" fill="#6E0D1C" opacity="0.6"/>
        <rect x="146" y="107" width="48" height="20" rx="5" fill="#FFB800"/>
        <rect x="150" y="110" width="40" height="14" rx="3" fill="#1E1B4B"/>
        <line x1="158" y1="117" x2="182" y2="117" stroke="#FFE066" stroke-width="2.5" stroke-dasharray="6 4" stroke-linecap="round"/>
        <!-- Upper Sweeping Roof + Golden Finial Spire -->
        <path d="M88 106 C116 100 134 86 144 74 L196 74 C206 86 224 100 252 106 C236 112 216 110 198 108 L142 108 C124 110 104 112 88 106 Z" fill="#FFB800"/>
        <path d="M98 104 C120 98 136 86 146 76 L170 76 L170 84 L144 86 C130 96 114 102 98 104 Z" fill="#FFF7DC" opacity="0.55"/>
        <path d="M170 74 L196 74 C206 86 224 100 252 106 C236 112 216 110 198 108 L170 108 Z" fill="#C97600" opacity="0.62"/>
        <path d="M96 106 Q170 99 244 106" stroke="#00F5D4" stroke-width="4" stroke-linecap="round" fill="none"/>
        <rect x="166" y="54" width="8" height="22" rx="4" fill="#FFE066"/>
        <circle cx="170" cy="51" r="6.5" fill="#FF4D79"/>
        <circle cx="168" cy="49" r="2.2" fill="#FFF7DC"/>
        <!-- Swaying Glowing Red & Gold Chinese Lanterns -->
        ${[86, 254].map((lx, i) => `
          <g transform="translate(${lx}, 165)">
            <g class="kz-sway" style="animation-delay:${i * 0.5}s">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#FFE066" stroke-width="2"/>
              <ellipse cx="0" cy="15" rx="7.5" ry="9" fill="#FF3D5A"/>
              <ellipse cx="-2" cy="14" rx="3" ry="6" fill="#FF85A1" opacity="0.65"/>
              <rect x="-4.5" y="6" width="9" height="2.5" rx="1" fill="#FFE066"/>
              <rect x="-4.5" y="23" width="9" height="2.5" rx="1" fill="#FFE066"/>
              <line x1="0" y1="25" x2="0" y2="31" stroke="#FFB800" stroke-width="2"/>
            </g>
          </g>
        `).join('')}
        ${kzBird(62, 220, 0.85, '#00E07A', '#00A878', '#FFB800', false, 'none')}
        ${kzBird(276, 220, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'crown')}
      `;

    // #037 Athenian Democracy — Marble Pnyx Steps, Terracotta Ballot Urn with Handles & Dropping Pebbles
    case 37:
      return `
        ${kzGlow(uid, 170, 140, 96, '#00D4E6', 0.3)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${kzTree(42, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#E6D5B8', '#5D7299', 'hills', id)}
        <!-- Marble Pnyx Semicircular Assembly Steps with 3-Tone Shading -->
        <path d="M68 242 C92 214 248 214 272 242 Z" fill="#C4D7F5"/>
        <path d="M94 230 C118 206 222 206 246 230 Z" fill="#EBF3FF"/>
        <path d="M118 218 C138 204 202 204 222 218 Z" fill="#FFFFFF"/>
        <!-- Giant Terracotta Athenian Ballot Hydria Urn with Curved Handles, Meander Band & Specular Sheen -->
        <g transform="translate(170, 166)">
          <!-- Contact shadow on marble plinth -->
          <ellipse cx="0" cy="54" rx="34" ry="6" fill="#2A3E66" opacity="0.32"/>
          <!-- Twin curved amphora handles -->
          <path d="M-32 -28 C-56 -24 -56 8 -34 14" fill="none" stroke="#D94E1F" stroke-width="8" stroke-linecap="round"/>
          <path d="M-32 -28 C-52 -24 -52 6 -34 12" fill="none" stroke="#FF8C5A" stroke-width="3" stroke-linecap="round"/>
          <path d="M32 -28 C56 -24 56 8 34 14" fill="none" stroke="#A63414" stroke-width="8" stroke-linecap="round"/>
          <!-- Urn pedestal foot -->
          <path d="M-24 52 L24 52 L18 42 L-18 42 Z" fill="#1C3564"/>
          <rect x="-28" y="48" width="56" height="7" rx="3.5" fill="#FFB800"/>
          <!-- Terracotta vessel body (3-tone cel shaded) -->
          <path d="M-28 -36 L28 -36 C48 -8 46 34 22 48 L-22 48 C-46 34 -48 -8 -28 -36 Z" fill="#FF6B2B"/>
          <!-- Warm sunlit left terracotta highlight -->
          <path d="M-26 -34 C-42 -8 -40 28 -18 44 C-28 24 -28 -6 -14 -34 Z" fill="#FF9E6D" opacity="0.72"/>
          <path d="M-30 -20 C-36 -4 -34 16 -24 30" stroke="#FFF7DC" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.75"/>
          <!-- Cool burnt-sienna right terminator shadow -->
          <path d="M2 -36 L28 -36 C48 -8 46 34 22 48 L2 48 C18 30 20 -6 2 -36 Z" fill="#B53814" opacity="0.62"/>
          <!-- Decorative Athenian Black-Figure Band & Golden Dots -->
          <rect x="-40" y="-4" width="80" height="16" rx="4" fill="#182C54"/>
          <line x1="-38" y1="-4" x2="38" y2="-4" stroke="#FFB800" stroke-width="2.2"/>
          <line x1="-38" y1="12" x2="38" y2="12" stroke="#FFB800" stroke-width="2.2"/>
          ${[-24, -12, 0, 12, 24].map((dx, i) => `
            <circle cx="${dx}" cy="4" r="3.2" fill="${i % 2 === 0 ? '#FFE066' : '#00F5D4'}"/>
          `).join('')}
          <!-- Flared urn collar & mouth -->
          <rect x="-36" y="-45" width="72" height="12" rx="6" fill="#FFB800"/>
          <rect x="-34" y="-44" width="44" height="4" rx="2" fill="#FFF7DC" opacity="0.7"/>
          <ellipse cx="0" cy="-45" rx="30" ry="5" fill="#182C54"/>
        </g>
        <!-- Glowing Voting Pebbles (Psephoi) Dropping into the Ballot Urn -->
        <g transform="translate(156, 94)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="8" fill="#00F5D4"/>
            <circle cx="-2.5" cy="-2.5" r="3" fill="#FFFFFF" opacity="0.8"/>
          </g>
        </g>
        <g transform="translate(184, 82)">
          <g class="kz-bob" style="animation-delay:0.6s">
            <circle cx="0" cy="0" r="8" fill="#FFE066"/>
            <circle cx="-2.5" cy="-2.5" r="3" fill="#FFFFFF" opacity="0.8"/>
          </g>
        </g>
        <circle class="kz-bob" style="animation-delay:0.3s" cx="170" cy="108" r="5.5" fill="#FF4D79"/>
        ${kzBird(84, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(256, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'laurel')}
      `;

    // #038 Alexander & The Hellenistic World — 3-Tiered Pharos Lighthouse of Alexandria & Radiant Beacon
    case 38:
      return `
        ${kzGlow(uid, 170, 84, 84, '#FFE066', 0.42)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        <!-- Sweeping Golden Lighthouse Beams Across the Mediterranean Sky -->
        <path class="kz-pulse-soft" d="M170 84 L28 36 L28 122 Z" fill="#FFE066" opacity="0.22"/>
        <path class="kz-pulse-soft" d="M170 84 L312 36 L312 122 Z" fill="#FFE066" opacity="0.22"/>
        <path class="kz-pulse-soft" style="animation-delay:0.5s" d="M170 84 L36 62 L36 96 Z" fill="#FFF7DC" opacity="0.18"/>
        <path class="kz-pulse-soft" style="animation-delay:0.5s" d="M170 84 L304 62 L304 96 Z" fill="#FFF7DC" opacity="0.18"/>
        <!-- Iconic 3-Tiered Pharos Lighthouse of Alexandria (3-Tone Limestone, Columns & Lantern Dome) -->
        <g>
          <!-- Sea-wall base terrace -->
          <rect x="116" y="232" width="108" height="14" rx="5" fill="#B59F82"/>
          <!-- Tier 1: Massive Tapering Square Limestone Base -->
          <polygon points="128,236 134,174 206,174 212,236" fill="#E8D8BE"/>
          <polygon points="128,236 134,174 152,174 148,236" fill="#FFF7E6"/>
          <polygon points="170,174 206,174 212,236 170,236" fill="#C4AD8D"/>
          <!-- Arched harbour portal & windows -->
          <path d="M160 236 L160 206 C160 198 180 198 180 206 L180 236 Z" fill="#182C54"/>
          <rect x="142" y="188" width="8" height="14" rx="4" fill="#182C54"/>
          <rect x="190" y="188" width="8" height="14" rx="4" fill="#182C54"/>
          <!-- Tier 1 Cornice & Corner Triton Statues -->
          <rect x="128" y="170" width="84" height="8" rx="3" fill="#FFB800"/>
          <rect x="128" y="170" width="44" height="3" rx="1.5" fill="#FFF7DC" opacity="0.7"/>
          <!-- Tier 2: Octagonal Middle Tower -->
          <polygon points="140,170 145,124 195,124 200,170" fill="#F2E6D2"/>
          <polygon points="140,170 145,124 158,124 155,170" fill="#FFFFFF"/>
          <polygon points="170,124 195,124 200,170 170,170" fill="#CEBA9B"/>
          <rect x="165" y="136" width="10" height="18" rx="5" fill="#00D4E6"/>
          <rect x="138" y="120" width="64" height="7" rx="3" fill="#FFB800"/>
          <!-- Tier 3: Open Pillared Cylindrical Lantern Tholos -->
          <rect x="150" y="92" width="40" height="28" rx="4" fill="#182C54" opacity="0.75"/>
          ${[153, 163, 175, 185].map((cx) => `
            <rect x="${cx}" y="92" width="4.5" height="28" rx="2" fill="#FFF8E7"/>
          `).join('')}
          <!-- Glowing Bronze Mirror Beacon Flame inside Tholos -->
          <g class="kz-flame">
            <circle cx="170" cy="104" r="14" fill="#FF6B2B" opacity="0.65"/>
            <circle cx="170" cy="104" r="10" fill="#FFB800"/>
            <circle cx="170" cy="104" r="5.5" fill="#FFFFFF"/>
          </g>
          <!-- Turquoise Conical Dome & Golden Helios Finial -->
          <path d="M146 92 Q170 64 194 92 Z" fill="#00D4E6"/>
          <path d="M170 64 Q186 78 194 92 L170 92 Z" fill="#0088B8" opacity="0.65"/>
          <rect x="168" y="54" width="4" height="14" rx="2" fill="#FFB800"/>
          <circle cx="170" cy="52" r="4.5" fill="#FFE066"/>
        </g>
        ${seamlessGround(uid, '#00B4D8', '#023E8A', 'ocean', id)}
        ${kzBird(80, 214, 0.86, '#FFB800', '#FF6B2B', '#FF4D79', false, 'helmet')}
        ${kzBird(260, 216, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'laurel')}
      `;

    // #040 Opening of the Silk Road — Glowing Silk Ribbon Arch, Oasis & Detailed Bactrian Camel Caravan
    case 40:
      return `
        ${kzGlow(uid, 170, 122, 98, '#FF4D79', 0.32)}
        ${kzMountainRange(12, 166, '#3B1D4A', '#5C2A6E', '#FFD1A9')}
        <!-- Flowing Multi-Layered Shimmering Silk Ribbon Across the Sky -->
        <path d="M24 146 C94 82 184 168 316 98" fill="none" stroke="#FF4D79" stroke-width="14" stroke-linecap="round" opacity="0.45"/>
        <path d="M24 144 C94 80 184 166 316 96" fill="none" stroke="#FF4D79" stroke-width="9" stroke-linecap="round" opacity="0.82"/>
        <path class="kz-dash" d="M24 144 C94 80 184 166 316 96" fill="none" stroke="#FFE066" stroke-width="3.5" stroke-dasharray="14 8" stroke-linecap="round"/>
        <!-- Detailed Kurzgesagt Bactrian Caravan Camel with 3-Tone Fur, Embroidered Saddlebags & Tassels -->
        <g transform="translate(170, 192)">
          <g class="kz-bob">
            <!-- Ground contact shadow -->
            <ellipse cx="4" cy="48" rx="46" ry="6" fill="#592818" opacity="0.35"/>
            <!-- Back legs (cool shadow) -->
            <path d="M-12 16 L-10 46 M26 16 L32 46" stroke="#9E622B" stroke-width="6.5" stroke-linecap="round"/>
            <!-- Front legs (warm mid-tone + hooves) -->
            <path d="M-28 16 L-32 46 M14 16 L12 46" stroke="#D9984A" stroke-width="6.5" stroke-linecap="round"/>
            <rect x="-35" y="42" width="7" height="5" rx="2" fill="#4A2115"/>
            <rect x="9" y="42" width="7" height="5" rx="2" fill="#4A2115"/>
            <!-- Tail with tuft -->
            <path d="M-36 4 Q-48 12 -46 24" stroke="#B87835" stroke-width="4" stroke-linecap="round" fill="none"/>
            <circle cx="-46" cy="25" r="4" fill="#7D4B1E"/>
            <!-- Sculpted Bactrian Camel Body & Twin Humps (3-tone cel shaded) -->
            <ellipse cx="0" cy="6" rx="40" ry="19" fill="#E3A857"/>
            <path d="M-34 14 C-12 24 22 24 38 8 C26 22 -12 28 -34 14 Z" fill="#B57532" opacity="0.72"/>
            <circle cx="-14" cy="-14" r="14.5" fill="#E8B264"/>
            <circle cx="-17" cy="-18" r="7" fill="#FFE09E" opacity="0.6"/>
            <circle cx="12" cy="-13" r="13.5" fill="#D49544"/>
            <!-- Graceful Curved Neck & Expressive Camel Head -->
            <path d="M28 6 C42 -2 48 -24 58 -24 C66 -22 62 -4 44 12 Z" fill="#E3A857"/>
            <path d="M32 2 C42 -6 48 -20 55 -22" stroke="#FFE09E" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.65"/>
            <!-- Head, snout, ear & cheerful eye -->
            <ellipse cx="62" cy="-21" rx="11" ry="7.5" fill="#E8B264"/>
            <circle cx="54" cy="-28" r="3.5" fill="#D49544"/>
            <circle cx="62" cy="-22.5" r="2.2" fill="#182C54"/>
            <circle cx="61.2" cy="-23.2" r="0.8" fill="#FFFFFF"/>
            <!-- Crimson bridle & golden neck bell -->
            <path d="M54 -15 Q62 -12 68 -16" stroke="#FF4D79" stroke-width="2.5" fill="none"/>
            <circle cx="48" cy="-4" r="4.5" fill="#FFB800"/>
            <circle cx="47" cy="-5" r="1.5" fill="#FFF7DC"/>
            <!-- Embroidered Silk Cargo Packs, Rolled Bolts & Hanging Tassels -->
            <rect x="-30" y="-14" width="60" height="8" rx="4" fill="#FFB800"/>
            <rect x="-26" y="-12" width="24" height="20" rx="6" fill="#00D4E6"/>
            <rect x="-26" y="-12" width="24" height="6" rx="3" fill="#6BF0FF" opacity="0.65"/>
            <line x1="-22" y1="0" x2="-6" y2="0" stroke="#FFE066" stroke-width="2.5" stroke-dasharray="4 3"/>
            <rect x="2" y="-10" width="24" height="20" rx="6" fill="#FF4D79"/>
            <rect x="2" y="-10" width="24" height="6" rx="3" fill="#FF85A1" opacity="0.65"/>
            <line x1="6" y1="2" x2="22" y2="2" stroke="#FFE066" stroke-width="2.5" stroke-dasharray="4 3"/>
            <!-- Hanging crimson & gold tassels -->
            <circle cx="-14" cy="12" r="3" fill="#FFE066"/>
            <circle cx="14" cy="14" r="3" fill="#00F5D4"/>
          </g>
        </g>
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#9E622B', 'desert', id)}
        ${kzBird(276, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #042 Invention of Paper — Jointed Bamboo Drying Rack, Hanging Mulberry Sheets & Coopered Pulp Vat
    case 42:
      return `
        ${kzGlow(uid, 170, 140, 96, '#6BF0FF', 0.3)}
        ${kzSparkles(id, '#FFF3B0', '#00F5D4')}
        ${kzTree(44, 240, 0.86, '#00A878', '#7CFF6B', '#009E60', 'pine')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- Jointed Bamboo Drying Rack with Hemp Lashings -->
        <g>
          <!-- Vertical bamboo poles with 3-tone shading & nodes -->
          <rect x="84" y="102" width="9" height="142" rx="4.5" fill="#00A878"/>
          <rect x="84" y="102" width="3.5" height="142" rx="2" fill="#7CFF6B" opacity="0.6"/>
          <rect x="247" y="102" width="9" height="142" rx="4.5" fill="#008C62"/>
          <rect x="247" y="102" width="3.5" height="142" rx="2" fill="#00E07A" opacity="0.55"/>
          <!-- Horizontal crossbar with nodes -->
          <rect x="72" y="104" width="196" height="9" rx="4.5" fill="#00D47E"/>
          <rect x="74" y="105" width="192" height="3" rx="1.5" fill="#B7FF9E" opacity="0.7"/>
          ${[122, 170, 218].map((nx) => `<rect x="${nx - 1.5}" y="103" width="3" height="11" rx="1.5" fill="#085C43"/>`).join('')}
          <!-- Hemp rope lashings at corners -->
          <rect x="81" y="101" width="15" height="15" rx="4" fill="#FFB800"/>
          <rect x="244" y="101" width="15" height="15" rx="4" fill="#FFB800"/>
        </g>
        <!-- Three Swaying Luminous Mulberry Paper Sheets with Calligraphy & Red Seals -->
        ${[104, 151, 198].map((px, i) => `
          <g transform="translate(${px}, 111)">
            <g class="kz-sway" style="animation-delay:${(i * 0.45).toFixed(2)}s">
              <!-- Wooden drying peg clips -->
              <rect x="6" y="-4" width="6" height="9" rx="2" fill="#8C4227"/>
              <rect x="28" y="-4" width="6" height="9" rx="2" fill="#8C4227"/>
              <!-- Soft shadow behind sheet -->
              <rect x="3" y="4" width="40" height="58" rx="6" fill="#0A3B36" opacity="0.28"/>
              <!-- Mulberry paper sheet with warm deckle highlight -->
              <rect x="0" y="0" width="40" height="58" rx="6" fill="#FFF8E7"/>
              <rect x="0" y="0" width="14" height="58" rx="5" fill="#FFFFFF" opacity="0.65"/>
              <rect x="28" y="0" width="12" height="58" rx="5" fill="#E8DCC2" opacity="0.5"/>
              <!-- Brush-ink calligraphy & vermilion stamp seal -->
              <rect x="7" y="11" width="26" height="4.5" rx="2" fill="${i === 1 ? '#FF4D79' : '#00B4D8'}"/>
              <rect x="7" y="21" width="22" height="3.5" rx="1.8" fill="#475569"/>
              <rect x="7" y="30" width="25" height="3.5" rx="1.8" fill="#475569"/>
              <rect x="7" y="39" width="16" height="3.5" rx="1.8" fill="#64748B"/>
              <rect x="25" y="42" width="9" height="9" rx="2" fill="#E63946"/>
            </g>
          </g>
        `).join('')}
        <!-- Coopered Wooden Pulp Mixing Tub & Bamboo Deckle Screen -->
        <g transform="translate(170, 214)">
          <ellipse cx="0" cy="24" rx="52" ry="7" fill="#062E26" opacity="0.38"/>
          <path d="M-48 -14 L48 -14 L42 22 C42 26 -42 26 -42 22 Z" fill="#8C4227"/>
          <path d="M-48 -14 L-16 -14 L-18 24 L-42 22 Z" fill="#B5653B"/>
          <path d="M16 -14 L48 -14 L42 22 L14 24 Z" fill="#59221A" opacity="0.7"/>
          <!-- Brass hoop on tub -->
          <rect x="-48" y="4" width="96" height="6" rx="3" fill="#FFB800"/>
          <!-- Shimmering white-cyan fiber pulp surface -->
          <ellipse cx="0" cy="-14" rx="48" ry="10" fill="#B8EEFF"/>
          <ellipse cx="-6" cy="-15" rx="32" ry="6" fill="#FFFFFF" opacity="0.8"/>
          <!-- Wooden stirring paddle -->
          <rect x="18" y="-34" width="6" height="24" rx="3" fill="#D48C5E" transform="rotate(20 21 -22)"/>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(268, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #045 Fall of Western Rome — Weathered Triumphal Arch with Fluted Pilasters, Voussoirs, Fallen Drum & Ivy
    case 45:
      return `
        ${kzGlow(uid, 170, 126, 98, '#FF4D79', 0.34)}
        <!-- Setting Imperial Crimson Sun -->
        <circle cx="170" cy="126" r="42" fill="#FF6B2B" opacity="0.28"/>
        <circle cx="170" cy="126" r="26" fill="#FFB800" opacity="0.45"/>
        ${kzTree(44, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(296, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#5C3D6E', '#2A183B', 'hills', id)}
        <!-- Weathered Roman Triumphal Arch with Fractured Attic, Fluted Pilasters & Keystone Voussoirs -->
        <g>
          <!-- Main travertine marble arch silhouette -->
          <path d="M88 244 L88 124 C88 114 120 112 136 122 L150 138 L166 128 L184 118 C210 110 252 116 252 130 L252 244 L210 244 L210 184 C210 154 130 154 130 184 L130 244 Z" fill="#DEC8AB"/>
          <!-- Sunlit left edge highlight -->
          <path d="M88 244 L88 124 C88 116 106 114 116 116 L104 124 L104 244 Z" fill="#F5E8D3" opacity="0.8"/>
          <!-- Cool dusk shadow on right pier & inner arch soffit -->
          <path d="M210 118 C232 118 252 124 252 130 L252 244 L210 244 Z" fill="#A89074" opacity="0.78"/>
          <path d="M130 244 L130 184 C130 154 210 154 210 184 L200 184 C200 164 140 164 140 184 L140 244 Z" fill="#8C745D" opacity="0.72"/>
          <!-- Broken entablature cornice ledge -->
          <rect x="82" y="140" width="66" height="8" rx="3" fill="#F5E8D3"/>
          <rect x="188" y="140" width="70" height="8" rx="3" fill="#C4AD8D"/>
          <!-- Fluted pilasters on left and right piers -->
          ${[96, 114, 222, 240].map((px) => `
            <rect x="${px}" y="152" width="6" height="88" rx="2" fill="#B59B7D" opacity="0.55"/>
          `).join('')}
          <!-- Carved arch voussoir ring & central keystone -->
          <path d="M130 184 C130 152 210 152 210 184" fill="none" stroke="#F5E8D3" stroke-width="5"/>
          <polygon points="164,154 176,154 173,166 167,166" fill="#FFF7DC"/>
          <!-- Weathering cracks -->
          <path d="M148 138 L154 150 L149 158 M204 148 L198 160" stroke="#6E5847" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.65"/>
          <!-- Fallen marble column drum on the ground -->
          <g transform="translate(170, 232) rotate(-8)">
            <rect x="-18" y="-8" width="36" height="16" rx="6" fill="#C4AD8D"/>
            <ellipse cx="-18" cy="0" rx="5" ry="8" fill="#F5E8D3"/>
            <line x1="-10" y1="-3" x2="12" y2="-3" stroke="#9E866B" stroke-width="2"/>
            <line x1="-10" y1="3" x2="12" y2="3" stroke="#9E866B" stroke-width="2"/>
          </g>
          <!-- Lush Climbing Emerald Ivy Vines -->
          <path d="M96 144 Q112 170 100 202 Q116 222 106 242" stroke="#00B86B" stroke-width="4" stroke-linecap="round" fill="none"/>
          <circle cx="109" cy="172" r="5.5" fill="#7CFF6B"/>
          <circle cx="99" cy="196" r="6" fill="#00E07A"/>
          <circle cx="111" cy="218" r="5" fill="#7CFF6B"/>
          <circle cx="242" cy="146" r="4.5" fill="#00E07A"/>
          <circle cx="236" cy="160" r="3.5" fill="#7CFF6B"/>
        </g>
        ${kzBird(80, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', false, 'laurel')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #047 Woodblock Printing in East Asia — Carved Cherrywood Stamp Block, Vermilion Seals & Ink Roller
    case 47:
      return `
        ${kzGlow(uid, 170, 144, 96, '#FF4D79', 0.32)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${seamlessGround(uid, '#7D3B24', '#3B1810', 'hills', id)}
        <ellipse cx="170" cy="224" rx="74" ry="8" fill="#1F0B08" opacity="0.38"/>
        <!-- Carved Cherrywood Woodblock Slab with 3-Tone Bevel, Raised Vermilion Characters & Roller -->
        <g transform="translate(170, 166)">
          <g class="kz-bob">
            <!-- Extruded woodblock thickness -->
            <rect x="-80" y="-30" width="160" height="70" rx="14" fill="#4A1D12"/>
            <!-- Main beveled cherrywood printing slab -->
            <rect x="-80" y="-38" width="160" height="70" rx="14" fill="#9E4B2B"/>
            <rect x="-80" y="-38" width="160" height="70" rx="14" fill="none" stroke="#FFB800" stroke-width="3.5"/>
            <path d="M-66 -37 L66 -37" stroke="#FFF7DC" stroke-width="2.5" stroke-linecap="round" opacity="0.72"/>
            <!-- Recessed carved dark-walnut matrix bed -->
            <rect x="-68" y="-26" width="136" height="46" rx="8" fill="#4A1C12"/>
            <!-- Raised Relief Seal-Script Woodblock Characters (3-Tone Vermilion & Gold) -->
            ${[-54, -14, 26].map((cx, i) => `
              <g transform="translate(${cx}, -16)">
                <rect x="0" y="3" width="28" height="28" rx="6" fill="#2B0E0A"/>
                <rect x="0" y="0" width="28" height="28" rx="6" fill="${i === 1 ? '#FFB800' : '#FF3D5A'}"/>
                <rect x="2" y="2" width="24" height="6" rx="3" fill="${i === 1 ? '#FFF7DC' : '#FF85A1'}" opacity="0.65"/>
                <!-- Stylized carved ideogram strokes -->
                <path d="M7 10 L21 10 M14 6 L14 22 M8 17 L20 17" stroke="${i === 1 ? '#59221A' : '#FFF7DC'}" stroke-width="2.6" stroke-linecap="round"/>
              </g>
            `).join('')}
            <!-- Ornate Vermilion Ink Roller (Brayer) Hovering Above -->
            <g transform="translate(0, -58)">
              <!-- Wooden axle handle -->
              <rect x="-66" y="-3" width="132" height="6" rx="3" fill="#FFB800"/>
              <circle cx="-66" cy="0" r="5" fill="#D48C5E"/>
              <circle cx="66" cy="0" r="5" fill="#D48C5E"/>
              <!-- Inked cylindrical roller drum (3-tone) -->
              <rect x="-48" y="-11" width="96" height="22" rx="10" fill="#FF3D5A"/>
              <rect x="-44" y="-9" width="88" height="6" rx="3" fill="#FF85A1" opacity="0.75"/>
              <rect x="-44" y="4" width="88" height="5" rx="2.5" fill="#A6142F" opacity="0.7"/>
            </g>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(266, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'glasses')}
      `;

    default:
      return null;
  }
}
