// Rich Layered Kurzgesagt Scenes ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Bronze Age, Ancient & Classical Empires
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
} from './helpers.js?v=17';

export function renderAncientScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;
  const v = seeded(s, 3);

  switch (scene) {
    case 'pyramid':
      return `
        ${kzGlow(uid, 254, 72, 66, '#FFB800', 0.34)}
        <circle cx="254" cy="72" r="30" fill="#FFB800"/>
        <circle cx="254" cy="72" r="20" fill="#FFF3B0" opacity="0.6"/>
        ${kzSparkles(s, '#FFE066', c3)}
        <polygon points="22,242 86,144 150,242" fill="#B57B2A"/>
        <polygon points="86,144 150,242 104,242" fill="#8C591C"/>
        <polygon points="78,246 178,76 278,246" fill="${c1}"/>
        <polygon points="178,76 278,246 206,246" fill="#C97E18"/>
        <polygon points="160,106 178,76 196,106" fill="#FFF3B0"/>
        <line x1="126" y1="164" x2="230" y2="164" stroke="#8C591C" stroke-width="2" opacity="0.35"/>
        <line x1="104" y1="200" x2="252" y2="200" stroke="#8C591C" stroke-width="2" opacity="0.35"/>
        ${kzTree(44, 244, 0.9, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(296, 242, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#B87333', 'desert', s)}
        ${kzBird(84, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'crown')}
        ${kzBird(260, 220, 0.8, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'city':
      return `
        ${kzGlow(uid, 170, 128, 96, c1, 0.28)}
        ${kzCloud(84, 62, 0.85, '#6BF0FF', 0.22)}
        ${kzCloud(264, 52, 0.8, '#FFB800', 0.2)}
        ${kzSparkles(s, c2, c1)}
        <!-- Flanking cel-shaded civic wings with glowing arched windows -->
        <rect x="40" y="156" width="58" height="88" rx="6" fill="#2A467D"/>
        <rect x="76" y="156" width="22" height="88" rx="4" fill="#1B305C"/>
        <rect x="242" y="148" width="58" height="96" rx="6" fill="#2A467D"/>
        <rect x="278" y="148" width="22" height="96" rx="4" fill="#1B305C"/>
        <rect x="52" y="172" width="14" height="24" rx="7" fill="${c2}"/>
        <rect x="55" y="176" width="8" height="16" rx="4" fill="#FFF3B0" opacity="0.7"/>
        <rect x="254" y="168" width="14" height="24" rx="7" fill="${c3}"/>
        <rect x="257" y="172" width="8" height="16" rx="4" fill="#FFF3B0" opacity="0.7"/>
        <!-- Softly curved classical pediment with sunlit rim & carved sun medallion -->
        <path d="M90 134 C122 108 156 84 170 82 C184 84 218 108 250 134 Z" fill="${c2}"/>
        <path d="M170 82 C184 84 218 108 250 134 L170 134 Z" fill="#071021" opacity="0.22"/>
        <circle cx="170" cy="112" r="10" fill="${c3}"/>
        <circle cx="170" cy="112" r="5" fill="#FFF3B0"/>
        <rect x="98" y="132" width="144" height="13" rx="4" fill="${c1}"/>
        <line x1="102" y1="135" x2="238" y2="135" stroke="#FFFFFF" stroke-width="2" opacity="0.45"/>
        <!-- Deep temple interior shadow behind columns -->
        <rect x="108" y="145" width="124" height="88" fill="#102042" opacity="0.85"/>
        <ellipse cx="170" cy="196" rx="28" ry="36" fill="${c2}" opacity="0.18"/>
        <!-- Shaded fluted columns with rounded capitals -->
        ${[112, 134, 156, 178, 200, 222].map((cx) => `
          <rect x="${cx - 2}" y="144" width="15" height="6" rx="3" fill="#FFFFFF"/>
          <rect x="${cx}" y="148" width="11" height="86" rx="3" fill="#EBF4FF"/>
          <rect x="${cx + 6}" y="148" width="5" height="86" rx="2" fill="#B8CCE8"/>
        `).join('')}
        <!-- Stepped marble stylobate -->
        <rect x="88" y="230" width="164" height="10" rx="4" fill="${c1}"/>
        <rect x="80" y="238" width="180" height="10" rx="5" fill="#1B3566"/>
        <!-- Warm glowing entrance braziers -->
        <circle class="kz-flame" cx="102" cy="222" r="5" fill="#FFB800"/>
        <circle class="kz-flame" style="animation-delay:0.5s" cx="238" cy="222" r="5" fill="#FFB800"/>
        ${kzTree(34, 242, 0.84, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(308, 242, 0.84, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, c1, '#1C3564', 'city', s)}
        ${kzBird(88, 220, 0.82, c3, '#9B5CFF', '#FFB800', false, 'laurel')}
        ${kzBird(252, 220, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    case 'scroll':
      return `
        ${kzGlow(uid, 170, 146, 94, c2, 0.28)}
        ${kzSparkles(s, c2, c3)}
        ${kzTree(44, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(296, 240, 0.86, '#6B3423', '#7CFF6B', '#009E60', 'round')}
        ${seamlessGround(uid, c1, '#1C3564', 'hills', s)}
        <g transform="translate(170, 144)">
          <g class="kz-bob">
            <!-- Soft parchment body with subtle side curls & shading -->
            <rect x="-70" y="-56" width="140" height="112" rx="12" fill="#FFF3D1"/>
            <rect x="44" y="-56" width="26" height="112" rx="8" fill="#E8D2A2" opacity="0.55"/>
            <rect x="-82" y="-66" width="20" height="132" rx="10" fill="${c1}"/>
            <rect x="-72" y="-66" width="10" height="132" rx="5" fill="#071021" opacity="0.22"/>
            <rect x="62" y="-66" width="20" height="132" rx="10" fill="${c1}"/>
            <rect x="72" y="-66" width="10" height="132" rx="5" fill="#071021" opacity="0.22"/>
            <circle cx="-72" cy="-68" r="7.5" fill="${c2}"/>
            <circle cx="-72" cy="68" r="7.5" fill="${c2}"/>
            <circle cx="72" cy="-68" r="7.5" fill="${c2}"/>
            <circle cx="72" cy="68" r="7.5" fill="${c2}"/>
            <!-- Illuminated manuscript drop-cap & calligraphic lines -->
            <rect x="-50" y="-40" width="26" height="26" rx="7" fill="${c3}"/>
            <circle cx="-37" cy="-27" r="7" fill="#FFF3B0"/>
            <rect x="-16" y="-36" width="64" height="7" rx="3.5" fill="${c1}"/>
            <rect x="-16" y="-22" width="54" height="6" rx="3" fill="#3B4E78"/>
            <rect x="-48" y="-4" width="96" height="6" rx="3" fill="#3B4E78"/>
            <rect x="-48" y="12" width="70" height="6" rx="3" fill="#3B4E78"/>
            <rect x="-48" y="28" width="54" height="6" rx="3" fill="#5D7299"/>
            <!-- Hanging ribbon & ornate wax seal -->
            <path d="M28 38 L24 62 L32 54 L40 62 L38 38 Z" fill="${c3}" opacity="0.85"/>
            <circle cx="34" cy="30" r="15" fill="${c3}"/>
            <circle cx="34" cy="30" r="9.5" fill="${c2}"/>
            <circle cx="31" cy="27" r="3" fill="#FFF8E7" opacity="0.65"/>
          </g>
        </g>
        ${kzBird(72, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(268, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'glasses')}
      `;

    case 'ship':
      return `
        ${kzGlow(uid, 264, 68, 62, '#FFB800', 0.32)}
        <circle cx="264" cy="68" r="24" fill="#FFB800"/>
        <circle cx="259" cy="64" r="15" fill="#FFF3B0" opacity="0.6"/>
        ${kzCloud(88, 60, 0.9, '#B8EEFF', 0.24)}
        ${kzSparkles(s, '#6BF0FF', c2)}
        <!-- Distant companion sail on the horizon -->
        <g transform="translate(64, 206) scale(0.45)" opacity="0.6">
          <path d="M0 -34 Q26 -16 20 8 L0 8 Z" fill="#FFF3D1"/>
          <path d="M-22 10 L24 10 L16 22 L-14 22 Z" fill="#3B4E78"/>
        </g>
        <g transform="translate(170, 168)">
          <g class="kz-bob">
            <!-- Mast, crow's nest & rigging lines -->
            <line x1="-2" y1="-82" x2="-68" y2="20" stroke="#B8EEFF" stroke-width="1.5" opacity="0.45"/>
            <line x1="2" y1="-82" x2="70" y2="20" stroke="#B8EEFF" stroke-width="1.5" opacity="0.45"/>
            <rect x="-4" y="-92" width="8" height="120" rx="4" fill="#8C4227"/>
            <rect x="-12" y="-76" width="24" height="7" rx="3.5" fill="#A65332"/>
            <!-- Billowing cel-shaded main sail with emblem stripe -->
            <path d="M4 -82 Q68 -54 58 -2 Q24 -12 4 -8 Z" fill="${c1}"/>
            <path d="M4 -82 Q44 -54 38 -6 Q20 -12 4 -8 Z" fill="${c2}" opacity="0.52"/>
            <path d="M12 -48 Q38 -42 52 -36" stroke="#FFF8E7" stroke-width="4" fill="none" opacity="0.7"/>
            <path class="kz-sway" d="M4 -92 Q24 -90 44 -82 Q24 -76 4 -72 Z" fill="${c3}"/>
            <path d="M-4 -66 Q-46 -44 -42 -12 Q-18 -18 -4 -14 Z" fill="#FFFFFF" opacity="0.92"/>
            <!-- Curved timber hull with cel-shaded keel & prow lantern -->
            <path d="M-78 22 C-70 42 -58 54 -46 56 L48 56 C60 54 72 42 80 22 Z" fill="#6B3423"/>
            <path d="M-66 42 L68 42 C60 52 52 56 44 56 L-44 56 C-54 56 -60 50 -66 42 Z" fill="#4A2115"/>
            <path d="M-74 22 L76 22 L68 35 L-66 35 Z" fill="${c2}"/>
            <circle cx="78" cy="14" r="5" fill="#FFE066"/>
            <circle cx="78" cy="14" r="9" fill="#FFB800" opacity="0.28"/>
            <!-- Painted shield row along the gunwale -->
            <circle cx="-36" cy="38" r="6" fill="${c3}" stroke="#FFF3B0" stroke-width="1.4"/>
            <circle cx="-12" cy="38" r="6" fill="${c1}" stroke="#FFF3B0" stroke-width="1.4"/>
            <circle cx="12" cy="38" r="6" fill="${c3}" stroke="#FFF3B0" stroke-width="1.4"/>
            <circle cx="36" cy="38" r="6" fill="${c1}" stroke="#FFF3B0" stroke-width="1.4"/>
            ${kzBird(-34, 6, 0.72, '#00F5D4', '#3A86FF', '#FFB800', false, 'helmet')}
          </g>
        </g>
        ${seamlessGround(uid, '#00B4D8', '#005F8C', 'ocean', s)}
      `;

    case 'war-empire':
      return `
        ${kzGlow(uid, 170, 140, 88, c3, 0.25)}
        ${kzMountainRange(10, 164, '#1B2D58', '#29427A', '#FFB8D0')}
        ${kzSparkles(s, c2, c3)}
        ${seamlessGround(uid, '#3A2354', '#1C1638', 'hills', s)}
        <rect x="64" y="148" width="46" height="96" rx="3" fill="#2A3E6E"/>
        <rect x="230" y="148" width="46" height="96" rx="3" fill="#2A3E6E"/>
        <rect x="60" y="138" width="54" height="14" rx="2" fill="#3D5994"/>
        <rect x="226" y="138" width="54" height="14" rx="2" fill="#3D5994"/>
        <g transform="translate(170, 154)">
          <g class="kz-bob">
            <line x1="-64" y1="62" x2="64" y2="-66" stroke="#C4D7F2" stroke-width="7" stroke-linecap="round"/>
            <line x1="64" y1="62" x2="-64" y2="-66" stroke="#C4D7F2" stroke-width="7" stroke-linecap="round"/>
            <path d="M0 -56 L50 -36 L44 18 C36 48 16 64 0 72 C-16 64 -36 48 -44 18 L-50 -36 Z" fill="${c1}"/>
            <path d="M0 -56 L50 -36 L44 18 C36 48 16 64 0 72 Z" fill="${c3}" opacity="0.45"/>
            <polygon points="0,-28 10,-6 34,-6 15,8 22,30 0,16 -22,30 -15,8 -34,-6 -10,-6" fill="${c2}"/>
          </g>
        </g>
        ${kzBird(86, 218, 0.85, c1, '#3A86FF', '#FFB800', false, 'helmet')}
        ${kzBird(254, 218, 0.85, c2, '#FF6B2B', '#FF4D79', true, 'crown')}
      `;

    case 'culture':
    default:
      return `
        ${kzGlow(uid, 170, 138, 88, c2, 0.26)}
        ${kzSparkles(s, c1, c3)}
        ${kzTree(44, 240, 0.88, '#6B3423', '#FF85A1', '#9B5CFF', 'round')}
        ${kzTree(296, 240, 0.88, '#6B3423', '#00F5D4', '#3A86FF', 'round')}
        ${seamlessGround(uid, c1, '#2B225A', 'hills', s)}
        <path d="M88 242 A82 82 0 0 1 252 242" fill="none" stroke="${c2}" stroke-width="8" opacity="0.35"/>
        <g transform="translate(170, 146)">
          <g class="kz-bob">
            ${v === 0 ? `
              <circle cx="-24" cy="-4" r="34" fill="${c1}"/>
              <circle cx="24" cy="6" r="34" fill="${c3}"/>
              <circle cx="-34" cy="-10" r="5" fill="#0D1B36"/>
              <circle cx="-14" cy="-10" r="5" fill="#0D1B36"/>
              <path d="M-36 8 Q-24 22 -12 8" stroke="#0D1B36" stroke-width="4" stroke-linecap="round" fill="none"/>
              <circle cx="14" cy="0" r="5" fill="#FFF"/>
              <circle cx="34" cy="0" r="5" fill="#FFF"/>
              <path d="M12 20 Q24 10 36 20" stroke="#FFF" stroke-width="4" stroke-linecap="round" fill="none"/>
            ` : `
              <path d="M-34 -44 C-56 -20 -46 34 0 42 C46 34 56 -20 34 -44" stroke="${c2}" stroke-width="11" stroke-linecap="round" fill="none"/>
              <rect x="-42" y="-50" width="84" height="12" rx="6" fill="${c1}"/>
              ${[-18, -6, 6, 18].map((lx) => `<line x1="${lx}" y1="-38" x2="${lx}" y2="38" stroke="#FFF3B0" stroke-width="2.6"/>`).join('')}
              <circle class="kz-float-up" cx="-46" cy="-64" r="7" fill="${c3}"/>
              <circle class="kz-float-up" style="animation-delay:0.8s" cx="48" cy="-58" r="6" fill="${c1}"/>
            `}
          </g>
        </g>
        ${kzBird(86, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(254, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;
  }
}
