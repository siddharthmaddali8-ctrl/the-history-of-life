// Rich Layered Kurzgesagt Scenes — Prehistory, Fire Dawn & Neolithic
// Every animated <g> is properly nested inside its transform wrapper so nothing shifts!
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzMountainRange,
  kzSparkles,
  kzTree,
  seamlessGround,
  seeded
} from './helpers.js?v=19';

export function renderPrehistoryScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;
  const v = seeded(s, 3);

  switch (scene) {
    case 'fire':
      return `
        ${kzGlow(uid, 170, 168, 98, c1, 0.34)}
        ${kzGlow(uid, 170, 214, 54, '#FFB800', 0.28)}
        ${kzSparkles(s, c2, c1)}
        ${kzMountainRange(12, 168, '#1B2C52', '#263B6B', '#FFB88C')}
        <!-- Prehistoric cave rock-shelter arch behind the campfire catching warm firelight bounce -->
        <g opacity="0.88">
          <path d="M58 242 C56 178 96 132 170 128 C244 132 284 178 282 242 L252 242 C252 192 222 158 170 156 C118 158 88 192 88 242 Z" fill="#2A1638"/>
          <path d="M88 242 C88 192 118 158 170 156 C222 158 252 192 252 242 Z" fill="#170B24" opacity="0.72"/>
          <path d="M90 236 C92 192 120 162 170 160 C220 162 248 192 250 236" stroke="#FF8C42" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.48"/>
          <path d="M72 172 Q96 146 132 136" stroke="#FFB88C" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.32"/>
        </g>
        ${kzTree(44, 240, 0.9, '#5C2D1E', '#FF6B2B', '#B8336A', 'pine')}
        ${kzTree(296, 238, 0.85, '#5C2D1E', '#FF8C42', '#9B2226', 'round')}
        ${seamlessGround(uid, '#7D2E2E', '#3D1936', 'volcanic', s)}
        <!-- Stacked reserve firewood & flint fire-starter stones beside hearth -->
        <g transform="translate(64, 234)">
          <ellipse cx="0" cy="5" rx="20" ry="4" fill="#180A22" opacity="0.5"/>
          <rect x="-16" y="-4" width="32" height="7" rx="3.5" fill="#6E3522"/>
          <rect x="-14" y="-10" width="28" height="7" rx="3.5" fill="#8C4227"/>
          <rect x="-10" y="-15" width="22" height="6" rx="3" fill="#B5623B"/>
          <circle cx="-13" cy="-0.5" r="2.6" fill="#E0945E"/>
          <circle cx="-11" cy="-6.5" r="2.4" fill="#E0945E"/>
        </g>
        <g transform="translate(274, 236)">
          <polygon points="-12,4 -4,-6 6,4" fill="#5D6D91"/>
          <polygon points="-4,-6 6,4 1,-3" fill="#FFF7DC" opacity="0.55"/>
          <polygon points="4,5 12,-3 18,5" fill="#465475"/>
          <circle class="kz-twinkle" cx="2" cy="-7" r="2.2" fill="#FFE066"/>
        </g>
        <!-- Forked wooden roasting tripod framing the hearth -->
        <g stroke="#5C2D1E" stroke-width="3.2" stroke-linecap="round" opacity="0.9">
          <line x1="126" y1="234" x2="132" y2="184"/>
          <line x1="214" y1="234" x2="208" y2="184"/>
          <line x1="128" y1="188" x2="212" y2="188" stroke="#8C4227" stroke-width="2.6"/>
        </g>
        <!-- Concentric warm heat-shimmer aura rings around the flame -->
        <g class="kz-pulse-soft" fill="none" opacity="0.34">
          <circle cx="170" cy="174" r="56" stroke="#FFB800" stroke-width="1.4" stroke-dasharray="5 7"/>
          <circle cx="170" cy="174" r="72" stroke="#FF6B2B" stroke-width="1" stroke-dasharray="3 9"/>
        </g>
        <!-- Soft rising warm smoke curls behind the hearth -->
        <g opacity="0.22" fill="none" stroke-linecap="round">
          <path class="kz-float-up" d="M156 120 C146 98 164 82 154 62" stroke="#FFE6C7" stroke-width="5"/>
          <path class="kz-float-up" style="animation-delay:0.9s" d="M186 116 C198 96 178 78 190 58" stroke="#FFB88C" stroke-width="4"/>
        </g>
        <!-- Cast ground shadow & glowing ash pit -->
        <ellipse cx="170" cy="240" rx="64" ry="13" fill="#180A22" opacity="0.72"/>
        <ellipse cx="170" cy="233" rx="50" ry="11" fill="#2E1228"/>
        <!-- Glowing ember bed with layered hot coals -->
        <ellipse cx="170" cy="231" rx="38" ry="8" fill="#8C1D18"/>
        <ellipse cx="170" cy="230" rx="30" ry="6" fill="#FF4D1A" opacity="0.88"/>
        <g class="kz-pulse-soft">
          <ellipse cx="156" cy="231" rx="7" ry="3.2" fill="#FFB800"/>
          <ellipse cx="172" cy="229" rx="9" ry="3.6" fill="#FFF3B0"/>
          <ellipse cx="187" cy="232" rx="6.5" ry="3" fill="#FF6B2B"/>
          <circle cx="164" cy="234" r="2.6" fill="#FFF7DC"/>
          <circle cx="180" cy="233" r="2.4" fill="#FFE066"/>
        </g>
        <!-- Back hearth stones (3-tone cel-shaded: sunlit warm rim, mid-tone, cool indigo shadow) -->
        <path d="M118 232 C117 222 126 218 134 221 C140 223 141 232 136 236 L120 236 Z" fill="#4E3F63"/>
        <path d="M119 228 C120 222 126 219 133 221 C128 224 123 226 119 228 Z" fill="#FFBA86" opacity="0.55"/>
        <path d="M132 221 C138 223 140 231 136 236 L128 236 C132 231 133 226 132 221 Z" fill="#24193A" opacity="0.6"/>
        <path d="M204 235 C202 224 209 218 219 221 C226 223 227 232 221 236 Z" fill="#4E3F63"/>
        <path d="M204 228 C206 221 212 219 217 221 C212 224 208 227 204 228 Z" fill="#FFBA86" opacity="0.55"/>
        <path d="M216 221 C224 223 226 231 221 236 L212 236 C217 231 218 226 216 221 Z" fill="#24193A" opacity="0.65"/>
        <!-- Detailed crossed firewood logs with bark texture, knots & charred firelit ends -->
        <g transform="rotate(-11 170 224)">
          <rect x="124" y="216" width="92" height="14" rx="7" fill="#6E3522"/>
          <path d="M128 217 L212 217 C214 217 215 219 214 221 L128 221 C126 220 126 218 128 217 Z" fill="#B5623B"/>
          <path d="M126 225 L214 225 C214 228 212 230 208 230 L132 230 C128 230 126 228 126 225 Z" fill="#2C1324" opacity="0.7"/>
          <path d="M138 222 Q154 220 166 223" stroke="#421C16" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          <path d="M180 221 Q194 223 204 221" stroke="#421C16" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          <ellipse cx="129" cy="223" rx="4.5" ry="6.5" fill="#C97E4B"/>
          <ellipse cx="129" cy="223" rx="2.2" ry="3.2" fill="#7D3E24"/>
          <ellipse cx="152" cy="224" rx="3.4" ry="1.8" fill="#421C16"/>
        </g>
        <g transform="rotate(12 170 224)">
          <rect x="124" y="216" width="92" height="14" rx="7" fill="#823E26"/>
          <path d="M128 217 L212 217 C214 218 214 220 212 221 L128 221 C126 220 126 218 128 217 Z" fill="#D47B4A"/>
          <path d="M126 225 L214 225 C214 228 211 230 207 230 L133 230 C129 230 126 228 126 225 Z" fill="#261024" opacity="0.65"/>
          <path d="M140 221 Q158 224 176 221" stroke="#4F2117" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          <path d="M188 223 Q198 221 206 223" stroke="#4F2117" stroke-width="1.6" stroke-linecap="round" fill="none"/>
          <ellipse cx="211" cy="223" rx="4.5" ry="6.5" fill="#E0945E"/>
          <ellipse cx="211" cy="223" rx="2.2" ry="3.2" fill="#8C4227"/>
          <ellipse cx="184" cy="222" rx="3.2" ry="1.7" fill="#4F2117"/>
        </g>
        <!-- Multi-tongue cel-shaded hearth flame -->
        <g class="kz-flame">
          <path d="M170 88 C196 120 222 150 218 188 C215 212 198 228 170 230 C142 228 125 212 122 188 C118 150 144 120 170 88 Z" fill="${c3}"/>
          <path d="M138 142 C124 160 120 184 132 208 C142 214 148 202 146 184 C144 166 144 154 138 142 Z" fill="${c3}"/>
          <path d="M204 138 C218 156 222 182 208 208 C198 212 194 200 196 182 C198 166 198 152 204 138 Z" fill="${c3}"/>
          <path d="M170 112 C196 142 208 174 200 204 C194 221 182 228 170 228 C158 228 146 221 140 204 C132 174 144 142 170 112 Z" fill="${c1}"/>
          <path d="M170 140 C188 164 195 188 188 210 C183 221 176 226 170 226 C164 226 157 221 152 210 C145 188 152 164 170 140 Z" fill="${c2}"/>
          <path d="M170 166 C181 184 184 202 178 216 C175 222 172 224 170 224 C168 224 165 222 162 216 C156 202 159 184 170 166 Z" fill="#FFF7DC"/>
          <path d="M168 188 C173 198 174 208 170 216 C166 208 165 198 168 188 Z" fill="#FFFFFF" opacity="0.85"/>
        </g>
        <!-- Front faceted hearth ring stones with firelit top bevels & cool cast shadows -->
        <path d="M126 242 C124 231 132 225 144 227 C152 229 154 238 148 244 L132 245 Z" fill="#63507A"/>
        <path d="M128 232 C131 226 139 225 146 228 C141 231 134 233 128 232 Z" fill="#FFE0A3" opacity="0.65"/>
        <path d="M144 227 C152 229 154 238 148 244 L138 245 C144 239 146 232 144 227 Z" fill="#2A1B3D" opacity="0.6"/>
        <path d="M154 245 C152 235 162 231 174 232 C184 233 188 241 182 247 L160 247 Z" fill="#735E8C"/>
        <path d="M156 237 C161 232 172 231 180 234 C173 236 164 237 156 237 Z" fill="#FFF3B0" opacity="0.65"/>
        <path d="M174 232 C184 233 188 241 182 247 L170 247 C177 242 178 236 174 232 Z" fill="#2A1B3D" opacity="0.58"/>
        <path d="M188 244 C186 233 196 226 206 228 C215 230 217 239 210 245 L193 245 Z" fill="#63507A"/>
        <path d="M189 234 C193 228 200 227 206 229 C200 232 194 234 189 234 Z" fill="#FFE0A3" opacity="0.6"/>
        <path d="M204 228 C214 230 217 239 210 245 L200 245 C206 240 207 233 204 228 Z" fill="#2A1B3D" opacity="0.65"/>
        <!-- Drifting sparks & glowing embers -->
        <circle class="kz-float-up" cx="142" cy="144" r="4" fill="${c2}"/>
        <circle class="kz-float-up" style="animation-delay:0.5s" cx="198" cy="134" r="3.4" fill="${c1}"/>
        <circle class="kz-float-up" style="animation-delay:1.1s" cx="170" cy="102" r="3.6" fill="#FFF7DC"/>
        <circle class="kz-float-up" style="animation-delay:1.6s" cx="156" cy="122" r="2.4" fill="#FFE066"/>
        <circle class="kz-float-up" style="animation-delay:0.8s" cx="186" cy="116" r="2.6" fill="#FFF3B0"/>
        ${kzBird(94, 214, 0.88, '#00D4E6', '#3A86FF', '#FFB800', false, 'torch')}
        ${kzBird(248, 216, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'tools':
      return `
        ${kzGlow(uid, 170, 148, 88, c2, 0.28)}
        ${kzSparkles(s, c1, c3)}
        ${kzMountainRange(150, 166, '#1E3361', '#2B4A84', '#E0F7FF')}
        ${kzTree(54, 240, 0.95, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(292, 238, 0.8, '#6B3423', '#7CFF6B', '#00B86B', 'pine')}
        ${seamlessGround(uid, '#00B86B', '#0D5C54', 'hills', s)}
        <!-- Upright reserve hunting spears planted in ground with colorful feathered fletching -->
        <g opacity="0.92">
          <g transform="translate(88, 178) rotate(-8)">
            <rect x="-2.2" y="-58" width="4.4" height="122" rx="2.2" fill="#7D4226"/>
            <polygon points="0,-78 8,-54 -8,-54" fill="${c3}"/>
            <polygon points="0,-78 8,-54 0,-56" fill="#FFF7DC" opacity="0.45"/>
            <path d="M-2 -44 Q-12 -38 -8 -28 Q-2 -34 -2 -44 Z" fill="#FF5E7E"/>
            <path d="M2 -40 Q12 -34 8 -24 Q2 -30 2 -40 Z" fill="#FFE066"/>
          </g>
          <g transform="translate(254, 182) rotate(9)">
            <rect x="-2.2" y="-52" width="4.4" height="114" rx="2.2" fill="#6B3520"/>
            <polygon points="0,-72 7,-50 -7,-50" fill="${c1}"/>
            <path d="M2 -40 Q12 -34 8 -24 Q2 -30 2 -40 Z" fill="#00F5D4"/>
          </g>
        </g>
        <!-- Layered flint-knapping boulder anvil with strata, sunlit bevel, antler flaker & scattered flint flakes -->
        <ellipse cx="174" cy="248" rx="68" ry="8.5" fill="#071021" opacity="0.38"/>
        <path d="M110 248 Q116 202 158 196 Q198 192 224 218 Q234 230 234 248 Z" fill="#3B4E78"/>
        <path d="M116 248 Q122 208 158 202 Q188 198 206 214 Q190 216 174 226 Q152 238 116 248 Z" fill="#5A75AB"/>
        <path d="M126 216 Q152 199 188 200 Q176 207 152 211 Q136 214 126 216 Z" fill="#C9E4FF" opacity="0.55"/>
        <path d="M192 198 Q216 206 234 248 L194 248 Q206 226 192 198 Z" fill="#1D2A4A" opacity="0.65"/>
        <!-- Bone hammerstone & curved antler pressure-flaker resting on the anvil -->
        <ellipse cx="144" cy="200" rx="10" ry="6.5" fill="#E3CCA1" transform="rotate(-14 144 200)"/>
        <ellipse cx="142" cy="198" rx="6" ry="3" fill="#FFF7DC" opacity="0.7" transform="rotate(-14 142 198)"/>
        <path d="M186 206 Q202 194 212 202 Q206 206 192 210 Z" fill="#FFF3D1"/>
        <!-- Freshly struck knapping sparks bursting near blade tip -->
        <g class="kz-twinkle" fill="#FFE066">
          <circle cx="242" cy="118" r="2.6"/>
          <circle cx="256" cy="130" r="2"/>
          <line x1="234" y1="112" x2="244" y2="104" stroke="#FFF7DC" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="248" y1="124" x2="260" y2="120" stroke="#FFE066" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <!-- Knapped flint chips resting on/near the anvil -->
        <polygon points="136,244 148,236 154,245" fill="${c1}"/>
        <polygon points="142,240 148,236 152,243" fill="#FFF7DC" opacity="0.5"/>
        <polygon points="204,244 214,234 222,244" fill="${c3}"/>
        <polygon points="180,246 190,238 196,246" fill="#9BB3DE"/>
        <!-- Hero cel-shaded prehistoric stone axe with wood grain, leather lashings & faceted knapped flint head -->
        <g transform="translate(174, 146)">
          <g class="kz-tilt">
            <!-- Wooden shaft (3-tone cel-shading + bark knots & grain) -->
            <g transform="rotate(-26)">
              <rect x="-92" y="-7.5" width="146" height="15" rx="7.5" fill="#9E5632"/>
              <path d="M-88 -6.5 L48 -6.5 C51 -6.5 52 -4 50 -2.5 L-88 -2.5 C-90 -3.5 -90 -5.5 -88 -6.5 Z" fill="#D98B5B"/>
              <path d="M-90 2.5 L52 2.5 C52 5.5 49 7.5 44 7.5 L-84 7.5 C-88 7.5 -90 5.5 -90 2.5 Z" fill="#4D2418" opacity="0.72"/>
              <path d="M-74 -1 Q-50 -3 -28 0" stroke="#6B341E" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M-12 1 Q10 -2 30 1" stroke="#6B341E" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <ellipse cx="-48" cy="1.5" rx="4.2" ry="2.2" fill="#592818"/>
              <ellipse cx="-48" cy="1.5" rx="2" ry="1" fill="#8C4227"/>
              <!-- Pommel grip wrap -->
              <rect x="-86" y="-8" width="18" height="16" rx="4" fill="#6E3522"/>
              <line x1="-81" y1="-7.5" x2="-81" y2="7.5" stroke="#D98B5B" stroke-width="2" opacity="0.65"/>
              <line x1="-75" y1="-7.5" x2="-75" y2="7.5" stroke="#D98B5B" stroke-width="2" opacity="0.65"/>
            </g>
            <!-- Multi-faceted knapped flint blade with conchoidal flake scars -->
            <polygon points="28,-46 96,-68 84,-26 62,-4 24,-20" fill="${c1}"/>
            <!-- Sunlit top-left cutting bevel -->
            <polygon points="28,-46 96,-68 68,-44 36,-34" fill="#FFF7DC" opacity="0.68"/>
            <!-- Central ridge & secondary flake facet -->
            <polygon points="36,-34 68,-44 84,-26 54,-22" fill="${c2}" opacity="0.52"/>
            <!-- Cool indigo/deep terminator lower shadow facet -->
            <polygon points="54,-22 84,-26 62,-4 24,-20" fill="#1B2A52" opacity="0.48"/>
            <polygon points="68,-44 96,-68 84,-26" fill="${c3}" opacity="0.65"/>
            <!-- Subtle chipped edge scallops -->
            <path d="M44 -48 Q56 -50 66 -56" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.75"/>
            <path d="M70 -16 Q78 -22 84 -32" stroke="#131E3A" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.45"/>
            <!-- Criss-cross rawhide leather lashings & hanging thong tail -->
            <g transform="rotate(-26 24 -17)">
              <rect x="13" y="-31" width="21" height="27" rx="5" fill="#B56530"/>
              <path d="M13 -28 L34 -20 M13 -20 L34 -12 M13 -12 L34 -5" stroke="#FFE0A3" stroke-width="3.2" stroke-linecap="round"/>
              <path d="M34 -28 L13 -20 M34 -20 L13 -12 M34 -12 L13 -5" stroke="#6E351A" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
              <path d="M18 -4 C16 6 12 12 16 17" stroke="#D48448" stroke-width="3.2" stroke-linecap="round" fill="none"/>
              <path d="M25 -4 C28 5 24 12 29 15" stroke="#8C4820" stroke-width="2.8" stroke-linecap="round" fill="none"/>
            </g>
          </g>
        </g>
        <circle class="kz-twinkle" cx="246" cy="82" r="5" fill="${c2}"/>
        <circle class="kz-twinkle" style="animation-delay:0.5s" cx="266" cy="108" r="3.6" fill="${c3}"/>
        ${kzBird(94, 214, 0.88, c1, c2, '#FFB800', false, 'none')}
        ${kzBird(248, 218, 0.78, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    case 'cave-art':
      return `
        ${kzGlow(uid, 170, 146, 94, c2, 0.32)}
        ${kzSparkles(s, c2, c3)}
        <!-- Layered stratified cavern walls & overhang stalactites -->
        <path d="M12 260 C20 78 62 56 170 54 C278 56 320 78 328 260 Z" fill="#210E26"/>
        <path d="M34 260 C42 94 80 76 170 74 C260 76 298 94 306 260 Z" fill="#3E1B3A"/>
        <path d="M58 260 C66 112 96 98 170 96 C244 98 274 112 282 260 Z" fill="#6B3046"/>
        <!-- Sunlit/torchlit warm ochre limestone interior wall + cool right shadow -->
        <path d="M62 260 C70 116 98 102 170 100 C210 101 236 112 246 260 Z" fill="#8C434E" opacity="0.58"/>
        <path d="M62 260 C70 116 98 102 170 100 L170 260 Z" fill="#FFB870" opacity="0.14"/>
        <path d="M210 104 C252 114 274 134 282 260 L226 260 C230 170 222 126 210 104 Z" fill="#1C0C24" opacity="0.45"/>
        <!-- Hanging cave stalactites -->
        <polygon points="104,96 112,120 119,96" fill="#3E1B3A"/>
        <polygon points="104,96 110,116 112,96" fill="#7D3D52" opacity="0.6"/>
        <polygon points="218,96 226,124 234,98" fill="#2A112C"/>
        <polygon points="154,96 159,112 164,96" fill="#4A203E"/>
        ${seamlessGround(uid, '#54243D', '#2A132C', 'volcanic', s)}
        <!-- Hero Lascaux-style ochre & charcoal bison mural with layered mineral pigments -->
        <g transform="translate(108, 122) scale(1.26)">
          <!-- Soft warm pigment halo on the rock wall -->
          <ellipse cx="56" cy="36" rx="48" ry="26" fill="#FFB870" opacity="0.12"/>
          <!-- Back legs (cooler shaded pigment) -->
          <path d="M30 48 L24 66 L32 66 L37 49 Z" fill="#3B1522"/>
          <path d="M68 46 L72 66 L79 66 L76 46 Z" fill="#3B1522"/>
          <!-- Powerful bison torso & shoulder hump -->
          <path d="M12 42 C10 22 24 10 46 9 C62 8 74 16 84 22 C93 22 98 28 96 36 C93 44 84 47 74 47 L64 49 L40 50 L24 49 Z" fill="${c1}"/>
          <!-- Sunlit ochre shoulder highlight -->
          <path d="M18 32 C20 18 34 12 52 12 C64 12 72 18 76 24 C60 22 40 24 18 32 Z" fill="#FFF3B0" opacity="0.45"/>
          <!-- Deep charcoal lower belly & hindquarters shadow -->
          <path d="M18 44 C34 46 62 46 84 42 C82 47 72 49 54 50 C34 51 22 49 18 44 Z" fill="#2B0E1D" opacity="0.68"/>
          <!-- Shaggy chest mane & beard -->
          <path d="M68 24 C78 26 84 36 80 48 C72 52 64 48 64 38 Z" fill="#3B1522" opacity="0.82"/>
          <!-- Front legs -->
          <path d="M20 46 L14 66 L22 66 L28 48 Z" fill="${c1}"/>
          <path d="M60 46 L62 66 L70 66 L68 46 Z" fill="${c1}"/>
          <!-- Painted ochre contour lines, ribs & curved horns -->
          <path d="M24 22 Q44 13 64 22" stroke="${c2}" stroke-width="4" stroke-linecap="round" fill="none"/>
          <path d="M36 28 Q38 36 35 42 M46 27 Q48 36 45 42 M56 28 Q58 36 55 42" stroke="#FFF3B0" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>
          <path d="M84 22 C92 16 95 9 88 5" stroke="${c2}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M80 20 C85 13 86 8 81 5" stroke="#FFF3B0" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.8"/>
          <path d="M12 36 C6 34 4 40 8 44" stroke="${c2}" stroke-width="2.4" stroke-linecap="round" fill="none"/>
          <circle cx="85" cy="28" r="2.6" fill="#FFF7DC"/>
          <circle cx="85.6" cy="28" r="1.1" fill="#210E26"/>
        </g>
        <!-- Stenciled ochre handprints & companion cave pictograph -->
        <g opacity="0.9">
          <circle cx="92" cy="146" r="6" fill="${c3}"/>
          <circle cx="84" cy="134" r="2.5" fill="${c3}"/>
          <circle cx="90" cy="130" r="2.5" fill="${c3}"/>
          <circle cx="96" cy="131" r="2.5" fill="${c3}"/>
          <circle cx="102" cy="136" r="2.5" fill="${c3}"/>
          <circle cx="100" cy="146" r="2.2" fill="${c3}"/>
        </g>
        <g opacity="0.72" transform="translate(232, 134)">
          <circle cx="0" cy="0" r="4.5" fill="${c2}"/>
          <circle cx="-6" cy="-9" r="2" fill="${c2}"/>
          <circle cx="-1" cy="-12" r="2" fill="${c2}"/>
          <circle cx="4" cy="-11" r="2" fill="${c2}"/>
          <circle cx="8" cy="-7" r="2" fill="${c2}"/>
        </g>
        <!-- Detailed stone-socketed wooden torch with multi-layer flame & embers -->
        <path d="M58 242 C58 232 64 228 70 228 C76 228 80 234 80 242 Z" fill="#4E3F63"/>
        <path d="M60 236 C62 230 66 229 70 229 C67 232 64 234 60 236 Z" fill="#FFE0A3" opacity="0.5"/>
        <rect x="64" y="192" width="9" height="46" rx="4.5" fill="#7D3B22"/>
        <rect x="64" y="192" width="3.5" height="46" rx="2" fill="#C47448"/>
        <rect x="61" y="188" width="15" height="9" rx="3" fill="#4A2115"/>
        <line x1="62" y1="192" x2="75" y2="192" stroke="${c2}" stroke-width="2" opacity="0.7"/>
        <g class="kz-flame">
          <path d="M68.5 154 C82 170 84 186 68.5 193 C53 186 55 170 68.5 154 Z" fill="${c3}"/>
          <path d="M68.5 164 C77 175 78 186 68.5 191 C59 186 60 175 68.5 164 Z" fill="${c2}"/>
          <path d="M68.5 176 C73 182 73 188 68.5 190 C64 188 64 182 68.5 176 Z" fill="#FFF7DC"/>
        </g>
        <circle class="kz-float-up" cx="68" cy="146" r="2.4" fill="#FFF3B0"/>
        <!-- Prehistoric ochre pigment dish, bone blow-pipe & cave stalagmites -->
        <g transform="translate(154, 236)">
          <ellipse cx="0" cy="4" rx="18" ry="4.5" fill="#180A22" opacity="0.5"/>
          <path d="M-14 -1 C-14 7 14 7 14 -1 Z" fill="#4E3F63"/>
          <ellipse cx="0" cy="-1" rx="14" ry="3.5" fill="#FF6B2B"/>
          <rect x="8" y="-8" width="26" height="4" rx="2" fill="#FFF7DC" transform="rotate(-14 14 -6)"/>
        </g>
        <polygon points="282,244 290,210 298,244" fill="#3E1B3A"/>
        <polygon points="294,244 300,222 306,244" fill="#592848"/>
        ${kzBird(248, 214, 0.85, '#00D4E6', '#3A86FF', '#FFB800', true, 'torch')}
      `;

    case 'migration':
      return `
        ${kzGlow(uid, 170, 120, 92, c1, 0.26)}
        ${kzGlow(uid, 294, 138, 42, c2, 0.34)}
        ${kzCloud(88, 66, 0.9, '#6BF0FF', 0.24)}
        ${kzCloud(264, 54, 0.85, '#FFB800', 0.22)}
        ${kzMountainRange(16, 162, '#1D3566', '#2D4E8E', '#E0F7FF')}
        ${kzMountainRange(166, 174, '#182C54', '#26447D', '#B8EEFF')}
        ${seamlessGround(uid, c1, '#124E66', 'hills', s)}
        <!-- Layered prehistoric hide-and-timber wayfinder shelter & stone cairn on the ridge -->
        <g transform="translate(226, 218)">
          <ellipse cx="0" cy="20" rx="28" ry="5" fill="#071021" opacity="0.34"/>
          <!-- Timber ridge poles -->
          <line x1="-22" y1="18" x2="2" y2="-28" stroke="#6B3423" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="22" y1="18" x2="-2" y2="-28" stroke="#4D2418" stroke-width="3.5" stroke-linecap="round"/>
          <!-- 3-tone cel-shaded woven hide tent -->
          <path d="M-24 18 L0 -24 L24 18 C10 21 -10 21 -24 18 Z" fill="#D99B5E"/>
          <path d="M-24 18 L0 -24 L-4 19 Z" fill="#FFF3D1" opacity="0.48"/>
          <path d="M0 -24 L24 18 L4 19 Z" fill="#1C2E52" opacity="0.32"/>
          <!-- Painted geometric migration band -->
          <path d="M-15 4 L15 4" stroke="${c3}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-10 -6 L10 -6" stroke="${c2}" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Shaded tent entrance -->
          <path d="M-7 19 L0 2 L7 19 Z" fill="#2A1636"/>
        </g>
        <!-- Stacked trailhead stone cairn with sunlit top edges -->
        <g transform="translate(44, 218)">
          <ellipse cx="0" cy="14" rx="14" ry="3.5" fill="#071021" opacity="0.3"/>
          <rect x="-12" y="4" width="24" height="10" rx="5" fill="#5D7299"/>
          <rect x="-10" y="4" width="14" height="3.5" rx="2" fill="#D4E8FF" opacity="0.6"/>
          <rect x="-9" y="-5" width="18" height="9" rx="4.5" fill="#7D94BF"/>
          <rect x="-7" y="-5" width="10" height="3" rx="1.5" fill="#FFF7DC" opacity="0.65"/>
          <circle cx="0" cy="-10" r="5" fill="${c2}"/>
          <circle cx="-1.5" cy="-11.5" r="2" fill="#FFF7DC" opacity="0.8"/>
        </g>
        <!-- Glowing sweeping migration arc with shadow path, animated dashes & compass beacon -->
        <path d="M40 206 Q130 86 296 142" stroke="#071021" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.24"/>
        <path class="kz-dash" d="M40 202 Q130 82 296 138" stroke="${c2}" stroke-width="5.5" stroke-dasharray="11 8" stroke-linecap="round" fill="none"/>
        <path class="kz-dash" d="M40 200 Q130 80 296 136" stroke="#FFF7DC" stroke-width="2" stroke-dasharray="11 8" stroke-linecap="round" fill="none" opacity="0.75"/>
        <!-- Waypoint milestone nodes along the journey -->
        <circle cx="116" cy="132" r="5.5" fill="${c3}"/>
        <circle cx="115" cy="131" r="2.2" fill="#FFF7DC"/>
        <circle cx="204" cy="119" r="5.5" fill="${c3}"/>
        <circle cx="203" cy="118" r="2.2" fill="#FFF7DC"/>
        <!-- Radiant compass-star destination beacon -->
        <g transform="translate(294, 138)">
          <circle cx="0" cy="0" r="18" fill="${c3}" opacity="0.28"/>
          <circle cx="0" cy="0" r="11" fill="${c2}" opacity="0.55"/>
          <polygon points="0,-16 4,-4 16,0 4,4 0,16 -4,4 -16,0 -4,-4" fill="#FFF7DC"/>
          <polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill="${c2}"/>
          <circle cx="0" cy="0" r="3.5" fill="#FFFFFF"/>
        </g>
        <!-- Glowing celestial navigation constellation guiding the migration -->
        <g stroke="#B8EEFF" stroke-width="1" stroke-dasharray="3 4" opacity="0.48" fill="none">
          <path d="M68 78 L114 58 L164 68 L216 48 L294 138"/>
        </g>
        <circle cx="68" cy="78" r="2.6" fill="#FFF7DC"/>
        <circle cx="114" cy="58" r="3" fill="#6BF0FF"/>
        <circle cx="164" cy="68" r="2.6" fill="#FFE066"/>
        <circle cx="216" cy="48" r="3.4" fill="#FFF7DC"/>
        <!-- Stitched driftwood & hide coastal canoe resting by the trail -->
        <g transform="translate(156, 238)">
          <ellipse cx="0" cy="5" rx="34" ry="4.5" fill="#071021" opacity="0.32"/>
          <path d="M-32 -2 C-24 8 24 8 32 -2 C18 2 -18 2 -32 -2 Z" fill="#8C4A27"/>
          <path d="M-28 -2 C-16 3 16 3 28 -2" stroke="#FFE0A3" stroke-width="2" stroke-linecap="round" fill="none"/>
        </g>
        ${kzBird(76, 216, 0.86, c1, '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(134, 210, 0.78, c3, '#9B5CFF', '#FFB800', false, 'torch')}
        ${kzBird(188, 218, 0.7, c2, '#FF6B2B', '#FF4D79', false, 'none')}
        ${kzTree(280, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
      `;

    case 'farming':
      return `
        ${kzGlow(uid, 254, 72, 68, '#FFB800', 0.36)}
        <circle cx="254" cy="72" r="28" fill="#FFB800"/>
        <circle cx="248" cy="67" r="19" fill="#FFF3B0" opacity="0.65"/>
        ${kzCloud(94, 62, 0.9, '#FFFFFF', 0.2)}
        ${kzTree(44, 238, 0.95, '#6B3423', '#00E07A', '#00A878', 'round')}
        ${kzTree(298, 240, 0.9, '#6B3423', '#7CFF6B', '#00B86B', 'round')}
        ${seamlessGround(uid, '#00C875', '#0B6E4F', 'hills', s)}
        <!-- Tapered cultivated soil mound with furrowed strata & shimmering irrigation rill -->
        <path d="M28 260 C70 226 124 220 170 224 C216 228 270 228 312 260 Z" fill="#5E331E" opacity="0.94"/>
        <path d="M50 250 C108 229 232 229 290 250" stroke="#8C4E30" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.8"/>
        <path d="M74 255 C128 240 212 240 266 255" stroke="#3D1F12" stroke-width="2.8" stroke-linecap="round" fill="none" opacity="0.6"/>
        <path d="M98 258 C138 248 202 248 242 258" stroke="#48CAE4" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.55"/>
        <!-- Rich swaying golden wheat stalks with shaded stems, curved leaves, layered grain kernels & fine awns -->
        ${[94, 120, 146, 172, 198, 224].map((wx, idx) => `
          <g transform="translate(${wx}, 238)">
            <g class="kz-sway" style="animation-delay:${(idx * 0.24).toFixed(2)}s">
              <!-- Curved lower leaf blades -->
              <path d="M0 -18 Q-14 -28 -18 -40 Q-8 -32 -1 -24 Z" fill="#009E60"/>
              <path d="M0 -24 Q13 -34 16 -46 Q7 -37 1 -28 Z" fill="#00C875"/>
              <!-- Main cel-shaded stalk -->
              <path d="M0 0 Q-3 -42 2 -82" stroke="#009E60" stroke-width="5.2" stroke-linecap="round" fill="none"/>
              <path d="M-1.2 0 Q-4.2 -42 0.8 -82" stroke="#7CFF6B" stroke-width="2.2" stroke-linecap="round" fill="none"/>
              <!-- Fine sunlit wheat awns (whiskers) -->
              <line x1="-6" y1="-82" x2="-12" y2="-102" stroke="#FFF7DC" stroke-width="1.2" opacity="0.7"/>
              <line x1="2" y1="-92" x2="3" y2="-112" stroke="#FFF7DC" stroke-width="1.2" opacity="0.75"/>
              <line x1="8" y1="-84" x2="14" y2="-104" stroke="#FFE066" stroke-width="1.2" opacity="0.7"/>
              <!-- Layered 3-tone golden wheat kernels -->
              <ellipse cx="-6.5" cy="-56" rx="6" ry="12" fill="#C97E00" transform="rotate(-24 -6.5 -56)"/>
              <ellipse cx="-7.5" cy="-58" rx="4" ry="9" fill="${c2}" transform="rotate(-24 -7.5 -58)"/>
              <ellipse cx="7.5" cy="-62" rx="6" ry="12" fill="#C97E00" transform="rotate(24 7.5 -62)"/>
              <ellipse cx="6.5" cy="-64" rx="4" ry="9" fill="${c2}" transform="rotate(24 6.5 -64)"/>
              <ellipse cx="-6" cy="-74" rx="5.6" ry="11.5" fill="#E09100" transform="rotate(-20 -6 -74)"/>
              <ellipse cx="-7" cy="-76" rx="3.6" ry="8.5" fill="#FFE066" transform="rotate(-20 -7 -76)"/>
              <ellipse cx="7" cy="-80" rx="5.6" ry="11.5" fill="#E09100" transform="rotate(20 7 -80)"/>
              <ellipse cx="6" cy="-82" rx="3.6" ry="8.5" fill="#FFE066" transform="rotate(20 6 -82)"/>
              <ellipse cx="1" cy="-93" rx="5.2" ry="10.5" fill="#FFE066"/>
              <ellipse cx="-0.5" cy="-95" rx="2.8" ry="7" fill="#FFF7DC"/>
            </g>
          </g>
        `).join('')}
        <!-- Detailed Neolithic Mudbrick Granary & Dwelling with thatched bundles, timber lintel & clay grain jar -->
        <ellipse cx="264" cy="244" rx="34" ry="6" fill="#071021" opacity="0.34"/>
        <rect x="238" y="200" width="52" height="42" rx="5" fill="#D9A875"/>
        <!-- Sunlit left mudbrick rim & cool right wall shadow -->
        <rect x="238" y="200" width="8" height="42" rx="3" fill="#FFF3D1" opacity="0.45"/>
        <rect x="268" y="200" width="22" height="42" rx="4" fill="#9E6A43"/>
        <!-- Subtle plastered mudbrick courses -->
        <line x1="242" y1="214" x2="286" y2="214" stroke="#8C5835" stroke-width="1.4" opacity="0.35"/>
        <line x1="242" y1="228" x2="286" y2="228" stroke="#8C5835" stroke-width="1.4" opacity="0.35"/>
        <!-- Deep eaves cast shadow -->
        <rect x="238" y="200" width="52" height="6" rx="2.5" fill="#4A2516" opacity="0.5"/>
        <!-- Layered thatched conical roof with sunlit slope, cool right shade & straw ribs -->
        <path d="M226 204 C238 184 254 166 264 165 C274 166 290 184 302 204 C278 208 250 208 226 204 Z" fill="${c3}"/>
        <path d="M228 203 C239 184 254 167 264 165 L254 205 Z" fill="#FFF7DC" opacity="0.32"/>
        <path d="M264 165 C274 166 290 184 302 204 L264 206 Z" fill="#181236" opacity="0.34"/>
        <path d="M242 204 L260 172 M254 205 L264 168 M274 205 L268 172 M286 204 L272 178" stroke="#FFF3B0" stroke-width="1.4" opacity="0.35"/>
        <circle cx="264" cy="166" r="4" fill="#FFE066"/>
        <!-- Timber-framed arched doorway & warm glowing interior window -->
        <rect x="250" y="216" width="16" height="26" rx="8" fill="#592A18"/>
        <rect x="252" y="219" width="12" height="23" rx="6" fill="#2A1214"/>
        <rect x="272" y="216" width="10" height="10" rx="2.5" fill="#592A18"/>
        <rect x="274" y="218" width="6" height="6" rx="1.5" fill="#FFF3B0"/>
        <!-- Small terracotta harvest grain jar & overflowing wicker harvest basket -->
        <g transform="translate(52, 232)">
          <ellipse cx="0" cy="10" rx="18" ry="4" fill="#071021" opacity="0.32"/>
          <path d="M-15 -2 L15 -2 L11 10 L-11 10 Z" fill="#C47843"/>
          <line x1="-13" y1="2" x2="13" y2="2" stroke="#7D3B1E" stroke-width="1.6"/>
          <line x1="-12" y1="6" x2="12" y2="6" stroke="#7D3B1E" stroke-width="1.6"/>
          <ellipse cx="0" cy="-3" rx="13" ry="5" fill="#FFE066"/>
          <ellipse cx="-4" cy="-5" rx="6" ry="3" fill="#FFF7DC" opacity="0.7"/>
        </g>
        <path d="M232 232 C228 235 228 241 232 243 L240 243 C244 241 244 235 240 232 Z" fill="#C96F3B"/>
        <rect x="232" y="229" width="8" height="3" rx="1.5" fill="#FFE066"/>
        ${kzBird(74, 218, 0.85, c1, '#009E60', '#FFB800', false, 'none')}
      `;

    case 'temple':
      return `
        ${kzGlow(uid, 170, 124, 96, c2, 0.28)}
        ${kzSparkles(s, c2, c1)}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, c1, '#1B4965', 'hills', s)}
        ${v === 0 ? `
          <!-- Monumental Neolithic Trilithon / Göbekli Tepe Megalith Sanctuary -->
          <ellipse cx="170" cy="244" rx="108" ry="8" fill="#071021" opacity="0.32"/>
          <!-- Radiant solstice sunbeam & gilded solar orb -->
          <polygon class="kz-pulse-soft" points="170,62 126,242 214,242" fill="${c2}" opacity="0.22"/>
          <circle cx="170" cy="64" r="22" fill="${c2}"/>
          <circle cx="165" cy="59" r="13" fill="#FFF7DC" opacity="0.72"/>
          <!-- Outer left & right megalith uprights with 3-tone stone shading & carved bands -->
          <rect x="74" y="138" width="26" height="104" rx="4" fill="#5D7299"/>
          <rect x="74" y="138" width="7" height="104" rx="2.5" fill="#A9C0E8" opacity="0.7"/>
          <rect x="92" y="138" width="8" height="104" rx="2.5" fill="#253359" opacity="0.7"/>
          <line x1="76" y1="176" x2="98" y2="176" stroke="#253359" stroke-width="2" opacity="0.45"/>
          <line x1="76" y1="210" x2="98" y2="210" stroke="#253359" stroke-width="2" opacity="0.45"/>
          <rect x="240" y="138" width="26" height="104" rx="4" fill="#5D7299"/>
          <rect x="240" y="138" width="7" height="104" rx="2.5" fill="#A9C0E8" opacity="0.7"/>
          <rect x="258" y="138" width="8" height="104" rx="2.5" fill="#253359" opacity="0.7"/>
          <line x1="242" y1="176" x2="264" y2="176" stroke="#253359" stroke-width="2" opacity="0.45"/>
          <line x1="242" y1="210" x2="264" y2="210" stroke="#253359" stroke-width="2" opacity="0.45"/>
          <!-- Inner grand trilithon uprights with carved sacred geometric reliefs -->
          <rect x="114" y="122" width="28" height="120" rx="5" fill="#7D94BF"/>
          <rect x="114" y="122" width="7" height="120" rx="3" fill="#D4E6FF" opacity="0.72"/>
          <rect x="133" y="122" width="9" height="120" rx="3" fill="#2C3E6B" opacity="0.65"/>
          <path d="M121 154 L128 148 L135 154 L128 160 Z" fill="${c2}" opacity="0.75"/>
          <path d="M121 182 L128 176 L135 182 L128 188 Z" fill="${c2}" opacity="0.75"/>
          <rect x="198" y="122" width="28" height="120" rx="5" fill="#7D94BF"/>
          <rect x="198" y="122" width="7" height="120" rx="3" fill="#D4E6FF" opacity="0.72"/>
          <rect x="217" y="122" width="9" height="120" rx="3" fill="#2C3E6B" opacity="0.65"/>
          <path d="M205 154 L212 148 L219 154 L212 160 Z" fill="${c2}" opacity="0.75"/>
          <path d="M205 182 L212 176 L219 182 L212 188 Z" fill="${c2}" opacity="0.75"/>
          <!-- Side stone lintels with sunlit top bevel & underside shadow -->
          <rect x="66" y="120" width="82" height="20" rx="5" fill="#9BB3DE"/>
          <rect x="66" y="120" width="82" height="5" rx="2.5" fill="#FFF7DC" opacity="0.65"/>
          <rect x="66" y="135" width="82" height="5" rx="2.5" fill="#2A3B66" opacity="0.6"/>
          <rect x="192" y="120" width="82" height="20" rx="5" fill="#9BB3DE"/>
          <rect x="192" y="120" width="82" height="5" rx="2.5" fill="#FFF7DC" opacity="0.65"/>
          <rect x="192" y="135" width="82" height="5" rx="2.5" fill="#2A3B66" opacity="0.6"/>
          <!-- Hero crowning capstone lintel with carved frieze & golden sun emblem -->
          <rect x="122" y="98" width="96" height="26" rx="6" fill="${c2}"/>
          <rect x="122" y="98" width="96" height="6" rx="3" fill="#FFF7DC" opacity="0.72"/>
          <rect x="184" y="98" width="34" height="26" rx="5" fill="#1C264A" opacity="0.28"/>
          <rect x="122" y="118" width="96" height="6" rx="3" fill="#1C264A" opacity="0.34"/>
          <circle cx="170" cy="111" r="6" fill="#FFF7DC"/>
          <circle cx="150" cy="111" r="3" fill="#FFF3B0" opacity="0.8"/>
          <circle cx="190" cy="111" r="3" fill="#FFF3B0" opacity="0.8"/>
          <!-- Central carved stone solstice altar -->
          <rect x="148" y="220" width="44" height="22" rx="4" fill="#7D94BF"/>
          <rect x="144" y="214" width="52" height="8" rx="3" fill="#B8D0F5"/>
          <rect x="144" y="214" width="52" height="3" rx="1.5" fill="#FFF7DC" opacity="0.7"/>
          <rect x="176" y="220" width="16" height="22" rx="3" fill="#2A3B66" opacity="0.55"/>
        ` : `
          <!-- Multi-Tiered Mesopotamian Stepped Ziggurat with Masonry Courses & Grand Stairway -->
          <ellipse cx="170" cy="244" rx="108" ry="8" fill="#071021" opacity="0.34"/>
          <!-- Tier 1 (Base) with sunlit top rim, right shadow face & recessed brick buttresses -->
          <rect x="68" y="194" width="204" height="48" rx="4" fill="#9C5A34"/>
          <rect x="68" y="194" width="204" height="6" rx="3" fill="#FFE0A3" opacity="0.55"/>
          <rect x="206" y="194" width="66" height="48" rx="4" fill="#4A2322" opacity="0.58"/>
          ${[82, 102, 122, 214, 234, 252].map((bx) => `
            <rect x="${bx}" y="204" width="8" height="34" rx="2" fill="#592C1E" opacity="0.42"/>
          `).join('')}
          <!-- Tier 2 -->
          <rect x="94" y="152" width="152" height="44" rx="4" fill="#C47743"/>
          <rect x="94" y="152" width="152" height="5.5" rx="2.5" fill="#FFF3D1" opacity="0.6"/>
          <rect x="196" y="152" width="50" height="44" rx="4" fill="#522624" opacity="0.5"/>
          ${[106, 124, 212, 230].map((bx) => `
            <rect x="${bx}" y="162" width="7" height="30" rx="2" fill="#6E3520" opacity="0.4"/>
          `).join('')}
          <!-- Tier 3 -->
          <rect x="120" y="116" width="100" height="38" rx="4" fill="${c2}"/>
          <rect x="120" y="116" width="100" height="5" rx="2.5" fill="#FFF7DC" opacity="0.65"/>
          <rect x="184" y="116" width="36" height="38" rx="4" fill="#2A1B4A" opacity="0.35"/>
          <!-- Crown Temple Sanctuary with arched portal & golden roof frieze -->
          <rect x="144" y="86" width="52" height="32" rx="4" fill="${c3}"/>
          <rect x="140" y="82" width="60" height="7" rx="3" fill="#FFF7DC"/>
          <rect x="176" y="86" width="20" height="32" rx="3" fill="#1C1438" opacity="0.38"/>
          <rect x="162" y="96" width="16" height="22" rx="8" fill="#1C1438"/>
          <rect x="165" y="100" width="10" height="18" rx="5" fill="#FFE066" opacity="0.85"/>
          <!-- Radiant solar disc hovering above the temple crown -->
          <circle cx="170" cy="64" r="14" fill="#FFB800"/>
          <circle cx="167" cy="61" r="8" fill="#FFF7DC" opacity="0.8"/>
          <!-- Monumental central stairway with stepped treads & parapet rails -->
          <polygon points="146,242 158,118 182,118 194,242" fill="#7D4326"/>
          <polygon points="152,242 162,118 178,118 188,242" fill="#FFE082"/>
          <polygon points="170,118 178,118 188,242 170,242" fill="#C98A2C" opacity="0.5"/>
          ${[132, 146, 160, 174, 188, 202, 216, 230].map((sy) => `
            <line x1="${160 - (sy - 118) * 0.08}" y1="${sy}" x2="${180 + (sy - 118) * 0.08}" y2="${sy}" stroke="#8C5324" stroke-width="2" opacity="0.55"/>
          `).join('')}
        `}
        <!-- Twin glowing solstice fire braziers flanking the sanctuary -->
        <g transform="translate(70, 224)">
          <rect x="-6" y="4" width="12" height="14" rx="2" fill="#5D7299"/>
          <path d="M-10 4 L10 4 L7 10 L-7 10 Z" fill="#9BB3DE"/>
          <path class="kz-flame" d="M0 -10 C6 -2 6 3 0 5 C-6 3 -6 -2 0 -10 Z" fill="#FFB800"/>
          <circle cx="0" cy="0" r="2.2" fill="#FFF7DC"/>
        </g>
        <g transform="translate(270, 224)">
          <rect x="-6" y="4" width="12" height="14" rx="2" fill="#5D7299"/>
          <path d="M-10 4 L10 4 L7 10 L-7 10 Z" fill="#9BB3DE"/>
          <path class="kz-flame" d="M0 -10 C6 -2 6 3 0 5 C-6 3 -6 -2 0 -10 Z" fill="#FFB800"/>
          <circle cx="0" cy="0" r="2.2" fill="#FFF7DC"/>
        </g>
        ${kzBird(110, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(232, 220, 0.78, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'pottery':
      return `
        ${kzGlow(uid, 170, 152, 94, c1, 0.3)}
        ${kzSparkles(s, c2, c3)}
        ${kzTree(48, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#B56E3E', '#5C2D1E', 'desert', s)}
        <!-- Domed clay firing kiln glowing with warm embers in midground -->
        <g transform="translate(88, 220)">
          <ellipse cx="0" cy="20" rx="26" ry="5" fill="#071021" opacity="0.34"/>
          <path d="M-22 20 C-22 -4 -12 -18 0 -18 C12 -18 22 -4 22 20 Z" fill="#8C4227"/>
          <path d="M0 -18 C12 -18 22 -4 22 20 L0 20 Z" fill="#4A1E1C" opacity="0.5"/>
          <path d="M-8 20 C-8 10 8 10 8 20 Z" fill="#FF6B2B"/>
          <path d="M-4 20 C-4 14 4 14 4 20 Z" fill="#FFE066"/>
          <circle class="kz-float-up" cx="0" cy="-24" r="4" fill="#FFF3D1" opacity="0.32"/>
        </g>
        <!-- Companion painted clay bowl & warm kiln ember glow -->
        <ellipse cx="268" cy="240" rx="20" ry="5" fill="#071021" opacity="0.32"/>
        <path d="M252 224 L284 224 C282 237 276 241 268 241 C260 241 254 237 252 224 Z" fill="#C97E50"/>
        <path d="M268 224 L284 224 C282 237 276 241 268 241 Z" fill="#3B1A26" opacity="0.35"/>
        <rect x="250" y="221" width="36" height="4.5" rx="2.2" fill="#FFE0A3"/>
        <path d="M255 231 L281 231" stroke="${c3}" stroke-width="2.2"/>
        <!-- Ground shadow beneath hero amphora -->
        <ellipse cx="170" cy="240" rx="44" ry="7" fill="#071021" opacity="0.34"/>
        <g transform="translate(170, 150)">
          <g class="kz-bob">
            <!-- Sculpted twin volute handles with sunlit upper rim & cool inner shadow -->
            <path d="M-32 -34 C-64 -34 -66 12 -36 20" stroke="#4A211F" stroke-width="11" stroke-linecap="round" fill="none"/>
            <path d="M-32 -34 C-62 -34 -64 10 -36 18" stroke="${c2}" stroke-width="8" stroke-linecap="round" fill="none"/>
            <path d="M-34 -35 C-56 -34 -60 -8 -52 6" stroke="#FFF7DC" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.72"/>
            <path d="M32 -34 C64 -34 66 12 36 20" stroke="#361724" stroke-width="11" stroke-linecap="round" fill="none"/>
            <path d="M32 -34 C62 -34 64 10 36 18" stroke="${c2}" stroke-width="8" stroke-linecap="round" fill="none"/>
            <path d="M34 -35 C56 -34 60 -8 52 6" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.45"/>
            <!-- Main cel-shaded amphora silhouette -->
            <path d="M-26 -58 L26 -58 L21 -30 C54 -10 56 44 26 76 L-26 76 C-56 44 -54 -10 -21 -30 Z" fill="${c1}"/>
            <!-- Cool deep-indigo right/bottom terminator shadow crescent -->
            <path d="M6 -58 L26 -58 L21 -30 C54 -10 56 44 26 76 L0 76 C24 46 26 -8 6 -30 Z" fill="#181236" opacity="0.34"/>
            <path d="M-26 60 C-8 68 12 68 26 60 L26 76 L-26 76 Z" fill="#181236" opacity="0.24"/>
            <!-- Warm sunlit top-left ceramic body highlight -->
            <path d="M-22 -56 L-8 -56 L-11 -30 C-28 -12 -32 22 -18 58 L-28 54 C-46 26 -44 -10 -21 -30 Z" fill="#FFF7DC" opacity="0.28"/>
            <!-- Neck collar band & shoulder sunburst petals -->
            <rect x="-23" y="-42" width="46" height="7" rx="3" fill="${c3}"/>
            <path d="M-18 -26 L-14 -16 L-10 -26 M-6 -26 L-2 -16 L2 -26 M6 -26 L10 -16 L14 -26" stroke="#FFF3B0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.85"/>
            <!-- Ornate central geometric frieze (Greek wave + framed borders) -->
            <rect x="-45" y="0" width="90" height="20" rx="3" fill="${c3}"/>
            <rect x="-45" y="0" width="90" height="3" fill="#FFF7DC" opacity="0.65"/>
            <rect x="-45" y="17" width="90" height="3" fill="#181236" opacity="0.35"/>
            <path d="M-40 10 Q-35 3 -30 10 Q-25 17 -20 10 Q-15 3 -10 10 Q-5 17 0 10 Q5 3 10 10 Q15 17 20 10 Q25 3 30 10 Q35 17 40 10" stroke="#FFF7DC" stroke-width="2.8" stroke-linecap="round" fill="none"/>
            <!-- Lower medallion rosette band -->
            <circle cx="-20" cy="38" r="6.5" fill="${c2}"/>
            <circle cx="-20" cy="38" r="2.6" fill="#FFF7DC"/>
            <circle cx="0" cy="38" r="7" fill="${c2}"/>
            <circle cx="0" cy="38" r="2.8" fill="#FFF7DC"/>
            <circle cx="20" cy="38" r="6.5" fill="${c2}"/>
            <circle cx="20" cy="38" r="2.6" fill="#FFF7DC"/>
            <path d="M-30 56 L30 56" stroke="${c2}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
            <!-- Crisp ceramic glaze speculars -->
            <path d="M-28 -14 C-36 6 -34 32 -22 52" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0.34"/>
            <circle cx="-25" cy="-22" r="2.8" fill="#FFFFFF" opacity="0.55"/>
            <!-- Flared sculpted lip rim & stepped pedestal base -->
            <rect x="-34" y="-66" width="68" height="12" rx="6" fill="${c2}"/>
            <rect x="-32" y="-65" width="44" height="4" rx="2" fill="#FFF7DC" opacity="0.72"/>
            <rect x="8" y="-66" width="26" height="12" rx="5" fill="#181236" opacity="0.28"/>
            <rect x="-34" y="72" width="68" height="12" rx="5" fill="#7D3B24"/>
            <rect x="-34" y="72" width="44" height="4" rx="2" fill="#D98B5B" opacity="0.65"/>
            <rect x="6" y="72" width="28" height="12" rx="4" fill="#2A1224" opacity="0.55"/>
          </g>
        </g>
        ${kzBird(80, 216, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(264, 218, 0.82, c3, '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'wheel':
      return `
        ${kzGlow(uid, 170, 156, 94, c2, 0.3)}
        ${kzCloud(256, 62, 0.85, '#FFE066', 0.22)}
        ${kzTree(42, 240, 0.9, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#D4A373', '#7D4E2D', 'desert', s)}
        <!-- Soft curved airflow & dust wisps behind the rolling wheel -->
        <g opacity="0.45" fill="none" stroke-linecap="round">
          <path d="M24 134 C46 122 66 130 86 122 C94 119 97 112 90 109" stroke="#FFF7DC" stroke-width="2.4"/>
          <path d="M36 168 C56 160 72 168 92 158" stroke="${c2}" stroke-width="2.2"/>
          <path d="M48 214 C68 206 82 214 98 208" stroke="#FFE0A3" stroke-width="2"/>
        </g>
        <!-- Cast wheel ground shadow -->
        <ellipse cx="172" cy="240" rx="64" ry="9" fill="#140D26" opacity="0.38"/>
        <g transform="translate(170, 166)">
          <!-- Static 3D depth rim shadow behind the spinning wheel -->
          <circle cx="5" cy="4" r="71" fill="none" stroke="#2C1324" stroke-width="14" opacity="0.45"/>
          <g class="kz-spin-slow">
            <!-- Outer bronze tire band & carved timber felloe -->
            <circle cx="0" cy="0" r="70" fill="none" stroke="#4D2418" stroke-width="18"/>
            <circle cx="0" cy="0" r="67" fill="none" stroke="${c1}" stroke-width="13"/>
            <circle cx="0" cy="0" r="72" fill="none" stroke="#C98A2C" stroke-width="4.5"/>
            <circle cx="0" cy="0" r="56" fill="none" stroke="${c2}" stroke-width="4.5"/>
            <!-- Felloe joinery seams -->
            ${[30, 90, 150, 210, 270, 330].map((ang) => `
              <line x1="59" y1="0" x2="73" y2="0" stroke="#3D1B12" stroke-width="2.2" transform="rotate(${ang})"/>
            `).join('')}
            <!-- 8 sculpted tapered wooden spokes with sunlit edge & shadow edge -->
            ${[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => `
              <g transform="rotate(${ang})">
                <polygon points="16,-4.5 56,-2.8 56,2.8 16,4.5" fill="${c2}"/>
                <polygon points="16,-4.5 56,-2.8 56,-0.5 16,-0.5" fill="#FFF7DC" opacity="0.45"/>
                <polygon points="16,1.2 56,0.8 56,2.8 16,4.5" fill="#3D1B12" opacity="0.45"/>
                <rect x="49" y="-4" width="6" height="8" rx="2" fill="#8C4227"/>
              </g>
            `).join('')}
            <!-- Bronze tire rivets with sunlit glints -->
            ${[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => `
              <circle cx="${Math.round(Math.cos(ang * Math.PI / 180) * 67)}" cy="${Math.round(Math.sin(ang * Math.PI / 180) * 67)}" r="3.4" fill="#FFE066"/>
              <circle cx="${Math.round(Math.cos(ang * Math.PI / 180) * 67) - 1}" cy="${Math.round(Math.sin(ang * Math.PI / 180) * 67) - 1}" r="1.3" fill="#FFFFFF"/>
            `).join('')}
            <!-- Ornate turned bronze-and-wood nave hub & axle cap -->
            <circle cx="0" cy="0" r="22" fill="#5C2D1E"/>
            <circle cx="0" cy="0" r="18" fill="${c3}"/>
            <circle cx="0" cy="0" r="11" fill="#C98A2C"/>
            <circle cx="0" cy="0" r="6.5" fill="#FFF7DC"/>
            <rect x="-2.2" y="-12" width="4.4" height="24" rx="2" fill="#4D2418" opacity="0.55"/>
          </g>
          <!-- Non-rotating top-left sunlit rim glint & bottom-right terminator arc -->
          <path d="M-54 -44 A70 70 0 0 1 28 -64" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.72"/>
          <path d="M52 46 A70 70 0 0 1 -34 61" stroke="#181236" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.34"/>
        </g>
        <!-- Parallel cart-wheel ruts pressed into the desert road & bronze axle pin -->
        <path d="M18 242 Q170 236 322 242" stroke="#5C2D1E" stroke-width="3" fill="none" opacity="0.45"/>
        <path d="M26 248 Q170 242 314 248" stroke="#5C2D1E" stroke-width="2.4" fill="none" opacity="0.35"/>
        ${kzBird(266, 214, 0.88, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    case 'writing':
    default:
      return `
        ${kzGlow(uid, 170, 142, 92, c2, 0.28)}
        ${kzSparkles(s, c2, c1)}
        ${kzTree(42, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#C9965B', '#6B3F23', 'desert', s)}
        <!-- Ground shadow under hovering clay tablet -->
        <ellipse cx="170" cy="240" rx="54" ry="7" fill="#071021" opacity="0.32"/>
        <g transform="translate(166, 148)">
          <g class="kz-bob">
            <!-- 3D beveled Mesopotamian clay tablet thickness & cool shadow edge -->
            <rect x="-56" y="-68" width="120" height="144" rx="18" fill="#5C2D1E" opacity="0.88"/>
            <rect x="-60" y="-72" width="118" height="142" rx="17" fill="#B87642"/>
            <!-- Warm sunlit top-left bevel & clay face -->
            <path d="M-44 -72 L42 -72 C52 -72 58 -66 58 -56 L58 -60 C58 -68 52 -72 42 -72 Z" fill="#FFF3D1"/>
            <rect x="-52" y="-64" width="102" height="126" rx="12" fill="#E6AE75"/>
            <path d="M-50 -54 C-50 -60 -46 -62 -38 -62 L38 -62 C26 -54 -28 -54 -44 -40 L-44 48 C-50 40 -50 20 -50 -54 Z" fill="#FFF7DC" opacity="0.45"/>
            <path d="M36 -64 L50 -64 L50 62 L-40 62 C22 54 38 40 36 -64 Z" fill="#8C532B" opacity="0.34"/>
            <!-- Ruled Mesopotamian register dividers & vertical column line -->
            <line x1="-42" y1="-28" x2="42" y2="-28" stroke="#8C4E2B" stroke-width="2" opacity="0.55"/>
            <line x1="-42" y1="6" x2="42" y2="6" stroke="#8C4E2B" stroke-width="2" opacity="0.55"/>
            <line x1="-42" y1="36" x2="42" y2="36" stroke="#8C4E2B" stroke-width="2" opacity="0.55"/>
            <line x1="2" y1="-56" x2="2" y2="36" stroke="#8C4E2B" stroke-width="1.8" opacity="0.45"/>
            <!-- Row 1: Authentic cuneiform wedge impressions (triangular heads + tapered tails) -->
            <polygon points="-36,-48 -28,-53 -28,-43" fill="#4A2115"/>
            <rect x="-29" y="-49.5" width="16" height="3" rx="1.5" fill="#4A2115"/>
            <polygon points="-36,-38 -28,-42 -28,-34" fill="#4A2115"/>
            <rect x="-29" y="-39.5" width="12" height="2.8" rx="1.4" fill="#4A2115"/>
            <polygon points="10,-50 18,-54 18,-46" fill="${c3}"/>
            <rect x="17" y="-51.5" width="18" height="3" rx="1.5" fill="${c3}"/>
            <polygon points="16,-39 22,-45 28,-39" fill="#4A2115"/>
            <rect x="20.5" y="-39" width="3" height="8" rx="1.5" fill="#4A2115"/>
            <!-- Row 2: Highlighted rubricated cuneiform wedges & accounting tally -->
            <polygon points="-36,-16 -28,-21 -28,-11" fill="${c3}"/>
            <rect x="-29" y="-17.5" width="22" height="3.2" rx="1.5" fill="${c3}"/>
            <polygon points="-36,-5 -28,-9 -28,-1" fill="#4A2115"/>
            <rect x="-29" y="-6.5" width="15" height="2.8" rx="1.4" fill="#4A2115"/>
            <circle cx="14" cy="-14" r="4.2" fill="${c1}"/>
            <circle cx="26" cy="-14" r="4.2" fill="${c1}"/>
            <polygon points="10,-3 18,-7 18,1" fill="#4A2115"/>
            <rect x="17" y="-4.5" width="17" height="2.8" rx="1.4" fill="#4A2115"/>
            <!-- Row 3 -->
            <polygon points="-36,18 -28,13 -28,23" fill="#4A2115"/>
            <rect x="-29" y="16.5" width="20" height="3" rx="1.5" fill="#4A2115"/>
            <polygon points="-24,28 -18,22 -12,28" fill="${c1}"/>
            <polygon points="10,18 18,13 18,23" fill="#4A2115"/>
            <rect x="17" y="16.5" width="19" height="3" rx="1.5" fill="#4A2115"/>
            <polygon points="14,28 22,24 22,32" fill="${c3}"/>
            <rect x="21" y="26.5" width="14" height="2.8" rx="1.4" fill="${c3}"/>
            <!-- Bottom royal cylinder-seal stamp -->
            <rect x="-36" y="44" width="44" height="8" rx="4" fill="${c1}"/>
            <rect x="-36" y="44" width="30" height="3" rx="1.5" fill="#FFF7DC" opacity="0.5"/>
            <circle cx="24" cy="48" r="8" fill="${c3}"/>
            <circle cx="24" cy="48" r="4" fill="#FFF3B0"/>
          </g>
        </g>
        <!-- Detailed angled carved reed stylus with nodes, leather grip & beveled nib -->
        <g transform="translate(242, 126) rotate(28)">
          <g class="kz-tilt">
            <rect x="-6" y="-46" width="12" height="82" rx="5" fill="${c1}"/>
            <rect x="-6" y="-46" width="4" height="82" rx="2" fill="#FFF7DC" opacity="0.5"/>
            <rect x="2" y="-46" width="4" height="82" rx="2" fill="#181236" opacity="0.34"/>
            <!-- Reed internode rings -->
            <rect x="-7" y="-22" width="14" height="4" rx="2" fill="#FFE066"/>
            <rect x="-7" y="6" width="14" height="4" rx="2" fill="#FFE066"/>
            <!-- Leather grip wrap -->
            <rect x="-6.5" y="16" width="13" height="16" rx="2.5" fill="#7D3B24"/>
            <line x1="-6" y1="20" x2="6" y2="20" stroke="#D98B5B" stroke-width="1.8"/>
            <line x1="-6" y1="26" x2="6" y2="26" stroke="#D98B5B" stroke-width="1.8"/>
            <!-- Beveled triangular cuneiform nib -->
            <polygon points="-6,34 6,34 0,54" fill="#FFF3B0"/>
            <polygon points="0,34 6,34 0,54" fill="#C98A2C" opacity="0.55"/>
          </g>
        </g>
        <!-- Stacked reserve clay tablets & lapis-lazuli cylinder seal on scribal bench -->
        <g transform="translate(262, 228)">
          <ellipse cx="0" cy="12" rx="22" ry="4.5" fill="#071021" opacity="0.35"/>
          <rect x="-18" y="4" width="36" height="8" rx="3" fill="#B87642"/>
          <rect x="-15" y="-3" width="30" height="7" rx="3" fill="#D99A60"/>
          <rect x="-10" y="-11" width="16" height="7" rx="3.5" fill="#2E86DE"/>
          <line x1="-6" y1="-11" x2="-6" y2="-4" stroke="#FFE066" stroke-width="1.5"/>
          <line x1="0" y1="-11" x2="0" y2="-4" stroke="#FFE066" stroke-width="1.5"/>
        </g>
        ${kzBird(80, 214, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
      `;
  }
}
