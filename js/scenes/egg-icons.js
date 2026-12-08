// 105 Bespoke Soft-Curved Kurzgesagt Flat-Vector Easter Egg Designs
// Every single Easter egg across all 108 dioramas gets its own custom-themed silhouette!

export function renderEggIconSVG(icon, color = '#FFB800') {
  switch (icon) {
    case 'marshmallow':
      return `<line x1="-11" y1="9" x2="7" y2="-4" stroke="#8C4227" stroke-width="2.6"/><rect x="3" y="-10" width="11" height="9.5" rx="4.5" fill="#FFF8E7" transform="rotate(-30 8 -5)"/><path d="M5 -8 Q9 -11 12 -7" stroke="#D97706" stroke-width="1.8" fill="none"/>`;
    case 'gem':
      return `<path d="M0 -10 C4 -8 9 -2 8 3 C6 8 2 10 0 10 C-2 10 -6 8 -8 3 C-9 -2 -4 -8 0 -10 Z" fill="#182C54" stroke="#00F5D4" stroke-width="1.6"/><path d="M-3 -5 Q0 -8 3 -4 L1 5 Q-2 3 -3 -5 Z" fill="#6BF0FF" opacity="0.65"/>`;
    case 'footprint':
      return `<ellipse cx="0" cy="3" rx="5.2" ry="6.8" fill="#FF8C42" transform="rotate(-10)"/><circle cx="-5" cy="-6" r="2.1" fill="#FFB800"/><circle cx="-1.5" cy="-7.8" r="2" fill="#FFB800"/><circle cx="2" cy="-7.2" r="1.8" fill="#FFB800"/><circle cx="5" cy="-5.2" r="1.6" fill="#FFB800"/>`;
    case 'button':
      return `<circle cx="0" cy="0" r="8.2" fill="#FF4D79"/><circle cx="0" cy="0" r="6" fill="none" stroke="#FFB3C6" stroke-width="1.2"/><circle cx="-2.4" cy="-2.4" r="1.3" fill="#071021"/><circle cx="2.4" cy="-2.4" r="1.3" fill="#071021"/><circle cx="-2.4" cy="2.4" r="1.3" fill="#071021"/><circle cx="2.4" cy="2.4" r="1.3" fill="#071021"/><line x1="-2.4" y1="-2.4" x2="2.4" y2="2.4" stroke="#FFF8E7" stroke-width="1.3"/>`;
    case 'shell':
      return `<path d="M-8 4 C-9 -6 0 -10 7 -5 C11 0 8 8 0 8 C-5 8 -8 6 -8 4 Z" fill="${color}"/><path d="M-4 3 C-4 -3 2 -5 4 -1 C5 2 2 4 -1 3" stroke="#FFF3D1" stroke-width="1.8" fill="none"/>`;
    case 'compass-star':
      return `<path d="M0 -11 Q2 -2 11 0 Q2 2 0 11 Q-2 2 -11 0 Q-2 -2 0 -11 Z" fill="#00F5D4"/><circle cx="0" cy="0" r="3" fill="#FFF8E7"/>`;
    case 'cave-duck':
      return `<circle cx="0" cy="1" r="7.6" fill="#FF6B2B"/><path d="M6 -0.5 Q12 1 6 3.5 Z" fill="#FFE066"/><circle cx="3" cy="-1.5" r="1.6" fill="#FFF8E7"/><path d="M-7 2 Q-12 -1 -6 -4 Z" fill="#FF4D79"/>`;
    case 'note':
      return `<ellipse cx="-3.5" cy="5.5" rx="4.2" ry="3.2" fill="#9B5CFF" transform="rotate(-18 -3.5 5.5)"/><line x1="0.2" y1="5" x2="0.2" y2="-8" stroke="#C49BFF" stroke-width="2.4"/><path d="M0.2 -8 Q7.5 -9 7.5 -2.5" stroke="#00F5D4" stroke-width="2.4" fill="none"/>`;
    case 'bone':
      return `<g transform="rotate(-18)"><rect x="-8" y="-3" width="16" height="6" rx="3" fill="#FFF8E7"/><circle cx="-8.5" cy="-3.2" r="3.2" fill="#FFF8E7"/><circle cx="-8.5" cy="3.2" r="3.2" fill="#FFF8E7"/><circle cx="8.5" cy="-3.2" r="3.2" fill="#FFF8E7"/><circle cx="8.5" cy="3.2" r="3.2" fill="#FFF8E7"/></g>`;
    case 'teacup':
      return `<path d="M-8 -2 L8 -2 C8 6 5 9 0 9 C-5 9 -8 6 -8 -2 Z" fill="#D48C5E"/><path d="M8 0 C12 0 12 5 7 5" stroke="#D48C5E" stroke-width="2.2" fill="none"/><path d="M-3 -5 Q-5 -9 -2 -11 M2 -5 Q4 -9 1 -11" stroke="#FFF3D1" stroke-width="1.6" fill="none" opacity="0.8"/>`;
    case 'snowflake':
      return `<g stroke="#6BF0FF" stroke-width="2"><line x1="0" y1="-9.5" x2="0" y2="9.5"/><line x1="-8.2" y1="-4.8" x2="8.2" y2="4.8"/><line x1="-8.2" y1="4.8" x2="8.2" y2="-4.8"/></g><circle cx="0" cy="0" r="2.6" fill="#FFFFFF"/>`;
    case 'sprout':
      return `<path d="M0 9 Q-1 0 0 -7" stroke="#00E07A" stroke-width="2.4" fill="none"/><path d="M0 0 C-8 -2 -10 -9 -2 -8 C1 -7 1 -2 0 0 Z" fill="#7CFF6B"/><path d="M0 -3 C8 -5 10 -12 2 -11 C-1 -10 -1 -5 0 -3 Z" fill="#00E07A"/>`;
    case 'watch':
      return `<circle cx="0" cy="0" r="8.2" fill="#FFB800"/><circle cx="0" cy="0" r="5.8" fill="#0B1730"/><line x1="0" y1="0" x2="0" y2="-3.8" stroke="#00F5D4" stroke-width="1.6"/><line x1="0" y1="0" x2="3.2" y2="1.4" stroke="#FF4D79" stroke-width="1.5"/><circle cx="0" cy="-9.5" r="2" fill="#FFE066"/>`;
    case 'droplet':
      return `<path d="M0 -10 C5 -3 8 1 8 4.5 C8 8.5 4.5 10.5 0 10.5 C-4.5 10.5 -8 8.5 -8 4.5 C-8 1 -5 -3 0 -10 Z" fill="#00D4E6"/><circle cx="-2.4" cy="3.5" r="2" fill="#B8EEFF" opacity="0.8"/>`;
    case 'cat':
      return `<ellipse cx="0" cy="3" rx="8.5" ry="5.2" fill="#9B5CFF"/><circle cx="6.5" cy="-1" r="4.8" fill="#B57BFF"/><path d="M3.5 -5 Q5 -9.5 7.5 -5 Z" fill="#9B5CFF"/><path d="M7.5 -5 Q10.5 -9.5 10.5 -4 Z" fill="#9B5CFF"/><path d="M-8 4 Q-13 0 -9.5 -5" stroke="#C49BFF" stroke-width="2.2" fill="none"/>`;
    case 'bubble':
      return `<circle cx="-2" cy="1" r="7" fill="rgba(255,224,102,0.28)" stroke="#FFE066" stroke-width="1.8"/><circle cx="-4.2" cy="-1.2" r="2" fill="#FFFFFF" opacity="0.8"/><circle cx="6.5" cy="-5.5" r="3.4" fill="rgba(0,245,212,0.3)" stroke="#00F5D4" stroke-width="1.4"/>`;
    case 'frog':
      return `<ellipse cx="0" cy="3" rx="8.5" ry="5.5" fill="#00E07A"/><circle cx="-4.2" cy="-3.5" r="3.2" fill="#7CFF6B"/><circle cx="4.2" cy="-3.5" r="3.2" fill="#7CFF6B"/><circle cx="-4.2" cy="-3.8" r="1.4" fill="#071021"/><circle cx="4.2" cy="-3.8" r="1.4" fill="#071021"/><path d="M-3.5 3.5 Q0 6 3.5 3.5" stroke="#0B5C3B" stroke-width="1.5" fill="none"/>`;
    case 'ingot':
      return `<path d="M-9 5 C-8 -2 -6 -5 -4 -5 L4 -5 C6 -5 8 -2 9 5 Z" fill="${color}"/><path d="M-4 -4 L4 -4 L6 1 L-6 1 Z" fill="#FFF3B0" opacity="0.5"/>`;
    case 'carrot':
      return `<path d="M-8 7 C-5 0 -1 -6 4 -7 C7 -6 5 1 -1 6 C-4 8 -7 9 -8 7 Z" fill="#FF6B2B"/><path d="M4 -7 Q7 -12 10 -8 M4 -7 Q3 -13 0 -10" stroke="#00E07A" stroke-width="2.2" fill="none"/>`;
    case 'square-wheel':
      return `<rect x="-7.5" y="-7.5" width="15" height="15" rx="3.5" fill="#B56E3E" stroke="#FFE066" stroke-width="1.6" transform="rotate(14)"/><circle cx="0" cy="0" r="2.6" fill="#5C2D1E"/>`;
    case 'tablet':
      return `<rect x="-7.5" y="-9" width="15" height="18" rx="4" fill="#D49A6A" stroke="#FFE066" stroke-width="1.4"/><line x1="-4" y1="-4" x2="4" y2="-4" stroke="#5C2D1E" stroke-width="1.8"/><line x1="-4" y1="0" x2="3" y2="0" stroke="#5C2D1E" stroke-width="1.8"/><line x1="-4" y1="4" x2="4.5" y2="4" stroke="#5C2D1E" stroke-width="1.8"/>`;
    case 'stylus':
      return `<g transform="rotate(32)"><rect x="-2.2" y="-10" width="4.4" height="15" rx="2.2" fill="#00D4E6"/><path d="M-2.2 4 L2.2 4 L0 10 Z" fill="#FFF3B0"/></g>`;
    case 'scarab':
      return `<ellipse cx="0" cy="1" rx="6.5" ry="8" fill="#00D4E6"/><line x1="0" y1="-6" x2="0" y2="8.5" stroke="#0B1730" stroke-width="1.4"/><circle cx="0" cy="-7" r="3" fill="#00F5D4"/><path d="M-6 0 Q-11 -3 -9 3 M6 0 Q11 -3 9 3" stroke="#FFE066" stroke-width="1.6" fill="none"/>`;
    case 'sun':
      return `<circle cx="0" cy="0" r="6" fill="#FFB800"/><circle cx="0" cy="0" r="9.5" fill="none" stroke="#FFE066" stroke-width="2" stroke-dasharray="2.5 3.5"/>`;
    case 'rubber-duck':
      return `<circle cx="0" cy="1" r="7.5" fill="#FFE066"/><path d="M6 -0.5 Q12 1 6 3.5 Z" fill="#FF6B2B"/><circle cx="3" cy="-1.5" r="1.5" fill="#071021"/><path d="M-7 6 Q0 9 7 6" stroke="#00D4E6" stroke-width="2" fill="none"/>`;
    case 'no-aliens':
      return `<ellipse cx="0" cy="0" rx="9.5" ry="4.4" fill="#00F5D4"/><path d="M-5 -1 Q0 -8.5 5 -1 Z" fill="#B8EEFF"/><line x1="-7.5" y1="-6.5" x2="7.5" y2="6.5" stroke="#FF4D79" stroke-width="2.4"/>`;
    case 'die':
      return `<path d="M0 -9 C3 -7 8 2 9 7 C5 9 -5 9 -9 7 C-8 2 -3 -7 0 -9 Z" fill="#FF4D79"/><circle cx="0" cy="-3" r="1.6" fill="#FFF8E7"/><circle cx="-3.2" cy="3.5" r="1.6" fill="#FFF8E7"/><circle cx="3.2" cy="3.5" r="1.6" fill="#FFF8E7"/>`;
    case 'scroll':
      return `<rect x="-8" y="-6" width="16" height="12" rx="3" fill="#FFF3D1"/><rect x="-9.5" y="-7.5" width="19" height="3.2" rx="1.6" fill="#FFB800"/><rect x="-9.5" y="4.3" width="19" height="3.2" rx="1.6" fill="#FFB800"/><line x1="-4" y1="-1" x2="4" y2="-1" stroke="#8C5332" stroke-width="1.5"/><line x1="-4" y1="2" x2="2.5" y2="2" stroke="#8C5332" stroke-width="1.5"/>`;
    case 'scale':
      return `<line x1="0" y1="-8" x2="0" y2="8" stroke="#FFE066" stroke-width="2"/><line x1="-8.5" y1="-4.5" x2="8.5" y2="-4.5" stroke="#FFB800" stroke-width="2"/><path d="M-11 2 Q-8.5 6 -6 2 Z" fill="#00D4E6"/><path d="M6 2 Q8.5 6 11 2 Z" fill="#00D4E6"/><line x1="-8.5" y1="-4.5" x2="-8.5" y2="2" stroke="#FFE066" stroke-width="1.2"/><line x1="8.5" y1="-4.5" x2="8.5" y2="2" stroke="#FFE066" stroke-width="1.2"/>`;
    case 'meteor':
      return `<path d="M-10 -8 Q-2 -6 4 2 L1 5 Q-5 -1 -10 -8 Z" fill="#9B5CFF" opacity="0.7"/><circle cx="4" cy="4" r="5" fill="#FF6B2B"/><circle cx="4" cy="4" r="2.6" fill="#FFE066"/>`;
    case 'snail':
      return `<path d="M-9 6 Q0 8 9 5 C10 3 8 2 6 3 L-7 3 Z" fill="#FFE066"/><circle cx="-1" cy="-1" r="6.2" fill="#9B5CFF"/><path d="M-1 -1 m-3 0 a3 3 0 1 0 6 0 a2 2 0 1 0 -4 0" stroke="#F15BB5" stroke-width="1.8" fill="none"/>`;
    case 'medal':
      return `<path d="M-4 -5.5 L-6.5 -11.5 L0 -8.5 L6.5 -11.5 L4 -5.5 Z" fill="#FF4D79"/><circle cx="0" cy="1.5" r="7.4" fill="#FFB800"/><circle cx="0" cy="1.5" r="4.8" fill="#FFE066"/>`;
    case 'coin':
      return `<circle cx="0" cy="0" r="8" fill="#FFB800"/><circle cx="0" cy="0" r="5.5" fill="none" stroke="#FFF3B0" stroke-width="1.5" stroke-dasharray="2 2"/><circle cx="0" cy="0" r="2.4" fill="#FFE066"/>`;
    case 'owl':
      return `<ellipse cx="0" cy="2" rx="6.8" ry="7.8" fill="#4361EE"/><circle cx="-2.8" cy="-1.5" r="2.6" fill="#FFFFFF"/><circle cx="2.8" cy="-1.5" r="2.6" fill="#FFFFFF"/><circle cx="-2.8" cy="-1.5" r="1.1" fill="#071021"/><circle cx="2.8" cy="-1.5" r="1.1" fill="#071021"/><path d="M-1.5 1.5 L1.5 1.5 L0 4 Z" fill="#FFB800"/>`;
    case 'shard':
      return `<path d="M-7 -4 C-2 -8 6 -6 8 1 C6 7 -3 9 -8 4 Z" fill="#D47448"/><line x1="-4" y1="-1" x2="4" y2="-1" stroke="#3B1D10" stroke-width="1.6"/><line x1="-3" y1="2.5" x2="3" y2="2.5" stroke="#3B1D10" stroke-width="1.6"/>`;
    case 'knot':
      return `<circle cx="-3.5" cy="0" r="5.2" fill="none" stroke="#FFB800" stroke-width="2.6"/><circle cx="3.5" cy="0" r="5.2" fill="none" stroke="#FFE066" stroke-width="2.6"/>`;
    case 'rice':
      return `<path d="M-8 1 C-8 -6 8 -6 8 1 Z" fill="#FFF8E7"/><path d="M-9 1 L9 1 C8 7 5 9 0 9 C-5 9 -8 7 -9 1 Z" fill="#FF4D79"/><line x1="-2" y1="-8" x2="5" y2="-2" stroke="#FFB800" stroke-width="1.8"/><line x1="2" y1="-9" x2="7" y2="-2" stroke="#FFB800" stroke-width="1.8"/>`;
    case 'silkworm':
      return `<ellipse cx="0" cy="0" rx="8.5" ry="5.2" fill="#FFF8E7" transform="rotate(-18)"/><path d="M-5 -1 Q0 -3 5 1 M-4 2 Q1 0 5 3" stroke="#00F5D4" stroke-width="1.4" fill="none"/>`;
    case 'caesar-duck':
      return `<circle cx="0" cy="1" r="7.5" fill="#FFE066"/><path d="M6 -0.5 Q12 1 6 3.5 Z" fill="#FF6B2B"/><circle cx="3" cy="-1.5" r="1.5" fill="#071021"/><path d="M-5 -6 Q0 -10 5 -6" stroke="#00E07A" stroke-width="2.4" fill="none"/>`;
    case 'origami':
      return `<path d="M-10 2 Q-2 -6 2 0 Q8 -6 10 -8 Q6 2 2 6 Q-4 7 -10 2 Z" fill="#6BF0FF"/><path d="M-2 -2 Q2 -8 6 -1" fill="#00D4E6"/>`;
    case 'spoon':
      return `<ellipse cx="-3" cy="-2" rx="5.5" ry="4" fill="#00D4E6" transform="rotate(-24 -3 -2)"/><line x1="1" y1="0" x2="9" y2="6" stroke="#FFE066" stroke-width="2.8"/>`;
    case 'black-hole':
    case 'galaxy':
      return `<circle cx="0" cy="0" r="9.5" fill="#9B5CFF" opacity="0.35"/><ellipse cx="0" cy="0" rx="10.5" ry="3.8" fill="none" stroke="#00F5D4" stroke-width="1.8" transform="rotate(-22)"/><circle cx="0" cy="0" r="4.6" fill="#040914" stroke="#F15BB5" stroke-width="1.4"/>`;
    case 'column':
      return `<rect x="-6.5" y="-8.5" width="13" height="3.2" rx="1.6" fill="#FFF3D1"/><rect x="-4.5" y="-5.5" width="9" height="11" rx="1.5" fill="#E6D5B8"/><rect x="-6.5" y="5.5" width="13" height="3.2" rx="1.6" fill="#FFF3D1"/>`;
    case 'cocoa':
      return `<ellipse cx="0" cy="0" rx="6" ry="9" fill="#FF8C42" transform="rotate(20)"/><path d="M-2 -7 Q2 0 -2 7" stroke="#FFE066" stroke-width="1.6" fill="none" transform="rotate(20)"/>`;
    case 'stamp':
      return `<rect x="-7" y="1" width="14" height="7" rx="2.5" fill="#FF3D5A"/><rect x="-3" y="-8" width="6" height="9" rx="3" fill="#FFB800"/>`;
    case 'x-mark':
      return `<line x1="-6.5" y1="-6.5" x2="6.5" y2="6.5" stroke="#00F5D4" stroke-width="3.6"/><line x1="6.5" y1="-6.5" x2="-6.5" y2="6.5" stroke="#FFE066" stroke-width="3.6"/>`;
    case 'potion':
      return `<rect x="-2.8" y="-10" width="5.6" height="5" rx="2" fill="#FFE066"/><circle cx="0" cy="2" r="7.6" fill="#00F5D4"/><circle cx="-2.4" cy="0" r="2.1" fill="#FFFFFF" opacity="0.7"/><circle cx="3" cy="-12.5" r="2" fill="#FF4D79"/>`;
    case 'viking-helm':
      return `<circle cx="0" cy="0" r="8.2" fill="#3A86FF" stroke="#FFE066" stroke-width="2"/><path d="M0 -8 L0 8 M-8 0 L8 0" stroke="#FF4D79" stroke-width="1.6"/><circle cx="0" cy="0" r="2.6" fill="#FFE066"/>`;
    case 'grad-cap':
      return `<path d="M-10 -2 Q0 -8 10 -2 Q0 4 -10 -2 Z" fill="#9B5CFF"/><rect x="-5" y="0" width="10" height="5.5" rx="2" fill="#6D28D9"/><line x1="8" y1="-1" x2="8" y2="6" stroke="#FFE066" stroke-width="1.8"/><circle cx="8" cy="6.5" r="1.8" fill="#FFE066"/>`;
    case 'monkey':
      return `<circle cx="-6.8" cy="-1.5" r="3.2" fill="#D98A4E"/><circle cx="6.8" cy="-1.5" r="3.2" fill="#D98A4E"/><circle cx="0" cy="0" r="7.5" fill="#B56E3E"/><ellipse cx="0" cy="2" rx="5.2" ry="3.8" fill="#F0C28A"/><circle cx="-2.2" cy="-1.4" r="1.2" fill="#071021"/><circle cx="2.2" cy="-1.4" r="1.2" fill="#071021"/>`;
    case 'letter':
      return `<rect x="-8.5" y="-5.5" width="17" height="11" rx="3.5" fill="#FFF3D1" stroke="#FF8C42" stroke-width="1.6"/><path d="M-5.5 -2.5 L0 2 L5.5 -2.5" stroke="#FF4D79" stroke-width="1.6" fill="none"/>`;
    case 'wax-seal':
      return `<circle cx="0" cy="0" r="8.2" fill="#D90429"/><circle cx="0" cy="0" r="5.2" fill="none" stroke="#FF85A1" stroke-width="1.5" stroke-dasharray="2.5 2"/><circle cx="0" cy="0" r="2.4" fill="#FFE066"/>`;
    case 'glasses':
      return `<circle cx="-5" cy="0" r="4.2" fill="rgba(184,238,255,0.28)" stroke="#00D4E6" stroke-width="1.8"/><circle cx="5" cy="0" r="4.2" fill="rgba(184,238,255,0.28)" stroke="#00D4E6" stroke-width="1.8"/><line x1="-0.8" y1="0" x2="0.8" y2="0" stroke="#FFE066" stroke-width="1.8"/>`;
    case 'gear':
      return `<circle cx="0" cy="0" r="7.5" fill="none" stroke="#FFB800" stroke-width="3.6" stroke-dasharray="3.2 2.4"/><circle cx="0" cy="0" r="4.5" fill="#FFE066"/><circle cx="0" cy="0" r="2" fill="#071021"/>`;
    case 'gold-bar':
      return `<rect x="-9" y="-4" width="18" height="9" rx="3" fill="#FFB800"/><rect x="-6.5" y="-2" width="13" height="3.2" rx="1.5" fill="#FFF3B0" opacity="0.75"/>`;
    case 'herb':
      return `<path d="M0 9 L0 -8" stroke="#00E07A" stroke-width="2"/><circle cx="-3.5" cy="-4" r="2.6" fill="#9B5CFF"/><circle cx="3.5" cy="-2" r="2.6" fill="#C49BFF"/><circle cx="0" cy="-7.5" r="2.8" fill="#C49BFF"/>`;
    case 'giraffe':
      return `<rect x="-2.5" y="-8" width="5" height="16" rx="2.5" fill="#FFB800"/><circle cx="2" cy="-7" r="4.2" fill="#FFC800"/><circle cx="0" cy="-12" r="1.4" fill="#8C4227"/><circle cx="3.2" cy="-12" r="1.4" fill="#8C4227"/><circle cx="-0.5" cy="0" r="1.5" fill="#8C4227"/><circle cx="0.5" cy="4.5" r="1.5" fill="#8C4227"/><circle cx="3.5" cy="-7.5" r="1.1" fill="#071021"/>`;
    case 'type-block':
      return `<rect x="-7.5" y="-8.5" width="15" height="17" rx="3.5" fill="#182C54" stroke="#00D4E6" stroke-width="1.8"/><text x="0" y="4" text-anchor="middle" fill="#FFE066" font-size="11" font-weight="800" font-family="Fredoka,sans-serif">G</text>`;
    case 'llama':
      return `<ellipse cx="0" cy="4" rx="7.6" ry="4.8" fill="#FFF8E7"/><rect x="3" y="-7.5" width="4.8" height="11.5" rx="2.4" fill="#FFF8E7"/><circle cx="6.2" cy="-7.5" r="3.8" fill="#FFF8E7"/><ellipse cx="4.8" cy="-12.2" rx="1.4" ry="3" fill="#FFE066"/><ellipse cx="7.8" cy="-12.2" rx="1.4" ry="3" fill="#FFE066"/><circle cx="7.2" cy="-8" r="1.1" fill="#071021"/>`;
    case 'tomato':
      return `<circle cx="0" cy="2" r="7.4" fill="#FF3D5A"/><circle cx="-2.4" cy="-0.4" r="2.1" fill="#FF99B3" opacity="0.7"/><path d="M-4 -5 Q0 -8 4 -5 L0 -2 Z" fill="#00E07A"/>`;
    case 'palette':
      return `<ellipse cx="0" cy="0" rx="9" ry="7.2" fill="#E3A972"/><circle cx="-4" cy="-2.5" r="2" fill="#FF4D79"/><circle cx="1" cy="-3.5" r="2" fill="#FFB800"/><circle cx="5" cy="-0.5" r="2" fill="#00D4E6"/><circle cx="1.5" cy="3.2" r="2" fill="#00E07A"/><circle cx="-4.2" cy="2.5" r="1.8" fill="#071021"/>`;
    case 'planet':
      return `<ellipse cx="0" cy="0" rx="11" ry="3.8" fill="none" stroke="#FFE066" stroke-width="1.8" transform="rotate(-18)"/><circle cx="0" cy="0" r="5.2" fill="#FF8C42"/><circle cx="-1.6" cy="-1.6" r="1.6" fill="#FFF3B0" opacity="0.7"/>`;
    case 'moon':
      return `<circle cx="0" cy="0" r="5.5" fill="#FFE066"/><circle cx="-8.5" cy="-3" r="1.7" fill="#6BF0FF"/><circle cx="8.5" cy="-2" r="1.7" fill="#00F5D4"/><circle cx="-6" cy="6.5" r="1.6" fill="#FF4D79"/><circle cx="6.5" cy="6" r="1.6" fill="#FFFFFF"/>`;
    case 'heart':
      return `<path d="M0 7.5 C-9 1 -10 -7 -4 -8 C-1 -8.5 0 -5.5 0 -5.5 C0 -5.5 1 -8.5 4 -8 C10 -7 9 1 0 7.5 Z" fill="#FF3D68"/><circle cx="-3.2" cy="-3.6" r="1.6" fill="#FFB3C6" opacity="0.8"/>`;
    case 'microbe':
      return `<rect x="-7.5" y="-4" width="15" height="8" rx="4" fill="#7CFF6B" transform="rotate(-20)"/><circle cx="-2.5" cy="0" r="1.5" fill="#071021"/><circle cx="2" cy="-1" r="1.5" fill="#071021"/><path d="M7 -3 Q11 -6 10 -1" stroke="#00E07A" stroke-width="1.6" fill="none"/>`;
    case 'apple':
      return `<circle cx="0" cy="2" r="7.4" fill="#FF3D5A"/><circle cx="-2.4" cy="-0.4" r="2.1" fill="#FF99B3" opacity="0.7"/><path d="M0 -5 Q3 -10.5 7 -8.5 Q4 -4 0 -5 Z" fill="#00E07A"/>`;
    case 'kettle':
      return `<circle cx="0" cy="2" r="6.8" fill="#6BF0FF"/><path d="M-5 -4 Q0 -10 5 -4" stroke="#FFFFFF" stroke-width="2" fill="none"/><line x1="6" y1="0" x2="10" y2="-3" stroke="#6BF0FF" stroke-width="2.4"/><circle cx="11" cy="-6" r="2.2" fill="#FFFFFF" opacity="0.75"/>`;
    case 'spool':
      return `<rect x="-5.5" y="-5.5" width="11" height="11" rx="2" fill="#FF8C42"/><rect x="-8" y="-8" width="16" height="3.2" rx="1.6" fill="#D49A6A"/><rect x="-8" y="4.8" width="16" height="3.2" rx="1.6" fill="#D49A6A"/><line x1="-5" y1="-2" x2="5" y2="-2" stroke="#FFE066" stroke-width="1.3"/><line x1="-5" y1="2" x2="5" y2="2" stroke="#FFE066" stroke-width="1.3"/>`;
    case 'quill':
      return `<path d="M-7 8 C-5 -1 1 -8 9 -9 C8 -1 3 5 -4 6 Z" fill="#FFE066"/><line x1="-8" y1="9" x2="7" y2="-7" stroke="#FFB800" stroke-width="1.6"/>`;
    case 'sheep':
      return `<circle cx="-4" cy="2" r="5.2" fill="#FFFFFF"/><circle cx="3" cy="2" r="5.2" fill="#FFFFFF"/><circle cx="0" cy="-2" r="5.2" fill="#FFFFFF"/><circle cx="6.8" cy="0" r="3.6" fill="#1B2A4A"/><circle cx="7.8" cy="-0.8" r="1.1" fill="#FFFFFF"/>`;
    case 'cow-spot':
      return `<circle cx="0" cy="0" r="7.8" fill="#FFFFFF"/><circle cx="-3.5" cy="-2.5" r="2.8" fill="#1B2A4A"/><circle cx="4" cy="2" r="2.4" fill="#1B2A4A"/><ellipse cx="0" cy="3.8" rx="4.5" ry="2.6" fill="#FF99B3"/>`;
    case 'bolt':
      return `<path d="M2 -10 L-6 1 L0 1 L-2 10 L6 -1 L0 -1 Z" fill="#FFE066" stroke="#FFB800" stroke-width="1.2"/>`;
    case 'ticket':
      return `<rect x="-9" y="-5.5" width="18" height="11" rx="3" fill="#FFB800"/><circle cx="-9" cy="0" r="2.4" fill="#071021"/><circle cx="9" cy="0" r="2.4" fill="#071021"/><line x1="-4" y1="-1.5" x2="4" y2="-1.5" stroke="#071021" stroke-width="1.6"/><line x1="-4" y1="2" x2="2" y2="2" stroke="#071021" stroke-width="1.6"/>`;
    case 'camera':
      return `<rect x="-9" y="-5.5" width="18" height="12" rx="3.5" fill="#182C54" stroke="#00D4E6" stroke-width="1.6"/><circle cx="0" cy="0.5" r="4.2" fill="#6BF0FF"/><circle cx="0" cy="0.5" r="2" fill="#071021"/><rect x="-4" y="-8" width="8" height="3" rx="1.5" fill="#FFE066"/>`;
    case 'magnet':
      return `<path d="M-6 -7 L-6 1 C-6 6 6 6 6 1 L6 -7" fill="none" stroke="#FF4D79" stroke-width="4.2"/><rect x="-8.2" y="-8.5" width="4.4" height="3.6" rx="1" fill="#EBF4FF"/><rect x="3.8" y="-8.5" width="4.4" height="3.6" rx="1" fill="#EBF4FF"/>`;
    case 'morse':
      return `<circle cx="-7.5" cy="0" r="2.2" fill="#00F5D4"/><rect x="-2.5" y="-2" width="7.5" height="4" rx="2" fill="#FFE066"/><circle cx="8" cy="0" r="2.2" fill="#00F5D4"/>`;
    case 'punchcard':
      return `<rect x="-8.5" y="-6.5" width="17" height="13" rx="3" fill="#E3A972" stroke="#9B5CFF" stroke-width="1.5"/><circle cx="-4" cy="-2" r="1.4" fill="#071021"/><circle cx="0" cy="-2" r="1.4" fill="#071021"/><circle cx="4" cy="2" r="1.4" fill="#071021"/><circle cx="-2" cy="2.5" r="1.4" fill="#071021"/>`;
    case 'cloud-zzz':
      return `<circle cx="-4" cy="2" r="5" fill="#B8EEFF"/><circle cx="3" cy="2" r="5" fill="#B8EEFF"/><circle cx="0" cy="-2" r="5.2" fill="#FFFFFF"/>`;
    case 'finch':
      return `<circle cx="-1" cy="1" r="6.8" fill="#7CFF6B"/><path d="M5 -2 Q11 0 5 4 Z" fill="#FFB800"/><circle cx="2" cy="-1.5" r="1.6" fill="#071021"/><path d="M-6 2 Q-2 6 2 2" stroke="#00A878" stroke-width="2" fill="none"/>`;
    case 'flask':
      return `<rect x="-2.6" y="-9.5" width="5.2" height="6" rx="2" fill="#B8EEFF"/><path d="M-2.6 -4 L-7.5 6 C-8.2 8 -6.8 9.5 -4.5 9.5 L4.5 9.5 C6.8 9.5 8.2 8 7.5 6 L2.6 -4 Z" fill="#00E07A"/>`;
    case 'card':
      return `<rect x="-7" y="-8.5" width="14" height="17" rx="3.5" fill="#182C54" stroke="#FFB800" stroke-width="1.8"/><text x="0" y="3.5" text-anchor="middle" fill="#FFE066" font-size="9" font-weight="800" font-family="Fredoka,sans-serif">Md</text>`;
    case 'bulb':
      return `<circle cx="0" cy="-2" r="6.8" fill="#FFE066"/><rect x="-3.2" y="4.5" width="6.4" height="4" rx="2" fill="#9BB3DE"/><circle cx="-2" cy="-4" r="2" fill="#FFFFFF" opacity="0.75"/>`;
    case 'xray':
      return `<rect x="-7.5" y="-9" width="15" height="18" rx="3.5" fill="#071021" stroke="#6BF0FF" stroke-width="1.6"/><line x1="-2.5" y1="-5" x2="-2.5" y2="5" stroke="#B8EEFF" stroke-width="1.8"/><line x1="1" y1="-5.5" x2="1" y2="5" stroke="#B8EEFF" stroke-width="1.8"/><line x1="4" y1="-3.5" x2="4" y2="5" stroke="#B8EEFF" stroke-width="1.8"/><circle cx="-2.5" cy="0" r="2.2" fill="none" stroke="#FFE066" stroke-width="1.5"/>`;
    case 'wing':
      return `<rect x="-10" y="-5" width="20" height="4.5" rx="2.2" fill="#00D4E6"/><rect x="-8" y="2" width="16" height="4.5" rx="2.2" fill="#6BF0FF"/><line x1="-4" y1="-1" x2="-4" y2="3" stroke="#FFE066" stroke-width="1.8"/><line x1="4" y1="-1" x2="4" y2="3" stroke="#FFE066" stroke-width="1.8"/>`;
    case 'banana':
      return `<path d="M-8.5 5 C-3.5 9.5 7.5 4.5 9.5 -7.5 C4.5 -2 -3 2 -8.5 5 Z" fill="#FFE066"/><path d="M-6.5 4.8 C-2 7.5 5.5 3.8 7.5 -4.8" stroke="#FFB800" stroke-width="1.8" fill="none"/>`;
    case 'nitrogen':
      return `<circle cx="-4.5" cy="0" r="4.8" fill="#00F5D4"/><circle cx="4.5" cy="0" r="4.8" fill="#3A86FF"/><line x1="-2" y1="0" x2="2" y2="0" stroke="#FFFFFF" stroke-width="2.2"/>`;
    case 'dove':
      return `<path d="M-9 2 C-5 -6 4 -6 9 -2 C6 5 -2 7 -9 2 Z" fill="#FFFFFF"/><path d="M-2 -2 Q2 -9 7 -5" fill="#EBF4FF"/><path d="M7 -2 L11 -3" stroke="#00E07A" stroke-width="2"/>`;
    case 'petri':
      return `<circle cx="0" cy="0" r="8.2" fill="rgba(124,255,107,0.22)" stroke="#7CFF6B" stroke-width="1.6"/><circle cx="-2" cy="1" r="3.4" fill="#00E07A"/><circle cx="3.5" cy="-2.5" r="2" fill="#FFE066"/>`;
    case 'tape':
      return `<rect x="-9" y="-4.5" width="18" height="9" rx="3" fill="#182C54" stroke="#00D4E6" stroke-width="1.6"/><text x="0" y="2.8" text-anchor="middle" fill="#00F5D4" font-size="7.5" font-weight="800" font-family="Fredoka,sans-serif">0101</text>`;
    case 'atom':
      return `<ellipse cx="0" cy="0" rx="10" ry="3.8" fill="none" stroke="#FF4D79" stroke-width="1.6" transform="rotate(-30)"/><ellipse cx="0" cy="0" rx="10" ry="3.8" fill="none" stroke="#00F5D4" stroke-width="1.6" transform="rotate(30)"/><circle cx="0" cy="0" r="3" fill="#FFE066"/>`;
    case 'chip':
      return `<rect x="-6.5" y="-6.5" width="13" height="13" rx="3" fill="#182C54" stroke="#00F5D4" stroke-width="1.8"/><rect x="-3" y="-3" width="6" height="6" rx="1.5" fill="#00F5D4"/>`;
    case 'dna':
      return `<path d="M-5 -9 C5 -5 -5 5 5 9" stroke="#00F5D4" stroke-width="2.2" fill="none"/><path d="M5 -9 C-5 -5 5 5 -5 9" stroke="#F15BB5" stroke-width="2.2" fill="none"/><line x1="-3.5" y1="-4" x2="3.5" y2="-4" stroke="#FFE066" stroke-width="1.6"/><line x1="-3.5" y1="4" x2="3.5" y2="4" stroke="#FFE066" stroke-width="1.6"/>`;
    case 'beep':
      return `<circle cx="0" cy="0" r="5" fill="#D8E6FF"/><path d="M6 -4 Q10 0 6 4 M-6 -4 Q-10 0 -6 4" stroke="#6BF0FF" stroke-width="1.8" fill="none"/>`;
    case 'prism-beam':
      return `<line x1="-10" y1="2" x2="10" y2="-2" stroke="#FF3D68" stroke-width="3.2"/><line x1="-10" y1="2" x2="10" y2="-2" stroke="#FFFFFF" stroke-width="1.1"/><circle cx="0" cy="0" r="4.5" fill="#FF3D68" opacity="0.45"/>`;
    case 'wheat-gold':
      return `<line x1="0" y1="9" x2="0" y2="-8" stroke="#7CFF6B" stroke-width="2.2"/><ellipse cx="-3" cy="-2" rx="2.4" ry="4" fill="#FFB800" transform="rotate(-24 -3 -2)"/><ellipse cx="3" cy="-4" rx="2.4" ry="4" fill="#FFE066" transform="rotate(24 3 -4)"/>`;
    case 'golf':
      return `<circle cx="0" cy="0" r="7.4" fill="#F4F8FF"/><circle cx="-2.4" cy="-2" r="1" fill="#9BB3DE"/><circle cx="2" cy="-2.4" r="1" fill="#9BB3DE"/><circle cx="0" cy="1.5" r="1" fill="#9BB3DE"/><circle cx="2.8" cy="2" r="1" fill="#9BB3DE"/>`;
    case 'lo-msg':
      return `<rect x="-9" y="-7" width="18" height="14" rx="3.5" fill="#0B1730" stroke="#00F5D4" stroke-width="1.6"/><text x="0" y="3" text-anchor="middle" fill="#00F5D4" font-size="8.5" font-weight="800" font-family="Fredoka,sans-serif">LO</text>`;
    case 'record':
      return `<circle cx="0" cy="0" r="8.2" fill="#FFB800"/><circle cx="0" cy="0" r="5.2" fill="none" stroke="#8C5332" stroke-width="1.2"/><circle cx="0" cy="0" r="2.2" fill="#071021"/>`;
    case 'sticker':
      return `<rect x="-8" y="-6.5" width="16" height="13" rx="3" fill="#FFF8E7" stroke="#FF4D79" stroke-width="1.8" transform="rotate(-6)"/><line x1="-4.5" y1="-2" x2="4.5" y2="-2" stroke="#FF4D79" stroke-width="1.8" transform="rotate(-6)"/><line x1="-4.5" y1="2" x2="3" y2="2" stroke="#071021" stroke-width="1.6" transform="rotate(-6)"/>`;
    case 'mini-phone':
      return `<rect x="-6" y="-9" width="12" height="18" rx="3.5" fill="#182C54" stroke="#3A86FF" stroke-width="1.6"/><rect x="-4" y="-6" width="8" height="10" rx="1.8" fill="#6BF0FF"/><circle cx="0" cy="6.5" r="1.2" fill="#FFFFFF"/>`;
    case 'scissors':
      return `<circle cx="-4.5" cy="5.5" r="3" fill="none" stroke="#F15BB5" stroke-width="2"/><circle cx="4.5" cy="5.5" r="3" fill="none" stroke="#00F5D4" stroke-width="2"/><line x1="-3" y1="3" x2="5" y2="-8" stroke="#F15BB5" stroke-width="2.2"/><line x1="3" y1="3" x2="-5" y2="-8" stroke="#00F5D4" stroke-width="2.2"/>`;
    case 'ripple':
      return `<circle cx="0" cy="0" r="3" fill="#00F5D4"/><circle cx="0" cy="0" r="6.2" fill="none" stroke="#6BF0FF" stroke-width="1.6" opacity="0.8"/><circle cx="0" cy="0" r="9.4" fill="none" stroke="#9B5CFF" stroke-width="1.4" opacity="0.6"/>`;
    case 'hex-gold':
      return `<rect x="-6.5" y="-6.5" width="13" height="13" rx="4" fill="#FFB800" transform="rotate(45)"/><circle cx="-1.5" cy="-1.5" r="2.4" fill="#FFF3B0" opacity="0.8"/>`;
    case 'war-pigeon':
      return `<ellipse cx="-1" cy="1" rx="7.2" ry="5.4" fill="#94A3B8"/><circle cx="4.5" cy="-3.5" r="3.6" fill="#CBD5E1"/><polygon points="7.8,-4.2 11.4,-3 7.8,-1.8" fill="#FFB800"/><circle cx="5.2" cy="-4.2" r="1.1" fill="#071021"/><path d="M-4 0 C-2 5 4 5 5 0 Z" fill="#64748B"/><rect x="-1.5" y="4.5" width="5.2" height="2.8" rx="1.4" fill="#E2E8F0" stroke="#00F5D4" stroke-width="0.9"/><circle cx="1.5" cy="0.5" r="2.1" fill="#FFB800"/>`;
    case 'iceberg-carrier':
      return `<path d="M-9 2 L9 2 L6 8.5 C2 10 -3 10 -6.5 8.5 Z" fill="#6BF0FF"/><path d="M-10 2 L-6 -3 L8 -3 L10 2 Z" fill="#E0F7FF"/><rect x="-8.5" y="-4.5" width="17" height="2.8" rx="1.4" fill="#334155"/><rect x="3" y="-8.5" width="3.6" height="4.5" rx="1.2" fill="#475569"/><line x1="-6" y1="-3.1" x2="1.5" y2="-3.1" stroke="#FFE066" stroke-width="1.1" stroke-dasharray="2 1.5"/>`;
    case 'wall-brick':
      return `<rect x="-8.5" y="-5.5" width="17" height="11" rx="3" fill="#94A3B8"/><path d="M-6 -2 Q-1 -5 4 -1 Q7 1 6 3" stroke="#FF4D79" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="-4" cy="2.5" r="2.2" fill="#00F5D4"/><circle cx="3.5" cy="-2.2" r="1.8" fill="#FFE066"/>`;
    case 'cyber-duck':
    default:
      return `<circle cx="0" cy="1" r="8" fill="#FFC800"/><circle cx="0" cy="1" r="10.2" fill="none" stroke="#00F5D4" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M7 -0.5 Q12.5 0.5 7 3.5 Z" fill="#FF6B2B"/><circle cx="3.5" cy="-1.5" r="1.6" fill="#00F5D4"/>`;
  }
}
