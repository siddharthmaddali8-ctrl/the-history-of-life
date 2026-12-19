// Dedicated Event-Specific Kurzgesagt Landmark Dioramas
// Gives iconic milestones across all eras unmistakably relevant illustrations!
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzMountainRange,
  kzSparkles,
  kzTree,
  seamlessGround
} from './helpers.js?v=19';

export function renderLandmarkScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #004 Invention of Clothing — Woven Tunic & Bone Needle
    case 4:
      return `
        ${kzGlow(uid, 170, 146, 90, c1, 0.28)}
        ${kzSparkles(id, c2, c3)}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#5C4D7D', '#26234A', 'hills', id)}
        <!-- Grounded loom shadow -->
        <ellipse cx="170" cy="244" rx="76" ry="7" fill="#181230" opacity="0.48"/>
        <!-- Upright Wooden Paleolithic Loom Frame with 3-Tone Cel-Shading & Lashed Bindings -->
        <rect x="104" y="88" width="14" height="156" rx="4" fill="#9E4F2F"/>
        <rect x="112" y="88" width="6" height="156" rx="2" fill="#6E321C"/>
        <rect x="106" y="90" width="3" height="152" rx="1.5" fill="#E39B6D" opacity="0.55"/>
        <rect x="222" y="88" width="14" height="156" rx="4" fill="#9E4F2F"/>
        <rect x="230" y="88" width="6" height="156" rx="2" fill="#6E321C"/>
        <rect x="224" y="90" width="3" height="152" rx="1.5" fill="#E39B6D" opacity="0.55"/>
        <!-- Top Crossbeam & Lower Heddle Bar -->
        <rect x="94" y="82" width="152" height="16" rx="5" fill="#C47843"/>
        <rect x="94" y="92" width="152" height="6" rx="2.5" fill="#8C4B24"/>
        <rect x="98" y="84" width="96" height="3.5" rx="1.5" fill="#FFF7DC" opacity="0.72"/>
        <!-- Rawhide corner lashings -->
        <rect x="102" y="81" width="18" height="18" rx="3" fill="#E8C79B" opacity="0.88"/>
        <rect x="220" y="81" width="18" height="18" rx="3" fill="#E8C79B" opacity="0.88"/>
        <!-- Hanging stone loom warp weights at bottom -->
        <g stroke="#E8D5B5" stroke-width="1.6" opacity="0.7">
          ${[132, 150, 168, 186, 204].map((wx) => `
            <line x1="${wx}" y1="216" x2="${wx}" y2="232"/>
            <ellipse cx="${wx}" cy="234" rx="5" ry="6" fill="#7D94B8" stroke="none"/>
          `).join('')}
        </g>
        <!-- Richly Textured Woven Tapestry Tunic with 3-Tone Fold Shading & Tribal Chevron Motifs -->
        <rect x="124" y="98" width="92" height="120" rx="4" fill="${c1}"/>
        <rect x="190" y="98" width="26" height="120" rx="3" fill="#181230" opacity="0.22"/>
        <rect x="124" y="98" width="10" height="120" rx="2" fill="#FFF7DC" opacity="0.2"/>
        <!-- Subtle vertical warp thread texture -->
        <g stroke="#FFF7DC" stroke-width="1" opacity="0.22">
          ${[136, 148, 160, 172, 184, 196, 208].map((tx) => `<line x1="${tx}" y1="100" x2="${tx}" y2="216"/>`).join('')}
        </g>
        <!-- Dyed horizontal weave bands & geometric diamonds -->
        <rect x="124" y="120" width="92" height="18" fill="${c2}"/>
        <rect x="124" y="164" width="92" height="18" fill="${c3}"/>
        <rect x="124" y="198" width="92" height="10" fill="${c2}" opacity="0.85"/>
        <path d="M126 150 L142 138 L158 150 L174 138 L190 150 L206 138 L214 146" stroke="#FFF7DC" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <!-- Woven diamond accents -->
        ${[142, 170, 198].map((dx) => `<polygon points="${dx},124 ${dx + 6},129 ${dx},134 ${dx - 6},129" fill="#FFF7DC" opacity="0.85"/>`).join('')}
        ${[142, 170, 198].map((dx) => `<polygon points="${dx},168 ${dx + 6},173 ${dx},178 ${dx - 6},173" fill="#FFF7DC" opacity="0.85"/>`).join('')}
        <!-- Glowing spun thread trailing from needle into the weave -->
        <path d="M214 172 Q238 192 252 174 Q266 154 252 132" stroke="#FFE066" stroke-width="2.8" stroke-linecap="round" fill="none" opacity="0.9"/>
        <circle class="kz-twinkle" cx="242" cy="182" r="2.8" fill="#FFF7DC"/>
        <circle class="kz-twinkle" style="animation-delay:0.6s" cx="260" cy="160" r="2.4" fill="#FFE066"/>
        <!-- Carved wooden weaving shuttle resting across lower tapestry -->
        <path d="M138 202 Q170 194 202 202 Q170 210 138 202 Z" fill="#C47843"/>
        <rect x="156" y="199" width="28" height="6" rx="3" fill="#FFE066"/>
        <!-- 3 Natural Dye Pots (Crimson Ochre, Indigo, Saffron Gold) + Rolled Cloth Bolt -->
        <g transform="translate(274, 228)">
          <ellipse cx="0" cy="10" rx="22" ry="4.5" fill="#181230" opacity="0.5"/>
          <path d="M-20 0 C-20 10 -6 10 -6 0 Z" fill="#4E3B63"/>
          <ellipse cx="-13" cy="0" rx="7" ry="2.6" fill="#FF4D79"/>
          <path d="M-4 2 C-4 12 10 12 10 2 Z" fill="#4E3B63"/>
          <ellipse cx="3" cy="2" rx="7" ry="2.6" fill="#00D4E6"/>
          <path d="M11 0 C11 10 24 10 24 0 Z" fill="#4E3B63"/>
          <ellipse cx="17.5" cy="0" rx="6.5" ry="2.4" fill="#FFB800"/>
          <line x1="2" y1="-10" x2="4" y2="2" stroke="#E8C79B" stroke-width="2" stroke-linecap="round"/>
        </g>
        <!-- Carved Ivory Bone Needle with 3-Tone Shading & Eye -->
        <g transform="translate(252, 152) rotate(-32)">
          <g class="kz-bob">
            <path d="M-4.5 -34 C-4.5 -40 4.5 -40 4.5 -34 L3.5 24 L0 40 L-3.5 24 Z" fill="#FFF7DC"/>
            <path d="M0 -39 C4.5 -39 4.5 -34 4.5 -34 L3.5 24 L0 40 Z" fill="#E3CCA1"/>
            <ellipse cx="0" cy="-27" rx="2.2" ry="4.5" fill="#182C54"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #008 First Musical Instruments — Bone Flute & Floating Music Notes
    case 8:
      return `
        ${kzGlow(uid, 170, 142, 90, c2, 0.28)}
        ${kzSparkles(id, c2, c3)}
        ${kzTree(44, 240, 0.85, '#6B3423', '#FF85A1', '#9B5CFF', 'round')}
        ${seamlessGround(uid, c1, '#26234A', 'hills', id)}
        <!-- Concentric golden sound-wave arcs radiating from the flute -->
        <g fill="none" stroke="#FFE066" stroke-width="2.5" stroke-linecap="round" opacity="0.45">
          <path d="M128 118 Q160 88 198 96"/>
          <path d="M116 104 Q158 68 208 80"/>
        </g>
        <!-- Tilted Paleolithic Vulture-Bone Flute with Flared Articular Ends, Blowing Notch & 3-Tone Ivory Shading -->
        <g transform="translate(170, 162) rotate(-24)">
          <g class="kz-bob">
            <!-- Grounded subtle flute shadow -->
            <rect x="-86" y="16" width="172" height="8" rx="4" fill="#131630" opacity="0.28"/>
            <!-- Flared articular bone knuckle ends (epiphyses) -->
            <ellipse cx="-82" cy="-5" rx="10" ry="11" fill="#FFF7DC"/>
            <ellipse cx="-82" cy="6" rx="10" ry="11" fill="#E3CCA1"/>
            <ellipse cx="82" cy="-5" rx="9" ry="10" fill="#FFF7DC"/>
            <ellipse cx="82" cy="5" rx="9" ry="10" fill="#D9BE8F"/>
            <!-- Main cylindrical hollow bone shaft -->
            <rect x="-82" y="-13" width="164" height="26" rx="12" fill="#FFF5D6"/>
            <rect x="-82" y="2" width="164" height="11" rx="5.5" fill="#DFC596"/>
            <!-- Sunlit top specular ridge -->
            <rect x="-74" y="-10" width="148" height="4.5" rx="2.2" fill="#FFFFFF" opacity="0.82"/>
            <!-- V-shaped Paleolithic blowing notch at mouthpiece -->
            <polygon points="-86,-4 -72,0 -86,4" fill="#2A1D3D"/>
            <!-- Rawhide grip wrapping near mouthpiece -->
            <rect x="-66" y="-13.5" width="12" height="27" rx="3" fill="#B55B3C"/>
            <rect x="-66" y="2" width="12" height="11.5" rx="2" fill="#7D3822"/>
            <!-- 5 Beveled Finger Holes with Recessed Rim Shading -->
            ${[-40, -15, 10, 35, 60].map((hx) => `
              <circle cx="${hx}" cy="0" r="6.5" fill="#C9AD7D"/>
              <circle cx="${hx}" cy="0.6" r="5" fill="#182C54"/>
              <path d="M${hx - 4} -1.5 A4.5 4.5 0 0 1 ${hx + 4} -1.5" stroke="#0B1528" stroke-width="1.5" fill="none"/>
            `).join('')}
          </g>
        </g>
        <!-- Floating Glowing Music Notes with Subtle Aura & Highlight -->
        <g class="kz-float-up">
          <circle cx="116" cy="96" r="14" fill="${c3}" opacity="0.22"/>
          <ellipse cx="116" cy="96" rx="10" ry="8" transform="rotate(-18 116 96)" fill="${c3}"/>
          <rect x="123" y="62" width="5" height="34" rx="2.5" fill="${c3}"/>
          <path d="M123 62 L148 55 L148 64 L123 71 Z" fill="${c3}"/>
          <circle cx="113" cy="93" r="2.2" fill="#FFF7DC" opacity="0.75"/>
        </g>
        <g class="kz-float-up" style="animation-delay:0.8s">
          <circle cx="216" cy="84" r="13" fill="${c1}" opacity="0.22"/>
          <ellipse cx="216" cy="84" rx="9" ry="7.2" transform="rotate(-18 216 84)" fill="${c1}"/>
          <rect x="222" y="52" width="5" height="32" rx="2.5" fill="${c1}"/>
          <path d="M222 52 L244 47 L244 55 L222 60 Z" fill="${c1}"/>
          <circle cx="213" cy="81" r="2" fill="#FFF7DC" opacity="0.75"/>
        </g>
        ${kzBird(82, 218, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(260, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #009 Domestication of the Dog — Geometric Kurzgesagt Wolf/Dog by Campfire
    case 9:
      return `
        ${kzGlow(uid, 170, 166, 92, '#FF6B2B', 0.28)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(44, 240, 0.9, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#7CFF6B', '#009E60', 'pine')}
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', id)}
        <!-- Grounded cast shadow under the wolf-dog -->
        <ellipse cx="154" cy="245" rx="54" ry="7" fill="#083B32" opacity="0.48"/>
        <!-- Collector-Grade Geometric Kurzgesagt Loyal Wolf/Dog with 3-Tone Coat Shading -->
        <g transform="translate(158, 198)">
          <g class="kz-bob">
            <!-- Wagging Dual-Tone Fluffy Tail -->
            <path d="M-42 6 Q-72 -16 -56 -32 Q-40 -20 -30 0 Z" fill="#C98A54"/>
            <path d="M-56 -32 Q-49 -26 -46 -18 Q-56 -20 -61 -25 Z" fill="#FFF7DC"/>
            <!-- Back Legs (darker shadow tone) -->
            <rect x="-26" y="22" width="11" height="26" rx="5.5" fill="#8C562E"/>
            <rect x="10" y="22" width="11" height="26" rx="5.5" fill="#8C562E"/>
            <!-- Torso with Sunlit Back & Soft Belly -->
            <ellipse cx="-6" cy="14" rx="42" ry="23" fill="#DB9F6E"/>
            <path d="M-44 18 Q-6 38 34 18 Q-6 26 -44 18 Z" fill="#B57545" opacity="0.65"/>
            <ellipse cx="-10" cy="4" rx="28" ry="8" fill="#F2C496" opacity="0.55"/>
            <!-- Front Legs with White Paws -->
            <rect x="-36" y="24" width="12" height="25" rx="6" fill="#B57545"/>
            <ellipse cx="-30" cy="47" rx="7" ry="4" fill="#FFF7DC"/>
            <rect x="16" y="24" width="12" height="25" rx="6" fill="#C98A54"/>
            <ellipse cx="22" cy="47" rx="7" ry="4" fill="#FFF7DC"/>
            <!-- Layered Fluffy Neck Ruff -->
            <circle cx="28" cy="-2" r="23" fill="#FFF7DC"/>
            <path d="M12 10 Q28 24 44 8 Q28 16 12 10 Z" fill="#E3CFA3" opacity="0.72"/>
            <!-- Pointed Wolf Ears with Warm Inner Triangles -->
            <polygon points="15,-22 21,-48 35,-26" fill="#A66D3F"/>
            <polygon points="19,-25 22,-40 29,-27" fill="#FF9EB5" opacity="0.72"/>
            <polygon points="34,-24 45,-46 50,-19" fill="#DB9F6E"/>
            <polygon points="38,-24 44,-38 46,-22" fill="#FF9EB5" opacity="0.72"/>
            <!-- Sculpted Head with Cheek Marking -->
            <circle cx="34" cy="-10" r="19" fill="#DB9F6E"/>
            <path d="M24 -2 Q36 10 52 -2 Q40 12 24 -2 Z" fill="#FFF7DC"/>
            <!-- Snout, Cute Glossy Nose & Smile -->
            <ellipse cx="52" cy="-6" rx="13" ry="8.5" fill="#FFF7DC"/>
            <ellipse cx="62" cy="-9" rx="4.5" ry="3.5" fill="#0B1528"/>
            <circle cx="61" cy="-10.2" r="1.2" fill="#FFFFFF"/>
            <!-- Expressive Glossy Eye -->
            <circle cx="40" cy="-14" r="4.6" fill="#FFFFFF"/>
            <circle cx="41.5" cy="-14" r="2.4" fill="#0B1528"/>
            <circle cx="42.4" cy="-15.2" r="0.9" fill="#FFFFFF"/>
            <!-- Woven Crimson Collar & Golden Bone Tag -->
            <rect x="16" y="4" width="26" height="6.5" rx="3.2" fill="#FF4D79" transform="rotate(-14 29 7)"/>
            <circle cx="36" cy="12" r="4" fill="#FFB800"/>
          </g>
        </g>
        <!-- Detailed Stone-Ring Campfire with Crossed Logs & Flickering Layered Flames -->
        <g>
          <ellipse cx="248" cy="238" rx="28" ry="6" fill="#083B32" opacity="0.45"/>
          <!-- Crossed firewood logs -->
          <rect x="228" y="228" width="40" height="7" rx="3.5" fill="#6B3423" transform="rotate(14 248 231)"/>
          <rect x="228" y="228" width="40" height="7" rx="3.5" fill="#8C4227" transform="rotate(-14 248 231)"/>
          <!-- Stone ring pebbles -->
          <ellipse cx="228" cy="237" rx="6" ry="4" fill="#6F84A6"/>
          <ellipse cx="240" cy="240" rx="7" ry="4.5" fill="#8EA5CC"/>
          <ellipse cx="256" cy="240" rx="7" ry="4.5" fill="#7D94B8"/>
          <ellipse cx="268" cy="237" rx="6" ry="4" fill="#5A6F94"/>
          <!-- Layered Animated Campfire Flames -->
          <path class="kz-flame" d="M248 184 C266 204 268 228 248 236 C228 228 230 204 248 184 Z" fill="#FF6B2B"/>
          <path class="kz-flame" d="M248 202 C258 216 258 230 248 234 C238 230 238 216 248 202 Z" fill="#FFB800"/>
          <path class="kz-flame" d="M248 214 C253 222 253 230 248 233 C243 230 243 222 248 214 Z" fill="#FFF7DC"/>
          <circle class="kz-float-up" cx="242" cy="176" r="2.8" fill="#FFE066"/>
          <circle class="kz-float-up" style="animation-delay:0.6s" cx="256" cy="170" r="2.2" fill="#FF6B2B"/>
        </g>
        ${kzBird(74, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #018 Copper Smelting — Molten Crucible & Glowing Anvil
    case 18:
      return `
        ${kzGlow(uid, 170, 152, 94, '#FF6B2B', 0.34)}
        ${kzSparkles(id, '#FFB800', '#FF4D79')}
        ${seamlessGround(uid, '#5C2D1E', '#2A1429', 'volcanic', id)}
        <!-- Tilted Clay-Graphite Molten Crucible with Iron Tongs & 3-Tone Cel-Shading -->
        <g transform="translate(114, 114) rotate(28)">
          <g class="kz-tilt">
            <!-- Iron crucible tongs -->
            <rect x="-54" y="-6" width="32" height="5" rx="2.5" fill="#2A3754"/>
            <rect x="-54" y="4" width="32" height="5" rx="2.5" fill="#3B4E78"/>
            <!-- Heavy Crucible Body with Heated Base Glow -->
            <path d="M-28 -24 L28 -24 L20 30 L-20 30 Z" fill="#4B5B78"/>
            <path d="M0 -24 L28 -24 L20 30 L0 30 Z" fill="#2F3C54"/>
            <path d="M-26 -22 L-18 28 L-12 28 L-19 -22 Z" fill="#8EA5CC" opacity="0.45"/>
            <path d="M-22 14 L22 14 L20 30 L-20 30 Z" fill="#FF4D29" opacity="0.55"/>
            <!-- Rim & Luminous Molten Copper Pool -->
            <ellipse cx="0" cy="-24" rx="28" ry="9" fill="#334155"/>
            <ellipse cx="0" cy="-24" rx="23" ry="6.5" fill="#FFB800"/>
            <ellipse cx="4" cy="-24" rx="14" ry="3.5" fill="#FFF7DC"/>
          </g>
        </g>
        <!-- Pouring Molten Copper Stream with White-Hot Core & Splash -->
        <path class="kz-pulse-soft" d="M138 128 Q166 154 166 196" stroke="#FF6B2B" stroke-width="14" stroke-linecap="round" fill="none" opacity="0.55"/>
        <path class="kz-pulse-soft" d="M138 128 Q166 154 166 196" stroke="#FFB800" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path d="M138 128 Q166 154 166 196" stroke="#FFF8D6" stroke-width="3.6" stroke-linecap="round" fill="none"/>
        <!-- Grounded cast shadow under anvil -->
        <ellipse cx="176" cy="245" rx="68" ry="7" fill="#1C0C1E" opacity="0.52"/>
        <!-- Heavy Horned Blacksmith Anvil with 3-Tone Metallic Bevels & Hardy Hole -->
        <path d="M110 200 L228 200 L256 188 L220 220 L230 244 L124 244 L136 220 Z" fill="#3B4E78"/>
        <path d="M174 200 L228 200 L256 188 L220 220 L230 244 L174 244 Z" fill="#233252"/>
        <!-- Sunlit top anvil face bevel -->
        <path d="M112 200 L228 200 L248 191 L224 205 L118 205 Z" fill="#7D94B8"/>
        <rect x="130" y="238" width="94" height="6" rx="2" fill="#18243E"/>
        <!-- Glowing Red-Hot Cast Copper Axe/Blade Cooling on Top of Anvil -->
        <path d="M130 192 L206 192 L218 196 L206 200 L130 200 Z" fill="#FF4D29"/>
        <path d="M134 193.5 L204 193.5 L212 196 L204 198.5 L134 198.5 Z" fill="#FFB800"/>
        <rect x="148" y="195" width="42" height="2" rx="1" fill="#FFF8D6"/>
        <!-- Rising Forge Sparks -->
        <circle class="kz-float-up" cx="170" cy="180" r="4" fill="#FFF3B0"/>
        <circle class="kz-float-up" style="animation-delay:0.5s" cx="194" cy="174" r="3.5" fill="#FF6B2B"/>
        <circle class="kz-float-up" style="animation-delay:1s" cx="150" cy="172" r="3" fill="#FFB800"/>
        ${kzBird(264, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', true, 'helmet')}
      `;

    // #032 The Iron Age Begins — Grounded Kurzgesagt Bloomery Smelting Furnace, Oak-Stump Anvil & Forged Blade
    case 32:
      return `
        ${kzGlow(uid, 170, 152, 96, '#FF6B2B', 0.34)}
        ${kzSparkles(id, '#FFE066', '#FF6B2B')}
        ${seamlessGround(uid, '#7D4230', '#2B1626', 'volcanic', id)}
        <!-- Rising chimney smoke & glowing embers from the bloomery furnace -->
        <circle class="kz-float-up" cx="118" cy="84" r="9" fill="#94A3B8" opacity="0.45"/>
        <circle class="kz-float-up" style="animation-delay:0.6s" cx="128" cy="64" r="12" fill="#CBD5E1" opacity="0.32"/>
        <circle class="kz-float-up" style="animation-delay:0.3s" cx="114" cy="96" r="3.5" fill="#FFE066"/>
        <circle class="kz-float-up" style="animation-delay:0.9s" cx="126" cy="90" r="3" fill="#FF6B2B"/>
        <!-- Domed Terracotta & Stone Iron Bloomery Furnace with Leather Bellows Nozzle & 3-Tone Shading -->
        <g transform="translate(118, 176)">
          <ellipse cx="4" cy="69" rx="54" ry="7" fill="#1F0E1A" opacity="0.52"/>
          <!-- Leather Bellows feeding air tuyere into left side -->
          <polygon points="-68,46 -40,34 -40,56" fill="#B56E3E"/>
          <polygon points="-68,46 -40,46 -40,56" fill="#7D4322"/>
          <rect x="-44" y="42" width="12" height="6" rx="2" fill="#334155"/>
          <!-- Chimney crown with sunlit rim -->
          <rect x="-20" y="-78" width="40" height="13" rx="5" fill="#475569"/>
          <rect x="0" y="-78" width="20" height="13" rx="4" fill="#2B3648"/>
          <rect x="-17" y="-76.5" width="24" height="3" rx="1.5" fill="#94A3B8" opacity="0.72"/>
          <!-- Furnace Dome Body -->
          <path d="M-48 68 C-50 10 -34 -46 -15 -68 L15 -68 C34 -46 50 10 48 68 Z" fill="#9E5240"/>
          <path d="M-44 68 C-44 12 -30 -44 -12 -66 L-4 -66 C-20 -42 -32 14 -32 68 Z" fill="#C9735B" opacity="0.58"/>
          <path d="M2 -68 L15 -68 C34 -46 50 10 48 68 L2 68 Z" fill="#632D22" opacity="0.72"/>
          <!-- Stepped Stone Masonry Base Ring -->
          <rect x="-52" y="56" width="104" height="13" rx="4" fill="#475569"/>
          <rect x="0" y="56" width="52" height="13" rx="3" fill="#2B3648"/>
          <!-- Dressed clay & stone blocks -->
          <rect x="-34" y="-14" width="17" height="7" rx="3" fill="#C4745E" opacity="0.72"/>
          <rect x="8" y="2" width="18" height="7" rx="3" fill="#4A2118" opacity="0.65"/>
          <rect x="-38" y="20" width="15" height="7" rx="3" fill="#C4745E" opacity="0.65"/>
          <!-- Glowing White-Hot Arched Hearth Opening with Stone Voussoirs -->
          <path d="M-23 68 L-23 30 C-23 11 23 11 23 30 L23 68 Z" fill="#3B2326"/>
          <path d="M-18 68 L-18 32 C-18 16 18 16 18 32 L18 68 Z" fill="#FF4D29"/>
          <path d="M-12 68 L-12 38 C-12 26 12 26 12 38 L12 68 Z" fill="#FFB800"/>
          <path class="kz-pulse-soft" d="M-6 68 L-6 46 C-6 38 6 38 6 46 L6 68 Z" fill="#FFF8D6"/>
        </g>
        <!-- Sturdy Oak Stump + Heavy Iron Blacksmith Anvil + Glowing Forged Iron Sword -->
        <g transform="translate(226, 208)">
          <ellipse cx="2" cy="39" rx="32" ry="5.5" fill="#1F0E1A" opacity="0.5"/>
          <!-- Oak stump with bark facets & sunlit rim -->
          <rect x="-24" y="4" width="48" height="34" rx="6" fill="#7A4228"/>
          <rect x="0" y="4" width="24" height="34" rx="5" fill="#4A2516" opacity="0.72"/>
          <rect x="-20" y="6" width="8" height="30" rx="2" fill="#A65E3B" opacity="0.45"/>
          <line x1="-10" y1="12" x2="-10" y2="34" stroke="#4A2516" stroke-width="2" opacity="0.45"/>
          <!-- Iron Anvil with 3-Tone Metallic Shading -->
          <path d="M-38 -12 L28 -12 L46 -20 L22 2 L26 10 L-26 10 L-18 0 Z" fill="#334155"/>
          <path d="M2 -12 L28 -12 L46 -20 L22 2 L26 10 L2 10 Z" fill="#1E293B"/>
          <path d="M-36 -12 L28 -12 L24 -7 L-32 -7 Z" fill="#7D94B8"/>
          <!-- Glowing Red-Hot Forged Iron Blade with Fuller & Crossguard -->
          <path d="M-24 -18 L26 -18 L36 -15 L26 -12 L-24 -12 Z" fill="#FF4D29"/>
          <path d="M-20 -16.5 L24 -16.5 L30 -15 L24 -13.5 L-20 -13.5 Z" fill="#FFE066"/>
          <line x1="-16" y1="-15" x2="20" y2="-15" stroke="#FFF8D6" stroke-width="1.4"/>
          <rect x="-25" y="-21" width="4" height="12" rx="1.5" fill="#475569"/>
          <rect x="-34" y="-17.5" width="9" height="5" rx="2" fill="#1E293B"/>
          <!-- Animated Forging Hammer & Sparks -->
          <g transform="translate(2, -40)">
            <g class="kz-tilt">
              <rect x="-4" y="-6" width="8" height="32" rx="3" fill="#A65332" transform="rotate(-24)"/>
              <rect x="-15" y="-13" width="26" height="13" rx="4" fill="#475569" transform="rotate(-24)"/>
              <rect x="-14" y="-12" width="24" height="4" rx="2" fill="#94A3B8" transform="rotate(-24)"/>
            </g>
          </g>
          <circle class="kz-float-up" cx="-4" cy="-24" r="3.6" fill="#FFF3B0"/>
          <circle class="kz-float-up" style="animation-delay:0.45s" cx="14" cy="-28" r="3" fill="#FF6B2B"/>
        </g>
        ${kzBird(56, 220, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'helmet')}
        ${kzBird(286, 220, 0.84, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #033 The Phoenician Alphabet — Carved Mediterranean Letter Stele & Purple Ship
    case 33:
      return `
        ${kzGlow(uid, 170, 146, 90, '#00D4E6', 0.28)}
        ${kzSparkles(id, '#6BF0FF', '#FFB800')}
        ${kzTree(46, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        <!-- Distant Tyrian-Purple Phoenician Merchant Galley on the Mediterranean Horizon -->
        <g transform="translate(274, 178)" opacity="0.88">
          <path d="M-24 6 Q0 16 24 6 L18 14 L-18 14 Z" fill="#7D4228"/>
          <line x1="0" y1="6" x2="0" y2="-22" stroke="#5C2D1E" stroke-width="2.2"/>
          <path d="M-16 -18 Q0 -22 16 -18 Q12 -4 14 2 Q0 -2 -14 2 Q-12 -4 -16 -18 Z" fill="#9B5CFF"/>
          <path d="M-14 -9 Q0 -12 14 -9" stroke="#FFE066" stroke-width="2" fill="none"/>
        </g>
        ${seamlessGround(uid, '#00B4D8', '#023E8A', 'ocean', id)}
        <!-- Sunlit Limestone Alphabet Stele on Stepped Plinth with 3-Tone Cel-Shading -->
        <g transform="translate(170, 146)">
          <g class="kz-bob">
            <!-- Stepped limestone plinth base -->
            <rect x="-76" y="80" width="152" height="12" rx="4" fill="#C9B28F"/>
            <rect x="0" y="80" width="76" height="12" rx="3" fill="#9E8665"/>
            <rect x="-74" y="81.5" width="90" height="3" rx="1.5" fill="#FFF7DC" opacity="0.72"/>
            <!-- Outer Beveled Stele Arch -->
            <path d="M-66 82 L-66 -50 Q-66 -86 0 -86 Q66 -86 66 -50 L66 82 Z" fill="#E3CEAB"/>
            <path d="M0 -86 Q66 -86 66 -50 L66 82 L0 82 Z" fill="#C4AD89"/>
            <!-- Sunlit top-left arch rim highlight -->
            <path d="M-62 78 L-62 -48 Q-62 -81 0 -81" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.85"/>
            <!-- Recessed Inscribed Tablet Face -->
            <path d="M-54 74 L-54 -46 Q-54 -72 0 -72 Q54 -72 54 -46 L54 74 Z" fill="#FFF5E1"/>
            <path d="M0 -72 Q54 -72 54 -46 L54 74 L0 74 Z" fill="#F2E4C9" opacity="0.55"/>
            <!-- Carved Winged-Sun Emblem at Arch Apex -->
            <path d="M-24 -56 Q0 -64 24 -56 Q0 -50 -24 -56 Z" fill="#FFB800" opacity="0.85"/>
            <circle cx="0" cy="-56" r="5" fill="#FF6B2B"/>
            <!-- Carved horizontal ruled inscription lines -->
            <line x1="-42" y1="-10" x2="42" y2="-10" stroke="#D9C4A0" stroke-width="1.8"/>
            <line x1="-42" y1="30" x2="42" y2="30" stroke="#D9C4A0" stroke-width="1.8"/>
            <!-- Bold Geometric Alphabet Glyphs (A, B, Gamma, Delta, E, Omega) -->
            <text x="-38" y="-17" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#FF4D79">A</text>
            <text x="-6" y="-17" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#00B4D8">B</text>
            <text x="24" y="-17" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#9B5CFF">&#915;</text>
            <text x="-38" y="22" font-family="Fredoka, sans-serif" font-size="26" font-weight="700" fill="#FFB800">&#916;</text>
            <text x="-6" y="22" font-family="Fredoka, sans-serif" font-size="26" font-weight="700" fill="#00E07A">E</text>
            <text x="22" y="22" font-family="Fredoka, sans-serif" font-size="26" font-weight="700" fill="#FF6B2B">&#937;</text>
            <!-- Lower decorative Tyrian-purple & gold inscription bars -->
            <rect x="-38" y="42" width="76" height="8" rx="4" fill="#9B5CFF"/>
            <rect x="-26" y="56" width="52" height="6" rx="3" fill="#00B4D8"/>
          </g>
        </g>
        ${kzBird(82, 214, 0.85, '#9B5CFF', '#FF4D79', '#FFB800', false, 'glasses')}
        ${kzBird(264, 214, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #034 The First Olympic Games — Blazing Golden Olympic Cauldron, 5 Rings & Laurel Wreath
    case 34:
      return `
        ${kzGlow(uid, 170, 128, 92, '#FFB800', 0.32)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#00C875', '#1B4965', 'hills', id)}
        <!-- Five Interlocking Olympic Rings in the Sky with Glow -->
        <g transform="translate(170, 58)" fill="none" stroke-width="4.6">
          <circle cx="-38" cy="0" r="14" stroke="#3A86FF"/>
          <circle cx="0" cy="0" r="14" stroke="#EBF4FF"/>
          <circle cx="38" cy="0" r="14" stroke="#FF4D79"/>
          <circle cx="-19" cy="13" r="14" stroke="#FFB800"/>
          <circle cx="19" cy="13" r="14" stroke="#00E07A"/>
        </g>
        <!-- Blazing Olympic Torch Flame with Rising Sparks -->
        <g class="kz-flame">
          <path d="M170 86 C202 114 202 148 170 158 C138 148 138 114 170 86 Z" fill="#FF4D79"/>
          <path d="M170 104 C190 124 190 146 170 154 C150 146 150 124 170 104 Z" fill="#FFB800"/>
          <path d="M170 122 C180 134 180 146 170 150 C160 146 160 134 170 122 Z" fill="#FFF8D6"/>
        </g>
        <!-- Grounded cast shadow -->
        <ellipse cx="170" cy="245" rx="52" ry="6.5" fill="#0D3B40" opacity="0.45"/>
        <!-- Golden Bronze Olympic Cauldron Bowl with Greek Meander Band & Ring Handles -->
        <circle cx="128" cy="164" r="7" fill="none" stroke="#D48C1C" stroke-width="3.5"/>
        <circle cx="212" cy="164" r="7" fill="none" stroke="#B87318" stroke-width="3.5"/>
        <path d="M130 154 L210 154 L194 184 L146 184 Z" fill="#FFB800"/>
        <path d="M170 154 L210 154 L194 184 L170 184 Z" fill="#D48C1C"/>
        <rect x="124" y="148" width="92" height="9" rx="4.5" fill="#FFF3B0"/>
        <rect x="170" y="148" width="46" height="9" rx="4" fill="#E6A320"/>
        <!-- Greek key / meander decorative band on cauldron -->
        <path d="M140 166 L148 166 L148 172 L156 172 L156 166 L164 166 L164 172 L172 172 L172 166 L180 166 L180 172 L188 172 L188 166 L196 166" stroke="#8C4E12" stroke-width="2" fill="none" opacity="0.65"/>
        <!-- Fluted Doric Marble Column Pedestal & Stepped Stylobate Base (3-tone cel-shaded) -->
        <rect x="148" y="184" width="44" height="7" rx="2" fill="#D4E4FA"/>
        <rect x="154" y="191" width="32" height="42" rx="2" fill="#EBF4FF"/>
        <rect x="172" y="191" width="14" height="42" rx="1.5" fill="#B8D4F5"/>
        <!-- Classical vertical column flutes -->
        <g stroke="#96B8E8" stroke-width="2" opacity="0.65">
          <line x1="160" y1="194" x2="160" y2="230"/>
          <line x1="167" y1="194" x2="167" y2="230"/>
          <line x1="174" y1="194" x2="174" y2="230"/>
          <line x1="181" y1="194" x2="181" y2="230"/>
        </g>
        <!-- Stepped Marble Stylobate Base -->
        <rect x="138" y="230" width="64" height="8" rx="3" fill="#D4E4FA"/>
        <rect x="128" y="237" width="84" height="9" rx="3.5" fill="#B8D4F5"/>
        <rect x="170" y="237" width="42" height="9" rx="3" fill="#8EAAD4"/>
        <!-- Golden Olive-Laurel Branches Flanking the Pedestal -->
        <path d="M144 226 Q128 212 134 192" stroke="#FFE066" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M196 226 Q212 212 206 192" stroke="#FFB800" stroke-width="3" stroke-linecap="round" fill="none"/>
        <!-- Victory Birds with Laurels -->
        ${kzBird(88, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(252, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', true, 'laurel')}
      `;

    // #035 Invention of Coinage — Gleaming Stack of Stamped Gold Lydian Coins
    case 35:
      return `
        ${kzGlow(uid, 170, 144, 92, '#FFB800', 0.32)}
        ${kzSparkles(id, '#FFF3B0', '#FFB800')}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#D4A373', '#7D4E2D', 'desert', id)}
        <!-- Grounded cast shadows under coin stacks -->
        <ellipse cx="106" cy="232" rx="34" ry="8" fill="#543018" opacity="0.45"/>
        <ellipse cx="238" cy="232" rx="32" ry="7.5" fill="#543018" opacity="0.45"/>
        <!-- Stacked Electrum Gold Coins on Left with Reeded Edge Notches -->
        <g transform="translate(106, 224)">
          ${[0, -10, -20, -30, -40].map((dy) => `
            <ellipse cx="0" cy="${dy + 5.5}" rx="29" ry="9" fill="#B56E12"/>
            <ellipse cx="0" cy="${dy}" rx="29" ry="9" fill="#FFB800"/>
            <ellipse cx="-4" cy="${dy - 1}" rx="21" ry="5.5" fill="#FFE066" opacity="0.65"/>
            <line x1="-14" y1="${dy + 6}" x2="-14" y2="${dy + 11}" stroke="#8C4E0B" stroke-width="1.5" opacity="0.5"/>
            <line x1="0" y1="${dy + 7}" x2="0" y2="${dy + 12}" stroke="#8C4E0B" stroke-width="1.5" opacity="0.5"/>
            <line x1="14" y1="${dy + 6}" x2="14" y2="${dy + 11}" stroke="#8C4E0B" stroke-width="1.5" opacity="0.5"/>
          `).join('')}
        </g>
        <!-- Stacked Silver Drachma Coins on Right -->
        <g transform="translate(238, 224)">
          ${[0, -10, -20, -30].map((dy) => `
            <ellipse cx="0" cy="${dy + 5.5}" rx="27" ry="8.5" fill="#7D94B8"/>
            <ellipse cx="0" cy="${dy}" rx="27" ry="8.5" fill="#DCE8FA"/>
            <ellipse cx="-4" cy="${dy - 1}" rx="19" ry="5" fill="#FFFFFF" opacity="0.72"/>
          `).join('')}
        </g>
        <!-- Hero Floating Stamped Gold Lydian Coin with 3D Beveled Rim & Embossed Star-Crown Relief -->
        <g transform="translate(170, 130)">
          <g class="kz-bob">
            <!-- 3D Coin Edge Thickness -->
            <circle cx="5" cy="5" r="57" fill="#9E5E0E"/>
            <circle cx="0" cy="0" r="57" fill="#D48C1C"/>
            <!-- Sunlit Gold Rim Bevel -->
            <circle cx="0" cy="0" r="51" fill="#FFB800"/>
            <path d="M-38 -36 A51 51 0 0 1 38 -36" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.75"/>
            <!-- Recessed Inner Field & Pearl Border -->
            <circle cx="0" cy="0" r="44" fill="#F2A900"/>
            <circle cx="0" cy="0" r="41" fill="none" stroke="#FFF3B0" stroke-width="3" stroke-dasharray="5 5"/>
            <!-- Embossed Radiant 8-Point Star / Sun Crest with Drop-Shadow Relief -->
            <polygon points="2,-24 10,-6 28,-6 13,6 19,24 2,13 -15,24 -9,6 -24,-6 -6,-6" fill="#C47812" opacity="0.72"/>
            <polygon points="0,-26 8,-8 26,-8 11,4 17,22 0,11 -17,22 -11,4 -26,-8 -8,-8" fill="#FFF7DC"/>
            <circle cx="0" cy="0" r="7" fill="#FFB800"/>
            <!-- Diagonal Specular Glint -->
            <path d="M-34 -26 L-18 -38 L26 22 L10 34 Z" fill="#FFFFFF" opacity="0.24"/>
          </g>
        </g>
        ${kzBird(268, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', true, 'crown')}
      `;

    // #036 The Axial Age of Ideas — Radiant Philosophy Mind, Classical Pillars & Yin-Yang Harmony
    case 36:
      return `
        ${kzGlow(uid, 170, 126, 94, '#9B5CFF', 0.32)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${kzTree(44, 240, 0.85, '#6B3423', '#9B5CFF', '#5A189A', 'round')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#00F5D4', '#0077B6', 'round')}
        ${seamlessGround(uid, '#5C4D7D', '#1E1A40', 'hills', id)}
        <!-- Classical Fluted Marble Pedestal & Flanking Miniature Ionic Scroll Pillars -->
        <ellipse cx="170" cy="245" rx="64" ry="7" fill="#130E2E" opacity="0.5"/>
        <rect x="130" y="196" width="80" height="48" rx="5" fill="#EBF4FF"/>
        <rect x="172" y="196" width="38" height="48" rx="4" fill="#B8D4F5"/>
        <rect x="118" y="186" width="104" height="14" rx="5" fill="#DCE8FA"/>
        <rect x="172" y="186" width="50" height="14" rx="4" fill="#9BB8E3"/>
        <rect x="122" y="187.5" width="60" height="3" rx="1.5" fill="#FFFFFF" opacity="0.85"/>
        <!-- Recessed Classical Laurel Panel on Pedestal -->
        <rect x="142" y="206" width="56" height="28" rx="3" fill="#C9DDF7"/>
        <circle cx="170" cy="220" r="8" fill="#FFB800" opacity="0.85"/>
        <circle cx="170" cy="220" r="4" fill="#FFF7DC"/>
        <!-- Flanking Ionic Volute Scroll Capitals -->
        <circle cx="124" cy="193" r="5" fill="#FFF7DC"/>
        <circle cx="216" cy="193" r="5" fill="#B8D4F5"/>
        <!-- Hero Floating Astrolabe Wisdom Halo & Yin-Yang Harmony Medallion -->
        <g transform="translate(170, 122)">
          <g class="kz-bob">
            <!-- Outer Brass Astrolabe Wisdom Ring with Cardinal Ticks -->
            <circle cx="0" cy="0" r="56" fill="none" stroke="#FFE066" stroke-width="3.5" stroke-dasharray="10 7"/>
            <circle cx="0" cy="0" r="48" fill="none" stroke="#00F5D4" stroke-width="1.8" opacity="0.55"/>
            <!-- 3D Beveled Gold Frame around Yin-Yang -->
            <circle cx="0" cy="0" r="43" fill="#FFB800"/>
            <!-- Yin-Yang / Balanced Philosophy Medallion -->
            <circle cx="0" cy="0" r="39" fill="#182C54"/>
            <path d="M0 -39 A39 39 0 0 1 0 39 A19.5 19.5 0 0 1 0 0 A19.5 19.5 0 0 0 0 -39 Z" fill="#FFF7DC"/>
            <circle cx="0" cy="-19.5" r="7" fill="#182C54"/>
            <circle cx="0" cy="-19.5" r="2.5" fill="#6BF0FF"/>
            <circle cx="0" cy="19.5" r="7" fill="#FFF7DC"/>
            <circle cx="0" cy="19.5" r="2.5" fill="#FFB800"/>
            <!-- Radiating Cosmic Idea Rays -->
            <line x1="0" y1="-64" x2="0" y2="-78" stroke="#FFE066" stroke-width="4.2" stroke-linecap="round"/>
            <line x1="-54" y1="-34" x2="-68" y2="-44" stroke="#00F5D4" stroke-width="4.2" stroke-linecap="round"/>
            <line x1="54" y1="-34" x2="68" y2="-44" stroke="#FF4D79" stroke-width="4.2" stroke-linecap="round"/>
            <line x1="-64" y1="6" x2="-76" y2="8" stroke="#9B5CFF" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="64" y1="6" x2="76" y2="8" stroke="#FFB800" stroke-width="3.5" stroke-linecap="round"/>
          </g>
        </g>
        ${kzBird(84, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(256, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'glasses')}
      `;

    // #039 Unification of China & Great Wall — Winding Great Wall over Mountains
    case 39:
      return `
        ${kzGlow(uid, 256, 72, 62, '#FFB800', 0.32)}
        <circle cx="256" cy="72" r="26" fill="#FF6B2B"/>
        <circle cx="256" cy="72" r="17" fill="#FFE066" opacity="0.65"/>
        ${kzMountainRange(10, 148, '#1B4332', '#2D6A4F', '#B7E4C7')}
        ${kzMountainRange(156, 156, '#1B4332', '#40916C', '#D8F3DC')}
        <!-- Snaking Great Wall Ribbon with 3-Tone Stone Ramparts & Crenellated Battlements -->
        <path d="M16 232 Q96 154 170 184 T326 146 L326 180 Q244 218 170 214 T16 256 Z" fill="#E8D5B5"/>
        <!-- Lower cool shadow stone wall face -->
        <path d="M16 244 Q96 174 170 202 T326 164 L326 180 Q244 218 170 214 T16 256 Z" fill="#BA9E78"/>
        <!-- Sunlit Crenellated Battlement Parapet Top -->
        <path d="M16 232 Q96 154 170 184 T326 146" stroke="#FFF7DC" stroke-width="7" stroke-dasharray="10 6" fill="none"/>
        <!-- Rising Beacon Smoke Signal from Upper Watchtower -->
        <g class="kz-float-up" fill="#EBF4FF" opacity="0.62">
          <circle cx="252" cy="84" r="7"/>
          <circle cx="260" cy="68" r="10"/>
          <circle cx="250" cy="52" r="12" opacity="0.45"/>
        </g>
        <!-- Left Two-Story Ming/Qin Watchtower with Curved Upturned Eaves & Arched Embrasures -->
        <g>
          <rect x="82" y="138" width="40" height="46" rx="3" fill="#DEC29B"/>
          <rect x="106" y="138" width="16" height="46" rx="2" fill="#B59268"/>
          <rect x="78" y="135" width="48" height="5" rx="2" fill="#FFF7DC"/>
          <!-- Arched brick embrasure windows -->
          <rect x="90" y="150" width="8" height="12" rx="4" fill="#2A1D24"/>
          <rect x="106" y="150" width="8" height="12" rx="4" fill="#2A1D24"/>
          <!-- Upturned Sweeping Crimson Pagoda Roof -->
          <path d="M72 138 Q102 128 102 114 Q102 128 132 138 Z" fill="#FF4D79"/>
          <path d="M102 114 Q102 128 132 138 L102 138 Z" fill="#C92A54"/>
          <circle cx="102" cy="113" r="3.5" fill="#FFB800"/>
        </g>
        <!-- Right Towering Beacon Watchtower with Curved Upturned Eaves & Beacon Glow -->
        <g>
          <rect x="230" y="122" width="44" height="52" rx="3" fill="#E3C8A1"/>
          <rect x="256" y="122" width="18" height="52" rx="2" fill="#B8946A"/>
          <rect x="226" y="119" width="52" height="5" rx="2" fill="#FFF7DC"/>
          <!-- Arched embrasures with warm lantern glow -->
          <rect x="238" y="134" width="9" height="14" rx="4.5" fill="#2A1D24"/>
          <rect x="240" y="138" width="5" height="9" rx="2.5" fill="#FF8C42" opacity="0.65"/>
          <rect x="256" y="134" width="9" height="14" rx="4.5" fill="#2A1D24"/>
          <!-- Upturned Sweeping Crimson Watchtower Roof -->
          <path d="M218 122 Q252 112 252 96 Q252 112 286 122 Z" fill="#FF4D79"/>
          <path d="M252 96 Q252 112 286 122 L252 122 Z" fill="#C92A54"/>
          <circle cx="252" cy="95" r="4" fill="#FFE066"/>
        </g>
        ${seamlessGround(uid, '#00C875', '#1B4332', 'hills', id)}
        ${kzBird(168, 218, 0.85, '#FF4D79', '#FFB800', '#FFE066', false, 'helmet')}
      `;

    // #044 Zero & Place-Value Math — Radiant Golden Zero & Floating Numerals
    case 44:
      return `
        ${kzGlow(uid, 170, 134, 94, '#FFB800', 0.34)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#3A86FF', '#132649', 'cosmic', id)}
        <g transform="translate(170, 136)">
          <g class="kz-bob">
            <!-- Outer Cosmic Decimal Ring with 10 Place-Value Tick Marks -->
            <circle cx="0" cy="0" r="76" fill="none" stroke="#6BF0FF" stroke-width="1.8" stroke-dasharray="6 8" opacity="0.5"/>
            <!-- 3D Beveled Radiant Golden Zero Torus -->
            <ellipse cx="4" cy="4" rx="47" ry="61" fill="none" stroke="#B86E0E" stroke-width="20"/>
            <ellipse cx="0" cy="0" rx="46" ry="60" fill="none" stroke="#FFB800" stroke-width="20"/>
            <ellipse cx="-2" cy="-2" rx="46" ry="60" fill="none" stroke="#FFF7DC" stroke-width="5.5" opacity="0.9"/>
            <!-- Inner Glowing Cosmic Void Portal inside the Zero -->
            <ellipse cx="0" cy="0" rx="34" ry="48" fill="#132649" opacity="0.68"/>
            <circle cx="0" cy="0" r="8" fill="#00F5D4" opacity="0.85"/>
            <circle cx="0" cy="0" r="3.5" fill="#FFFFFF"/>
            <!-- Orbiting Place-Value Numeral Badges -->
            <g>
              <rect x="-106" y="-50" width="34" height="34" rx="9" fill="#182C54" stroke="#00F5D4" stroke-width="2.5"/>
              <text x="-89" y="-25" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="700" fill="#00F5D4">1</text>
              <rect x="68" y="-56" width="38" height="34" rx="9" fill="#182C54" stroke="#FF4D79" stroke-width="2.5"/>
              <text x="87" y="-31" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20" font-weight="700" fill="#FF4D79">10</text>
              <rect x="-112" y="14" width="34" height="34" rx="9" fill="#182C54" stroke="#9B5CFF" stroke-width="2.5"/>
              <text x="-95" y="39" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="700" fill="#9B5CFF">5</text>
              <rect x="70" y="18" width="44" height="34" rx="9" fill="#182C54" stroke="#7CFF6B" stroke-width="2.5"/>
              <text x="92" y="43" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="18" font-weight="700" fill="#7CFF6B">100</text>
            </g>
          </g>
        </g>
        ${kzBird(74, 218, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #049 Invention of Gunpowder — Vibrant Fireworks Bursting Over Ornate 3-Tier Pagoda
    case 49:
      return `
        ${kzGlow(uid, 112, 82, 68, '#FF4D79', 0.34)}
        ${kzGlow(uid, 236, 72, 66, '#FFB800', 0.34)}
        <!-- Firework Burst 1 (Double-Ring Starburst with Trailing Spark Dots) -->
        <g transform="translate(112, 82)">
          <g class="kz-pulse-soft">
            ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => {
              const rx = Math.round(Math.cos((a * Math.PI) / 180) * 42);
              const ry = Math.round(Math.sin((a * Math.PI) / 180) * 42);
              const dx = Math.round(Math.cos((a * Math.PI) / 180) * 48);
              const dy = Math.round(Math.sin((a * Math.PI) / 180) * 48);
              const col = a % 60 === 0 ? '#FF4D79' : '#FFE066';
              return `
                <line x1="0" y1="0" x2="${rx}" y2="${ry}" stroke="${col}" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="${dx}" cy="${dy}" r="2.4" fill="${col}"/>
              `;
            }).join('')}
            <circle cx="0" cy="0" r="8" fill="#FFFFFF"/>
          </g>
        </g>
        <!-- Firework Burst 2 -->
        <g transform="translate(236, 72)">
          <g class="kz-pulse-soft" style="animation-delay:0.8s">
            ${[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a) => {
              const rx = Math.round(Math.cos((a * Math.PI) / 180) * 34);
              const ry = Math.round(Math.sin((a * Math.PI) / 180) * 34);
              const dx = Math.round(Math.cos((a * Math.PI) / 180) * 40);
              const dy = Math.round(Math.sin((a * Math.PI) / 180) * 40);
              const col = a % 72 === 0 ? '#00F5D4' : '#FFB800';
              return `
                <line x1="0" y1="0" x2="${rx}" y2="${ry}" stroke="${col}" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="${dx}" cy="${dy}" r="2.2" fill="${col}"/>
              `;
            }).join('')}
            <circle cx="0" cy="0" r="7" fill="#FFFFFF"/>
          </g>
        </g>
        <!-- Ornate 3-Tier East Asian Pagoda with Upturned Sweeping Eaves, Lanterns & Golden Spire -->
        <g>
          <!-- Stepped Stone Plinth Base -->
          <rect x="118" y="232" width="104" height="12" rx="3" fill="#4E6699"/>
          <rect x="170" y="232" width="52" height="12" rx="2" fill="#2E3F66"/>
          <!-- Tier 1 Body with Crimson Pillars & Glowing Paper Windows -->
          <rect x="132" y="192" width="76" height="40" rx="2" fill="#3B4E78"/>
          <rect x="170" y="192" width="38" height="40" rx="2" fill="#263557"/>
          <rect x="142" y="204" width="14" height="18" rx="2" fill="#FFE066" opacity="0.88"/>
          <rect x="184" y="204" width="14" height="18" rx="2" fill="#FFB800" opacity="0.72"/>
          <rect x="162" y="206" width="16" height="26" rx="3" fill="#FF6B2B" opacity="0.85"/>
          <!-- Tier 1 Sweeping Upturned Roof -->
          <path d="M110 194 Q170 182 170 166 Q170 182 230 194 Z" fill="#FF4D79"/>
          <path d="M170 166 Q170 182 230 194 L170 194 Z" fill="#C92A54"/>
          <circle cx="112" cy="195" r="3" fill="#FFE066"/>
          <circle cx="228" cy="195" r="3" fill="#FFB800"/>
          <!-- Tier 2 Body & Glowing Window -->
          <rect x="144" y="152" width="52" height="24" rx="2" fill="#4E6699"/>
          <rect x="170" y="152" width="26" height="24" rx="2" fill="#31436B"/>
          <rect x="160" y="158" width="20" height="14" rx="2" fill="#FFE066" opacity="0.9"/>
          <!-- Tier 2 Sweeping Upturned Roof -->
          <path d="M124 155 Q170 144 170 130 Q170 144 216 155 Z" fill="#FFB800"/>
          <path d="M170 130 Q170 144 216 155 L170 155 Z" fill="#D48C1C"/>
          <!-- Tier 3 Top Pavilion & Golden Xianglun Spire -->
          <rect x="154" y="122" width="32" height="16" rx="2" fill="#5D78B3"/>
          <rect x="170" y="122" width="16" height="16" rx="2" fill="#3B4E78"/>
          <rect x="165" y="126" width="10" height="9" rx="1.5" fill="#FFF7DC"/>
          <path d="M138 124 Q170 116 170 104 Q170 116 202 124 Z" fill="#FF4D79"/>
          <path d="M170 104 Q170 116 202 124 L170 124 Z" fill="#C92A54"/>
          <!-- Golden Finial Spire -->
          <line x1="170" y1="104" x2="170" y2="86" stroke="#FFE066" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="170" cy="88" r="3.5" fill="#FFF7DC"/>
        </g>
        ${seamlessGround(uid, '#5C4D7D', '#1E1A40', 'hills', id)}
        ${kzBird(74, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'none')}
      `;

    // #056 Mechanical Escapement Clocks — Ornate Astronomical Clock & Interlocking Gears
    case 56:
      return `
        ${kzGlow(uid, 170, 134, 92, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', id)}
        <!-- Swinging Brass Pendulum Peeking Below the Clock -->
        <g transform="translate(170, 186)">
          <g class="kz-tilt">
            <line x1="0" y1="0" x2="0" y2="42" stroke="#FFB800" stroke-width="4" stroke-linecap="round"/>
            <circle cx="0" cy="44" r="11" fill="#FFB800"/>
            <circle cx="-2" cy="42" r="5" fill="#FFF7DC" opacity="0.72"/>
          </g>
        </g>
        <!-- Spinning Interlocking Brass Gear (Left) with Spoke Cutouts -->
        <g transform="translate(104, 150)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="35" fill="none" stroke="#FFB800" stroke-width="11" stroke-dasharray="10 7"/>
            <circle cx="0" cy="0" r="28" fill="#D48C1C"/>
            <circle cx="0" cy="0" r="20" fill="#1E1A40"/>
            <line x1="-22" y1="0" x2="22" y2="0" stroke="#FFB800" stroke-width="4.5"/>
            <line x1="0" y1="-22" x2="0" y2="22" stroke="#FFB800" stroke-width="4.5"/>
            <circle cx="0" cy="0" r="8" fill="#FFF3B0"/>
          </g>
        </g>
        <!-- Spinning Interlocking Cyan Gear (Right) -->
        <g transform="translate(236, 156)">
          <g class="kz-spin-slow" style="animation-direction:reverse">
            <circle cx="0" cy="0" r="29" fill="none" stroke="#00D4E6" stroke-width="9.5" stroke-dasharray="9 6"/>
            <circle cx="0" cy="0" r="23" fill="#0077B6"/>
            <circle cx="0" cy="0" r="15" fill="#1E1A40"/>
            <line x1="-17" y1="0" x2="17" y2="0" stroke="#00D4E6" stroke-width="4"/>
            <line x1="0" y1="-17" x2="0" y2="17" stroke="#00D4E6" stroke-width="4"/>
            <circle cx="0" cy="0" r="6.5" fill="#90F1FF"/>
          </g>
        </g>
        <!-- Ornate Prague-Style Astronomical Clock Housing with 3-Tone Gilded Bezel & Zodiac Ring -->
        <circle cx="174" cy="138" r="60" fill="#131630" opacity="0.45"/>
        <circle cx="170" cy="134" r="60" fill="#C97E18"/>
        <circle cx="170" cy="134" r="55" fill="#FFB800"/>
        <path d="M132 96 A55 55 0 0 1 208 96" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.8"/>
        <!-- Deep Astronomical Indigo Ring + 12 Hour Markers -->
        <circle cx="170" cy="134" r="47" fill="#182C54"/>
        ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `
          <circle cx="${Math.round(170 + Math.cos((a * Math.PI) / 180) * 41)}" cy="${Math.round(134 + Math.sin((a * Math.PI) / 180) * 41)}" r="${a % 90 === 0 ? 3.2 : 1.8}" fill="#FFE066"/>
        `).join('')}
        <!-- Inner Cream Clock Dial & Moon-Phase Ring -->
        <circle cx="170" cy="134" r="34" fill="#FFF8E7"/>
        <circle cx="170" cy="134" r="22" fill="none" stroke="#3A86FF" stroke-width="2" stroke-dasharray="4 4" opacity="0.55"/>
        <!-- Sun-Tipped Hour Hand & Crimson Minute Hand -->
        <line x1="170" y1="134" x2="170" y2="104" stroke="#182C54" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="170" cy="108" r="4" fill="#FFB800"/>
        <line x1="170" y1="134" x2="196" y2="146" stroke="#FF4D79" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="170" cy="134" r="6.5" fill="#FFB800"/>
        <circle cx="170" cy="134" r="2.8" fill="#FFF7DC"/>
        ${kzBird(264, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #064 Copernicus Moves the Earth — Heliocentric Solar System
    case 64:
      return `
        ${kzGlow(uid, 170, 132, 98, '#FFB800', 0.36)}
        ${kzSparkles(id, '#6BF0FF', '#FFE066')}
        ${seamlessGround(uid, '#1B4965', '#0D2647', 'cosmic', id)}
        <!-- Concentric Planetary Orbits around Radiant Sun (Copernican Heliocentric Orrery) -->
        <g transform="translate(170, 132)">
          <!-- Orbital Tracks & Degree Ring -->
          <circle cx="0" cy="0" r="84" fill="none" stroke="#6BF0FF" stroke-width="2" stroke-dasharray="6 6" opacity="0.65"/>
          <circle cx="0" cy="0" r="58" fill="none" stroke="#FFB800" stroke-width="2.4" opacity="0.72"/>
          <circle cx="0" cy="0" r="35" fill="none" stroke="#FF85A1" stroke-width="2" opacity="0.68"/>
          <!-- Blazing Layered Sun with Corona Flares at Center -->
          <circle cx="0" cy="0" r="28" fill="#FF6B2B" opacity="0.45"/>
          <circle cx="0" cy="0" r="24" fill="#FFB800"/>
          <circle cx="-3" cy="-3" r="16" fill="#FFE066"/>
          <circle cx="-5" cy="-5" r="9" fill="#FFF7DC"/>
          <!-- Orbiting Planets with 3-Tone Spherical Shading, Earth+Moon & Ringed Saturn -->
          <g class="kz-spin-slow">
            <!-- Earth with Continents & Orbiting Moon -->
            <circle cx="58" cy="0" r="12" fill="#2176FF"/>
            <path d="M53 -6 Q60 -9 64 -2 Q60 6 52 3 Z" fill="#00E07A"/>
            <circle cx="55" cy="-4" r="3" fill="#FFFFFF" opacity="0.55"/>
            <circle cx="58" cy="0" r="19" fill="none" stroke="#B8EEFF" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.6"/>
            <circle cx="72" cy="-12" r="3.5" fill="#EBF4FF"/>
            <!-- Inner Planet (Mercury/Venus) -->
            <circle cx="-35" cy="0" r="7.5" fill="#FF6B2B"/>
            <circle cx="-37" cy="-2" r="3" fill="#FFE066" opacity="0.7"/>
            <!-- Outer Ringed Planet (Saturn) -->
            <ellipse cx="0" cy="-84" rx="20" ry="6" transform="rotate(-18 0 -84)" fill="none" stroke="#FFE066" stroke-width="3.2"/>
            <circle cx="0" cy="-84" r="10.5" fill="#FF4D79"/>
            <circle cx="-3" cy="-87" r="4" fill="#FF9EB5" opacity="0.7"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #068 Newton's Laws & Gravity — Apple Tree + Rainbow Optical Prism
    case 68:
      return `
        ${kzGlow(uid, 170, 134, 92, '#00D4E6', 0.28)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${kzTree(92, 240, 1.15, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', id)}
        <!-- Subtle Golden Gravity-Drop Trajectory Trail -->
        <line x1="116" y1="138" x2="116" y2="162" stroke="#FFE066" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round" opacity="0.72"/>
        <!-- Glossy Falling Red Apple with 3-Tone Spherical Shading & Leaf -->
        <g transform="translate(116, 178)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="15" fill="#FF3D68"/>
            <path d="M4 -14 A15 15 0 0 1 4 14 A10 15 0 0 0 4 -14 Z" fill="#C9184A" opacity="0.6"/>
            <ellipse cx="-5" cy="-5" rx="4.5" ry="2.8" transform="rotate(-30 -5 -5)" fill="#FFF7DC" opacity="0.78"/>
            <path d="M0 -14 Q3 -22 6 -24" stroke="#6B3423" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M2 -18 Q12 -26 16 -16 Q8 -12 2 -18 Z" fill="#7CFF6B"/>
          </g>
        </g>
        <!-- Incoming Crisp White Light Beam with Soft Glow Aura -->
        <line x1="138" y1="140" x2="196" y2="124" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="0.28"/>
        <line x1="138" y1="140" x2="196" y2="124" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
        <!-- 6-Band Vivid Rainbow Spectrum Dispersion Fan -->
        <g stroke-width="4.5" stroke-linecap="round">
          <line x1="228" y1="116" x2="310" y2="90" stroke="#FF4D79"/>
          <line x1="230" y1="122" x2="312" y2="104" stroke="#FF8C42"/>
          <line x1="232" y1="128" x2="314" y2="118" stroke="#FFE066"/>
          <line x1="234" y1="134" x2="314" y2="132" stroke="#00E07A"/>
          <line x1="236" y1="140" x2="312" y2="146" stroke="#00D4E6"/>
          <line x1="238" y1="146" x2="308" y2="160" stroke="#9B5CFF"/>
        </g>
        <!-- Newton's 3D Faceted Optical Glass Prism with Internal Refraction -->
        <polygon points="180,162 214,92 248,162" fill="rgba(184,238,255,0.28)"/>
        <!-- Internal Refracted Beam -->
        <polygon points="196,124 228,116 238,146" fill="#FFFFFF" opacity="0.45"/>
        <!-- Sunlit Left Crystal Facet & Cool Right Glass Facet -->
        <polygon points="180,162 214,92 214,142" fill="#FFFFFF" opacity="0.22"/>
        <polygon points="214,92 248,162 214,142" fill="#3A86FF" opacity="0.22"/>
        <polygon points="180,162 214,92 248,162" fill="none" stroke="#E0F7FF" stroke-width="3.2" stroke-linejoin="round"/>
        ${kzBird(164, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #072 First Human Flight — Ornate Montgolfier Hot Air Balloon
    case 72:
      return `
        ${kzGlow(uid, 170, 114, 92, '#FFB800', 0.3)}
        ${kzCloud(72, 108, 0.95, '#FFFFFF', 0.26)}
        ${kzCloud(268, 86, 0.9, '#6BF0FF', 0.24)}
        ${seamlessGround(uid, '#00C875', '#0D5C54', 'hills', id)}
        <!-- Ornate Striped Montgolfier Hot Air Balloon with 3-Tone Spherical Shading & Garland Band -->
        <g transform="translate(170, 116)">
          <g class="kz-bob">
            <!-- Main Balloon Envelope (Vertical Colored Gores) -->
            <path d="M0 -74 C52 -74 66 -20 38 26 L20 46 L-20 46 L-38 26 C-66 -20 -52 -74 0 -74 Z" fill="#FF4D79"/>
            <path d="M0 -74 C32 -74 42 -20 18 46 L-18 46 C-42 -20 -32 -74 0 -74 Z" fill="#3A86FF"/>
            <path d="M0 -74 C16 -74 22 -20 9 46 L-9 46 C-22 -20 -16 -74 0 -74 Z" fill="#FFB800"/>
            <!-- Sunlit Left Highlight Crescent & Cool Right Shadow Crescent -->
            <path d="M-38 -42 C-44 -18 -36 10 -24 30 C-34 8 -36 -18 -26 -42 Z" fill="#FFF7DC" opacity="0.42"/>
            <path d="M24 -68 C54 -56 62 -12 36 28 L20 46 L6 46 C26 12 36 -28 24 -68 Z" fill="#182C54" opacity="0.24"/>
            <!-- Decorative Montgolfier Golden Equatorial Garland Band -->
            <path d="M-50 -14 Q0 -4 50 -14" stroke="#FFE066" stroke-width="5" fill="none"/>
            <path d="M-46 -2 Q-30 8 -15 -2 Q0 8 15 -2 Q30 8 46 -2" stroke="#FFF7DC" stroke-width="2.5" fill="none"/>
            <!-- Crown Cap & Glowing Burner Throat -->
            <ellipse cx="0" cy="-73" rx="12" ry="4" fill="#FFE066"/>
            <rect x="-20" y="42" width="40" height="7" rx="3" fill="#FFE066"/>
            <!-- Glowing Burner Flame inside Skirt -->
            <path class="kz-flame" d="M0 48 C6 54 6 60 0 62 C-6 60 -6 54 0 48 Z" fill="#FFB800"/>
            <!-- Suspension Rigging Cables -->
            <line x1="-16" y1="48" x2="-13" y2="66" stroke="#E8D5B5" stroke-width="2.2"/>
            <line x1="16" y1="48" x2="13" y2="66" stroke="#E8D5B5" stroke-width="2.2"/>
            <line x1="-6" y1="48" x2="-5" y2="66" stroke="#E8D5B5" stroke-width="1.6" opacity="0.75"/>
            <line x1="6" y1="48" x2="5" y2="66" stroke="#E8D5B5" stroke-width="1.6" opacity="0.75"/>
            <!-- Woven Wicker Gondola Basket with Rim & Sandbags -->
            <rect x="-20" y="64" width="40" height="24" rx="5" fill="#B55B34"/>
            <rect x="0" y="64" width="20" height="24" rx="4" fill="#873E20"/>
            <rect x="-22" y="62" width="44" height="6" rx="3" fill="#E39B6D"/>
            <line x1="-16" y1="74" x2="16" y2="74" stroke="#6B3018" stroke-width="2" opacity="0.5"/>
            <line x1="-16" y1="81" x2="16" y2="81" stroke="#6B3018" stroke-width="2" opacity="0.5"/>
            <ellipse cx="-21" cy="78" rx="4" ry="5" fill="#E8D5B5"/>
            <ellipse cx="21" cy="78" rx="4" ry="5" fill="#C9B28F"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #083 Periodic Table of Elements — Glowing Floating Element Tiles
    case 83:
      return `
        ${kzGlow(uid, 170, 134, 92, '#00F5D4', 0.3)}
        ${kzSparkles(id, '#00F5D4', '#FFB800')}
        ${seamlessGround(uid, '#2A467D', '#101E3D', 'cosmic', id)}
        <g transform="translate(170, 136)">
          <g class="kz-bob">
            ${[
              [-86, -48, 'H', '1', '1.008', '#FF4D79'],
              [-28, -48, 'C', '6', '12.01', '#00F5D4'],
              [30, -48, 'O', '8', '15.99', '#3A86FF'],
              [-58, 14, 'Fe', '26', '55.85', '#FFB800'],
              [0, 14, 'Au', '79', '196.9', '#FFE066'],
              [58, 14, 'U', '92', '238.0', '#7CFF6B']
            ].map(([x, y, sym, num, mass, col]) => `
              <!-- 3D Tile Drop Shadow -->
              <rect x="${x - 22}" y="${y - 22}" width="48" height="50" rx="10" fill="#091229" opacity="0.6"/>
              <!-- Main Beveled Dark-Indigo Glass Element Card -->
              <rect x="${x - 25}" y="${y - 25}" width="50" height="50" rx="10" fill="#132649" stroke="${col}" stroke-width="3"/>
              <!-- Top Colored Category Accent Bar & Specular Sheen -->
              <rect x="${x - 21}" y="${y - 21}" width="42" height="7" rx="3.5" fill="${col}" opacity="0.28"/>
              <path d="M${x - 18} ${y - 21} L${x + 6} ${y - 21}" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
              <text x="${x - 17}" y="${y - 11}" font-family="Nunito, sans-serif" font-size="9.5" font-weight="800" fill="${col}">${num}</text>
              <circle cx="${x + 15}" cy="${y - 14}" r="2.6" fill="${col}"/>
              <text x="${x}" y="${y + 10}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="21" font-weight="700" fill="#FFFFFF">${sym}</text>
              <text x="${x}" y="${y + 20}" text-anchor="middle" font-family="Nunito, sans-serif" font-size="7.2" font-weight="700" fill="#B8D4F5" opacity="0.82">${mass}</text>
            `).join('')}
          </g>
        </g>
        ${kzBird(274, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #087 Einstein's Relativity & E = mc² — Warped Spacetime Grid + Glowing Formula
    case 87:
      return `
        ${kzGlow(uid, 170, 134, 94, '#9B5CFF', 0.34)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#3A86FF', '#132649', 'cosmic', id)}
        <!-- Deep 3D Warped Spacetime Gravity Well Grid (Latitude & Longitude Funnel Curves) -->
        <g stroke="#00F5D4" stroke-width="2" fill="none" opacity="0.58">
          <path d="M26 176 Q170 250 314 176"/>
          <path d="M44 156 Q170 226 296 156"/>
          <path d="M64 138 Q170 200 276 138"/>
          <path d="M88 124 Q170 172 252 124" opacity="0.45"/>
          <path d="M76 134 Q118 164 132 216"/>
          <path d="M116 126 Q146 164 154 222"/>
          <path d="M224 126 Q194 164 186 222"/>
          <path d="M264 134 Q222 164 208 216"/>
        </g>
        <!-- Heavy Relativistic Gravity Sphere & Luminous E = mc^2 Formula -->
        <g transform="translate(170, 118)">
          <g class="kz-bob">
            <!-- Gravitational Lensing Halo Ring around Sphere -->
            <ellipse cx="0" cy="40" rx="40" ry="11" fill="none" stroke="#FFE066" stroke-width="2.5" opacity="0.72"/>
            <!-- 3-Tone Cel-Shaded Massive Gravity Sphere -->
            <circle cx="0" cy="38" r="25" fill="#FF8C42"/>
            <circle cx="-3" cy="34" r="19" fill="#FFB800"/>
            <circle cx="-8" cy="29" r="9" fill="#FFF7DC" opacity="0.85"/>
            <!-- Luminous Relativistic Equation with Subtle Glow -->
            <text x="2" y="-10" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="38" font-weight="700" fill="#9B5CFF" opacity="0.55">E = mc&#178;</text>
            <text x="0" y="-12" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="38" font-weight="700" fill="#FFFFFF">E = mc&#178;</text>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
      `;

    // #099 Apollo 11 Moon Landing — Golden Lunar Module + Flag + Blue Earthrise
    case 99:
      return `
        ${kzGlow(uid, 260, 68, 62, '#3A86FF', 0.36)}
        ${kzSparkles(id, '#FFFFFF', '#6BF0FF')}
        <!-- Blue Marble Earthrise in Deep Space with Crescent Shadow & Cloud Swirls -->
        <g transform="translate(260, 68)">
          <circle cx="0" cy="0" r="29" fill="#2176FF"/>
          <path d="M-16 -10 Q-4 -22 10 -6 Q14 8 -6 16 Z" fill="#00E07A"/>
          <path d="M-20 4 Q-6 0 10 6" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.75"/>
          <path d="M-12 -14 Q2 -16 14 -10" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.65"/>
          <!-- Crescent Night Terminator -->
          <path d="M6 -28 A29 29 0 0 1 6 28 A20 29 0 0 0 6 -28 Z" fill="#0D1B36" opacity="0.45"/>
        </g>
        <!-- Cratered Lunar Surface with Sunlit Rim Highlights -->
        <path d="M0 260 C56 218 118 214 176 226 C236 238 288 220 340 260 Z" fill="#9BB3DE" opacity="0.94"/>
        <ellipse cx="96" cy="242" rx="22" ry="6" fill="#6F86B3"/>
        <ellipse cx="94" cy="243" rx="16" ry="3.8" fill="#546A94"/>
        <ellipse cx="256" cy="244" rx="18" ry="5" fill="#6F86B3"/>
        <ellipse cx="154" cy="230" rx="48" ry="6.5" fill="#465978" opacity="0.5"/>
        <!-- Collector-Grade Golden Apollo 11 Lunar Module (Eagle) -->
        <g transform="translate(154, 174)">
          <!-- Descent Engine Bell Nozzle -->
          <polygon points="-10,24 10,24 14,38 -14,38" fill="#2A3754"/>
          <!-- Splayed 4-Strut Landing Gear with Round Footpads & Front Ladder -->
          <line x1="-26" y1="22" x2="-48" y2="54" stroke="#EBF4FF" stroke-width="4" stroke-linecap="round"/>
          <line x1="-30" y1="10" x2="-40" y2="38" stroke="#B8D4F5" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="-48" cy="55" rx="9" ry="3" fill="#FFB800"/>
          <line x1="26" y1="22" x2="48" y2="54" stroke="#B8D4F5" stroke-width="4" stroke-linecap="round"/>
          <line x1="30" y1="10" x2="40" y2="38" stroke="#9BB3DE" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="48" cy="55" rx="9" ry="3" fill="#D48C1C"/>
          <!-- Front Ladder Strut -->
          <line x1="0" y1="24" x2="0" y2="54" stroke="#EBF4FF" stroke-width="3"/>
          <line x1="-5" y1="34" x2="5" y2="34" stroke="#EBF4FF" stroke-width="2"/>
          <line x1="-5" y1="44" x2="5" y2="44" stroke="#EBF4FF" stroke-width="2"/>
          <!-- Faceted Octagonal Gold-Foil Kapton Descent Stage (3-Tone Shading) -->
          <polygon points="-34,2 -24,-6 24,-6 34,2 34,22 24,28 -24,28 -34,22" fill="#FFB800"/>
          <polygon points="4,-6 24,-6 34,2 34,22 24,28 4,28" fill="#D48C1C"/>
          <polygon points="-34,2 -24,-6 -6,-6 -12,28 -24,28 -34,22" fill="#FFE066" opacity="0.65"/>
          <!-- Angular Silver-Grey Ascent Cabin with Triangular Cockpit Windows & Dish Antenna -->
          <polygon points="-24,-6 24,-6 19,-38 -19,-38" fill="#DCE8FA"/>
          <polygon points="2,-6 24,-6 19,-38 2,-38" fill="#A6BEDE"/>
          <rect x="-18" y="-36" width="18" height="3" rx="1.5" fill="#FFFFFF" opacity="0.8"/>
          <!-- Iconic Triangular Lunar Module Windows & Forward Hatch -->
          <polygon points="-14,-28 -2,-28 -4,-16" fill="#0D1B36"/>
          <polygon points="14,-28 2,-28 4,-16" fill="#0D1B36"/>
          <rect x="-6" y="-14" width="12" height="8" rx="1.5" fill="#475569"/>
          <!-- S-Band Dish Antenna & RCS Thruster Pods -->
          <line x1="0" y1="-38" x2="0" y2="-48" stroke="#EBF4FF" stroke-width="2.5"/>
          <path d="M-10 -50 Q0 -42 10 -50" stroke="#FFE066" stroke-width="3" fill="none" stroke-linecap="round"/>
          <rect x="-28" y="-26" width="6" height="8" rx="1.5" fill="#64748B"/>
          <rect x="22" y="-26" width="6" height="8" rx="1.5" fill="#475569"/>
        </g>
        <!-- Planted Lunar Flag with Horizontal Crossbar Rod & Stripes -->
        <line x1="226" y1="166" x2="226" y2="232" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="226" y1="168" x2="266" y2="168" stroke="#EBF4FF" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="226" y="170" width="40" height="23" rx="2.5" fill="#FF4D79"/>
        <rect x="226" y="175" width="40" height="3.5" fill="#FFFFFF"/>
        <rect x="226" y="182" width="40" height="3.5" fill="#FFFFFF"/>
        <rect x="226" y="189" width="40" height="3.5" fill="#FFFFFF"/>
        <rect x="226" y="170" width="17" height="12.5" fill="#3A86FF"/>
        <circle cx="231" cy="174" r="1.2" fill="#FFFFFF"/>
        <circle cx="237" cy="174" r="1.2" fill="#FFFFFF"/>
        <circle cx="234" cy="178.5" r="1.2" fill="#FFFFFF"/>
        ${kzBird(86, 206, 0.88, '#FFFFFF', '#B8EEFF', '#FFB800', false, 'astronaut')}
      `;

    // #107 mRNA Vaccines & James Webb Space Telescope — 18-Hexagon Golden JWST Mirror!
    case 107:
      return `
        ${kzGlow(uid, 170, 126, 98, '#FFB800', 0.34)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#7209B7', '#132649', 'cosmic', id)}
        <!-- Iconic 5-Layer Silver & Magenta Kapton Diamond Sunshield -->
        <polygon points="74,212 170,180 266,212 170,238" fill="#6F86B3"/>
        <polygon points="82,208 170,180 258,208 170,232" fill="#9BB3DE"/>
        <polygon points="90,204 170,180 250,204 170,226" fill="#DCE8FA"/>
        <polygon points="98,201 170,181 242,201 170,221" fill="#F15BB5" opacity="0.72"/>
        <polygon points="108,198 170,182 232,198 170,214" fill="#FF85C8" opacity="0.65"/>
        <!-- Iconic 18-Segment Golden Hexagonal JWST Primary Mirror Array + Secondary Mirror Tripod -->
        <g transform="translate(170, 118)">
          <g class="kz-bob">
            ${[
              // Inner ring of 6 hexagons
              [0, -24], [-21, -12], [21, -12], [-21, 12], [21, 12], [0, 24],
              // Outer ring of 12 hexagons
              [0, -48], [-21, -36], [21, -36], [-42, -24], [42, -24],
              [-42, 0], [42, 0], [-42, 24], [42, 24],
              [-21, 36], [21, 36], [0, 48]
            ].map(([hx, hy]) => {
              const fillCol = hx < 0 ? '#FFC82E' : hx > 0 ? '#E69F10' : '#FFB800';
              return `
                <polygon points="${hx},${hy - 12} ${hx + 10.5},${hy - 6} ${hx + 10.5},${hy + 6} ${hx},${hy + 12} ${hx - 10.5},${hy + 6} ${hx - 10.5},${hy - 6}" fill="${fillCol}" stroke="#FFF7DC" stroke-width="1.6"/>
              `;
            }).join('')}
            <!-- Central Black Optical Baffle -->
            <polygon points="0,-11 9.5,-5.5 9.5,5.5 0,11 -9.5,5.5 -9.5,-5.5" fill="#132649" stroke="#FFE066" stroke-width="2"/>
            <!-- Secondary Mirror Tripod Support Struts -->
            <line x1="0" y1="-48" x2="0" y2="2" stroke="#182C54" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="-38" y1="26" x2="0" y2="2" stroke="#182C54" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="38" y1="26" x2="0" y2="2" stroke="#182C54" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="0" cy="2" r="5.5" fill="#EBF4FF" stroke="#182C54" stroke-width="1.8"/>
          </g>
        </g>
        <!-- Detailed Glowing mRNA Lipid Nanoparticle (LNP) floating left -->
        <g transform="translate(68, 124)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="28" fill="#00F5D4" opacity="0.22"/>
            <circle cx="0" cy="0" r="22" fill="#132649" stroke="#00F5D4" stroke-width="3"/>
            <!-- Phospholipid Head Dots around Bilayer Ring -->
            ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `
              <circle cx="${Math.round(Math.cos((a * Math.PI) / 180) * 22)}" cy="${Math.round(Math.sin((a * Math.PI) / 180) * 22)}" r="2.6" fill="#6BF0FF"/>
            `).join('')}
            <!-- Coiled Bright-Magenta mRNA Strand Inside -->
            <path d="M-13 4 Q-7 -10 0 0 T13 -4" stroke="#FF4D79" stroke-width="4" stroke-linecap="round" fill="none"/>
            <path d="M-11 7 Q-4 -4 3 4 T12 2" stroke="#FFE066" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.85"/>
          </g>
        </g>
        ${kzBird(268, 214, 0.85, '#00F5D4', '#3A86FF', '#FFB800', true, 'astronaut')}
      `;

    default:
      return null;
  }
}
