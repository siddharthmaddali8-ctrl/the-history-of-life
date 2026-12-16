// AAA Gameplay Systems for "Chrono-Bird: Odyssey Through Time"
// 1. Hades-Style Historical Relic Boons & Build Crafting
// 2. Chrono-Pod Sanctuary Hub (Campfire NPCs & Permanent Time-Shard Upgrades)
// 3. Elden Ring / Ori-Style Mid-Fight Phase 2 Arena Transformations
// 4. Hollow Knight: Godhome / Celeste-Style "Pantheon of Time" Boss Rush & Ghost Pip

export const HISTORICAL_BOONS = [
  {
    id: 'tesla-arc',
    icon: '⚡',
    name: "Tesla's Arc Feather",
    patron: 'Nikola-Bird (1891)',
    color: '#00F5D4',
    desc: 'Chrono-Pulse chains arc lightning to nearby minions & surges +1 bonus damage every 3rd boss hit.'
  },
  {
    id: 'archimedes-mirror',
    icon: '🪞',
    name: "Archimedes' Mirror",
    patron: 'Archimedes-Owl (212 BCE)',
    color: '#FFC857',
    desc: 'Mid-air jet jumps trigger a 0.45s golden mirror aura that reflects enemy projectiles back at bosses!'
  },
  {
    id: 'newton-stomp',
    icon: '🍎',
    name: "Newton's Gravity Stomp",
    patron: 'Newton-Finch (1687)',
    color: '#FF5E7E',
    desc: 'Stomping a boss or minion unleashes a gravity shockwave that shatters nearby minions & bullets.'
  },
  {
    id: 'curie-radiance',
    icon: '☢️',
    name: "Curie's Twin Radiance",
    patron: 'Curie-Dove (1898)',
    color: '#7CFF6B',
    desc: 'Fires twin angled Chrono-Bolts with wider plasma radius for devastating burst coverage.'
  },
  {
    id: 'davinci-wings',
    icon: '🪶',
    name: "Da Vinci's Ornithopter",
    patron: 'Da Vinci-Jay (1505)',
    color: '#B388FF',
    desc: 'Grants a 3rd mid-air jump (Triple Jump) and +22% faster horizontal air control.'
  },
  {
    id: 'ada-overclock',
    icon: '💻',
    name: "Ada's Chrono-Overclock",
    patron: 'Ada-Lovelace Wren (1843)',
    color: '#4DC7EB',
    desc: 'Slashes Chrono-Pulse cooldown in half (0.18s) and boosts Time Shards & score by +50%.'
  }
];

export const SANCTUARY_UPGRADES = [
  {
    id: 'extra-heart',
    icon: '❤️',
    name: 'Vitality Core',
    maxLevel: 2,
    costs: [120, 260],
    desc: '+1 Permanent Max Heart per level (up to 6 Hearts).'
  },
  {
    id: 'pulse-amp',
    icon: '⚡',
    name: 'Chrono-Capacitor',
    maxLevel: 2,
    costs: [140, 280],
    desc: 'Faster base Chrono-Pulse recharge & larger plasma bolt hitbox.'
  },
  {
    id: 'magnet-aura',
    icon: '🧲',
    name: 'Temporal Magnet',
    maxLevel: 1,
    costs: [160],
    desc: 'Automatically pulls Chrono-Motes & Healing Hearts from 3× farther.'
  },
  {
    id: 'shard-lens',
    icon: '💎',
    name: 'Chronometer Lens',
    maxLevel: 2,
    costs: [180, 320],
    desc: '+40% bonus Time Shards earned from bosses, minions & missions.'
  }
];

export const SANCTUARY_NPCS = [
  {
    id: 'ignis',
    icon: '🔥',
    name: 'Ignis',
    era: '1,500,000 BCE',
    unlockAt: 0,
    color: '#FF7B3A',
    lines: [
      'The hearth burns brighter for every hour you steal back from the Cult, little Pip.',
      'Hold fast! Even Anubis-Claw fears a spark that refuses to die.'
    ]
  },
  {
    id: 'nefer',
    icon: '🏺',
    name: 'Nefer-Cheep',
    era: '2,500 BCE',
    unlockAt: 2,
    color: '#FFC857',
    lines: [
      'My star-charts show the Order of the Stolen Hour fracturing! Keep pressing through the rifts.',
      'Spend your Time Shards here — the Chrono-Pod remembers every upgrade across eras.'
    ]
  },
  {
    id: 'owlcrates',
    icon: '🦉',
    name: 'Owl-crates',
    era: '440 BCE',
    unlockAt: 3,
    color: '#4DC7EB',
    lines: [
      'To know thy enemy is half the battle. Watch each Lieutenant at 50% HP — their arenas awaken!',
      'True wisdom? Pairing Archimedes’ Mirror with Ada’s Overclock is practically unfair.'
    ]
  },
  {
    id: 'davinci',
    icon: '🎨',
    name: 'Da Vinci-Jay',
    era: '1505 CE',
    unlockAt: 5,
    color: '#B388FF',
    lines: [
      'Magnifico! I tuned your jetpack struts while you slept. Test them in the Pantheon of Time!',
      'Every gear Lord Temporis hoards was stolen from an inventor who dared to dream.'
    ]
  },
  {
    id: 'ada',
    icon: '💻',
    name: 'Ada-Wren',
    era: '1843 CE',
    unlockAt: 7,
    color: '#00F5D4',
    lines: [
      'I compiled a temporal ghost-recorder for your Pantheon Boss Rush runs. Try beating your own shadow!',
      'Zero hits across all 10 Cult Bosses earns the legendary Golden Feather medal.'
    ]
  }
];

export function pickThreeBoons(activeBoonIds = []) {
  const pool = HISTORICAL_BOONS.filter((b) => !activeBoonIds.includes(b.id));
  const source = pool.length >= 3 ? pool : [...HISTORICAL_BOONS];
  const shuffled = [...source].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

export function getUpgradeCost(upg, level) {
  if (level >= upg.maxLevel) return null;
  return upg.costs[level] ?? upg.costs[upg.costs.length - 1];
}

// Determine which Phase 2 Arena Transformation activates when a boss drops to <= 50% HP
export function getBossPhase2Mode(boss) {
  if (!boss) return null;
  if (boss.isFinalBoss) return { id: 'gravflip', title: '🌀 PHASE II: TEMPORAL GRAVITY FRACTURE!', color: '#B388FF' };
  const name = (boss.name || '').toLowerCase();
  const weapon = (boss.weapon || '').toLowerCase();
  if (name.includes('anubis') || weapon.includes('sand') || weapon.includes('ankh')) {
    return { id: 'quicksand', title: '🏜️ PHASE II: RISING QUICKSAND FLOOR — STAY HIGH!', color: '#FFC857' };
  }
  if (name.includes('volt') || weapon.includes('lightning') || weapon.includes('tesla')) {
    return { id: 'blackout', title: '⚡ PHASE II: STORM BLACKOUT — LIGHTNING FLASHES!', color: '#00F5D4' };
  }
  if (name.includes('inquisitor') || name.includes('orbital') || weapon.includes('laser') || weapon.includes('beam')) {
    return { id: 'laser-sweep', title: '🔴 PHASE II: SWEEPING CHRONO-BEAM LOCKDOWN!', color: '#FF4D79' };
  }
  if (name.includes('ash') || name.includes('magma') || name.includes('forge') || name.includes('steam') || weapon.includes('fire')) {
    return { id: 'magma', title: '🌋 PHASE II: ERUPTING MAGMA VENTS!', color: '#FF6B2B' };
  }
  return { id: 'meteor-fall', title: '☄️ PHASE II: CHRONO-SHARD METEOR BARRAGE!', color: '#FF8F4A' };
}

// Render dramatic Phase 2 Arena Transformation effects on the canvas
export function drawPhase2ArenaOverlay(ctx, phase2, t, W, H, GROUND_Y) {
  if (!phase2 || !phase2.active) return;

  ctx.save();
  if (phase2.id === 'quicksand') {
    const sandTop = GROUND_Y - 14 + Math.sin(t * 4) * 3;
    const grad = ctx.createLinearGradient(0, sandTop, 0, H);
    grad.addColorStop(0, 'rgba(255, 200, 87, 0.72)');
    grad.addColorStop(0.5, 'rgba(184, 115, 51, 0.88)');
    grad.addColorStop(1, 'rgba(92, 46, 18, 0.95)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 32) {
      ctx.lineTo(x, sandTop + Math.sin(t * 5 + x * 0.04) * 4);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
  } else if (phase2.id === 'blackout') {
    // Periodic dramatic lightning flash illuminating an otherwise storm-darkened arena
    const flash = Math.sin(t * 2.9) > 0.88 ? 0.08 : 0.56;
    ctx.fillStyle = `rgba(3, 6, 20, ${flash})`;
    ctx.fillRect(0, 0, W, H);
    if (flash < 0.2) {
      ctx.strokeStyle = 'rgba(124, 247, 255, 0.85)';
      ctx.lineWidth = 3;
      const lx = (Math.floor(t * 3) * 197) % (W - 160) + 80;
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.lineTo(lx - 22, 120);
      ctx.lineTo(lx + 18, 220);
      ctx.lineTo(lx - 10, GROUND_Y);
      ctx.stroke();
    }
  } else if (phase2.id === 'gravflip') {
    // Swirling violet temporal rift vignette
    const grad = ctx.createRadialGradient(W / 2, H / 2, 160, W / 2, H / 2, W * 0.65);
    grad.addColorStop(0, 'rgba(155, 92, 255, 0)');
    grad.addColorStop(1, `rgba(155, 92, 255, ${0.22 + Math.sin(t * 4) * 0.08})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  } else if (phase2.id === 'laser-sweep') {
    const beamY = 120 + ((Math.sin(t * 1.45) + 1) * 0.5) * (GROUND_Y - 165);
    ctx.fillStyle = 'rgba(255, 77, 121, 0.22)';
    ctx.fillRect(0, beamY - 9, W, 18);
    ctx.fillStyle = '#FF4D79';
    ctx.fillRect(0, beamY - 2.5, W, 5);
    ctx.fillStyle = '#FFF7DC';
    ctx.fillRect(0, beamY - 0.8, W, 1.6);
  } else if (phase2.id === 'magma') {
    const ventPositions = [180, 480, 780];
    ventPositions.forEach((vx, idx) => {
      const cycle = (t * 0.85 + idx * 0.33) % 1;
      if (cycle > 0.68) {
        const eruptH = 140 * Math.sin(((cycle - 0.68) / 0.32) * Math.PI);
        const grad = ctx.createLinearGradient(vx, GROUND_Y - eruptH, vx, GROUND_Y);
        grad.addColorStop(0, '#FFF3B0');
        grad.addColorStop(0.4, '#FF6B2B');
        grad.addColorStop(1, '#9B2226');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(vx - 16, GROUND_Y - eruptH, 32, eruptH + 6, 14);
        ctx.fill();
      } else if (cycle > 0.5) {
        ctx.fillStyle = 'rgba(255, 107, 43, 0.45)';
        ctx.beginPath();
        ctx.ellipse(vx, GROUND_Y - 2, 24, 6, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }
  ctx.restore();
}

// Compute Pantheon of Time Boss Rush rank medal
export function computePantheonRank(totalMs, hitsTaken) {
  const sec = totalMs / 1000;
  if (hitsTaken === 0) return { rank: 'S+', medal: '🪶', label: 'GOLDEN FEATHER (NO-HIT!)', color: '#FFE066' };
  if (sec < 180 && hitsTaken <= 3) return { rank: 'S', medal: '🏆', label: 'CHRONO-MASTER', color: '#00F5D4' };
  if (sec < 280 && hitsTaken <= 7) return { rank: 'A', medal: '🥇', label: 'TIME VANGUARD', color: '#FFC857' };
  return { rank: 'B', medal: '🥈', label: 'RIFT SURVIVOR', color: '#B388FF' };
}

export function formatSplitTime(ms) {
  const totalSec = Math.max(0, ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = Math.floor(totalSec % 60);
  const tenths = Math.floor((totalSec * 10) % 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

// Draw translucent Golden Ghost Pip racing alongside your personal-best run in Pantheon Rush!
export function drawGhostPip(ctx, ghostSample, camX) {
  if (!ghostSample) return;
  const gx = ghostSample.x - camX;
  const gy = ghostSample.y;
  ctx.save();
  ctx.globalAlpha = 0.44;
  ctx.translate(gx, gy);
  ctx.scale(ghostSample.facing || 1, 1);
  // Golden spectral silhouette of Pip
  ctx.fillStyle = '#FFE066';
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF7DC';
  ctx.beginPath();
  ctx.moveTo(15, -3);
  ctx.lineTo(24, 0);
  ctx.lineTo(15, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.72;
  ctx.font = 'bold 10px Fredoka, sans-serif';
  ctx.fillStyle = '#FFE066';
  ctx.textAlign = 'center';
  ctx.fillText('PB GHOST', gx, gy - 22);
  ctx.restore();
}
