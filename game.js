/* ==========================================================================
   DEAD CENTER — v6.1.0 Tactical Core Defense Engine
   Architects: AKSHIT AKKAPATRUNI & AARYAN KUMAR SINGH
   v3.0 Upgrades:
     - Pro Sci-Fi Typography & Refined Architects Signature
     - 4-Zone Threat Spectrum + Audio-Reactive Arena
     - One-Click Audio Mute & Minimalistic Fullscreen Toggle (ESC exits natively)
     - New Enemy Archetype: Phase Blinker
     - Unlockable Cosmetic Shield & Core Skins in Armory
     - Directional Edge Threat Indicators & Chromatic Impact Polish
     - All v2.0 Pillars Preserved (Drafts, 3 Rigs, 3 Bosses, Overdrive, Events, Modes)
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. BRAND CONFIG, PALETTE, ZONES, SKINS, RIGS, UPGRADES & CONTRACTS
     ------------------------------------------------------------------------ */
  const BRAND = {
    name: "DEAD CENTER",
    version: "6.1.0",
    creators: "AKSHIT AKKAPATRUNI & AARYAN KUMAR SINGH"
  };

  const SAVE_KEY = "dead_center_save_v6";
  const LEGACY_KEYS = ["dead_center_save_v5", "dead_center_save_v4", "dead_center_save_v3", "dead_center_save_v2", "aegis_zero_save_v1"];

  const COLORS = {
    obsidian: "#06090F",
    cyan: "#00E5FF",
    gold: "#FFB800",
    crimson: "#FF2A55",
    white: "#EDF5FF",
    muted: "#849AB6"
  };

  /* 4-ZONE THREAT SPECTRUM */
  const ZONES = [
    { id: 1, tag: "ZONE 01 · CRYO CYAN", callout: "ZONE 01 // CRYO CYAN", rgb: [0, 229, 255], hex: "#00E5FF" },
    { id: 2, tag: "ZONE 02 · PLASMA VIOLET", callout: "ZONE 02 // PLASMA VIOLET", rgb: [168, 85, 247], hex: "#A855F7" },
    { id: 3, tag: "ZONE 03 · SOLAR BLAZE", callout: "ZONE 03 // SOLAR BLAZE", rgb: [255, 107, 0], hex: "#FF6B00" },
    { id: 4, tag: "ZONE 04 · SINGULARITY", callout: "ZONE 04 // SINGULARITY MAGENTA", rgb: [255, 0, 128], hex: "#FF0080" }
  ];

  /* COSMETIC SHIELD & CORE SKINS */
  const COSMETIC_SKINS = [
    {
      id: "cryo",
      name: "Cryo Classic",
      desc: "Standard tactical cryo-plasma finish. Adapts smoothly across Threat Zones.",
      cost: 0,
      primary: "#00E5FF",
      secondary: "#EBF5FF",
      glowRgb: "0, 229, 255",
      zoneAdaptive: true
    },
    {
      id: "ghost",
      name: "Ghost White",
      desc: "Pure arctic titanium plasma arc with crisp ice-white singularity rings.",
      cost: 150,
      primary: "#F8FAFC",
      secondary: "#7DD3FC",
      glowRgb: "226, 242, 255",
      zoneAdaptive: false
    },
    {
      id: "venom",
      name: "Venom Emerald",
      desc: "High-contrast bio-electric emerald shield with hyper-charged core lattice.",
      cost: 240,
      primary: "#10F5A0",
      secondary: "#A7F3D0",
      glowRgb: "16, 245, 160",
      zoneAdaptive: false
    },
    {
      id: "ultraviolet",
      name: "Ultraviolet",
      desc: "Deep electric violet plasma emitter paired with sharp solar-gold endcaps.",
      cost: 320,
      primary: "#C084FC",
      secondary: "#FFB800",
      glowRgb: "192, 132, 252",
      zoneAdaptive: false
    },
    {
      id: "obsidianGold",
      name: "Obsidian Gold",
      desc: "Prestige molten-gold core containment and royal solar plasma arcs.",
      cost: 450,
      primary: "#FFB800",
      secondary: "#FFF3C4",
      glowRgb: "255, 184, 0",
      zoneAdaptive: false
    },
    {
      id: "architectPrism",
      name: "Architect Prism",
      desc: "Secret creator-tier holographic finish unlocked via Architect Easter Egg.",
      cost: 999,
      secret: true,
      primary: "#00E5FF",
      secondary: "#FFB800",
      glowRgb: "0, 229, 255",
      zoneAdaptive: false,
      prismatic: true
    }
  ];

  /* v5.0 SWAPPABLE ACTIVE CORE MODULES (ULTIMATES) */
  const CORE_MODULES = [
    {
      id: "empNova",
      name: "EMP PHASE NOVA",
      short: "EMP NOVA",
      cost: 0,
      color: "#00E5FF",
      desc: "Unleashes a massive cryo shockwave that wipes projectiles, destroys threats, and blasts bosses."
    },
    {
      id: "chronoFreeze",
      name: "CHRONO FREEZE",
      short: "CHRONO",
      cost: 220,
      color: "#7DD3FC",
      desc: "Freezes all enemies & bolts in cryo-stasis for 4.2s while your shield moves full speed for easy parries."
    },
    {
      id: "aegisFortress",
      name: "AEGIS FORTRESS",
      short: "FORTRESS",
      cost: 280,
      color: "#FFB800",
      desc: "Expands your shield into a full 360° golden dome for 4.0s that auto-Perfect-Deflects every impact."
    }
  ];

  /* v5.0 UNLOCKABLE DEFLECT IMPACT FX */
  const DEFLECT_FX = [
    {
      id: "solarClassic",
      name: "Solar Classic",
      cost: 0,
      color: "#FFB800",
      desc: "Clean twin golden shockwave rings with crisp spark burst."
    },
    {
      id: "plasmaShatter",
      name: "Plasma Shatter",
      cost: 160,
      color: "#00E5FF",
      desc: "Radial diamond crystal fragments explode outward on every Perfect Deflect."
    },
    {
      id: "hexShockwave",
      name: "Hex Shockwave",
      cost: 240,
      color: "#FFB800",
      desc: "Expanding golden hexagonal containment lattice pulses across the impact point."
    },
    {
      id: "electricGlitch",
      name: "Electric Glitch",
      cost: 320,
      color: "#C084FC",
      desc: "Chromatic violet & cyan lightning arcs crackle outward on lethal parries."
    }
  ];

  /* SWAPPABLE SHIELD CLASSES */
  const SHIELD_RIGS = [
    {
      id: "standard",
      name: "STANDARD ARC",
      short: "STANDARD",
      desc: "Wide, responsive 360° plasma arc with effortless tracking and clean deflects.",
      arcCount: 1,
      arcMult: 1.0,
      turnSpeed: 44,
      shockMult: 1.0,
      ricoDmgMult: 1.0
    },
    {
      id: "twin",
      name: "TWIN-PHASE 180",
      short: "TWIN-180",
      desc: "Dual opposing plasma arcs. Covers two angles at once—lethal vs flankers & rings.",
      arcCount: 2,
      arcMult: 0.66,
      turnSpeed: 48,
      shockMult: 0.95,
      ricoDmgMult: 0.95
    },
    {
      id: "buckler",
      name: "HEAVY BUCKLER",
      short: "BUCKLER",
      desc: "Reinforced double-plated shield. +55% deflect shockwave & +50% ricochet damage.",
      arcCount: 1,
      arcMult: 0.78,
      turnSpeed: 28,
      shockMult: 1.55,
      ricoDmgMult: 1.5
    }
  ];

  const UPGRADES = [
    {
      id: "arcSpan",
      name: "PLASMA ARC SPAN",
      desc: "Expands 360° shield angular coverage and emitter array.",
      maxLevel: 5,
      baseCost: 85,
      costScale: 1.55,
      ocCost: 600,
      ocName: "WING-TIP ARCS",
      ocDesc: "Crackling wing-tip plasma widens edge catch by +14°.",
      compute: (lvl) => 104 + lvl * 10,
      format: (v) => `${Math.round(v)}°`
    },
    {
      id: "deflectWindow",
      name: "DEFLECT CAPACITOR",
      desc: "Widens Perfect Deflect timing window & shockwave blast.",
      maxLevel: 5,
      baseCost: 100,
      costScale: 1.6,
      ocCost: 650,
      ocName: "HYPER PULSE",
      ocDesc: "Perfect Deflect shockwaves expand +35% wider & vaporize nearby bolts.",
      compute: (lvl) => 185 + lvl * 28,
      format: (v) => `${Math.round(v)}ms`
    },
    {
      id: "coreLattice",
      name: "CORE CONTAINMENT",
      desc: "Reinforces dark-matter Core HP & outer armor rings.",
      maxLevel: 5,
      baseCost: 90,
      costScale: 1.55,
      ocCost: 620,
      ocName: "AEGIS PLATING",
      ocDesc: "Reduces all incoming Core breach damage by 20%.",
      compute: (lvl) => 120 + lvl * 25,
      format: (v) => `${Math.round(v)} HP`
    },
    {
      id: "novaCapacitor",
      name: "EMP PHASE REACTOR",
      desc: "Accelerates Ultimate charge rate & adds orbital nodes.",
      maxLevel: 5,
      baseCost: 110,
      costScale: 1.6,
      ocCost: 680,
      ocName: "CHAIN SURGE",
      ocDesc: "Start every sortie at 55% Ultimate charge + 15% faster recharge.",
      compute: (lvl) => 100 + lvl * 24,
      format: (v) => `${Math.round(v)}%`
    },
    {
      id: "ricochetPower",
      name: "RICOCHET OVERDRIVE",
      desc: "Boosts deflected bolt velocity, damage & multi-pierce.",
      maxLevel: 5,
      baseCost: 115,
      costScale: 1.65,
      ocCost: 720,
      ocName: "HOMING SEEKERS",
      ocDesc: "Deflected golden bolts actively curve toward the nearest threat or boss.",
      compute: (lvl) => 1 + lvl * 0.4,
      format: (v) => `${v.toFixed(1)}x`
    },
    {
      id: "shardHarvester",
      name: "SHARD HARVESTER",
      desc: "Amplifies Dark-Matter Shard extraction from threats.",
      maxLevel: 5,
      baseCost: 95,
      costScale: 1.6,
      ocCost: 600,
      ocName: "JACKPOT EXTRACTOR",
      ocDesc: "25% chance on every kill to trigger a 2× Dark-Matter Shard burst.",
      compute: (lvl) => 100 + lvl * 25,
      format: (v) => `${Math.round(v)}%`
    },
    {
      id: "naniteRegen",
      name: "NANITE REGEN",
      desc: "Repairs Core Integrity steadily while holding a x2.0+ combo.",
      maxLevel: 5,
      baseCost: 105,
      costScale: 1.58,
      ocCost: 660,
      ocName: "EMERGENCY PATCH",
      ocDesc: "Once per run, dropping below 30% HP triggers an instant +30 HP repair.",
      compute: (lvl) => lvl * 1.1,
      format: (v) => `${v.toFixed(1)}/s`
    },
    {
      id: "solarCapacitor",
      name: "SOLAR CAPACITOR",
      desc: "Extends Solar Overdrive duration & deepens time-dilation.",
      maxLevel: 5,
      baseCost: 110,
      costScale: 1.6,
      ocCost: 680,
      ocName: "SUPERNOVA EXIT",
      ocDesc: "Overdrive exit triggers a free golden shockwave that clears nearby bullets.",
      compute: (lvl) => 5.5 + lvl * 0.7,
      format: (v) => `${v.toFixed(1)}s`
    },
    {
      id: "fluxSiphon",
      name: "FLUX SIPHON",
      desc: "Extends combo decay window & siphons bonus Ultimate charge on kills.",
      maxLevel: 5,
      baseCost: 95,
      costScale: 1.55,
      ocCost: 640,
      ocName: "COMBO SHIELD",
      ocDesc: "Taking Core damage halves your Combo instead of resetting it to x1.0.",
      compute: (lvl) => 4.8 + lvl * 0.8,
      format: (v) => `${v.toFixed(1)}s`
    }
  ];

  const DRAFT_AUGMENTS = [
    {
      id: "teslaArc",
      name: "TESLA ARC",
      tag: "CHAIN LIGHTNING",
      icon: "⚡",
      tone: "cyan",
      desc: "Passive blocks discharge Cryo lightning that zaps up to 2 nearby threats."
    },
    {
      id: "prismScatter",
      name: "PRISM SCATTER",
      tag: "MULTI-RICOCHET",
      icon: "❖",
      tone: "gold",
      desc: "Perfect Deflects split into a 3-bolt fan of piercing Solar ricochets."
    },
    {
      id: "vampiricParry",
      name: "VAMPIRIC PARRY",
      tag: "CORE REPAIR",
      icon: "✚",
      tone: "crimson",
      desc: "Every 3rd Perfect Deflect restores +10 Core Integrity immediately."
    },
    {
      id: "orbitalDrone",
      name: "ORBITAL DRONE",
      tag: "AUTONOMOUS",
      icon: "◎",
      tone: "cyan",
      desc: "Deploys a patrolling interceptor drone that orbits the Core and blocks vectors."
    },
    {
      id: "cryoOverload",
      name: "CRYO OVERLOAD",
      tag: "EMP AMPLIFIER",
      icon: "❄",
      tone: "cyan",
      desc: "EMP Nova charges +40% faster and cryo-slows surviving threats & bosses."
    },
    {
      id: "solarEdge",
      name: "SOLAR EDGE",
      tag: "PRECISION",
      icon: "✦",
      tone: "gold",
      desc: "Expands Perfect Deflect timing window by +35% and boosts score gain by +25%."
    }
  ];

  /* v5.0 BESPOKE INLINE SVG ILLUSTRATIONS FOR VISUAL FIELD MANUAL (ZERO BROKEN IMAGES) */
  const MANUAL_COMBAT_CARDS = [
    {
      tone: "cyan",
      tag: "CONTROL 01",
      title: "AIM & PASSIVE BLOCK",
      desc: "Sweep your mouse (or drag on mobile) around the dark-matter Core. Any hostile Dart or Orb hitting your plasma arc is safely neutralized and charges your Ultimate.",
      tip: "TIP: Wider arcs in Armory make blocking effortless.",
      svg: `<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg">
        <circle cx="105" cy="65" r="48" fill="none" stroke="rgba(0,229,255,0.16)" stroke-dasharray="4 5"/>
        <circle cx="105" cy="65" r="20" fill="#04070D" stroke="#00E5FF" stroke-width="2"/>
        <circle cx="105" cy="65" r="5" fill="#00E5FF"/>
        <path d="M 140 31 A 48 48 0 0 1 140 99" fill="none" stroke="rgba(0,229,255,0.28)" stroke-width="11"/>
        <path d="M 140 31 A 48 48 0 0 1 140 99" fill="none" stroke="#00E5FF" stroke-width="4"/>
        <line x1="230" y1="65" x2="162" y2="65" stroke="#FF2A55" stroke-width="1.5" stroke-dasharray="4 4"/>
        <polygon points="164,65 182,57 177,65 182,73" fill="#FF2A55"/>
        <circle cx="153" cy="65" r="7" fill="none" stroke="#00E5FF" stroke-width="1.8" opacity="0.85"/>
        <text x="206" y="45" fill="#7C92AE" font-family="monospace" font-size="9" text-anchor="middle">BLOCK</text>
      </svg>`
    },
    {
      tone: "gold",
      tag: "CONTROL 02",
      title: "PERFECT DEFLECT RICOCHET",
      desc: "Left-Click (or tap DEFLECT) right as a threat hits your shield! Triggers hitstop, a golden shockwave, +0.5x Combo, and rebounds a lethal golden bolt straight into another obstacle.",
      tip: "LMB / TAP RIGHT ON IMPACT → REBOUND KILL!",
      svg: `<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg">
        <circle cx="62" cy="65" r="18" fill="#04070D" stroke="#FFB800" stroke-width="2"/>
        <circle cx="62" cy="65" r="5" fill="#FFB800"/>
        <path d="M 96 34 A 46 46 0 0 1 96 96" fill="none" stroke="rgba(255,184,0,0.34)" stroke-width="12"/>
        <path d="M 96 34 A 46 46 0 0 1 96 96" fill="none" stroke="#FFB800" stroke-width="4.5"/>
        <circle cx="109" cy="65" r="16" fill="none" stroke="#FFB800" stroke-width="2" opacity="0.8"/>
        <line x1="114" y1="65" x2="210" y2="38" stroke="#FFB800" stroke-width="3.5"/>
        <polygon points="216,36 198,35 203,40 201,47" fill="#FFB800"/>
        <polygon points="234,32 222,22 214,32 222,42" fill="#220A16" stroke="#FF2A55" stroke-width="2"/>
        <line x1="210" y1="20" x2="236" y2="44" stroke="#FFB800" stroke-width="1.6"/>
        <line x1="236" y1="20" x2="210" y2="44" stroke="#FFB800" stroke-width="1.6"/>
        <text x="168" y="88" fill="#FFB800" font-family="monospace" font-size="9" text-anchor="middle">LETHAL RICOCHET</text>
      </svg>`
    },
    {
      tone: "cyan",
      tag: "CONTROL 03",
      title: "OVERDRIVE & CORE MODULES",
      desc: "Chain 3 Perfect Deflects without Core damage to ignite Solar Overdrive (slow-motion + 2× Score & Shards). At 100% Ultimate, press SPACE or Right-Click to fire your equipped Core Module.",
      tip: "SWAP ULTIMATES IN ARMORY → CORE MODULES",
      svg: `<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg">
        <circle cx="130" cy="65" r="54" fill="none" stroke="rgba(255,184,0,0.35)" stroke-width="2" stroke-dasharray="8 6"/>
        <circle cx="130" cy="65" r="38" fill="none" stroke="#00E5FF" stroke-width="2.2" opacity="0.85"/>
        <circle cx="130" cy="65" r="20" fill="#04070D" stroke="#FFB800" stroke-width="2.5"/>
        <polygon points="130,52 141,65 130,78 119,65" fill="#FFB800"/>
        <circle cx="76" cy="65" r="4" fill="#FFB800"/>
        <circle cx="184" cy="65" r="4" fill="#FFB800"/>
        <circle cx="130" cy="11" r="4" fill="#00E5FF"/>
        <circle cx="130" cy="119" r="4" fill="#00E5FF"/>
        <text x="130" y="106" fill="#00E5FF" font-family="monospace" font-size="8.5" text-anchor="middle">SPACE / RMB · 100%</text>
      </svg>`
    }
  ];

  const MANUAL_AUGMENTS_ART = [
    {
      id: "teslaArc", tone: "cyan", tag: "CHAIN LIGHTNING", name: "TESLA ARC",
      desc: "Every passive block discharges forked Cryo lightning that arcs from your shield and vaporizes up to 2 nearby hostile targets.",
      tip: "SYNERGY: Pair with Twin-180 Rig for crowd control.",
      svg: `<svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M 28 24 A 46 46 0 0 1 28 96" fill="none" stroke="#00E5FF" stroke-width="4.5"/>
        <polyline points="42,60 66,44 62,56 96,34" fill="none" stroke="#00E5FF" stroke-width="2.8" stroke-linejoin="round"/>
        <polyline points="42,60 72,72 68,84 102,88" fill="none" stroke="#7DD3FC" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="98" cy="33" r="8" fill="#1B0912" stroke="#FF2A55" stroke-width="2"/>
        <circle cx="104" cy="89" r="8" fill="#1B0912" stroke="#FF2A55" stroke-width="2"/>
        <circle cx="42" cy="60" r="5" fill="#FFFFFF"/>
      </svg>`
    },
    {
      id: "solarEdge", tone: "gold", tag: "PRECISION PARRY", name: "SOLAR EDGE",
      desc: "Superheats the inner rim of your shield—expanding your Perfect Deflect timing window by +35% and multiplying all score gains by +25%.",
      tip: "SYNERGY: Makes chaining 3-Parry Overdrives effortless.",
      svg: `<svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M 38 18 A 56 56 0 0 1 38 102" fill="none" stroke="rgba(255,184,0,0.32)" stroke-width="14"/>
        <path d="M 38 18 A 56 56 0 0 1 38 102" fill="none" stroke="#FFB800" stroke-width="5"/>
        <path d="M 32 26 A 46 46 0 0 1 32 94" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="5 4"/>
        <polygon points="94,60 76,52 80,60 76,68" fill="#FFB800"/>
        <circle cx="64" cy="60" r="10" fill="none" stroke="#FFB800" stroke-width="1.5"/>
        <text x="96" y="96" fill="#FFB800" font-family="monospace" font-size="10" font-weight="700" text-anchor="middle">+35% MS</text>
      </svg>`
    },
    {
      id: "prismScatter", tone: "gold", tag: "MULTI-RICOCHET", name: "PRISM SCATTER",
      desc: "Perfect Deflects refract through a crystal emitter, splitting into a wide 3-bolt fan of piercing golden ricochets.",
      tip: "SYNERGY: Shreds Boss Rings and stacked Dart waves.",
      svg: `<svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg">
        <polygon points="48,60 32,46 24,60 32,74" fill="#182338" stroke="#FFB800" stroke-width="2.2"/>
        <line x1="48" y1="60" x2="108" y2="28" stroke="#FFB800" stroke-width="3"/>
        <line x1="48" y1="60" x2="112" y2="60" stroke="#FFFFFF" stroke-width="3"/>
        <line x1="48" y1="60" x2="108" y2="92" stroke="#FFB800" stroke-width="3"/>
        <circle cx="109" cy="28" r="3.5" fill="#FFB800"/>
        <circle cx="113" cy="60" r="3.5" fill="#FFFFFF"/>
        <circle cx="109" cy="92" r="3.5" fill="#FFB800"/>
      </svg>`
    },
    {
      id: "vampiricParry", tone: "crimson", tag: "CORE REPAIR", name: "VAMPIRIC PARRY",
      desc: "Converts deflected kinetic energy into containment repair—every 3rd Perfect Deflect restores +10 Core HP instantly.",
      tip: "SYNERGY: Key survivability pick for Zone 04 runs.",
      svg: `<svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="65" cy="60" r="34" fill="none" stroke="rgba(255,42,85,0.35)" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="65" cy="60" r="22" fill="#0B111D" stroke="#00E5FF" stroke-width="2.4"/>
        <rect x="61" y="48" width="8" height="24" fill="#00E5FF"/>
        <rect x="53" y="56" width="24" height="8" fill="#00E5FF"/>
        <circle cx="31" cy="60" r="4" fill="#FF2A55"/>
        <circle cx="99" cy="60" r="4" fill="#FF2A55"/>
      </svg>`
    },
    {
      id: "orbitalDrone", tone: "cyan", tag: "AUTONOMOUS", name: "ORBITAL DRONE",
      desc: "Deploys an autonomous interceptor satellite that patrols around your shield ring, automatically vaporizing darts & projectiles.",
      tip: "STACKABLE: Draft it twice for dual opposite drones!",
      svg: `<svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="65" cy="60" r="40" fill="none" stroke="rgba(0,229,255,0.26)" stroke-dasharray="4 5"/>
        <circle cx="65" cy="60" r="14" fill="#04070D" stroke="#00E5FF" stroke-width="1.8"/>
        <g transform="translate(97,36) rotate(-35)">
          <path d="M 6 -11 A 12 12 0 0 1 6 11" fill="none" stroke="#00E5FF" stroke-width="3"/>
          <circle cx="0" cy="0" r="4.5" fill="#FFFFFF"/>
        </g>
        <g transform="translate(33,84) rotate(145)">
          <path d="M 6 -11 A 12 12 0 0 1 6 11" fill="none" stroke="#FFB800" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="4" fill="#FFB800"/>
        </g>
      </svg>`
    },
    {
      id: "cryoOverload", tone: "cyan", tag: "ULTIMATE AMP", name: "CRYO OVERLOAD",
      desc: "Accelerates Ultimate recharge by +40% and coats surviving hostiles & bosses in a 4.5s cryo-slow field on every discharge.",
      tip: "SYNERGY: Turns EMP Nova into a massive defensive reset.",
      svg: `<svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="65" cy="60" r="38" fill="rgba(0,229,255,0.10)" stroke="#00E5FF" stroke-width="2"/>
        <line x1="65" y1="28" x2="65" y2="92" stroke="#00E5FF" stroke-width="2.4"/>
        <line x1="37" y1="44" x2="93" y2="76" stroke="#00E5FF" stroke-width="2.4"/>
        <line x1="93" y1="44" x2="37" y2="76" stroke="#00E5FF" stroke-width="2.4"/>
        <circle cx="65" cy="60" r="9" fill="#06090F" stroke="#FFFFFF" stroke-width="2"/>
      </svg>`
    }
  ];

  const MANUAL_CODEX_ART = [
    {
      tone: "crimson", tag: "ARCHETYPE 01", name: "KINETIC DART",
      desc: "Fast perimeter interceptor that projects a dashed red trajectory line before lunging. Curves sideways as a Flanker in Act III.",
      tip: "COUNTER: Block cleanly or LMB-Deflect into nearby waves.",
      svg: `<svg viewBox="0 0 130 115" xmlns="http://www.w3.org/2000/svg">
        <line x1="18" y1="58" x2="96" y2="58" stroke="rgba(255,42,85,0.45)" stroke-width="2" stroke-dasharray="5 5"/>
        <polygon points="104,58 64,42 74,58 64,74" fill="#FF2A55" stroke="#FFD1DC" stroke-width="1.5"/>
      </svg>`
    },
    {
      tone: "crimson", tag: "ARCHETYPE 02", name: "LASER SNIPER",
      desc: "Holds orbit and projects a crimson laser lock-on beam that turns solid gold right before firing a high-speed rail bolt.",
      tip: "COUNTER: Deflect its rail bolt—it auto-snaps straight back to kill the Sniper!",
      svg: `<svg viewBox="0 0 130 115" xmlns="http://www.w3.org/2000/svg">
        <line x1="58" y1="58" x2="120" y2="58" stroke="#FFB800" stroke-width="2.2"/>
        <polygon points="62,58 40,42 20,58 40,74" fill="#1B0912" stroke="#FFB800" stroke-width="2.2"/>
        <circle cx="44" cy="58" r="4.5" fill="#FFFFFF"/>
      </svg>`
    },
    {
      tone: "crimson", tag: "ARCHETYPE 03", name: "HEX SPLITTER",
      desc: "Armored crimson hexagon that fractures into two homing mini-shards if only passively blocked.",
      tip: "COUNTER: Perfect Deflect destroys it cleanly with ZERO split shards!",
      svg: `<svg viewBox="0 0 130 115" xmlns="http://www.w3.org/2000/svg">
        <polygon points="65,24 94,41 94,75 65,92 36,75 36,41" fill="#220A16" stroke="#FF2A55" stroke-width="2.5"/>
        <line x1="50" y1="58" x2="80" y2="58" stroke="#FFB800" stroke-width="1.8"/>
        <line x1="65" y1="43" x2="65" y2="73" stroke="#FFB800" stroke-width="1.8"/>
      </svg>`
    },
    {
      tone: "cyan", tag: "ARCHETYPE 04", name: "PHASE BLINKER",
      desc: "Charges a violet glitch line mid-approach, teleports sideways along its orbit, pauses briefly, then lunges straight for your Core.",
      tip: "COUNTER: Watch the violet dashed preview line to pre-aim your shield!",
      svg: `<svg viewBox="0 0 130 115" xmlns="http://www.w3.org/2000/svg">
        <line x1="28" y1="32" x2="84" y2="76" stroke="#C084FC" stroke-width="1.8" stroke-dasharray="4 4"/>
        <circle cx="28" cy="32" r="7" fill="none" stroke="#C084FC" stroke-dasharray="2 2"/>
        <polygon points="104,76 82,62 66,70 72,76 66,82 82,90" fill="#1E0B2C" stroke="#C084FC" stroke-width="2.2"/>
        <circle cx="84" cy="76" r="3.5" fill="#FFFFFF"/>
      </svg>`
    },
    {
      tone: "crimson", tag: "BOSS 01 · 60s", name: "OMEGA RING",
      desc: "Massive rotating perimeter ring armed with plasma turrets that fire inward barrages from changing angles.",
      tip: "COUNTER: Chain Perfect Deflects to hammer the ring & trigger Overdrive.",
      svg: `<svg viewBox="0 0 130 115" xmlns="http://www.w3.org/2000/svg">
        <circle cx="65" cy="58" r="38" fill="none" stroke="#FF2A55" stroke-width="2" stroke-dasharray="10 6"/>
        <rect x="59" y="14" width="12" height="12" fill="#1D0710" stroke="#FFB800" stroke-width="2"/>
        <rect x="59" y="90" width="12" height="12" fill="#1D0710" stroke="#FF2A55" stroke-width="2"/>
        <rect x="21" y="52" width="12" height="12" fill="#1D0710" stroke="#FF2A55" stroke-width="2"/>
        <rect x="97" y="52" width="12" height="12" fill="#1D0710" stroke="#FFB800" stroke-width="2"/>
      </svg>`
    },
    {
      tone: "crimson", tag: "BOSS 02 · 125s", name: "THE RAIL SOVEREIGN",
      desc: "Dual opposing heavy pylons that fire sweeping continuous crimson laser beams across the entire arena.",
      tip: "COUNTER: Ride the beam with your shield & tap LMB to fire golden counters!",
      svg: `<svg viewBox="0 0 130 115" xmlns="http://www.w3.org/2000/svg">
        <line x1="20" y1="58" x2="110" y2="58" stroke="rgba(255,42,85,0.45)" stroke-width="10"/>
        <line x1="20" y1="58" x2="110" y2="58" stroke="#FF2A55" stroke-width="3.5"/>
        <polygon points="36,58 14,44 18,58 14,72" fill="#240814" stroke="#FFB800" stroke-width="2"/>
        <polygon points="94,58 116,44 112,58 116,72" fill="#240814" stroke="#FFB800" stroke-width="2"/>
        <circle cx="65" cy="58" r="10" fill="#06090F" stroke="#00E5FF" stroke-width="2"/>
      </svg>`
    },
    {
      tone: "gold", tag: "BOSS 03 · 190s", name: "THE PRISM WARDEN",
      desc: "Crystalline boss shielded by a reflective golden mirror that can volley YOUR ricochets back at you in a high-speed rally!",
      tip: "COUNTER: Parrying a golden Mirror Rally bolt back deals massive bonus damage!",
      svg: `<svg viewBox="0 0 130 115" xmlns="http://www.w3.org/2000/svg">
        <path d="M 52 28 A 34 34 0 0 0 52 88" fill="none" stroke="#FFB800" stroke-width="3.5"/>
        <polygon points="88,58 68,36 48,58 68,80" fill="#240814" stroke="#FF2A55" stroke-width="2.4"/>
        <circle cx="68" cy="58" r="7" fill="#FFB800"/>
        <line x1="16" y1="58" x2="40" y2="58" stroke="#FFB800" stroke-width="3"/>
      </svg>`
    }
  ];

  /* v4.0 SERVICE MEDALS / ACHIEVEMENTS */
  const MEDALS = [
    { id: "firstDeflect", name: "FIRST PARRY", icon: "✦", reward: 40, desc: "Execute your first Perfect Deflect in live combat." },
    { id: "overdrive1", name: "SOLAR IGNITION", icon: "☀", reward: 60, desc: "Chain 3 Perfect Deflects to trigger Solar Overdrive." },
    { id: "overdrive3", name: "OVERDRIVE JUNKIE", icon: "⚡", reward: 120, desc: "Trigger Solar Overdrive 3 times in a single sortie." },
    { id: "untouchable", name: "UNTOUCHABLE", icon: "◈", reward: 150, desc: "Purge a Named Boss without taking Core damage during the fight." },
    { id: "tennisPro", name: "TENNIS PRO", icon: "❖", reward: 130, desc: "Return a Prism Warden Mirror Parry rally bolt." },
    { id: "glitchBreaker", name: "GLITCH BREAKER", icon: "⌬", reward: 100, desc: "Perfect-Deflect a Phase Blinker lunge." },
    { id: "zone3", name: "SOLAR BLAZE", icon: "▲", reward: 110, desc: "Survive into Threat Zone 03 (1:20+)." },
    { id: "zone4", name: "SINGULARITY", icon: "◉", reward: 180, desc: "Survive into Threat Zone 04 (2:00+)." },
    { id: "bossRushWin", name: "BOSS SLAYER", icon: "♛", reward: 200, desc: "Clear all 3 bosses in a Boss Rush sortie." },
    { id: "sClass", name: "S-CLASS AGENT", icon: "★", reward: 150, desc: "Achieve Rank S or S+ in any combat sortie." },
    { id: "signalIntercepted", name: "SIGNAL INTERCEPTED", icon: "⌘", reward: 150, desc: "Parry a rare AK-01 / AR-02 Architect Vector or clear Boss Rush. — Akshit & Aaryan" }
  ];

  const CONTRACT_POOL = [
    { id: "deflects", title: "PARRY PROTOCOL", desc: "Execute Perfect Deflects in combat.", target: 12, reward: 180, metric: "deflects" },
    { id: "kills", title: "VECTOR PURGE", desc: "Neutralize hostile units across sorties.", target: 35, reward: 165, metric: "kills" },
    { id: "survive", title: "ENDURANCE MATRIX", desc: "Accumulate survival seconds in arena.", target: 90, reward: 155, metric: "survivalSec" },
    { id: "overdrive", title: "SOLAR OVERDRIVE", desc: "Ignite Overdrive mode (3-parry streak).", target: 2, reward: 210, metric: "overdrives" },
    { id: "nova", title: "PHASE DISCHARGE", desc: "Trigger EMP Phase Nova discharges.", target: 3, reward: 175, metric: "novasUsed" },
    { id: "blinkers", title: "GLITCH HUNTER", desc: "Eliminate Phase Blinker units.", target: 5, reward: 220, metric: "blinkersKilled" },
    { id: "score", title: "APEX TELEMETRY", desc: "Accumulate 12,000 total sortie score.", target: 12000, reward: 225, metric: "scoreEarned" },
    { id: "boss", title: "OMEGA BREAKER", desc: "Engage a named Boss incursion.", target: 1, reward: 260, metric: "bossesEngaged" }
  ];

  /* ------------------------------------------------------------------------
     2. UTILITIES & SEEDED PRNG
     ------------------------------------------------------------------------ */
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
  const rand = (min, max) => min + Math.random() * (max - min);

  function normalizeAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  function angleDiff(a, b) {
    return Math.abs(normalizeAngle(a - b));
  }

  function rgbStr(rgb, alpha = 1) {
    return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${alpha})`;
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const rem = Math.floor(s % 60);
    const tenths = Math.floor((s * 10) % 10);
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}.${tenths}`;
  }

  function formatShortTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function getTodaySeedTag() {
    const d = new Date();
    return `#${String(d.getFullYear()).slice(-2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createMulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function computeRank(score, timeSec, deflects, bosses, victory = false) {
    if (victory && bosses >= 3) return "S+";
    const composite = score + deflects * 95 + bosses * 1500 + timeSec * 18;
    if (composite >= 34000 || (timeSec >= 120 && deflects >= 22)) return "S+";
    if (composite >= 18500) return "S";
    if (composite >= 9500) return "A";
    if (composite >= 4500) return "B";
    if (composite >= 1700) return "C";
    return "D";
  }

  function rankColorClass(rank) {
    if (rank === "S+" || rank === "S") return "rank-s";
    if (rank === "D") return "rank-low";
    return "";
  }

  function rankHex(rank) {
    if (rank === "S+" || rank === "S") return COLORS.gold;
    if (rank === "D") return COLORS.crimson;
    return COLORS.cyan;
  }

  /* ------------------------------------------------------------------------
     3. PERSISTENT STORAGE & DAILY CONTRACT SYSTEM
     ------------------------------------------------------------------------ */
  function generateDailyContracts(dateKey) {
    const seed = hashString("DEAD_CENTER_v3_" + dateKey);
    const pool = [...CONTRACT_POOL];
    const picked = [];
    let s = seed;
    for (let i = 0; i < 3; i++) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const idx = s % pool.length;
      const tpl = pool.splice(idx, 1)[0];
      picked.push({
        id: tpl.id,
        title: tpl.title,
        desc: tpl.desc,
        metric: tpl.metric,
        target: tpl.target,
        reward: tpl.reward,
        progress: 0,
        claimed: false
      });
    }
    return { dateKey, items: picked };
  }

  function createDefaultSave() {
    return {
      version: BRAND.version,
      shards: 180,
      selectedRig: "standard",
      selectedMode: "endless",
      selectedSkin: "cryo",
      unlockedSkins: ["cryo"],
      selectedModule: "empNova",
      unlockedModules: ["empNova"],
      selectedFx: "solarClassic",
      unlockedFx: ["solarClassic"],
      callsign: "",
      architectUnlocked: false,
      architectBlessed: false,
      glassCannon: false,
      hallOfFame: [],
      unlockedMedals: [],
      onboardingDone: false,
      overclocks: {},
      upgrades: {
        arcSpan: 0,
        deflectWindow: 0,
        coreLattice: 0,
        novaCapacitor: 0,
        ricochetPower: 0,
        shardHarvester: 0,
        naniteRegen: 0,
        solarCapacitor: 0,
        fluxSiphon: 0
      },
      contracts: generateDailyContracts(getTodayKey()),
      stats: {
        runs: 0,
        bestScore: 0,
        longestSurvival: 0,
        bestRank: "—",
        totalDeflects: 0,
        totalKills: 0,
        bossesPurged: 0,
        totalShardsEarned: 180,
        bossRushClears: 0,
        recentRuns: []
      },
      settings: {
        masterVol: 0.8,
        sfxVol: 0.85,
        musicVol: 0.58,
        muted: false,
        shake: true,
        hitstop: true,
        scanlines: true,
        lowFx: false,
        showFps: false
      }
    };
  }

  class SaveManager {
    constructor() {
      this.data = this.load();
      this.ensureDailyContracts();
    }

    load() {
      const def = createDefaultSave();
      try {
        let raw = localStorage.getItem(SAVE_KEY);
        if (!raw) {
          for (const k of LEGACY_KEYS) {
            raw = localStorage.getItem(k);
            if (raw) break;
          }
        }
        if (!raw) return def;
        const parsed = JSON.parse(raw);
        const validRig = SHIELD_RIGS.some((r) => r.id === parsed.selectedRig) ? parsed.selectedRig : "standard";
        const validMode = ["endless", "daily", "bossrush"].includes(parsed.selectedMode) ? parsed.selectedMode : "endless";
        const unlocked = Array.isArray(parsed.unlockedSkins) ? Array.from(new Set(["cryo", ...parsed.unlockedSkins])) : ["cryo"];
        const validSkin = unlocked.includes(parsed.selectedSkin) ? parsed.selectedSkin : "cryo";

        return {
          ...def,
          ...parsed,
          version: BRAND.version,
          selectedRig: validRig,
          selectedMode: validMode,
          selectedSkin: validSkin,
          unlockedSkins: unlocked,
          selectedModule: Array.isArray(parsed.unlockedModules) && parsed.unlockedModules.includes(parsed.selectedModule) ? parsed.selectedModule : "empNova",
          unlockedModules: Array.isArray(parsed.unlockedModules) ? Array.from(new Set(["empNova", ...parsed.unlockedModules])) : ["empNova"],
          selectedFx: Array.isArray(parsed.unlockedFx) && parsed.unlockedFx.includes(parsed.selectedFx) ? parsed.selectedFx : "solarClassic",
          unlockedFx: Array.isArray(parsed.unlockedFx) ? Array.from(new Set(["solarClassic", ...parsed.unlockedFx])) : ["solarClassic"],
          callsign: typeof parsed.callsign === "string" ? parsed.callsign.slice(0, 20) : "",
          architectUnlocked: !!parsed.architectUnlocked,
          architectBlessed: !!parsed.architectBlessed,
          glassCannon: !!parsed.glassCannon,
          hallOfFame: Array.isArray(parsed.hallOfFame) ? parsed.hallOfFame.slice(0, 5) : [],
          unlockedMedals: Array.isArray(parsed.unlockedMedals) ? Array.from(new Set(parsed.unlockedMedals)) : [],
          onboardingDone: typeof parsed.onboardingDone === "boolean" ? parsed.onboardingDone : false,
          overclocks: { ...(parsed.overclocks || {}) },
          upgrades: { ...def.upgrades, ...(parsed.upgrades || {}) },
          stats: {
            ...def.stats,
            ...(parsed.stats || {}),
            recentRuns: Array.isArray(parsed.stats?.recentRuns) ? parsed.stats.recentRuns.slice(0, 15) : []
          },
          settings: { ...def.settings, ...(parsed.settings || {}) },
          contracts: parsed.contracts && Array.isArray(parsed.contracts.items) ? parsed.contracts : def.contracts
        };
      } catch (_) {
        return def;
      }
    }

    save() {
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
      } catch (_) {}
    }

    ensureDailyContracts() {
      const today = getTodayKey();
      if (!this.data.contracts || this.data.contracts.dateKey !== today) {
        this.data.contracts = generateDailyContracts(today);
        this.save();
        return true;
      }
      return false;
    }

    getUpgradeCost(upg) {
      const lvl = this.data.upgrades[upg.id] || 0;
      return Math.round(upg.baseCost * Math.pow(upg.costScale, lvl));
    }

    resetAll() {
      this.data = createDefaultSave();
      this.save();
    }
  }

  /* ------------------------------------------------------------------------
     4. PROCEDURAL WEB AUDIO ENGINE (WITH MUTE & AUDIO-REACTIVE PULSE)
     ------------------------------------------------------------------------ */
  class AudioEngine {
    constructor(settings) {
      this.settings = settings;
      this.ctx = null;
      this.masterGain = null;
      this.sfxGain = null;
      this.musicGain = null;
      this.analyser = null;
      this.freqData = null;
      this.unlocked = false;
      this.musicTimer = null;
      this.step = 0;
      this.mode = "TITLE"; // TITLE, COMBAT, BOSS, OVERDRIVE, PAUSED
      this.beatImpulse = 0; // Triggers audio-reactive arena rings on every bass/kick!
      this.comboIntensity = 1.0;
      this.zoneIntensity = 1;
    }

    setIntensity(combo, zoneId) {
      this.comboIntensity = combo || 1.0;
      this.zoneIntensity = zoneId || 1;
    }

    unlock() {
      if (this.unlocked) {
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;

      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.78;
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

      this.sfxGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.applyVolumes();
      this.unlocked = true;
      this.startSequencer();
    }

    applyVolumes() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const effectiveMaster = this.settings.muted ? 0 : this.settings.masterVol;
      this.masterGain.gain.setTargetAtTime(effectiveMaster, now, 0.018);
      this.sfxGain.gain.setTargetAtTime(this.settings.sfxVol, now, 0.02);
      this.musicGain.gain.setTargetAtTime(this.settings.musicVol * 0.42, now, 0.04);
    }

    setMode(mode) {
      this.mode = mode;
    }

    getBassEnergy() {
      let energy = this.beatImpulse;
      if (this.analyser && this.freqData && !this.settings.muted) {
        this.analyser.getByteFrequencyData(this.freqData);
        let sum = 0;
        for (let i = 0; i < 8; i++) sum += this.freqData[i] || 0;
        energy = Math.max(energy, (sum / (8 * 255)) * 1.15);
      }
      return clamp(energy, 0, 1);
    }

    startSequencer() {
      if (this.musicTimer) return;
      const bassTitle = [73.42, 73.42, 73.42, 87.31, 65.41, 65.41, 69.3, 65.41];
      const arpCombat = [293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 329.63, 293.66,
                         293.66, 349.23, 440.0, 587.33, 523.25, 440.0, 392.0, 349.23];
      const arpBoss   = [293.66, 311.13, 440.0, 466.16, 440.0, 311.13, 293.66, 220.0,
                         293.66, 349.23, 466.16, 587.33, 466.16, 440.0, 311.13, 293.66];

      this.musicTimer = setInterval(() => {
        const s = this.step % 16;
        this.step++;

        const isCombat = this.mode === "COMBAT" || this.mode === "BOSS" || this.mode === "OVERDRIVE";
        const isBoss = this.mode === "BOSS";
        const isOverdrive = this.mode === "OVERDRIVE";
        const isPaused = this.mode === "PAUSED";

        // Beat impulse drives subtle arena pulse on kick hits
        if (!isPaused && s % 4 === 0) {
          this.beatImpulse = isCombat ? (isBoss || isOverdrive ? 1.0 : 0.78) : 0.35;
        }

        if (!this.ctx || this.ctx.state !== "running") return;
        if (this.settings.muted || this.settings.masterVol <= 0.001 || this.settings.musicVol <= 0.001) return;

        const now = this.ctx.currentTime;
        if (s % 2 === 0 && !isPaused) {
          const bassFreq = bassTitle[Math.floor(s / 2) % bassTitle.length] * (isBoss && s % 4 === 2 ? 1.06 : 1);
          this._playSynthNote(bassFreq, "sawtooth", isCombat ? 0.14 : 0.09, 0.18, isOverdrive ? 620 : isBoss ? 420 : 280, now);
        }

        if (!isPaused && (isCombat || s % 2 === 0)) {
          const seq = isBoss ? arpBoss : arpCombat;
          const mult = isOverdrive ? 1.5 : isCombat ? 1 : 0.5;
          const note = seq[s % seq.length] * mult;
          this._playSynthNote(note, "triangle", isCombat ? 0.08 : 0.055, 0.11, isOverdrive ? 2600 : isBoss ? 1800 : 1200, now);
        }

        if (isCombat && s % 4 === 0) this._playKick(now, isBoss ? 0.34 : 0.24);
        if (isCombat && (s % 2 === 1 || this.zoneIntensity >= 4)) {
          this._playHat(now, isBoss || isOverdrive ? 0.09 : this.zoneIntensity >= 4 ? 0.065 : 0.052);
        }

        // v4.0 Dynamic Layer 1: Zone 03+ Syncopated Tactical Snare
        if (isCombat && this.zoneIntensity >= 3 && (s === 4 || s === 12)) {
          this._playSnare(now, isBoss || isOverdrive ? 0.14 : 0.10);
        }

        // v4.0 Dynamic Layer 2: Combo x3.0+ / Overdrive Detuned Lead Synth Melody
        if (isCombat && (this.comboIntensity >= 3.0 || isOverdrive)) {
          const leadSeq = [587.33, 0, 698.46, 0, 880.0, 0, 783.99, 698.46, 587.33, 0, 880.0, 0, 1046.5, 0, 880.0, 783.99];
          const lf = leadSeq[s];
          if (lf > 0) {
            const leadGain = isOverdrive ? 0.075 : clamp((this.comboIntensity - 2.5) * 0.02, 0.03, 0.068);
            this._playLeadNote(lf, leadGain, 0.16, now);
          }
        }
      }, 126);
    }

    _playLeadNote(freq, vol, dur, time) {
      [-4, 4].forEach((detuneCents) => {
        const osc = this.ctx.createOscillator();
        const flt = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime(detuneCents, time);
        flt.type = "lowpass";
        flt.frequency.setValueAtTime(2800, time);
        flt.frequency.exponentialRampToValueAtTime(950, time + dur);
        g.gain.setValueAtTime(0.0001, time);
        g.gain.linearRampToValueAtTime(vol * 0.55, time + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
        osc.connect(flt);
        flt.connect(g);
        g.connect(this.musicGain);
        osc.start(time);
        osc.stop(time + dur + 0.02);
      });
    }

    _playSnare(time, vol) {
      const bufSize = Math.floor(this.ctx.sampleRate * 0.09);
      const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(2100, time);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(vol, time);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.09);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.musicGain);
      src.start(time);
    }

    playZoneDrop() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      // Dramatic glitch-break sub drop into high intensity zones
      const sub = this.ctx.createOscillator();
      const sg = this.ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(160, now);
      sub.frequency.exponentialRampToValueAtTime(32, now + 0.55);
      sg.gain.setValueAtTime(0.32, now);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.60);
      sub.connect(sg);
      sg.connect(this.sfxGain);
      sub.start(now);
      sub.stop(now + 0.62);
      this.playZoneShift();
    }

    _playSynthNote(freq, type, gainPeak, duration, filterHz, time) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(filterHz, time);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(gainPeak, time + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + duration + 0.02);
    }

    _playKick(time, vol) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(125, time);
      osc.frequency.exponentialRampToValueAtTime(36, time + 0.11);
      gain.gain.setValueAtTime(vol, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + 0.15);
    }

    _playHat(time, vol) {
      const bufSize = Math.floor(this.ctx.sampleRate * 0.03);
      const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(7500, time);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.03);
      src.connect(hp);
      hp.connect(gain);
      gain.connect(this.musicGain);
      src.start(time);
    }

    _sfxReady() {
      return !this.settings.muted && this.ctx && this.ctx.state === "running" && this.settings.masterVol > 0.001 && this.settings.sfxVol > 0.001;
    }

    playHover() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1280, now);
      osc.frequency.exponentialRampToValueAtTime(1820, now + 0.026);
      g.gain.setValueAtTime(0.05, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.035);
    }

    playClick() {
      this.unlock();
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(720, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.045);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.06);
    }

    playDeflectSwing() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.075);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.09);
    }

    playPassiveBlock() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(115, now + 0.07);
      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(900, now);
      g.gain.setValueAtTime(0.13, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.09);
    }

    playPerfectDeflect(combo = 1) {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const pitchMult = Math.min(1.75, 1 + (combo - 1) * 0.07);
      [587.33, 880, 1174.66].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(f * pitchMult, now);
        osc.frequency.exponentialRampToValueAtTime(f * pitchMult * 1.15, now + 0.16);
        g.gain.setValueAtTime(0.16 / (idx + 1), now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.26);
      });
      const sub = this.ctx.createOscillator();
      const sg = this.ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(190, now);
      sub.frequency.exponentialRampToValueAtTime(48, now + 0.12);
      sg.gain.setValueAtTime(0.24, now);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      sub.connect(sg);
      sg.connect(this.sfxGain);
      sub.start(now);
      sub.stop(now + 0.14);
    }

    playPhaseBlink() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(1450, now);
      osc.frequency.setValueAtTime(620, now + 0.03);
      osc.frequency.exponentialRampToValueAtTime(1920, now + 0.085);
      const hp = this.ctx.createBiquadFilter();
      hp.type = "bandpass";
      hp.frequency.setValueAtTime(1300, now);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
      osc.connect(hp);
      hp.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.10);
    }

    playRadioChirp() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      [1480, 1980].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.045);
        g.gain.setValueAtTime(0.075, now + idx * 0.045);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.055);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.065);
      });
    }

    playZoneShift() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      [293.66, 440, 659.25].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + i * 0.04);
        osc.frequency.exponentialRampToValueAtTime(f * 1.5, now + i * 0.04 + 0.34);
        g.gain.setValueAtTime(0.09, now + i * 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 0.38);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(now + i * 0.04);
        osc.stop(now + i * 0.04 + 0.4);
      });
    }

    playPrismRally(rallyCount = 1) {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const base = 780 + rallyCount * 160;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 1.45, now + 0.14);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    playOverdriveIgnite() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now + i * 0.035);
        const lp = this.ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(2400, now + i * 0.035);
        g.gain.setValueAtTime(0.08, now + i * 0.035);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.035 + 0.35);
        osc.connect(lp);
        lp.connect(g);
        g.connect(this.sfxGain);
        osc.start(now + i * 0.035);
        osc.stop(now + i * 0.035 + 0.38);
      });
    }

    playTeslaZap() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(1600, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.08);
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.1);
    }

    playRicochetKill() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.11);
      g.gain.setValueAtTime(0.13, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.13);
    }

    playSniperCharge() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(1460, now + 0.35);
      g.gain.setValueAtTime(0.045, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.38);
    }

    playSniperFire() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(1320, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.14);
      g.gain.setValueAtTime(0.16, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.16);
    }

    playEmpNova() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const sub = this.ctx.createOscillator();
      const sg = this.ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(210, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + 0.55);
      sg.gain.setValueAtTime(0.36, now);
      sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
      sub.connect(sg);
      sg.connect(this.sfxGain);
      sub.start(now);
      sub.stop(now + 0.65);

      [293.66, 440, 587.33, 880].forEach((f) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, now);
        o.frequency.exponentialRampToValueAtTime(f * 1.45, now + 0.45);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
        o.connect(g);
        g.connect(this.sfxGain);
        o.start(now);
        o.stop(now + 0.52);
      });
    }

    playCoreHit() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.24);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.28);
    }

    playBossAlert() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      [0, 0.28].forEach((offset) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(110, now + offset);
        osc.frequency.linearRampToValueAtTime(92, now + offset + 0.22);
        const lp = this.ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(460, now + offset);
        g.gain.setValueAtTime(0.22, now + offset);
        g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.24);
        osc.connect(lp);
        lp.connect(g);
        g.connect(this.sfxGain);
        osc.start(now + offset);
        osc.stop(now + offset + 0.26);
      });
    }

    playChime() {
      this.unlock();
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now + i * 0.055);
        g.gain.setValueAtTime(0.13, now + i * 0.055);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.26);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.28);
      });
    }

    playGameOver() {
      if (!this._sfxReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.72);
      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(850, now);
      lp.frequency.exponentialRampToValueAtTime(110, now + 0.72);
      g.gain.setValueAtTime(0.25, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.78);
    }
  }

  /* ------------------------------------------------------------------------
     5. GAME ENGINE & AUDIO-REACTIVE CANVAS RENDERER
     ------------------------------------------------------------------------ */
  class TacticalGame {
    constructor(canvas, saveMgr, audio, ui) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.save = saveMgr;
      this.audio = audio;
      this.ui = ui;

      this.width = window.innerWidth;
      this.height = window.innerHeight;
      const isCoarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      this.dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 2);

      this.state = "TITLE"; // TITLE, PLAYING, PAUSED, DRAFT, GAMEOVER
      this.hoveredUpgrade = null;
      this.previewSkinId = null;
      this.rng = Math.random;

      this.cam = {
        x: this.width * 0.64,
        y: this.height * 0.5,
        zoom: 1.12,
        targetX: this.width * 0.64,
        targetY: this.height * 0.5,
        targetZoom: 1.12,
        shake: 0
      };

      this.mouse = { x: this.width * 0.76, y: this.height * 0.45 };
      this.touchAimActive = false;

      this.coreRadius = 34;
      this.shieldRadius = 86;
      this.shieldAngle = 0;
      this.deflectActiveTimer = 0;
      this.deflectCooldown = 0;
      this.shieldImpactFlash = 0;
      this.upgradePulse = 0;
      this.coreHitFlash = 0;
      this.coreInvulnTimer = 0;
      this.beamDamageTick = 0;
      this.beamCounterCd = 0;

      // Dynamic 4-Zone Threat Spectrum & Audio-Reactive Pulse
      this.zoneRgb = [...ZONES[0].rgb];
      this.audioPulse = 0;

      this.clock = 0;
      this.hitstopTimer = 0;
      this.lastTime = performance.now();
      this.fpsAcc = 0;
      this.fpsFrames = 0;
      this.fpsValue = 60;

      this.enemies = [];
      this.projectiles = [];
      this.ricochets = [];
      this.particles = [];
      this.shockwaves = [];
      this.lightningBolts = [];
      this.blinkTrails = [];
      this.floatingTexts = [];
      this.ambientDust = [];
      this.boss = null;
      this.pendingDraftChoices = [];
      this.calibration = { active: false, step: 0, respawnTimer: 0 };
      this.practice = { active: false, target: "dart", respawnTimer: 0 };
      this.hexWaves = [];
      this.streakRays = [];
      this.architectShowcaseTimer = 0;
      this.titleIdleTimer = 0;
      this.parallax = { x: 0, y: 0 };
      this.rival = null; // { name, score, rank, beaten }

      this.run = this._freshRun();
      this.contractBaseline = [];

      this._initAmbientDust();
      this.resize();
    }

    getRig() {
      return SHIELD_RIGS.find((r) => r.id === this.save.data.selectedRig) || SHIELD_RIGS[0];
    }

    getSkin() {
      const id = this.previewSkinId || this.save.data.selectedSkin || "cryo";
      const base = COSMETIC_SKINS.find((s) => s.id === id) || COSMETIC_SKINS[0];
      if (base.prismatic) {
        const hue = (this.clock * 75) % 360;
        const primary = `hsl(${hue.toFixed(0)}, 96%, 62%)`;
        const secondary = `hsl(${((hue + 60) % 360).toFixed(0)}, 100%, 72%)`;
        return { ...base, primary, secondary };
      }
      return base;
    }

    getCoreModule() {
      return CORE_MODULES.find((m) => m.id === (this.save.data.selectedModule || "empNova")) || CORE_MODULES[0];
    }

    getDeflectFx() {
      return DEFLECT_FX.find((f) => f.id === (this.save.data.selectedFx || "solarClassic")) || DEFLECT_FX[0];
    }

    hasOverclock(id) {
      return !!(this.save.data.overclocks && this.save.data.overclocks[id]);
    }

    isArchitectCallsign() {
      const cs = (this.save.data.callsign || "").trim().toUpperCase();
      return cs === "AKSHIT" || cs === "AKSHIT AKKAPATRUNI" || cs === "AARYAN" || cs === "AARYAN KUMAR SINGH";
    }

    getCurrentZone() {
      if (this.state !== "PLAYING") return ZONES[0];
      const idx = clamp(Math.floor(this.run.time / 40), 0, ZONES.length - 1);
      return ZONES[idx];
    }

    hasAugment(id) {
      return this.run.augments.includes(id);
    }

    augmentCount(id) {
      return this.run.augments.filter((a) => a === id).length;
    }

    _freshRun() {
      const glassCannon = !!this.save.data.glassCannon;
      const maxHp = glassCannon ? 1 : this.getStat("coreLattice");
      const mode = this.save.data.selectedMode || "endless";
      return {
        mode,
        glassCannon,
        rigId: this.save.data.selectedRig || "standard",
        seedTag: mode === "daily" ? getTodaySeedTag() : "",
        hp: maxHp,
        maxHp,
        spawnCounter: 0,
        nextArchitectSpawn: 14,
        transFlags: {},
        rivalBeaten: false,
        score: 0,
        combo: 1.0,
        maxCombo: 1.0,
        comboTimer: 0,
        perfectStreak: 0,
        overdriveTimer: 0,
        overdrives: 0,
        cryoSlowTimer: 0,
        time: 0,
        tier: 1,
        zoneId: 1,
        peakZone: 1,
        novaCharge: this.hasOverclock("novaCapacitor") ? 55 : 22,
        chronoFreezeTimer: 0,
        fortressDomeTimer: 0,
        killStreak: 0,
        emergencyPatchUsed: false,
        shards: 0,
        deflects: 0,
        vampCounter: 0,
        blocks: 0,
        kills: 0,
        snipersKilled: 0,
        blinkersKilled: 0,
        novasUsed: 0,
        bossesDefeated: 0,
        bossesEngaged: 0,
        bossTookDamage: false,
        bossWaveCursor: 0,
        nextBossTime: mode === "bossrush" ? 2.5 : 60,
        earlyDraftDone: mode === "bossrush",
        spawnTimer: mode === "bossrush" ? 3.5 : 1.05,
        lastSpawnAngle: 0,
        pacingAct: 1,
        ambientDemoTimer: 1.4,
        augments: [],
        droneAngle: 0,
        activeEvent: null,
        nextEventTime: 25
      };
    }

    getStat(upgradeId) {
      const def = UPGRADES.find((u) => u.id === upgradeId);
      const lvl = this.save.data.upgrades[upgradeId] || 0;
      return def ? def.compute(lvl) : 0;
    }

    getShieldHalfArcRad() {
      const rig = this.getRig();
      return ((this.getStat("arcSpan") * rig.arcMult * Math.PI) / 180) * 0.5;
    }

    getDeflectWindowSec() {
      const mult = this.hasAugment("solarEdge") ? 1 + 0.35 * this.augmentCount("solarEdge") : 1;
      const calMult = this.calibration.active && this.calibration.step === 2 ? 1.45 : 1;
      return (this.getStat("deflectWindow") / 1000) * mult * calMult;
    }

    getNovaRate() {
      let rate = this.getStat("novaCapacitor") / 100;
      if (this.hasOverclock("novaCapacitor")) rate *= 1.15;
      if (this.hasAugment("cryoOverload")) rate *= 1 + 0.4 * this.augmentCount("cryoOverload");
      if (this.run.activeEvent && this.run.activeEvent.id === "solarSurge") rate *= 2.2;
      return rate;
    }

    getRicochetMult() {
      return this.getStat("ricochetPower") * this.getRig().ricoDmgMult;
    }

    getShardMult() {
      const gcMult = this.run && this.run.glassCannon ? 3 : 1;
      return (this.getStat("shardHarvester") / 100) * (this.run.overdriveTimer > 0 ? 2 : 1) * gcMult;
    }

    seededRand(min, max) {
      return min + this.rng() * (max - min);
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      const isCoarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      this.dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 2);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.updateCameraTargets();
    }

    updateCameraTargets() {
      const minDim = Math.min(this.width, this.height);
      const mobileFitZoom = minDim < 580 ? clamp(minDim / 590, 0.58, 0.96) : 1.0;
      if (this.state !== "TITLE") {
        this.cam.targetX = this.width * 0.5;
        this.cam.targetY = this.height * 0.5;
        this.cam.targetZoom = mobileFitZoom;
      } else {
        const isArmory = document.body.classList.contains("modal-open-armory");
        this.cam.targetX = this.width < 820 ? this.width * 0.5 : this.width * (isArmory ? 0.70 : 0.64);
        this.cam.targetY = this.height * 0.5;
        this.cam.targetZoom = this.width < 640 ? mobileFitZoom * 0.95 : (isArmory ? 1.24 : 1.12);
      }
    }

    _initAmbientDust() {
      this.ambientDust = [];
      for (let i = 0; i < 68; i++) {
        this.ambientDust.push({
          angle: rand(0, Math.PI * 2),
          radius: rand(120, 620),
          speed: rand(0.02, 0.08) * (Math.random() < 0.5 ? 1 : -1),
          size: rand(0.8, 2.2),
          alpha: rand(0.12, 0.42),
          gold: Math.random() < 0.16
        });
      }
    }

    triggerUpgradePulse() {
      const skin = this.getSkin();
      this.upgradePulse = 1.0;
      this.spawnShockwave(0, 0, skin.primary, 185, 3);
      this.spawnParticles(0, 0, skin.primary, 20, 220);
      this.spawnParticles(0, 0, COLORS.gold, 14, 160);
    }

    startRun(instant = false) {
      this.audio.unlock();
      this.audio.setMode("COMBAT");
      this.state = "PLAYING";
      this.previewSkinId = null;
      this.hitstopTimer = 0;
      this.deflectActiveTimer = 0;
      this.deflectCooldown = 0;
      this.shieldImpactFlash = 0;
      this.coreHitFlash = 0;
      this.coreInvulnTimer = 0;
      this.beamDamageTick = 0;
      this.beamCounterCd = 0;
      this.zoneRgb = [...ZONES[0].rgb];
      this.enemies = [];
      this.projectiles = [];
      this.ricochets = [];
      this.particles = [];
      this.shockwaves = [];
      this.lightningBolts = [];
      this.blinkTrails = [];
      this.floatingTexts = [];
      this.boss = null;
      this.pendingDraftChoices = [];

      const mode = this.save.data.selectedMode || "endless";
      this.rng = mode === "daily" ? createMulberry32(hashString("DAILY_RUN_" + getTodayKey())) : Math.random;

      this.run = this._freshRun();
      document.body.classList.remove("overdrive-active");

      this.save.ensureDailyContracts();
      this.contractBaseline = this.save.data.contracts.items.map((c) => c.progress);

      this.updateCameraTargets();
      if (instant) {
        this.cam.x = this.cam.targetX;
        this.cam.y = this.cam.targetY;
        this.cam.zoom = this.cam.targetZoom;
      }
      this.spawnShockwave(0, 0, this.getSkin().primary, 260, 2.5);
      this.ui.enterCombatUI(this.run);

      this.audio.setIntensity(1.0, 1);

      // v4.0 First-Time 10-Second Live Calibration Onboarding
      if (!this.save.data.onboardingDone) {
        this.startCalibration();
      } else {
        this.calibration = { active: false, step: 0, respawnTimer: 0 };
        this.ui.hideCalibration();
        const banner = mode === "bossrush"
          ? "BOSS RUSH // PURGE ALL 3 NAMED BOSSES"
          : mode === "daily"
          ? `DAILY SEED ${this.run.seedTag} // SYNCED WAVE MATRIX`
          : `ZONE 01 // ${this.getRig().name} ONLINE`;
        this.ui.showCallout(banner, mode === "bossrush" ? "crimson" : mode === "daily" ? "gold" : "cyan");
      }
    }

    /* --- v4.0 Interactive 10-Second Live Calibration --- */
    startCalibration() {
      this.calibration = { active: true, step: 1, respawnTimer: 0 };
      this.enemies = [];
      this.projectiles = [];
      this.run.hp = this.run.maxHp;
      this.run.novaCharge = 0;
      this._spawnCalibrationWave(1);
      this.ui.updateCalibrationUI(1);
    }

    _spawnCalibrationWave(step) {
      this.enemies = [];
      this.projectiles = [];
      const spawnR = 290;
      if (step === 1) {
        this.enemies.push({
          type: "dart",
          angle: 0,
          x: spawnR,
          y: 0,
          speed: 108,
          radius: 12,
          hp: 1,
          telegraph: 0.35,
          curveDir: 0,
          trail: [],
          isCal: true
        });
      } else if (step === 2) {
        this.projectiles.push({
          kind: "bossOrb",
          x: 0,
          y: -spawnR,
          vx: 0,
          vy: 120,
          radius: 10,
          damage: 0,
          color: COLORS.gold,
          life: 6.0,
          isCal: true
        });
      } else if (step === 3) {
        this.run.novaCharge = 100;
        [-0.7, 0.7, Math.PI].forEach((a) => {
          this.enemies.push({
            type: "dart",
            angle: a,
            x: Math.cos(a) * 265,
            y: Math.sin(a) * 265,
            speed: 55,
            radius: 11,
            hp: 1,
            telegraph: 0.25,
            curveDir: 0,
            trail: [],
            isCal: true
          });
        });
      }
    }

    advanceCalibrationStep() {
      if (!this.calibration.active) return;
      this.audio.playChime();
      if (this.calibration.step === 1) {
        this.calibration.step = 2;
        this._spawnCalibrationWave(2);
        this.ui.updateCalibrationUI(2);
      } else if (this.calibration.step === 2) {
        this.calibration.step = 3;
        this._spawnCalibrationWave(3);
        this.ui.updateCalibrationUI(3);
      } else {
        this.finishCalibration(false);
      }
    }

    finishCalibration(skipped = false) {
      this.calibration = { active: false, step: 0, respawnTimer: 0 };
      this.save.data.onboardingDone = true;
      this.save.save();
      this.ui.hideCalibration();
      this.enemies = [];
      this.projectiles = [];
      this.run.hp = this.run.maxHp;
      this.run.time = 0;
      this.run.novaCharge = 25;
      this.run.spawnTimer = 0.8;
      if (!skipped) {
        this.addScore(250, "CALIBRATED +250", 0, -52, COLORS.gold);
        this.ui.showCallout("CALIBRATION COMPLETE // LIVE COMBAT ENGAGED", "gold");
      } else {
        this.ui.showCallout("LIVE COMBAT ENGAGED // HOLD CENTER", "cyan");
      }
    }

    /* --- v4.0 Achievement Medals / Milestones --- */
    unlockMedal(id) {
      if (this.calibration.active) return;
      if (!Array.isArray(this.save.data.unlockedMedals)) this.save.data.unlockedMedals = [];
      if (this.save.data.unlockedMedals.includes(id)) return;
      const def = MEDALS.find((m) => m.id === id);
      if (!def) return;
      this.save.data.unlockedMedals.push(id);
      this.save.data.shards += def.reward;
      this.save.data.stats.totalShardsEarned += def.reward;
      this.save.save();
      this.audio.playChime();
      this.ui.showToast(`MEDAL UNLOCKED: ${def.name} (+${def.reward} ◈)`, "gold");
    }

    togglePause() {
      if (this.state === "PLAYING") {
        this.state = "PAUSED";
        this.audio.setMode("PAUSED");
        this.audio.playClick();
        this.ui.showPauseModal(this.run);
      } else if (this.state === "PAUSED") {
        this.state = "PLAYING";
        this._syncMusicMode();
        this.audio.playClick();
        this.ui.hidePauseModal();
      }
    }

    abortToTitle() {
      this.state = "TITLE";
      this.boss = null;
      this.enemies = [];
      this.projectiles = [];
      this.ricochets = [];
      this.lightningBolts = [];
      this.blinkTrails = [];
      this.hexWaves = [];
      this.streakRays = [];
      this.run.activeEvent = null;
      this.run.overdriveTimer = 0;
      this.run.chronoFreezeTimer = 0;
      this.run.fortressDomeTimer = 0;
      this.practice = { active: false, target: "dart", respawnTimer: 0 };
      document.body.classList.remove("overdrive-active");
      this.calibration = { active: false, step: 0, respawnTimer: 0 };
      this.ui.hideCalibration();
      this.ui.hidePracticeBar();
      this.titleIdleTimer = 0;
      this.ui.hideTransmission();
      this.audio.setMode("TITLE");
      this.audio.setIntensity(1.0, 1);
      this.updateCameraTargets();
      this.ui.enterTitleUI();
    }

    /* --- v5.0 Training Sandbox / Practice Range --- */
    startPractice(target = "dart") {
      this.audio.unlock();
      this.audio.setMode("COMBAT");
      this.audio.setIntensity(1.0, 1);
      this.state = "PLAYING";
      this.previewSkinId = null;
      this.calibration = { active: false, step: 0, respawnTimer: 0 };
      this.practice = { active: true, target, respawnTimer: 0.35 };
      this.enemies = [];
      this.projectiles = [];
      this.ricochets = [];
      this.particles = [];
      this.shockwaves = [];
      this.lightningBolts = [];
      this.blinkTrails = [];
      this.hexWaves = [];
      this.streakRays = [];
      this.floatingTexts = [];
      this.boss = null;
      this.run = this._freshRun();
      this.run.mode = "practice";
      this.run.novaCharge = 100;
      this.updateCameraTargets();
      this.ui.enterCombatUI(this.run);
      this.ui.hideCalibration();
      this.ui.showPracticeBar(target);
      this.ui.showCallout(`PRACTICE RANGE // TARGET: ${target.toUpperCase()}`, "gold");
      this._spawnPracticeTarget(target);
    }

    setPracticeTarget(target) {
      if (!this.practice.active) return;
      this.practice.target = target;
      this.practice.respawnTimer = 0;
      this.enemies = [];
      this.projectiles = [];
      this.boss = null;
      this.ui.updateBossHUD(null);
      this.ui.showPracticeBar(target);
      this._spawnPracticeTarget(target);
    }

    _spawnPracticeTarget(target) {
      const r = this.getArenaSpawnRadius() * 0.86;
      const angle = rand(0, Math.PI * 2);
      if (target === "prismWarden") {
        const baseR = clamp(Math.min(this.width, this.height) * 0.34, 210, 275);
        this.boss = {
          kind: "prismWarden",
          name: "PRACTICE // THE PRISM WARDEN",
          radius: baseR,
          targetRadius: baseR,
          spawnRadius: baseR,
          enterProgress: 1,
          angle,
          orbitSpeed: 0.45,
          hp: 999,
          maxHp: 999,
          fireTimer: 0.9,
          flash: 0,
          mirrorFlash: 0,
          cycle: 0
        };
        this.ui.updateBossHUD(this.boss);
      } else if (target === "sniper") {
        const orbitR = clamp(Math.min(this.width, this.height) * 0.37, 225, 300);
        this.enemies.push({
          type: "sniper", angle,
          x: Math.cos(angle) * orbitR, y: Math.sin(angle) * orbitR,
          targetR: orbitR, radius: 15, hp: 2, state: "LOCKING",
          lockTimer: 0, lockDuration: 1.55, orbitSpeed: 0.22, chargedAudio: false
        });
      } else if (target === "splitter") {
        this.enemies.push({
          type: "splitter", angle,
          x: Math.cos(angle) * r, y: Math.sin(angle) * r,
          speed: 98, radius: 17, hp: 1, damage: 0, telegraph: 0.55, spin: 0
        });
      } else if (target === "blinker") {
        this.enemies.push({
          type: "blinker", angle,
          x: Math.cos(angle) * r, y: Math.sin(angle) * r,
          speed: 132, lungeSpeed: 205, blinkTriggerR: 205,
          blinkOffset: rand(0.9, 1.25) * (Math.random() < 0.5 ? 1 : -1),
          radius: 13, hp: 1, damage: 0, state: "APPROACH", timer: 0, telegraph: 0.45, trail: []
        });
      } else {
        this.enemies.push({
          type: "dart", angle,
          x: Math.cos(angle) * r, y: Math.sin(angle) * r,
          speed: 130, radius: 11, hp: 1, damage: 0, telegraph: 0.65, maxTelegraph: 0.65, curveDir: 0, trail: []
        });
      }
    }

    /* --- v5.0 Secret Architects Easter Egg (Akshit Akkapatruni & Aaryan Kumar Singh) --- */
    triggerArchitectEasterEgg(sourceLabel = "ARCHITECTS OVERRIDE") {
      this.audio.unlock();
      this.audio.playOverdriveIgnite();
      this.architectShowcaseTimer = 7.5;
      this.spawnShockwave(0, 0, COLORS.gold, 340, 4.5);
      this.spawnShockwave(0, 0, COLORS.cyan, 240, 3);
      this.spawnParticles(0, 0, COLORS.gold, 38, 280);
      this.spawnParticles(0, 0, COLORS.cyan, 32, 240);

      let msg = `${sourceLabel} // AKSHIT AKKAPATRUNI × AARYAN KUMAR SINGH`;
      if (!this.save.data.unlockedSkins.includes("architectPrism")) {
        this.save.data.unlockedSkins.push("architectPrism");
        this.save.data.selectedSkin = "architectPrism";
        this.save.data.architectUnlocked = true;
      }
      if (!this.save.data.architectBlessed) {
        this.save.data.architectBlessed = true;
        this.save.data.shards += 250;
        this.save.data.stats.totalShardsEarned += 250;
        msg = "ARCHITECT'S BLESSING // +250 ◈ & ARCHITECT PRISM SKIN UNLOCKED!";
      }
      this.save.save();
      this.ui.refreshAllMenus();
      this.ui.showToast(msg, "gold");
    }

    /* --- v6.0 Live Mission-Control Transmissions (Public Easter Egg) --- */
    triggerTransmission(sender, code, quote, tone = "cyan") {
      if (this.calibration.active) return;
      this.audio.playRadioChirp();
      this.ui.showTransmission(sender, code, quote, tone);
    }

    _syncMusicMode() {
      if (this.state !== "PLAYING") return;
      if (this.run.overdriveTimer > 0) this.audio.setMode("OVERDRIVE");
      else if (this.boss) this.audio.setMode("BOSS");
      else this.audio.setMode("COMBAT");
    }

    /* --- Mid-Run Roguelite Draft --- */
    openDraft() {
      const pool = [...DRAFT_AUGMENTS];
      const picks = [];
      for (let i = 0; i < 3 && pool.length > 0; i++) {
        const idx = Math.floor(this.rng() * pool.length);
        picks.push(pool.splice(idx, 1)[0]);
      }
      this.pendingDraftChoices = picks;
      this.state = "DRAFT";
      this.audio.setMode("PAUSED");
      this.audio.playChime();
      this.ui.showDraftModal(picks);
    }

    selectDraftIndex(idx) {
      if (this.state !== "DRAFT") return;
      const picked = this.pendingDraftChoices[idx];
      if (!picked) return;

      this.run.augments.push(picked.id);
      this.pendingDraftChoices = [];
      this.state = "PLAYING";
      this.ui.closeModal();
      this.ui.renderHudAugments(this.run.augments);
      this.audio.playOverdriveIgnite();
      this.triggerUpgradePulse();
      this.ui.showCallout(`AUGMENT INTEGRATED // ${picked.name}`, "gold");
      this._syncMusicMode();
    }

    /* --- Player Actions --- */
    triggerDeflect() {
      this.audio.unlock();
      if (this.state === "TITLE") {
        if (this.deflectCooldown <= 0) {
          this.deflectActiveTimer = this.getDeflectWindowSec();
          this.deflectCooldown = 0.36;
          this.audio.playDeflectSwing();
          const px = Math.cos(this.shieldAngle) * this.shieldRadius;
          const py = Math.sin(this.shieldAngle) * this.shieldRadius;
          this.spawnShockwave(px, py, COLORS.gold, 85, 2);
          this.floatingTexts.push({ x: px, y: py - 14, text: "DEFLECT TEST", color: COLORS.gold, life: 0.65, maxLife: 0.65, vy: -24 });
        }
        return;
      }
      if (this.state !== "PLAYING") return;
      if (this.deflectCooldown > 0) return;

      this.deflectActiveTimer = this.getDeflectWindowSec();
      this.deflectCooldown = 0.40;
      this.audio.playDeflectSwing();
    }

    triggerEmpNova() {
      this.audio.unlock();
      if (this.state !== "PLAYING") return;
      if (this.run.novaCharge < 100) return;

      this.run.novaCharge = 0;
      this.run.novasUsed++;
      const mod = this.calibration.active ? CORE_MODULES[0] : this.getCoreModule();
      this.audio.playEmpNova();
      this.addShake(15);
      if (this.save.data.settings.hitstop) this.hitstopTimer = 0.055;
      this.ui.triggerChromaticFlash("gold");

      if (mod.id === "chronoFreeze") {
        // ACTIVE MODULE 2: CHRONO FREEZE
        this.run.chronoFreezeTimer = 4.2 + (this.save.data.upgrades.novaCapacitor || 0) * 0.35;
        this.spawnShockwave(0, 0, "#7DD3FC", 460, 5);
        this.spawnShockwave(0, 0, COLORS.white, 280, 2.5);
        this.spawnParticles(0, 0, "#7DD3FC", 40, 300);
        this.ui.showCallout("CHRONO FREEZE // TIME SUSPENDED", "cyan");
      } else if (mod.id === "aegisFortress") {
        // ACTIVE MODULE 3: AEGIS FORTRESS (360° GOLDEN DOME)
        this.run.fortressDomeTimer = 4.0 + (this.save.data.upgrades.novaCapacitor || 0) * 0.35;
        this.spawnShockwave(0, 0, COLORS.gold, 280, 5);
        this.spawnParticles(0, 0, COLORS.gold, 36, 260);
        this.ui.showCallout("AEGIS FORTRESS // 360° AUTO-DEFLECT DOME", "gold");
      } else {
        // ACTIVE MODULE 1: EMP PHASE NOVA
        const radius = 345 + (this.save.data.upgrades.novaCapacitor || 0) * 48;
        const novaCol = this.getSkin().primary;
        this.spawnShockwave(0, 0, novaCol, radius, 6);
        this.spawnShockwave(0, 0, COLORS.white, radius * 0.65, 2.5);
        this.spawnParticles(0, 0, novaCol, 42, 340);

        if (this.hasAugment("cryoOverload")) {
          this.run.cryoSlowTimer = 4.5;
          this.ui.showCallout("CRYO OVERLOAD NOVA // FIELD FROZEN", "cyan");
        } else {
          this.ui.showCallout("EMP PHASE NOVA // ARENA PURGED", "cyan");
        }

        let purged = 0;
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
          const p = this.projectiles[i];
          if (Math.hypot(p.x, p.y) <= radius) {
            this.spawnParticles(p.x, p.y, novaCol, 6, 130);
            this.projectiles.splice(i, 1);
            purged++;
          }
        }

        for (let i = this.enemies.length - 1; i >= 0; i--) {
          const e = this.enemies[i];
          if (Math.hypot(e.x, e.y) <= radius) {
            this.destroyEnemy(i, true, "NOVA");
            purged++;
          }
        }

        if (this.boss && !this.practice.active) {
          const bossDmg = 4 + Math.floor((this.save.data.upgrades.novaCapacitor || 0) * 0.8);
          this.damageBoss(bossDmg, 0, -this.boss.radius, true);
        }

        if (purged > 0 && !this.practice.active) this.grantShards(Math.ceil(purged * 0.8));
      }

      if (this.calibration.active && this.calibration.step === 3) {
        this.advanceCalibrationStep();
      }
    }

    addShake(amount) {
      if (!this.save.data.settings.shake) return;
      this.cam.shake = Math.min(24, this.cam.shake + amount);
    }

    grantShards(baseAmount) {
      const gained = Math.max(1, Math.round(baseAmount * this.getShardMult()));
      this.run.shards += gained;
      return gained;
    }

    addScore(basePoints, label = null, x = 0, y = 0, color = COLORS.cyan) {
      const edgeMult = this.hasAugment("solarEdge") ? 1 + 0.25 * this.augmentCount("solarEdge") : 1;
      const odMult = this.run.overdriveTimer > 0 ? 2 : 1;
      const gcMult = this.run.glassCannon ? 3 : 1;
      const pts = Math.round(basePoints * this.run.combo * edgeMult * odMult * gcMult);
      this.run.score += pts;

      // Check Beat-My-Score Rival Target Victory mid-run!
      if (this.rival && !this.run.rivalBeaten && !this.practice.active && this.run.score > this.rival.score) {
        this.run.rivalBeaten = true;
        this.audio.playOverdriveIgnite();
        this.spawnShockwave(0, 0, COLORS.gold, 340, 4.5);
        this.ui.showToast(`★ RIVAL DEFEATED! BEAT ${this.rival.name} (${this.rival.score.toLocaleString()})`, "gold");
        this.triggerTransmission("AKSHIT", "AK-01", `Rival score crushed. You own the center now.`, "gold");
      }
      if (label) {
        this.floatingTexts.push({ x, y, text: label, color, life: 0.78, maxLife: 0.78, vy: -36 });
      }
    }

    bumpCombo(delta) {
      this.run.combo = clamp(+(this.run.combo + delta).toFixed(1), 1.0, 8.0);
      this.run.maxCombo = Math.max(this.run.maxCombo, this.run.combo);
      this.run.comboTimer = this.getStat("fluxSiphon") || 4.8;
      this.ui.bumpComboEl();
    }

    igniteOverdrive() {
      this.run.overdriveTimer = this.getStat("solarCapacitor") || 5.5;
      this.run.overdrives++;
      this.unlockMedal("overdrive1");
      if (this.run.overdrives >= 3) this.unlockMedal("overdrive3");
      this.run.perfectStreak = 0;
      document.body.classList.add("overdrive-active");
      this.audio.playOverdriveIgnite();
      this._syncMusicMode();
      this.addShake(11);
      this.ui.triggerChromaticFlash("gold");
      this.spawnShockwave(0, 0, COLORS.gold, 310, 4.5);
      this.spawnParticles(0, 0, COLORS.gold, 34, 290);
      this.ui.showCallout("SOLAR OVERDRIVE // 2x SCORE & TIME DILATION", "gold");
    }

    triggerSectorEvent() {
      const events = [
        { id: "gravityWell", name: "ANOMALY // GRAVITY WELL SPIRALS", duration: 13 },
        { id: "blackout", name: "ANOMALY // BLACKOUT PROTOCOL", duration: 12 },
        { id: "solarSurge", name: "ANOMALY // SOLAR SURGE (2.2x NOVA)", duration: 13 }
      ];
      const pick = events[Math.floor(this.rng() * events.length)];
      this.run.activeEvent = { id: pick.id, name: pick.name, timer: pick.duration, maxTimer: pick.duration };
      this.audio.playBossAlert();
      this.spawnShockwave(0, 0, COLORS.gold, 280, 2.5);
      this.ui.showCallout(pick.name, "gold");
    }

    /* --- Spawners & Archetypes (Including NEW Phase Blinker!) --- */
    getArenaSpawnRadius() {
      return Math.max(360, Math.min(Math.max(this.width, this.height) * 0.52, 540));
    }

    /* --- v4.1 3-Act Pacing Director (Win Early -> Curiosity Mid -> 360° Overload Endgame) --- */
    getPacingAct() {
      if (this.run.mode === "bossrush") return 2;
      if (this.run.time < 40) return 1; // Act I: Confidence & Flow (0:00 - 0:40)
      if (this.run.time < 90) return 2; // Act II: Curiosity & New Archetypes (0:40 - 1:30)
      return 3;                         // Act III: Full 360° Overload (1:30+)
    }

    spawnEnemy() {
      const r = this.getArenaSpawnRadius();
      const t = this.run.time;
      const act = this.getPacingAct();

      // Cap simultaneous active threats in Act I so early game NEVER feels chaotic
      if (act === 1 && this.enemies.length >= (t < 20 ? 2 : 3)) {
        return;
      }

      // Controlled directional cone in Act I -> widening in Act II -> full 360° in Act III
      let angle;
      if (act === 1) {
        const delta = this.seededRand(-1.15, 1.15); // Smooth ±66° sweep from last threat
        angle = normalizeAngle(this.run.lastSpawnAngle + delta);
      } else if (act === 2) {
        const delta = this.seededRand(-2.2, 2.2);   // Wide ±126° tactical sweeps
        angle = normalizeAngle(this.run.lastSpawnAngle + delta);
      } else {
        angle = this.seededRand(0, Math.PI * 2);    // Full 360° omnidirectional chaos!
      }
      this.run.lastSpawnAngle = angle;

      // Progressive archetype introduction:
      // 0-24s: Clean Darts only (let players feel unstoppable!)
      // 24-40s: First Laser Snipers appear (curiosity spark)
      // 40-54s: Splitters join the roster
      // 54s+: Phase Blinkers enter; 90s+: Full mixed pressure + Flankers
      this.run.spawnCounter = (this.run.spawnCounter || 0) + 1;

      // v6.0 PUBLIC EASTER EGG: Rare Shimmering Architect Vector (AK-01 / AR-02)!
      if (this.run.spawnCounter >= (this.run.nextArchitectSpawn || 14)) {
        this.run.nextArchitectSpawn = this.run.spawnCounter + Math.floor(this.seededRand(22, 32));
        const isAkshit = this.rng() < 0.5;
        this.enemies.push({
          type: "dart",
          isArchitectVector: true,
          archTag: isAkshit ? "AK-01" : "AR-02",
          archSender: isAkshit ? "AKSHIT" : "AARYAN",
          angle,
          x: Math.cos(angle) * r,
          y: Math.sin(angle) * r,
          speed: 132 + Math.min(35, this.run.tier * 5),
          radius: 13,
          hp: 1,
          damage: 10,
          telegraph: 0.72,
          maxTelegraph: 0.72,
          curveDir: 0,
          trail: []
        });
        return;
      }

      let type = "dart";
      const roll = this.rng();
      if (t >= 54 && roll < (act === 3 ? 0.24 : 0.18)) type = "blinker";
      else if (t >= 40 && roll < (act === 3 ? 0.44 : 0.36)) type = "splitter";
      else if (t >= 24 && roll < (act === 3 ? 0.64 : 0.48)) type = "sniper";

      if (type === "dart") {
        const flanker = act >= 3 && this.rng() < 0.36;
        const speed = act === 1
          ? this.seededRand(106, 130) + t * 0.45
          : act === 2
          ? this.seededRand(132, 165) + (t - 40) * 0.42
          : this.seededRand(162, 204) + Math.min(48, (this.run.tier - 4) * 10);
        const telegraph = act === 1 ? 0.78 : act === 2 ? 0.62 : 0.50;
        this.enemies.push({
          type: "dart",
          angle,
          x: Math.cos(angle) * r,
          y: Math.sin(angle) * r,
          speed,
          radius: 11,
          hp: 1,
          damage: act === 1 ? 8 : act === 2 ? 11 : 14,
          telegraph,
          maxTelegraph: telegraph,
          curveDir: flanker ? (this.rng() < 0.5 ? 1 : -1) : 0,
          trail: []
        });
      } else if (type === "sniper") {
        const orbitR = clamp(Math.min(this.width, this.height) * 0.37, 225, 310);
        this.enemies.push({
          type: "sniper",
          angle,
          x: Math.cos(angle) * (r + 25),
          y: Math.sin(angle) * (r + 25),
          targetR: orbitR,
          radius: 15,
          hp: 2,
          state: "APPROACH",
          lockTimer: 0,
          lockDuration: act === 1 ? 1.85 : act === 2 ? 1.55 : Math.max(1.08, 1.38 - (this.run.tier - 4) * 0.04),
          orbitSpeed: this.seededRand(0.18, 0.30) * (this.rng() < 0.5 ? 1 : -1),
          chargedAudio: false
        });
      } else if (type === "splitter") {
        this.enemies.push({
          type: "splitter",
          angle,
          x: Math.cos(angle) * r,
          y: Math.sin(angle) * r,
          speed: act === 2 ? this.seededRand(86, 108) : this.seededRand(102, 128) + this.run.tier * 5,
          radius: 17,
          hp: 1,
          damage: act === 2 ? 14 : 18,
          telegraph: 0.68,
          spin: 0
        });
      } else if (type === "blinker") {
        this.enemies.push({
          type: "blinker",
          angle,
          x: Math.cos(angle) * r,
          y: Math.sin(angle) * r,
          speed: act === 2 ? 128 : 152 + this.run.tier * 8,
          lungeSpeed: act === 2 ? 198 : 238 + this.run.tier * 10,
          blinkTriggerR: this.seededRand(190, 225),
          blinkOffset: this.seededRand(0.85, 1.25) * (this.rng() < 0.5 ? 1 : -1),
          radius: 13,
          hp: 1,
          damage: act === 2 ? 13 : 17,
          state: "APPROACH",
          timer: 0,
          telegraph: 0.55,
          trail: []
        });
      }
    }

    /* --- 3 Named Bosses --- */
    spawnNamedBoss() {
      const idx = this.run.bossWaveCursor;
      this.run.bossWaveCursor++;
      const cycle = Math.floor(idx / 3);
      const kind = ["omegaRing", "railSovereign", "prismWarden"][idx % 3];
      const baseR = clamp(Math.min(this.width, this.height) * 0.34, 210, 275);

      if (kind === "omegaRing") {
        const nodeCount = clamp(6 + cycle * 2, 6, 10);
        const maxHp = 14 + cycle * 10;
        const nodes = Array.from({ length: nodeCount }, (_, i) => ({
          offsetAngle: (i / nodeCount) * Math.PI * 2,
          charge: 0,
          flash: 0
        }));
        this.boss = {
          kind: "omegaRing",
          name: "OMEGA RING // CONTAINMENT BREACH",
          radius: baseR + 240,
          targetRadius: baseR,
          spawnRadius: baseR + 240,
          enterProgress: 0,
          rotation: 0,
          rotSpeed: 0.28 + cycle * 0.06,
          hp: maxHp,
          maxHp,
          nodes,
          fireTimer: 1.85,
          fireInterval: Math.max(0.95, 1.72 - cycle * 0.18),
          cycle
        };
      } else if (kind === "railSovereign") {
        const maxHp = 22 + cycle * 10;
        this.boss = {
          kind: "railSovereign",
          name: "THE RAIL SOVEREIGN // DUAL SWEEP",
          radius: baseR + 220,
          targetRadius: baseR + 12,
          spawnRadius: baseR + 220,
          enterProgress: 0,
          angle: this.seededRand(0, Math.PI * 2),
          sweepDir: 1,
          phase: "LOCKING",
          phaseTimer: 1.6,
          hp: maxHp,
          maxHp,
          flash: 0,
          orbTimer: 0.9,
          cycle
        };
      } else {
        const maxHp = 24 + cycle * 12;
        this.boss = {
          kind: "prismWarden",
          name: "THE PRISM WARDEN // MIRROR RALLY",
          radius: baseR + 220,
          targetRadius: baseR - 6,
          spawnRadius: baseR + 220,
          enterProgress: 0,
          angle: this.seededRand(0, Math.PI * 2),
          orbitSpeed: 0.55 + cycle * 0.08,
          hp: maxHp,
          maxHp,
          fireTimer: 1.3,
          flash: 0,
          mirrorFlash: 0,
          cycle
        };
      }

      this.run.activeEvent = null;
      this.run.bossesEngaged++;
      this.run.bossTookDamage = false;
      this._syncMusicMode();
      this.audio.playBossAlert();
      this.addShake(13);
      this.ui.showBossSlash(this.boss.name.split("//")[0].trim());
      this.ui.showCallout(`WARNING // ${this.boss.name}`, "crimson");
      this.ui.updateBossHUD(this.boss);
    }

    isAngleCoveredByShield(targetAngle) {
      if (this.run.fortressDomeTimer > 0) return true;
      const rig = this.getRig();
      const wingBonus = this.hasOverclock("arcSpan") ? 0.12 : 0;
      const halfArc = this.getShieldHalfArcRad() + 0.13 + wingBonus;
      if (angleDiff(targetAngle, this.shieldAngle) <= halfArc) return true;
      if (rig.arcCount === 2) {
        const opposite = normalizeAngle(this.shieldAngle + Math.PI);
        if (angleDiff(targetAngle, opposite) <= halfArc) return true;
      }
      return false;
    }

    handleShieldIntercept(x, y, incomingAngleFromCore, sourceObj, kind) {
      if (!this.isAngleCoveredByShield(incomingAngleFromCore)) return false;

      const rig = this.getRig();
      const isPerfect = this.deflectActiveTimer > 0 || this.run.fortressDomeTimer > 0;
      this.shieldImpactFlash = 1.0;

      if (isPerfect) {
        this.run.deflects++;
        this.unlockMedal("firstDeflect");
        if (kind === "rallyBolt") this.unlockMedal("tennisPro");
        if (kind === "blinker") this.unlockMedal("glitchBreaker");

        // v6.0 Public Easter Egg: Parrying Rare Architect Vector (AK-01 / AR-02)!
        if (sourceObj && sourceObj.isArchitectVector) {
          this.unlockMedal("signalIntercepted");
          if (!this.run.glassCannon) {
            this.run.hp = Math.min(this.run.maxHp, this.run.hp + 15);
          }
          this.grantShards(25);
          this.spawnShockwave(x, y, COLORS.cyan, 195, 4);
          this.spawnParticles(x, y, COLORS.white, 24, 300);
          this.floatingTexts.push({ x, y: y - 30, text: `★ ${sourceObj.archTag} PARRIED +25 ◈`, color: COLORS.gold, life: 1.25, maxLife: 1.25, vy: -32 });
          const line = sourceObj.archTag === "AK-01"
            ? "AK-01 vector intercepted! Clean parry — hold the center."
            : "AR-02 vector parried! Respect — Architect prism synced.";
          this.triggerTransmission(sourceObj.archSender, sourceObj.archTag, line, "gold");
        } else if (this.run.deflects === 3 && !this.run.transFlags.firstParry) {
          this.run.transFlags.firstParry = true;
          this.triggerTransmission("AKSHIT", "AK-01", "Clean deflect. Hold the center.", "cyan");
        }
        this.deflectCooldown *= 0.25;
        this.bumpCombo(0.5);
        this.run.novaCharge = Math.min(100, this.run.novaCharge + 17 * this.getNovaRate());
        if (this.save.data.settings.hitstop) this.hitstopTimer = kind === "rallyBolt" ? 0.075 : 0.048;
        this.addShake(kind === "rallyBolt" ? 13 : 9);
        this.audio.playPerfectDeflect(this.run.combo + (kind === "rallyBolt" ? 3 : 0));

        if (this.run.overdriveTimer <= 0) {
          this.run.perfectStreak++;
          if (this.run.perfectStreak >= 3) this.igniteOverdrive();
        }

        if (this.hasAugment("vampiricParry")) {
          this.run.vampCounter++;
          if (this.run.vampCounter >= 3) {
            this.run.vampCounter = 0;
            const heal = 10 * this.augmentCount("vampiricParry");
            if (!this.run.glassCannon) this.run.hp = Math.min(this.run.maxHp, this.run.hp + heal);
            this.floatingTexts.push({ x: 0, y: -46, text: `+${heal} REPAIR`, color: COLORS.cyan, life: 0.9, maxLife: 0.9, vy: -28 });
          }
        }

        const hyperMult = this.hasOverclock("deflectWindow") ? 1.35 : 1.0;
        const shockR = (110 + (this.save.data.upgrades.deflectWindow || 0) * 22) * rig.shockMult * hyperMult;
        this._spawnDeflectFx(x, y, shockR);

        // Hyper Pulse Overclock also vaporizes nearby hostile bullets inside shockwave!
        if (this.hasOverclock("deflectWindow")) {
          for (let pj = this.projectiles.length - 1; pj >= 0; pj--) {
            const op = this.projectiles[pj];
            if (op !== sourceObj && dist(x, y, op.x, op.y) <= shockR * 0.78) {
              this.spawnParticles(op.x, op.y, COLORS.gold, 6, 140);
              this.projectiles.splice(pj, 1);
            }
          }
        }

        const rallyCount = sourceObj.rallyCount || 0;
        const label = kind === "rallyBolt" ? `PRISM RETURN x${rallyCount}!` : "PERFECT DEFLECT";
        this.addScore(kind === "rallyBolt" ? 340 : 165, label, x, y - 16, COLORS.gold);
        this.grantShards(kind === "rallyBolt" ? 4 : 2);
        this.ui.showCallout(`${label} // x${this.run.combo.toFixed(1)}`, "gold");

        const preferred = kind === "sniperBolt" ? sourceObj.owner : null;
        const snappedDir = this.findRicochetAssistAngle(x, y, incomingAngleFromCore, preferred);
        const ricMult = this.getRicochetMult();
        const fan = this.hasAugment("prismScatter") ? [-0.22, 0, 0.22] : [0];

        fan.forEach((angOffset) => {
          const dir = snappedDir + angOffset;
          const speed = (780 + (this.save.data.upgrades.ricochetPower || 0) * 75) + rallyCount * 110;
          this.ricochets.push({
            x, y,
            vx: Math.cos(dir) * speed,
            vy: Math.sin(dir) * speed,
            damage: Math.round(2 * ricMult) + rallyCount * 3,
            pierce: 1 + Math.floor((this.save.data.upgrades.ricochetPower || 0) * 0.75),
            rallyCount,
            life: 1.45,
            trail: []
          });
        });

        for (let j = this.enemies.length - 1; j >= 0; j--) {
          const other = this.enemies[j];
          if (other !== sourceObj && dist(x, y, other.x, other.y) <= shockR * 0.72) {
            this.destroyEnemy(j, true, "SHOCKWAVE");
          }
        }
        if (this.calibration.active && (this.calibration.step === 1 || this.calibration.step === 2)) {
          this.advanceCalibrationStep();
        }
        return "PERFECT";
      } else {
        this.run.blocks++;
        this.run.novaCharge = Math.min(100, this.run.novaCharge + 6.5 * this.getNovaRate());
        this.addShake(3.5);
        this.audio.playPassiveBlock();
        this.spawnParticles(x, y, this.getSkin().primary, 10, 170);
        this.addScore(45, "+BLOCK", x, y - 12, COLORS.cyan);

        if (this.hasAugment("teslaArc")) {
          this.triggerTeslaArc(x, y, sourceObj);
        }
        if (this.calibration.active) {
          if (this.calibration.step === 1) {
            this.advanceCalibrationStep();
          } else if (this.calibration.step === 2) {
            this.ui.showCallout("TIMING TIP // CLICK OR TAP RIGHT AS IT HITS!", "gold");
            this.calibration.respawnTimer = 0.55;
          }
        }
        return "BLOCK";
      }
    }

    _spawnDeflectFx(x, y, shockR) {
      const fx = this.getDeflectFx();
      this.spawnShockwave(x, y, COLORS.gold, shockR, 3.8);
      if (fx.id === "hexShockwave") {
        this.hexWaves.push({ x, y, radius: 14, maxRadius: shockR * 1.15, color: COLORS.gold, life: 0.44, maxLife: 0.44, rot: rand(0, Math.PI) });
        this.spawnParticles(x, y, COLORS.gold, 24, 290);
      } else if (fx.id === "plasmaShatter") {
        this.spawnShockwave(x, y, COLORS.cyan, shockR * 0.72, 2.5);
        this.spawnParticles(x, y, COLORS.cyan, 18, 340);
        this.spawnParticles(x, y, COLORS.white, 14, 260);
        this.spawnParticles(x, y, COLORS.gold, 14, 240);
      } else if (fx.id === "electricGlitch") {
        this.spawnShockwave(x, y, "#C084FC", shockR * 0.85, 3);
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2 + rand(-0.3, 0.3);
          this.lightningBolts.push({ x1: x, y1: y, x2: x + Math.cos(a) * (shockR * 0.65), y2: y + Math.sin(a) * (shockR * 0.65), life: 0.22, maxLife: 0.22 });
        }
        this.spawnParticles(x, y, "#C084FC", 20, 290);
        this.spawnParticles(x, y, COLORS.cyan, 12, 240);
      } else {
        this.spawnShockwave(x, y, COLORS.white, shockR * 0.55, 1.8);
        this.spawnParticles(x, y, COLORS.gold, 22, 270);
        this.spawnParticles(x, y, COLORS.white, 8, 190);
      }
    }

    _spawnKillStreakBurst(count) {
      for (let i = 0; i < 12; i++) {
        this.streakRays.push({
          angle: (i / 12) * Math.PI * 2 + rand(-0.08, 0.08),
          length: 140 + rand(80, 190),
          color: count >= 20 ? COLORS.gold : COLORS.cyan,
          life: 0.55,
          maxLife: 0.55
        });
      }
      this.spawnShockwave(0, 0, count >= 20 ? COLORS.gold : COLORS.cyan, 350, 3.5);
      const title = count >= 35 ? "SINGULARITY GOD // 35× STREAK" : count >= 20 ? "GODLIKE // 20× KILL STREAK" : count >= 10 ? "UNSTOPPABLE // 10× STREAK" : "RAMPAGE // 5× STREAK";
      this.ui.showCallout(title, count >= 10 ? "gold" : "cyan");
    }

    triggerTeslaArc(x, y, excludeObj) {
      const maxTargets = 2 * this.augmentCount("teslaArc");
      const candidates = this.enemies
        .filter((e) => e !== excludeObj && dist(x, y, e.x, e.y) <= 230)
        .sort((a, b) => dist(x, y, a.x, a.y) - dist(x, y, b.x, b.y))
        .slice(0, maxTargets);

      if (candidates.length > 0) this.audio.playTeslaZap();
      for (const target of candidates) {
        this.lightningBolts.push({ x1: x, y1: y, x2: target.x, y2: target.y, life: 0.22, maxLife: 0.22 });
        const idx = this.enemies.indexOf(target);
        if (idx !== -1) this.destroyEnemy(idx, true, "TESLA");
      }
    }

    findRicochetAssistAngle(x, y, baseDir, preferredTarget = null) {
      if (preferredTarget && this.enemies.includes(preferredTarget)) {
        return Math.atan2(preferredTarget.y - y, preferredTarget.x - x);
      }

      if (this.boss && (this.boss.kind === "prismWarden" || this.boss.kind === "railSovereign")) {
        const targets = this.boss.kind === "prismWarden"
          ? [{ x: Math.cos(this.boss.angle) * this.boss.radius, y: Math.sin(this.boss.angle) * this.boss.radius }]
          : [
              { x: Math.cos(this.boss.angle) * this.boss.radius, y: Math.sin(this.boss.angle) * this.boss.radius },
              { x: Math.cos(this.boss.angle + Math.PI) * this.boss.radius, y: Math.sin(this.boss.angle + Math.PI) * this.boss.radius }
            ];
        for (const t of targets) {
          const a = Math.atan2(t.y - y, t.x - x);
          if (angleDiff(a, baseDir) < 0.72) return a;
        }
      }

      let bestAngle = baseDir;
      let bestScore = Infinity;
      for (const e of this.enemies) {
        const a = Math.atan2(e.y - y, e.x - x);
        const dAng = angleDiff(a, baseDir);
        if (dAng < 0.55) {
          const metric = dAng * 400 + dist(x, y, e.x, e.y) * 0.4;
          if (metric < bestScore) {
            bestScore = metric;
            bestAngle = a;
          }
        }
      }

      if (this.boss && this.boss.kind === "omegaRing" && bestScore === Infinity) {
        for (const n of this.boss.nodes) {
          const na = this.boss.rotation + n.offsetAngle;
          const a = Math.atan2(Math.sin(na) * this.boss.radius - y, Math.cos(na) * this.boss.radius - x);
          if (angleDiff(a, baseDir) < 0.6) {
            bestAngle = a;
            break;
          }
        }
      }
      return bestAngle;
    }

    destroyEnemy(idx, clean = true, reason = "KILL") {
      const e = this.enemies[idx];
      if (!e) return;

      this.run.kills++;
      this.run.killStreak++;
      if (e.type === "sniper") this.run.snipersKilled++;
      if (e.type === "blinker") this.run.blinkersKilled++;

      // v5.0/v6.0 Visual Kill-Streak Arena Effects + Live Mission-Control Transmission!
      if (!this.practice.active && [5, 10, 15, 20, 35].includes(this.run.killStreak)) {
        if (this.run.killStreak === 15 && !this.run.transFlags.ks15) {
          this.run.transFlags.ks15 = true;
          this.triggerTransmission("AKSHIT", "AK-01", "15× streak! Clean deflects — keep holding the center.", "gold");
        }
        if (this.run.killStreak !== 15) this._spawnKillStreakBurst(this.run.killStreak);
      }

      const pts = e.type === "sniper" ? 180 : e.type === "blinker" ? 175 : e.type === "splitter" ? 150 : 75;
      this.addScore(pts, reason === "RICOCHET" ? "+PURGE" : reason === "TESLA" ? "⚡ZAP" : null, e.x, e.y, reason === "TESLA" ? COLORS.cyan : COLORS.gold);

      if (!this.practice.active) {
        let baseShards = e.type === "dart" ? 1 : 2;
        if (this.hasOverclock("shardHarvester") && Math.random() < 0.25) {
          baseShards *= 2;
          this.floatingTexts.push({ x: e.x, y: e.y - 16, text: "JACKPOT 2× ◈", color: COLORS.gold, life: 0.75, maxLife: 0.75, vy: -32 });
        }
        this.grantShards(baseShards);
      }

      const siphonBonus = (this.save.data.upgrades.fluxSiphon || 0) * 0.75;
      this.run.novaCharge = Math.min(100, this.run.novaCharge + (4 + siphonBonus) * this.getNovaRate());

      this.spawnParticles(e.x, e.y, e.type === "blinker" ? "#C084FC" : COLORS.crimson, e.type === "dart" ? 10 : 18, 220);
      if (reason === "RICOCHET") {
        this.spawnParticles(e.x, e.y, COLORS.gold, 10, 210);
        this.audio.playRicochetKill();
      }

      if (e.type === "splitter" && !clean) {
        const baseA = Math.atan2(e.y, e.x);
        [-0.42, 0.42].forEach((offset) => {
          const sa = baseA + offset;
          this.projectiles.push({
            kind: "miniShard",
            x: e.x, y: e.y,
            vx: -Math.cos(sa) * 195 + Math.cos(baseA + Math.PI * 0.5 * Math.sign(offset)) * 85,
            vy: -Math.sin(sa) * 195 + Math.sin(baseA + Math.PI * 0.5 * Math.sign(offset)) * 85,
            homing: true,
            speed: 230,
            radius: 6.5,
            damage: 12,
            color: COLORS.crimson,
            life: 4.5
          });
        });
      }

      this.enemies.splice(idx, 1);
    }

    damageBoss(dmg, hitX, hitY, isNova = false) {
      if (!this.boss) return;
      this.boss.hp = Math.max(0, this.boss.hp - dmg);
      this.spawnParticles(hitX, hitY, COLORS.gold, 18, 260);
      this.spawnShockwave(hitX, hitY, COLORS.crimson, 88, 2.5);
      this.addShake(isNova ? 10 : 6);
      this.ui.triggerChromaticFlash("gold");
      this.addScore(240, `-${dmg} BOSS`, hitX, hitY - 12, COLORS.gold);
      this.ui.updateBossHUD(this.boss);

      if (this.boss.kind === "omegaRing") {
        let closest = null, minD = Infinity;
        for (const n of this.boss.nodes) {
          const a = this.boss.rotation + n.offsetAngle;
          const d = dist(hitX, hitY, Math.cos(a) * this.boss.radius, Math.sin(a) * this.boss.radius);
          if (d < minD) { minD = d; closest = n; }
        }
        if (closest) closest.flash = 1.0;
      } else {
        this.boss.flash = 1.0;
      }

      if (this.boss.hp <= 0) {
        const defeatedName = this.boss.name.split("//")[0].trim();
        this.run.bossesDefeated++;
        if (!this.run.bossTookDamage) this.unlockMedal("untouchable");
        this.audio.playEmpNova();
        this.addShake(18);
        if (this.save.data.settings.hitstop) this.hitstopTimer = 0.085;
        this.ui.triggerChromaticFlash("gold");
        this.spawnShockwave(0, 0, COLORS.gold, 430, 6);
        this.spawnShockwave(0, 0, COLORS.crimson, 320, 4);
        this.spawnParticles(hitX, hitY, COLORS.gold, 40, 320);

        this.addScore(2800, `${defeatedName} PURGED`, 0, -45, COLORS.gold);
        const bonusShards = this.grantShards(32 + this.run.bossesDefeated * 10);
        if (!this.run.glassCannon) this.run.hp = Math.min(this.run.maxHp, this.run.hp + 25);
        this.ui.showCallout(`${defeatedName} PURGED // +${bonusShards} ◈${this.run.glassCannon ? "" : " & CORE REPAIRED"}`, "gold");
        if (this.run.bossesDefeated === 1) {
          this.triggerTransmission("AKSHIT", "AK-01", `${defeatedName} down! Pick your draft module and push deeper.`, "gold");
        }

        this.boss = null;
        this.projectiles = [];
        this.ui.updateBossHUD(null);
        this._syncMusicMode();

        if (this.run.mode === "bossrush" && this.run.bossesDefeated >= 3) {
          this.endRun(true);
          return;
        }
        if (this.run.mode === "bossrush") this.run.nextBossTime = this.run.time + 3.2;
        this.openDraft();
      }
    }

    damageCore(amount, hitX, hitY) {
      if (this.calibration.active) {
        this.spawnParticles(hitX, hitY, COLORS.gold, 10, 140);
        this.calibration.respawnTimer = 0.5;
        return;
      }
      if (this.practice.active) {
        this.coreHitFlash = 0.5;
        this.spawnParticles(hitX, hitY, COLORS.crimson, 12, 160);
        this.floatingTexts.push({ x: hitX, y: hitY - 14, text: "PRACTICE HIT", color: COLORS.crimson, life: 0.65, maxLife: 0.65, vy: -26 });
        return;
      }
      if (this.coreInvulnTimer > 0) return;
      this.coreInvulnTimer = 0.55;
      if (this.boss) this.run.bossTookDamage = true;

      // Aegis Plating OC: -20% incoming Core damage
      const finalDmg = this.hasOverclock("coreLattice") ? amount * 0.8 : amount;
      this.run.hp = Math.max(0, this.run.hp - finalDmg);
      this.run.killStreak = 0;

      // Combo Shield OC: halves combo instead of resetting to x1.0
      if (this.hasOverclock("fluxSiphon")) {
        this.run.combo = Math.max(1.0, +(this.run.combo * 0.5).toFixed(1));
      } else {
        this.run.combo = 1.0;
      }
      this.run.perfectStreak = 0;
      this.coreHitFlash = 1.0;
      this.addShake(14);
      this.ui.triggerChromaticFlash("crimson");
      this.audio.playCoreHit();
      this.spawnParticles(hitX, hitY, COLORS.crimson, 18, 220);
      this.spawnShockwave(0, 0, COLORS.crimson, 125, 2.8);
      this.floatingTexts.push({ x: hitX, y: hitY - 14, text: `-${Math.round(finalDmg)} CORE`, color: COLORS.crimson, life: 0.78, maxLife: 0.78, vy: -30 });

      // Emergency Patch OC (Nanite Regen): instant +30 HP surge once per run below 30% HP
      if (this.hasOverclock("naniteRegen") && !this.run.emergencyPatchUsed && this.run.hp > 0 && this.run.hp / this.run.maxHp <= 0.3) {
        this.run.emergencyPatchUsed = true;
        this.run.hp = Math.min(this.run.maxHp, this.run.hp + 30);
        this.audio.playChime();
        this.spawnShockwave(0, 0, COLORS.cyan, 220, 3);
        this.ui.showCallout("EMERGENCY NANITE PATCH // +30 HP", "cyan");
      }

      if (this.run.hp <= 0) this.endRun(false);
    }

    endRun(victory = false) {
      this.state = "GAMEOVER";
      document.body.classList.remove("overdrive-active");
      this.audio.setMode("TITLE");
      if (victory) this.audio.playChime();
      else this.audio.playGameOver();

      this.addShake(20);
      this.ui.triggerChromaticFlash(victory ? "gold" : "crimson");
      this.spawnShockwave(0, 0, victory ? COLORS.gold : COLORS.crimson, 380, 5);
      this.spawnParticles(0, 0, victory ? COLORS.gold : COLORS.crimson, 55, 340);

      const rank = computeRank(this.run.score, this.run.time, this.run.deflects, this.run.bossesDefeated, victory);
      const rankBonus = { "D": 8, "C": 16, "B": 28, "A": 48, "S": 78, "S+": 130 }[rank] || 8;
      const victoryBonus = victory ? 150 : 0;
      const totalShards = this.run.shards + Math.round((rankBonus + victoryBonus) * (this.getStat("shardHarvester") / 100));
      this.run.shards = totalShards;

      const st = this.save.data.stats;
      const isNewRecord = this.run.score > st.bestScore;
      this.save.data.shards += totalShards;
      st.runs += 1;
      st.bestScore = Math.max(st.bestScore, this.run.score);
      st.longestSurvival = Math.max(st.longestSurvival, this.run.time);
      st.totalDeflects += this.run.deflects;
      st.totalKills += this.run.kills;
      st.bossesPurged += this.run.bossesDefeated;
      st.totalShardsEarned += totalShards;
      if (victory && this.run.mode === "bossrush") st.bossRushClears = (st.bossRushClears || 0) + 1;

      const rankOrder = ["—", "D", "C", "B", "A", "S", "S+"];
      if (rankOrder.indexOf(rank) > rankOrder.indexOf(st.bestRank)) st.bestRank = rank;

      st.recentRuns.unshift({
        score: this.run.score,
        time: this.run.time,
        rank,
        deflects: this.run.deflects,
        shards: totalShards,
        mode: this.run.mode.toUpperCase(),
        rig: this.getRig().short,
        ts: Date.now()
      });
      if (st.recentRuns.length > 15) st.recentRuns.length = 15;

      const metricsMap = {
        deflects: this.run.deflects,
        kills: this.run.kills,
        survivalSec: Math.floor(this.run.time),
        overdrives: this.run.overdrives,
        novasUsed: this.run.novasUsed,
        blinkersKilled: this.run.blinkersKilled,
        scoreEarned: this.run.score,
        bossesEngaged: this.run.bossesEngaged
      };

      this.save.ensureDailyContracts();
      const contractDeltas = this.save.data.contracts.items.map((c, idx) => {
        const before = this.contractBaseline[idx] ?? c.progress;
        const add = metricsMap[c.metric] || 0;
        if (!c.claimed) c.progress = Math.min(c.target, c.progress + add);
        return { contract: c, delta: Math.max(0, c.progress - before) };
      });

      if (victory && this.run.mode === "bossrush") {
        this.unlockMedal("bossRushWin");
        this.unlockMedal("signalIntercepted");
      }
      if (rank === "S" || rank === "S+") this.unlockMedal("sClass");

      // Record into Top-5 Local Hall of Fame
      if (this.run.score > 0) {
        if (!Array.isArray(this.save.data.hallOfFame)) this.save.data.hallOfFame = [];
        this.save.data.hallOfFame.push({
          pilot: this.save.data.callsign || "AGENT",
          score: this.run.score,
          rank,
          mode: this.run.mode.toUpperCase(),
          rig: this.getRig().short,
          glassCannon: !!this.run.glassCannon,
          time: this.run.time,
          ts: Date.now()
        });
        this.save.data.hallOfFame.sort((a, b) => b.score - a.score);
        this.save.data.hallOfFame = this.save.data.hallOfFame.slice(0, 5);
      }
      this.save.save();
      this.ui.showGameOverModal({ run: this.run, rank, isNewRecord, victory, contractDeltas });
    }

    /* --- Particles & Shockwaves --- */
    spawnParticles(x, y, color, count, speedMax) {
      const actualCount = this.save.data.settings.lowFx ? Math.max(3, Math.ceil(count * 0.4)) : count;
      for (let i = 0; i < actualCount; i++) {
        const a = rand(0, Math.PI * 2);
        const sp = rand(speedMax * 0.25, speedMax);
        this.particles.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          size: rand(1.4, 3.6),
          color,
          life: rand(0.22, 0.54),
          maxLife: 0.54
        });
      }
    }

    spawnShockwave(x, y, color, maxRadius, lineWidth = 2.5) {
      this.shockwaves.push({ x, y, radius: 8, maxRadius, color, lineWidth, life: 0.38, maxLife: 0.38 });
    }

    /* --- Main Capped Delta-Time Update Loop --- */
    tick(now) {
      const rawDt = (now - this.lastTime) / 1000;
      this.lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);

      this.fpsAcc += rawDt;
      this.fpsFrames++;
      if (this.fpsAcc >= 0.4) {
        this.fpsValue = Math.round(this.fpsFrames / this.fpsAcc);
        this.fpsAcc = 0;
        this.fpsFrames = 0;
        this.ui.updateFps(this.fpsValue);
      }

      if (this.state !== "PAUSED" && this.state !== "DRAFT") {
        this.update(dt);
      }
      this.render();
      this.ui.renderAudioVisualizer();

      requestAnimationFrame((t) => this.tick(t));
    }

    update(dt) {
      this.clock += dt;

      // Audio-reactive pulse decay & sampling
      this.audio.beatImpulse = Math.max(0, this.audio.beatImpulse - dt * 3.8);
      const targetAudioPulse = this.audio.getBassEnergy();
      this.audioPulse = lerp(this.audioPulse, targetAudioPulse, Math.min(1, dt * 14));

      // Smooth 4-Zone Threat Spectrum Color Interpolation
      const targetZone = this.getCurrentZone();
      const rgbEase = 1 - Math.exp(-2.2 * dt);
      for (let i = 0; i < 3; i++) {
        this.zoneRgb[i] = lerp(this.zoneRgb[i], targetZone.rgb[i], rgbEase);
      }

      const camEase = 1 - Math.exp(-7.5 * dt);
      this.cam.x = lerp(this.cam.x, this.cam.targetX, camEase);
      this.cam.y = lerp(this.cam.y, this.cam.targetY, camEase);
      this.cam.zoom = lerp(this.cam.zoom, this.cam.targetZoom, camEase);
      this.cam.shake = Math.max(0, this.cam.shake - 44 * dt);

      const rig = this.getRig();
      const worldMouseX = (this.mouse.x - this.cam.x) / this.cam.zoom;
      const worldMouseY = (this.mouse.y - this.cam.y) / this.cam.zoom;
      const desiredAngle = Math.atan2(worldMouseY, worldMouseX);
      const diff = normalizeAngle(desiredAngle - this.shieldAngle);
      this.shieldAngle = normalizeAngle(this.shieldAngle + diff * Math.min(1, dt * rig.turnSpeed));

      this.deflectActiveTimer = Math.max(0, this.deflectActiveTimer - dt);
      this.deflectCooldown = Math.max(0, this.deflectCooldown - dt);
      this.shieldImpactFlash = Math.max(0, this.shieldImpactFlash - dt * 4.5);
      this.upgradePulse = Math.max(0, this.upgradePulse - dt * 1.8);
      this.coreHitFlash = Math.max(0, this.coreHitFlash - dt * 3.2);
      this.coreInvulnTimer = Math.max(0, this.coreInvulnTimer - dt);
      this.beamDamageTick = Math.max(0, this.beamDamageTick - dt);
      this.beamCounterCd = Math.max(0, this.beamCounterCd - dt);

      for (const d of this.ambientDust) d.angle += d.speed * dt;

      if (this.hitstopTimer > 0) {
        this.hitstopTimer = Math.max(0, this.hitstopTimer - dt);
        return;
      }

      this._updateVisualFX(dt);

      // Smooth 3D Parallax Depth Vector based on cursor/touch position
      const nx = clamp((this.mouse.x / Math.max(1, this.width) - 0.5) * 2, -1, 1);
      const ny = clamp((this.mouse.y / Math.max(1, this.height) - 0.5) * 2, -1, 1);
      this.parallax.x = lerp(this.parallax.x, nx, Math.min(1, dt * 6));
      this.parallax.y = lerp(this.parallax.y, ny, Math.min(1, dt * 6));

      this.architectShowcaseTimer = Math.max(0, this.architectShowcaseTimer - dt);
      if (this.state === "TITLE") {
        // v6.0 15-Second Title Idle Anomaly: slow golden radar sweep + orbital creator telemetry!
        this.titleIdleTimer += dt;
        return;
      }
      this.titleIdleTimer = 0;

      if (this.state !== "PLAYING") return;

      /* --- v4.0 Live Calibration Sub-Loop --- */
      if (this.calibration.active) {
        if (this.calibration.respawnTimer > 0) {
          this.calibration.respawnTimer -= dt;
          if (this.calibration.respawnTimer <= 0) {
            this._spawnCalibrationWave(this.calibration.step);
          }
        }
        this._updateEnemies(dt);
        this._updateProjectiles(dt);
        this._updateRicochets(dt);
        if (this.calibration.step === 3 && this.enemies.length === 0 && this.calibration.respawnTimer <= 0) {
          this.calibration.respawnTimer = 0.5;
        }
        this.ui.updateCombatHUD(this.run, this.deflectCooldown, this.deflectActiveTimer, ZONES[0]);
        return;
      }

      /* --- v5.0 Practice Range Sub-Loop --- */
      if (this.practice.active) {
        this.run.novaCharge = Math.min(100, this.run.novaCharge + 22 * dt);
        this.run.chronoFreezeTimer = Math.max(0, this.run.chronoFreezeTimer - dt);
        this.run.fortressDomeTimer = Math.max(0, this.run.fortressDomeTimer - dt);
        if (this.practice.target !== "prismWarden" && this.enemies.length === 0) {
          this.practice.respawnTimer -= dt;
          if (this.practice.respawnTimer <= 0) {
            this.practice.respawnTimer = 0.65;
            this._spawnPracticeTarget(this.practice.target);
          }
        }
        const pDt = this.run.chronoFreezeTimer > 0 ? dt * 0.08 : dt;
        this._updateBoss(pDt, dt);
        this._updateEnemies(pDt);
        this._updateProjectiles(pDt);
        this._updateRicochets(dt);
        this.ui.updateCombatHUD(this.run, this.deflectCooldown, this.deflectActiveTimer, ZONES[0]);
        return;
      }

      /* --- Active Gameplay Simulation --- */
      this.run.time += dt;
      this.run.tier = 1 + Math.floor(this.run.time / 20);
      this.run.novaCharge = Math.min(100, this.run.novaCharge + 1.45 * this.getNovaRate() * dt);

      // Detect Threat Spectrum Zone Escalation + Dynamic Soundtrack Drop + Medals!
      const newZone = this.getCurrentZone();
      if (newZone.id > this.run.zoneId) {
        this.run.zoneId = newZone.id;
        this.run.peakZone = Math.max(this.run.peakZone, newZone.id);
        if (newZone.id >= 3) this.audio.playZoneDrop();
        else this.audio.playZoneShift();
        if (newZone.id === 2) {
          this.triggerTransmission("AARYAN", "AR-02", "Zone 02 live. Splitters & Blinkers entering orbit.", "cyan");
        } else if (newZone.id === 3) {
          this.unlockMedal("zone3");
          this.triggerTransmission("AARYAN", "AR-02", "Threat spike incoming — push to Zone 04.", "gold");
        } else if (newZone.id === 4) {
          this.unlockMedal("zone4");
          this.triggerTransmission("AKSHIT", "AK-01", "Singularity Zone reached. Pure instinct from here.", "gold");
        }
        this.spawnShockwave(0, 0, newZone.hex, 420, 4);
        this.ui.triggerChromaticFlash("gold");
        this.ui.showCallout(`ENTERING ${newZone.callout}`, "gold");
      }

      // Feed live Combo & Zone into Dynamic Web Audio Layers
      this.audio.setIntensity(this.run.combo, this.run.zoneId);

      // v5.0 Active Core Module Timers & Nanite Regen
      this.run.chronoFreezeTimer = Math.max(0, this.run.chronoFreezeTimer - dt);
      this.run.fortressDomeTimer = Math.max(0, this.run.fortressDomeTimer - dt);

      const regenRate = this.getStat("naniteRegen");
      if (!this.run.glassCannon && regenRate > 0 && this.run.combo >= 2.0 && this.run.hp < this.run.maxHp) {
        this.run.hp = Math.min(this.run.maxHp, this.run.hp + regenRate * dt);
      }

      if (this.run.overdriveTimer > 0) {
        this.run.overdriveTimer = Math.max(0, this.run.overdriveTimer - dt);
        if (this.run.overdriveTimer === 0) {
          document.body.classList.remove("overdrive-active");
          this._syncMusicMode();
          // Supernova Exit Overclock: free golden shockwave clearing nearby bullets!
          if (this.hasOverclock("solarCapacitor")) {
            this.spawnShockwave(0, 0, COLORS.gold, 280, 4.5);
            this.audio.playPerfectDeflect(4);
            for (let pi = this.projectiles.length - 1; pi >= 0; pi--) {
              if (Math.hypot(this.projectiles[pi].x, this.projectiles[pi].y) <= 280) {
                this.spawnParticles(this.projectiles[pi].x, this.projectiles[pi].y, COLORS.gold, 6, 150);
                this.projectiles.splice(pi, 1);
              }
            }
          }
        }
      }

      if (this.run.cryoSlowTimer > 0) {
        this.run.cryoSlowTimer = Math.max(0, this.run.cryoSlowTimer - dt);
      }

      let enemyDt = dt;
      if (this.run.overdriveTimer > 0) enemyDt *= Math.max(0.54, 0.72 - (this.save.data.upgrades.solarCapacitor || 0) * 0.03);
      if (this.run.cryoSlowTimer > 0) enemyDt *= 0.65;
      if (this.run.chronoFreezeTimer > 0) enemyDt *= 0.06;

      if (this.run.combo > 1.0) {
        this.run.comboTimer -= dt;
        if (this.run.comboTimer <= 0) this.run.combo = 1.0;
      }

      // Act II & Act III Escalation Callouts
      const curAct = this.getPacingAct();
      if (curAct > this.run.pacingAct) {
        this.run.pacingAct = curAct;
        if (curAct === 2) {
          this.ui.showCallout("ACT II // NEW THREAT ARCHETYPES INCOMING", "gold");
        } else if (curAct === 3) {
          this.ui.showCallout("ACT III // 360° OVERLOAD — THREATS FROM ALL ANGLES!", "crimson");
        }
      }

      // First Roguelite Draft at 32s so players power up right before Act II
      if (!this.run.earlyDraftDone && this.run.time >= 32 && !this.boss) {
        this.run.earlyDraftDone = true;
        this.openDraft();
        return;
      }

      // Sector Events begin in Act II+ (46s+) so early game stays crisp and intuitive
      if (this.run.mode !== "bossrush") {
        if (this.run.activeEvent) {
          this.run.activeEvent.timer -= dt;
          if (this.run.activeEvent.timer <= 0) this.run.activeEvent = null;
        } else if (!this.boss && this.run.time >= Math.max(46, this.run.nextEventTime)) {
          this.run.nextEventTime = this.run.time + 44;
          this.triggerSectorEvent();
        }
      }

      if (!this.boss && this.run.time >= this.run.nextBossTime) {
        if (this.run.mode !== "bossrush") this.run.nextBossTime += 65;
        else this.run.nextBossTime = Infinity;
        this.spawnNamedBoss();
      }

      this.run.spawnTimer -= dt;
      if (this.run.spawnTimer <= 0) {
        const surgeMult = this.run.activeEvent && this.run.activeEvent.id === "solarSurge" ? 0.78 : 1;
        let baseInterval;
        if (curAct === 1) {
          baseInterval = lerp(1.85, 1.40, clamp(this.run.time / 40, 0, 1));
        } else if (curAct === 2) {
          baseInterval = lerp(1.32, 0.96, clamp((this.run.time - 40) / 50, 0, 1));
        } else {
          baseInterval = Math.max(0.50, 0.92 - Math.max(0, this.run.tier - 4) * 0.08);
        }
        baseInterval *= surgeMult;

        if (this.run.mode === "bossrush") this.run.spawnTimer = 3.8;
        else this.run.spawnTimer = this.boss ? baseInterval * 2.55 : baseInterval * this.seededRand(0.88, 1.15);
        this.spawnEnemy();
      }

      if (this.hasAugment("orbitalDrone")) {
        this.run.droneAngle = normalizeAngle(this.run.droneAngle + dt * 2.1);
        this._updateOrbitalDrone();
      }

      this._updateBoss(enemyDt, dt);
      this._updateEnemies(enemyDt);
      this._updateProjectiles(enemyDt);
      this._updateRicochets(dt);

      this.ui.updateCombatHUD(this.run, this.deflectCooldown, this.deflectActiveTimer, targetZone);
    }

    _updateOrbitalDrone() {
      const count = this.augmentCount("orbitalDrone");
      const droneR = this.shieldRadius + 30;
      for (let dIdx = 0; dIdx < count; dIdx++) {
        const a = this.run.droneAngle + (dIdx * Math.PI * 2) / count;
        const dx = Math.cos(a) * droneR;
        const dy = Math.sin(a) * droneR;
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
          const p = this.projectiles[i];
          if (dist(dx, dy, p.x, p.y) <= 18 + p.radius) {
            this.spawnParticles(p.x, p.y, COLORS.cyan, 8, 150);
            this.audio.playPassiveBlock();
            this.addScore(40, "DRONE", p.x, p.y, COLORS.cyan);
            this.projectiles.splice(i, 1);
          }
        }
        for (let i = this.enemies.length - 1; i >= 0; i--) {
          const e = this.enemies[i];
          if (e.type !== "sniper" && dist(dx, dy, e.x, e.y) <= 18 + e.radius) {
            this.destroyEnemy(i, true, "DRONE");
          }
        }
      }
    }

    _updateBoss(enemyDt, realDt) {
      const b = this.boss;
      if (!b) return;

      b.enterProgress = Math.min(1, b.enterProgress + realDt * 1.15);
      const ease = 1 - Math.pow(1 - b.enterProgress, 3);
      b.radius = lerp(b.spawnRadius, b.targetRadius, ease);

      if (b.kind === "omegaRing") {
        b.rotation += b.rotSpeed * enemyDt;
        for (const n of b.nodes) {
          n.flash = Math.max(0, n.flash - realDt * 3.5);
          n.charge = Math.max(0, n.charge - realDt * 1.5);
        }
        if (b.enterProgress >= 0.95) {
          b.fireTimer -= enemyDt;
          if (b.fireTimer <= 0) {
            b.fireTimer = b.fireInterval;
            const shots = b.cycle >= 1 ? 2 : 1;
            const baseIdx = Math.floor(this.rng() * b.nodes.length);
            for (let s = 0; s < shots; s++) {
              const node = b.nodes[(baseIdx + s * Math.floor(b.nodes.length / 2)) % b.nodes.length];
              node.charge = 1.0;
              const a = b.rotation + node.offsetAngle;
              const speed = 225 + b.cycle * 22;
              this.projectiles.push({
                kind: "bossOrb",
                x: Math.cos(a) * b.radius,
                y: Math.sin(a) * b.radius,
                vx: -Math.cos(a) * speed,
                vy: -Math.sin(a) * speed,
                radius: 8,
                damage: 15,
                color: COLORS.crimson,
                life: 4.5
              });
            }
            this.audio.playSniperFire();
          }
        }
      } else if (b.kind === "railSovereign") {
        b.flash = Math.max(0, b.flash - realDt * 3.5);
        if (b.enterProgress < 0.95) return;

        b.phaseTimer -= enemyDt;
        if (b.phase === "LOCKING") {
          b.angle += 0.25 * b.sweepDir * enemyDt;
          if (b.phaseTimer <= 0) {
            b.phase = "SWEEPING";
            b.phaseTimer = 2.6;
            this.audio.playSniperFire();
            this.ui.showCallout("RAIL SOVEREIGN // TRACK & DEFLECT SWEEP BEAMS", "crimson");
          }
        } else if (b.phase === "SWEEPING") {
          b.angle += (0.58 + b.cycle * 0.1) * b.sweepDir * enemyDt;
          const beams = [b.angle, normalizeAngle(b.angle + Math.PI)];
          for (const beamA of beams) {
            if (this.isAngleCoveredByShield(beamA)) {
              const bx = Math.cos(beamA) * this.shieldRadius;
              const by = Math.sin(beamA) * this.shieldRadius;
              this.shieldImpactFlash = 0.65;
              this.run.novaCharge = Math.min(100, this.run.novaCharge + 24 * this.getNovaRate() * realDt);
              if (Math.random() < 0.45) {
                this.spawnParticles(bx, by, this.deflectActiveTimer > 0 ? COLORS.gold : this.getSkin().primary, 2, 160);
              }
              if (this.deflectActiveTimer > 0 && this.beamCounterCd <= 0) {
                this.beamCounterCd = 0.32;
                this.audio.playPerfectDeflect(this.run.combo);
                this.run.deflects++;
                this.bumpCombo(0.4);
                this.spawnShockwave(bx, by, COLORS.gold, 95, 3);
                this.ricochets.push({
                  x: bx, y: by,
                  vx: Math.cos(beamA) * 860,
                  vy: Math.sin(beamA) * 860,
                  damage: Math.round(3 * this.getRicochetMult()),
                  pierce: 1,
                  rallyCount: 0,
                  life: 1.2,
                  trail: []
                });
              }
            } else if (this.beamDamageTick <= 0) {
              this.beamDamageTick = 0.28;
              this.damageCore(7, Math.cos(beamA) * this.coreRadius, Math.sin(beamA) * this.coreRadius);
            }
          }
          if (b.phaseTimer <= 0) {
            b.phase = "COOLDOWN";
            b.phaseTimer = 1.5;
            b.sweepDir *= -1;
          }
        } else {
          b.angle += 0.42 * b.sweepDir * enemyDt;
          b.orbTimer -= enemyDt;
          if (b.orbTimer <= 0) {
            b.orbTimer = 0.72;
            const a = b.angle;
            this.projectiles.push({
              kind: "bossOrb",
              x: Math.cos(a) * b.radius,
              y: Math.sin(a) * b.radius,
              vx: -Math.cos(a) * 240,
              vy: -Math.sin(a) * 240,
              radius: 8,
              damage: 14,
              color: COLORS.crimson,
              life: 4.0
            });
            this.audio.playSniperFire();
          }
          if (b.phaseTimer <= 0) {
            b.phase = "LOCKING";
            b.phaseTimer = 1.45;
            this.audio.playSniperCharge();
          }
        }
      } else if (b.kind === "prismWarden") {
        b.flash = Math.max(0, b.flash - realDt * 3.5);
        b.mirrorFlash = Math.max(0, b.mirrorFlash - realDt * 3.5);
        b.angle += b.orbitSpeed * enemyDt;
        if (b.enterProgress < 0.95) return;

        b.fireTimer -= enemyDt;
        if (b.fireTimer <= 0) {
          b.fireTimer = Math.max(0.95, 1.45 - b.cycle * 0.14);
          const bx = Math.cos(b.angle) * b.radius;
          const by = Math.sin(b.angle) * b.radius;
          const toCore = Math.atan2(-by, -bx);
          this.projectiles.push({
            kind: "prismBolt",
            x: bx, y: by,
            vx: Math.cos(toCore) * 275,
            vy: Math.sin(toCore) * 275,
            radius: 8,
            damage: 16,
            rallyCount: 0,
            color: COLORS.crimson,
            life: 4.5
          });
          this.audio.playSniperFire();
        }
      }
    }

    _updateEnemies(dt) {
      const gravityActive = this.run.activeEvent && this.run.activeEvent.id === "gravityWell";
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        if (!e) continue;

        if (e.type === "dart" || e.type === "splitter") {
          if (e.telegraph > 0) {
            e.telegraph -= dt;
            continue;
          }
          const d = Math.hypot(e.x, e.y);
          const dirToCore = Math.atan2(-e.y, -e.x);
          const gravCurve = gravityActive ? 0.44 * clamp((d - 95) / 240, 0, 1) : 0;
          const moveAngle = dirToCore + (e.curveDir ? e.curveDir * 0.24 * clamp((d - 110) / 260, 0, 1) : 0) + gravCurve;
          e.x += Math.cos(moveAngle) * e.speed * dt;
          e.y += Math.sin(moveAngle) * e.speed * dt;
          if (e.type === "splitter") e.spin += dt * 2.4;

          if (e.type === "dart") {
            e.trail.push({ x: e.x, y: e.y });
            if (e.trail.length > 7) e.trail.shift();
          }

          const newDist = Math.hypot(e.x, e.y);
          if (newDist <= this.shieldRadius + e.radius && newDist >= this.shieldRadius - 14) {
            const angFromCore = Math.atan2(e.y, e.x);
            const res = this.handleShieldIntercept(e.x, e.y, angFromCore, e, e.type);
            if (res) {
              const currIdx = this.enemies.indexOf(e);
              if (currIdx !== -1) this.destroyEnemy(currIdx, res === "PERFECT", res);
              i = Math.min(i, this.enemies.length);
              continue;
            }
          }

          if (newDist <= this.coreRadius + e.radius - 2) {
            this.damageCore(e.damage || (e.type === "splitter" ? 16 : 10), e.x, e.y);
            this.enemies.splice(i, 1);
            continue;
          }
        } else if (e.type === "blinker") {
          // PHASE BLINKER STATE MACHINE
          if (e.telegraph > 0) {
            e.telegraph -= dt;
            continue;
          }
          const d = Math.hypot(e.x, e.y);
          if (e.state === "APPROACH") {
            const toCore = Math.atan2(-e.y, -e.x);
            e.x += Math.cos(toCore) * e.speed * dt;
            e.y += Math.sin(toCore) * e.speed * dt;
            if (Math.hypot(e.x, e.y) <= e.blinkTriggerR) {
              e.state = "CHARGING";
              e.timer = 0.52;
            }
          } else if (e.state === "CHARGING") {
            e.timer -= dt;
            if (e.timer <= 0) {
              // Execute crisp phase blink sideways along orbit!
              const oldX = e.x, oldY = e.y;
              const curAngle = Math.atan2(e.y, e.x);
              const curR = Math.hypot(e.x, e.y);
              const nextAngle = normalizeAngle(curAngle + e.blinkOffset);
              e.x = Math.cos(nextAngle) * curR;
              e.y = Math.sin(nextAngle) * curR;
              this.blinkTrails.push({ x1: oldX, y1: oldY, x2: e.x, y2: e.y, life: 0.45, maxLife: 0.45 });
              this.spawnParticles(oldX, oldY, "#C084FC", 8, 120);
              this.spawnParticles(e.x, e.y, COLORS.gold, 10, 140);
              this.audio.playPhaseBlink();
              e.state = "PAUSE";
              e.timer = 0.38; // Fair human reaction window after blink
            }
          } else if (e.state === "PAUSE") {
            e.timer -= dt;
            if (e.timer <= 0) e.state = "LUNGE";
          } else if (e.state === "LUNGE") {
            const toCore = Math.atan2(-e.y, -e.x);
            e.x += Math.cos(toCore) * e.lungeSpeed * dt;
            e.y += Math.sin(toCore) * e.lungeSpeed * dt;
            e.trail.push({ x: e.x, y: e.y });
            if (e.trail.length > 8) e.trail.shift();
          }

          const newDist = Math.hypot(e.x, e.y);
          if (newDist <= this.shieldRadius + e.radius && newDist >= this.shieldRadius - 14) {
            const angFromCore = Math.atan2(e.y, e.x);
            const res = this.handleShieldIntercept(e.x, e.y, angFromCore, e, "blinker");
            if (res) {
              const currIdx = this.enemies.indexOf(e);
              if (currIdx !== -1) this.destroyEnemy(currIdx, res === "PERFECT", res);
              i = Math.min(i, this.enemies.length);
              continue;
            }
          }
          if (newDist <= this.coreRadius + e.radius - 2) {
            this.damageCore(e.damage || 14, e.x, e.y);
            this.enemies.splice(i, 1);
            continue;
          }
        } else if (e.type === "sniper") {
          const d = Math.hypot(e.x, e.y);
          if (e.state === "APPROACH") {
            const a = Math.atan2(e.y, e.x);
            const nextD = Math.max(e.targetR, d - 190 * dt);
            e.x = Math.cos(a) * nextD;
            e.y = Math.sin(a) * nextD;
            if (nextD <= e.targetR + 2) {
              e.state = "LOCKING";
              e.lockTimer = 0;
              e.chargedAudio = false;
            }
          } else if (e.state === "LOCKING") {
            const a = Math.atan2(e.y, e.x) + e.orbitSpeed * dt * 0.45;
            e.x = Math.cos(a) * e.targetR;
            e.y = Math.sin(a) * e.targetR;
            e.lockTimer += dt;
            if (!e.chargedAudio && e.lockTimer >= e.lockDuration - 0.36) {
              e.chargedAudio = true;
              this.audio.playSniperCharge();
            }
            if (e.lockTimer >= e.lockDuration) {
              const fireA = Math.atan2(-e.y, -e.x);
              this.projectiles.push({
                kind: "sniperBolt",
                owner: e,
                x: e.x, y: e.y,
                vx: Math.cos(fireA) * 510,
                vy: Math.sin(fireA) * 510,
                radius: 6.5,
                damage: 15,
                color: COLORS.crimson,
                life: 2.2
              });
              this.audio.playSniperFire();
              e.state = "COOLDOWN";
              e.lockTimer = 1.65;
            }
          } else if (e.state === "COOLDOWN") {
            const a = Math.atan2(e.y, e.x) + e.orbitSpeed * dt;
            e.x = Math.cos(a) * e.targetR;
            e.y = Math.sin(a) * e.targetR;
            e.lockTimer -= dt;
            if (e.lockTimer <= 0) {
              e.state = "LOCKING";
              e.lockTimer = 0;
              e.chargedAudio = false;
            }
          }
        }
      }
    }

    _updateProjectiles(dt) {
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        p.life -= dt;
        if (p.homing) {
          const toCore = Math.atan2(-p.y, -p.x);
          p.vx = lerp(p.vx, Math.cos(toCore) * p.speed, Math.min(1, dt * 3.8));
          p.vy = lerp(p.vy, Math.sin(toCore) * p.speed, Math.min(1, dt * 3.8));
        }

        const prevD = Math.hypot(p.x, p.y);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const currD = Math.hypot(p.x, p.y);

        const crossedShield = prevD >= this.shieldRadius - 8 && currD <= this.shieldRadius + p.radius + 6;
        if (crossedShield) {
          const ang = Math.atan2(p.y, p.x);
          const res = this.handleShieldIntercept(p.x, p.y, ang, p, p.kind);
          if (res) {
            this.projectiles.splice(i, 1);
            continue;
          }
        }

        if (currD <= this.coreRadius + p.radius - 2) {
          this.damageCore(p.damage || 12, p.x, p.y);
          this.projectiles.splice(i, 1);
          continue;
        }

        if (p.life <= 0) this.projectiles.splice(i, 1);
      }
    }

    _updateRicochets(dt) {
      for (let i = this.ricochets.length - 1; i >= 0; i--) {
        const r = this.ricochets[i];
        r.life -= dt;
        // Ricochet Overdrive OC: Homing Seekers gently curve toward nearest enemy or boss!
        if (this.hasOverclock("ricochetPower")) {
          let tx = null, ty = null, bestD = 320;
          for (const e of this.enemies) {
            const dd = dist(r.x, r.y, e.x, e.y);
            if (dd < bestD) { bestD = dd; tx = e.x; ty = e.y; }
          }
          if (tx === null && this.boss && this.boss.kind !== "omegaRing") {
            tx = Math.cos(this.boss.angle) * this.boss.radius;
            ty = Math.sin(this.boss.angle) * this.boss.radius;
          }
          if (tx !== null) {
            const curSp = Math.hypot(r.vx, r.vy) || 800;
            const curA = Math.atan2(r.vy, r.vx);
            const wantA = Math.atan2(ty - r.y, tx - r.x);
            const diffA = normalizeAngle(wantA - curA);
            const nextA = curA + clamp(diffA, -dt * 5.2, dt * 5.2);
            r.vx = Math.cos(nextA) * curSp;
            r.vy = Math.sin(nextA) * curSp;
          }
        }
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        let consumed = false;
        for (let j = this.enemies.length - 1; j >= 0; j--) {
          const e = this.enemies[j];
          if (dist(r.x, r.y, e.x, e.y) <= e.radius + 14) {
            e.hp -= r.damage;
            if (e.hp <= 0) this.destroyEnemy(j, true, "RICOCHET");
            else this.spawnParticles(e.x, e.y, COLORS.gold, 8, 170);
            r.pierce--;
            if (r.pierce <= 0) { consumed = true; break; }
          }
        }

        if (!consumed && this.boss) {
          const b = this.boss;
          if (b.kind === "omegaRing") {
            if (Math.abs(Math.hypot(r.x, r.y) - b.radius) <= 22) {
              this.damageBoss(Math.max(2, r.damage), r.x, r.y, false);
              consumed = true;
            }
          } else if (b.kind === "railSovereign") {
            const pylons = [
              { x: Math.cos(b.angle) * b.radius, y: Math.sin(b.angle) * b.radius },
              { x: Math.cos(b.angle + Math.PI) * b.radius, y: Math.sin(b.angle + Math.PI) * b.radius }
            ];
            for (const py of pylons) {
              if (dist(r.x, r.y, py.x, py.y) <= 28) {
                this.damageBoss(Math.max(2, r.damage), py.x, py.y, false);
                consumed = true;
                break;
              }
            }
          } else if (b.kind === "prismWarden") {
            const wx = Math.cos(b.angle) * b.radius;
            const wy = Math.sin(b.angle) * b.radius;
            if (dist(r.x, r.y, wx, wy) <= 32) {
              const canReflect = (r.rallyCount || 0) < 2 && Math.random() < 0.58;
              if (canReflect) {
                const nextRally = (r.rallyCount || 0) + 1;
                b.mirrorFlash = 1.0;
                this.audio.playPrismRally(nextRally);
                this.spawnShockwave(wx, wy, COLORS.gold, 75, 2.5);
                this.floatingTexts.push({ x: wx, y: wy - 20, text: `MIRROR PARRY!`, color: COLORS.gold, life: 0.75, maxLife: 0.75, vy: -26 });
                const toCore = Math.atan2(-wy, -wx);
                const retSpeed = 335 + nextRally * 95;
                this.projectiles.push({
                  kind: "rallyBolt",
                  x: wx, y: wy,
                  vx: Math.cos(toCore) * retSpeed,
                  vy: Math.sin(toCore) * retSpeed,
                  radius: 10,
                  damage: 20,
                  rallyCount: nextRally,
                  color: COLORS.gold,
                  life: 3.5
                });
              } else {
                const dmg = (r.rallyCount || 0) > 0 ? 5 + r.rallyCount * 3 : Math.max(2, r.damage);
                this.damageBoss(dmg, wx, wy, false);
              }
              consumed = true;
            }
          }
        }

        if (consumed || r.life <= 0 || Math.hypot(r.x, r.y) > 900) this.ricochets.splice(i, 1);
      }
    }

    _updateVisualFX(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= Math.pow(0.08, dt);
        p.vy *= Math.pow(0.08, dt);
        p.life -= dt;
        if (p.life <= 0) this.particles.splice(i, 1);
      }

      for (let i = this.shockwaves.length - 1; i >= 0; i--) {
        const s = this.shockwaves[i];
        s.life -= dt;
        const t = 1 - s.life / s.maxLife;
        s.radius = lerp(8, s.maxRadius, 1 - Math.pow(1 - t, 3));
        if (s.life <= 0) this.shockwaves.splice(i, 1);
      }

      for (let i = this.lightningBolts.length - 1; i >= 0; i--) {
        this.lightningBolts[i].life -= dt;
        if (this.lightningBolts[i].life <= 0) this.lightningBolts.splice(i, 1);
      }

      for (let i = this.blinkTrails.length - 1; i >= 0; i--) {
        this.blinkTrails[i].life -= dt;
        if (this.blinkTrails[i].life <= 0) this.blinkTrails.splice(i, 1);
      }

      for (let i = this.hexWaves.length - 1; i >= 0; i--) {
        const hw = this.hexWaves[i];
        hw.life -= dt;
        const t = 1 - hw.life / hw.maxLife;
        hw.radius = lerp(14, hw.maxRadius, 1 - Math.pow(1 - t, 3));
        if (hw.life <= 0) this.hexWaves.splice(i, 1);
      }

      for (let i = this.streakRays.length - 1; i >= 0; i--) {
        this.streakRays[i].life -= dt;
        if (this.streakRays[i].life <= 0) this.streakRays.splice(i, 1);
      }

      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const f = this.floatingTexts[i];
        f.y += f.vy * dt;
        f.life -= dt;
        if (f.life <= 0) this.floatingTexts.splice(i, 1);
      }
    }

    /* ----------------------------------------------------------------------
       6. CANVAS 2D AUDIO-REACTIVE & SPECTRUM RENDERER
       ---------------------------------------------------------------------- */
    render() {
      const ctx = this.ctx;
      ctx.save();
      ctx.scale(this.dpr, this.dpr);

      ctx.fillStyle = COLORS.obsidian;
      ctx.fillRect(0, 0, this.width, this.height);

      const sx = this.cam.shake > 0 ? rand(-this.cam.shake, this.cam.shake) : 0;
      const sy = this.cam.shake > 0 ? rand(-this.cam.shake, this.cam.shake) : 0;
      ctx.translate(this.cam.x + sx, this.cam.y + sy);
      ctx.scale(this.cam.zoom, this.cam.zoom);

      // 1. Audio-Reactive 4-Zone Threat Spectrum Grid
      this._drawTacticalGrid(ctx);

      // 2. Named Boss
      if (this.boss) this._drawBoss(ctx, this.boss);

      // 2b. Kill-Streak Starburst Rays & Hidden Architect Orbital Watermark
      for (const ray of this.streakRays) {
        const a = clamp(ray.life / ray.maxLife, 0, 1);
        ctx.save();
        ctx.strokeStyle = ray.color;
        ctx.globalAlpha = a * 0.55;
        ctx.lineWidth = 2.2 * a;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ray.angle) * (this.shieldRadius + 10), Math.sin(ray.angle) * (this.shieldRadius + 10));
        ctx.lineTo(Math.cos(ray.angle) * (this.shieldRadius + ray.length), Math.sin(ray.angle) * (this.shieldRadius + ray.length));
        ctx.stroke();
        ctx.restore();
      }

      if (this.run.chronoFreezeTimer > 0) {
        ctx.save();
        ctx.fillStyle = "rgba(125, 211, 252, 0.065)";
        ctx.beginPath();
        ctx.arc(0, 0, 520, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(125, 211, 252, 0.35)";
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.arc(0, 0, 310, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Easter Egg 3: Atmospheric Orbital Architect Watermark in Zone 04 / Overdrive / Showcase!
      if (this.architectShowcaseTimer > 0 || (this.state === "TITLE" && this.titleIdleTimer >= 15) || this.run.overdriveTimer > 0 || this.run.zoneId >= 4) {
        this._drawArchitectOrbitalEgg(ctx);
      }

      // 3. Shockwaves & Hex Waves
      for (const hw of this.hexWaves) {
        const a = clamp(hw.life / hw.maxLife, 0, 1);
        ctx.save();
        ctx.translate(hw.x, hw.y);
        ctx.rotate(hw.rot + (1 - a) * 0.6);
        ctx.beginPath();
        for (let k = 0; k <= 6; k++) {
          const ang = (k / 6) * Math.PI * 2;
          const px = Math.cos(ang) * hw.radius;
          const py = Math.sin(ang) * hw.radius;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = hw.color;
        ctx.globalAlpha = a * 0.85;
        ctx.lineWidth = 2.6 * a + 0.6;
        ctx.stroke();
        ctx.restore();
      }

      for (const s of this.shockwaves) {
        const alpha = clamp(s.life / s.maxLife, 0, 1);
        ctx.save();
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = alpha * 0.85;
        ctx.lineWidth = s.lineWidth * alpha + 0.5;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Phase Blinker Glitch Trails & Tesla Lightning Arcs
      for (const bt of this.blinkTrails) {
        const a = clamp(bt.life / bt.maxLife, 0, 1);
        ctx.save();
        ctx.strokeStyle = "#C084FC";
        ctx.globalAlpha = a * 0.9;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(bt.x1, bt.y1);
        ctx.lineTo(bt.x2, bt.y2);
        ctx.stroke();
        ctx.restore();
      }

      for (const lb of this.lightningBolts) {
        const a = clamp(lb.life / lb.maxLife, 0, 1);
        ctx.save();
        ctx.strokeStyle = COLORS.cyan;
        ctx.globalAlpha = a;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(lb.x1, lb.y1);
        ctx.lineTo((lb.x1 + lb.x2) * 0.5 + rand(-18, 18), (lb.y1 + lb.y2) * 0.5 + rand(-18, 18));
        ctx.lineTo(lb.x2, lb.y2);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Enemies, Projectiles, Ricochets
      for (const e of this.enemies) this._drawEnemy(ctx, e);
      for (const p of this.projectiles) this._drawProjectile(ctx, p);
      for (const r of this.ricochets) this._drawRicochet(ctx, r);

      // 6. Blackout Protocol Darkness Mask
      if (this.run.activeEvent && this.run.activeEvent.id === "blackout") {
        this._drawBlackoutMask(ctx);
      }

      // 7. Edge Threat Indicators (360° Micro-Chevrons Around Shield Orbit)
      if (this.state === "PLAYING") {
        this._drawEdgeThreatIndicators(ctx);
      }

      // 8. Orbital Drone Augment
      if (this.state === "PLAYING" && this.hasAugment("orbitalDrone")) {
        this._drawOrbitalDrones(ctx);
      }

      // 9. Dark-Matter Core & 360° Plasma Shield(s) with Cosmetic Skins
      this._drawCore(ctx);
      this._drawShield(ctx);

      // 9a. Mobile Touch-Drag Tactile Reticle (shows exact finger aim vector while dragging)
      if (this.touchAimActive) {
        const wmx = (this.mouse.x - this.cam.x) / this.cam.zoom;
        const wmy = (this.mouse.y - this.cam.y) / this.cam.zoom;
        const skinCol = this.getSkin().primary;
        ctx.save();
        ctx.strokeStyle = skinCol;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(wmx, wmy, 20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = skinCol;
        ctx.beginPath();
        ctx.arc(wmx, wmy, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 9b. Clean Standby Hangar Label on Title Screen so players never think a round glitched
      if (this.state === "TITLE") {
        this._drawTitleStandbyHud(ctx);
      }

      // 10. Particles & Floating Telemetry
      for (const p of this.particles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
        ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      ctx.font = "700 11px 'JetBrains Mono', Consolas, monospace";
      ctx.textAlign = "center";
      for (const f of this.floatingTexts) {
        ctx.globalAlpha = clamp(f.life / f.maxLife, 0, 1);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;

      ctx.restore();
    }

    _drawTacticalGrid(ctx) {
      const goldenGrid = this.run.overdriveTimer > 0 || (this.run.activeEvent && this.run.activeEvent.id === "solarSurge");
      const idleAnomaly = this.state === "TITLE" && this.titleIdleTimer >= 15;
      const activeRgb = goldenGrid ? [255, 184, 0] : this.zoneRgb;
      const pulse = this.audioPulse;
      const px = this.parallax.x;
      const py = this.parallax.y;

      // Depth Layer 0: Parallax Ambient Nebula Halo
      const bgHalo = ctx.createRadialGradient(-px * 18, -py * 18, 50, -px * 18, -py * 18, 410 + pulse * 45);
      bgHalo.addColorStop(0, rgbStr(idleAnomaly ? [255, 184, 0] : activeRgb, 0.06 + pulse * 0.045));
      bgHalo.addColorStop(1, "rgba(6, 9, 15, 0)");
      ctx.fillStyle = bgHalo;
      ctx.beginPath();
      ctx.arc(-px * 18, -py * 18, 440, 0, Math.PI * 2);
      ctx.fill();

      // Depth Layer 1: Parallax Polar Radar Rings (Shield Ring stays locked at 0,0 for pixel-exact gameplay!)
      const rings = [this.shieldRadius, 175 + pulse * 5, 275 + pulse * 8, 390 + pulse * 10];
      ctx.lineWidth = 1;
      for (let i = 0; i < rings.length; i++) {
        const ox = i === 0 ? 0 : -px * (i * 5.5);
        const oy = i === 0 ? 0 : -py * (i * 5.5);
        ctx.beginPath();
        ctx.arc(ox, oy, rings[i], 0, Math.PI * 2);
        if (i === 0) {
          ctx.setLineDash([4, 6]);
          ctx.strokeStyle = rgbStr(activeRgb, 0.16 + pulse * 0.12);
        } else {
          ctx.setLineDash([]);
          ctx.strokeStyle = rgbStr(activeRgb, 0.06 + pulse * 0.07);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // v6.0 15-Second Title Idle Golden Radar Sweep + Orbital Telemetry!
      if (idleAnomaly) {
        const sweepAlpha = clamp((this.titleIdleTimer - 15) / 1.8, 0, 1);
        const sweepA = (this.clock * 0.65) % (Math.PI * 2);
        ctx.save();
        ctx.globalAlpha = sweepAlpha * 0.22;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 385, sweepA - 0.42, sweepA);
        ctx.closePath();
        ctx.fillStyle = COLORS.gold;
        ctx.fill();

        ctx.globalAlpha = sweepAlpha * 0.72;
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(sweepA) * 385, Math.sin(sweepA) * 385);
        ctx.stroke();
        ctx.restore();
      }

      if (this.run.activeEvent && this.run.activeEvent.id === "gravityWell") {
        ctx.save();
        ctx.rotate(this.clock * 0.9);
        ctx.strokeStyle = rgbStr(activeRgb, 0.18);
        ctx.lineWidth = 1.2;
        for (let arm = 0; arm < 4; arm++) {
          ctx.beginPath();
          for (let t = 0; t < 24; t++) {
            const rr = 110 + t * 14;
            const aa = arm * (Math.PI / 2) + t * 0.15;
            if (t === 0) ctx.moveTo(Math.cos(aa) * rr, Math.sin(aa) * rr);
            else ctx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.strokeStyle = rgbStr(activeRgb, 0.045 + pulse * 0.03);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 105 - px * 4, Math.sin(a) * 105 - py * 4);
        ctx.lineTo(Math.cos(a) * 480 - px * 16, Math.sin(a) * 480 - py * 16);
        ctx.stroke();
      }

      // Depth Layer 2: Multi-Depth Parallax Starfield Dust
      for (const d of this.ambientDust) {
        const depth = (d.radius / 620) * 26;
        ctx.fillStyle = goldenGrid || idleAnomaly || d.gold ? COLORS.gold : rgbStr(activeRgb, 1);
        ctx.globalAlpha = clamp(d.alpha + pulse * 0.18, 0, 0.78);
        ctx.fillRect(Math.cos(d.angle) * d.radius - px * depth, Math.sin(d.angle) * d.radius - py * depth, d.size, d.size);
      }
      ctx.globalAlpha = 1;
    }

    _drawTitleStandbyHud(ctx) {
      const skin = this.getSkin();
      const pulse = 0.58 + Math.sin(this.clock * 2.6) * 0.22;
      ctx.save();
      ctx.textAlign = "center";

      // Subtle holographic bracket line beneath the shield ring
      const yBase = this.shieldRadius + 46;
      ctx.strokeStyle = `rgba(${skin.glowRgb}, 0.28)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-64, yBase - 12);
      ctx.lineTo(64, yBase - 12);
      ctx.stroke();

      ctx.font = "700 10.5px 'JetBrains Mono', Consolas, monospace";
      ctx.fillStyle = skin.primary;
      ctx.globalAlpha = 0.85;
      ctx.fillText("LIVE HANGAR · STANDBY", 0, yBase + 2);

      ctx.font = "600 10px 'Inter', system-ui, sans-serif";
      ctx.fillStyle = COLORS.muted;
      ctx.globalAlpha = pulse;
      ctx.fillText("CLICK  [ PLAY GAME ]  ON THE LEFT TO START", 0, yBase + 18);
      ctx.restore();
    }

    _drawEdgeThreatIndicators(ctx) {
      const indicatorR = this.shieldRadius + 22;
      const drawPip = (angle, color, urgent) => {
        const px = Math.cos(angle) * indicatorR;
        const py = Math.sin(angle) * indicatorR;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(urgent ? 7 : 5, 0);
        ctx.lineTo(-3, urgent ? -4.5 : -3.2);
        ctx.lineTo(-1, 0);
        ctx.lineTo(-3, urgent ? 4.5 : 3.2);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.globalAlpha = urgent ? 0.92 : 0.65;
        ctx.fill();
        ctx.restore();
      };

      for (const e of this.enemies) {
        const d = Math.hypot(e.x, e.y);
        if (e.type === "sniper" && e.state === "LOCKING") {
          drawPip(Math.atan2(e.y, e.x), COLORS.gold, e.lockTimer / e.lockDuration > 0.72);
        } else if (e.type === "blinker" && (e.state === "PAUSE" || e.state === "LUNGE")) {
          drawPip(Math.atan2(e.y, e.x), "#C084FC", true);
        } else if (d < 290 && d > this.shieldRadius + 16) {
          drawPip(Math.atan2(e.y, e.x), COLORS.crimson, d < 175);
        }
      }

      for (const p of this.projectiles) {
        const d = Math.hypot(p.x, p.y);
        if (d > this.shieldRadius + 14 && d < 360) {
          drawPip(Math.atan2(p.y, p.x), p.kind === "rallyBolt" || p.kind === "sniperBolt" ? COLORS.gold : COLORS.crimson, true);
        }
      }
    }

    _drawBlackoutMask(ctx) {
      const grad = ctx.createRadialGradient(0, 0, this.shieldRadius + 40, 0, 0, 320);
      grad.addColorStop(0, "rgba(6, 9, 15, 0.0)");
      grad.addColorStop(0.55, "rgba(6, 9, 15, 0.72)");
      grad.addColorStop(1, "rgba(6, 9, 15, 0.94)");
      ctx.fillStyle = grad;
      ctx.fillRect(-700, -700, 1400, 1400);

      for (const e of this.enemies) {
        ctx.fillStyle = e.type === "blinker" ? "#C084FC" : COLORS.crimson;
        ctx.beginPath();
        ctx.arc(e.x, e.y, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const p of this.projectiles) {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    _drawOrbitalDrones(ctx) {
      const count = this.augmentCount("orbitalDrone");
      const droneR = this.shieldRadius + 30;
      const skinCol = this.getSkin().primary;
      for (let i = 0; i < count; i++) {
        const a = this.run.droneAngle + (i * Math.PI * 2) / count;
        ctx.save();
        ctx.translate(Math.cos(a) * droneR, Math.sin(a) * droneR);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.arc(0, 0, 10, -0.9, 0.9);
        ctx.strokeStyle = skinCol;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = COLORS.white;
        ctx.beginPath();
        ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    _drawCore(ctx) {
      const skin = this.getSkin();
      const latticeLvl = this.save.data.upgrades.coreLattice || 0;
      const novaLvl = this.save.data.upgrades.novaCapacitor || 0;
      const harvestLvl = this.save.data.upgrades.shardHarvester || 0;
      const hpRatio = this.state === "PLAYING" ? this.run.hp / this.run.maxHp : 1;

      const skinPrimary = skin.zoneAdaptive && this.state === "PLAYING" ? rgbStr(this.zoneRgb, 1) : skin.primary;
      const coreAccent = this.coreHitFlash > 0.15
        ? COLORS.crimson
        : this.run.overdriveTimer > 0
        ? COLORS.gold
        : hpRatio <= 0.35
        ? COLORS.crimson
        : hpRatio <= 0.65
        ? COLORS.gold
        : skinPrimary;

      const pulseR = this.audioPulse * 14;
      const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, 68 + this.upgradePulse * 24 + pulseR);
      if (coreAccent === COLORS.crimson) {
        glow.addColorStop(0, "rgba(255,42,85,0.36)");
      } else if (coreAccent === COLORS.gold) {
        glow.addColorStop(0, "rgba(255,184,0,0.36)");
      } else if (skin.zoneAdaptive && this.state === "PLAYING") {
        glow.addColorStop(0, rgbStr(this.zoneRgb, 0.32));
      } else {
        glow.addColorStop(0, `rgba(${skin.glowRgb}, 0.32)`);
      }
      glow.addColorStop(0.55, "rgba(0, 229, 255, 0.05)");
      glow.addColorStop(1, "rgba(6, 9, 15, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 74 + this.upgradePulse * 24 + pulseR, 0, Math.PI * 2);
      ctx.fill();

      const ringCount = 1 + Math.min(3, Math.ceil(latticeLvl * 0.65));
      for (let i = 0; i < ringCount; i++) {
        const rr = this.coreRadius + 6 + i * 7 + this.audioPulse * 2.2;
        const rot = this.clock * (0.65 + i * 0.25) * (i % 2 === 0 ? 1 : -1);
        ctx.save();
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.strokeStyle = (this.hoveredUpgrade === "coreLattice" || this.upgradePulse > 0.1) ? COLORS.gold : coreAccent;
        ctx.globalAlpha = 0.35 + (i === 0 ? 0.35 : 0.18);
        ctx.lineWidth = i === 0 ? 1.8 : 1.2;
        ctx.setLineDash([14 + latticeLvl * 3, 9]);
        ctx.arc(0, 0, rr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.setLineDash([]);

      const nodeCount = 2 + novaLvl;
      const novaReady = this.state === "PLAYING" && this.run.novaCharge >= 100;
      const nodeOrbitR = this.coreRadius + 24;
      for (let i = 0; i < nodeCount; i++) {
        const a = this.clock * (novaReady ? 2.4 : 1.05) + (i / nodeCount) * Math.PI * 2;
        ctx.fillStyle = this.hoveredUpgrade === "novaCapacitor" ? COLORS.gold : skinPrimary;
        ctx.globalAlpha = novaReady ? 1 : 0.65;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * nodeOrbitR, Math.sin(a) * nodeOrbitR, novaReady ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (harvestLvl > 0 || this.hoveredUpgrade === "shardHarvester") {
        const flecks = Math.max(3, harvestLvl * 2 + 2);
        for (let i = 0; i < flecks; i++) {
          const a = -this.clock * 1.4 + (i / flecks) * Math.PI * 2;
          const fr = this.coreRadius + 14 + Math.sin(this.clock * 3 + i) * 4;
          ctx.fillStyle = COLORS.gold;
          ctx.globalAlpha = 0.72;
          ctx.fillRect(Math.cos(a) * fr - 1.2, Math.sin(a) * fr - 1.2, 2.4, 2.4);
        }
        ctx.globalAlpha = 1;
      }

      ctx.beginPath();
      ctx.arc(0, 0, this.coreRadius, 0, Math.PI * 2);
      ctx.fillStyle = "#04070D";
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = coreAccent;
      ctx.stroke();

      ctx.save();
      ctx.rotate(-this.clock * 0.9);
      ctx.beginPath();
      const innerR = 16 + Math.sin(this.clock * 4) * 1.5 + this.audioPulse * 1.8;
      for (let i = 0; i <= 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
        else ctx.lineTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
      }
      ctx.strokeStyle = coreAccent;
      ctx.globalAlpha = 0.8;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, 6.5 + this.audioPulse * 1.4, 0, Math.PI * 2);
      ctx.fillStyle = coreAccent;
      ctx.fill();
    }

    _drawArchitectOrbitalEgg(ctx) {
      const isShowcase = this.architectShowcaseTimer > 0;
      const isIdle = this.state === "TITLE" && this.titleIdleTimer >= 15;
      const ringR = isShowcase ? this.shieldRadius + 78 : isIdle ? 190 : 275;
      const text = isIdle
        ? "SECTOR 00 // ENGINEERED BY AKSHIT AKKAPATRUNI & AARYAN KUMAR SINGH // DEAD CENTER v6.1 // "
        : "SYS.ARCHITECTS // AKSHIT AKKAPATRUNI  ×  AARYAN KUMAR SINGH  //  DEAD CENTER v6.1  ";
      ctx.save();
      ctx.rotate(this.clock * (isShowcase ? 0.28 : 0.14));
      ctx.font = isShowcase ? "700 11px 'JetBrains Mono', monospace" : "600 9.5px 'JetBrains Mono', monospace";
      ctx.fillStyle = isShowcase || isIdle ? COLORS.gold : COLORS.cyan;
      ctx.globalAlpha = isShowcase ? clamp(this.architectShowcaseTimer / 1.5, 0, 0.92) : isIdle ? clamp((this.titleIdleTimer - 15) / 2.2, 0, 0.56) : 0.24;
      ctx.textAlign = "center";
      const stepA = (Math.PI * 2) / text.length;
      for (let i = 0; i < text.length; i++) {
        ctx.save();
        ctx.rotate(i * stepA);
        ctx.translate(0, -ringR);
        ctx.fillText(text[i], 0, 0);
        ctx.restore();
      }
      ctx.restore();
    }

    _drawShield(ctx) {
      if (this.run.fortressDomeTimer > 0) {
        const domeR = this.shieldRadius + 8;
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, domeR, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 184, 0, 0.35)";
        ctx.lineWidth = 18;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, domeR, 0, Math.PI * 2);
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, domeR - 7, 0, Math.PI * 2);
        ctx.strokeStyle = COLORS.white;
        ctx.globalAlpha = 0.7;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([10, 8]);
        ctx.stroke();
        ctx.restore();
        return;
      }
      const rig = this.getRig();
      const skin = this.getSkin();
      const halfArc = this.getShieldHalfArcRad();
      const isParrying = this.deflectActiveTimer > 0;
      const isOverdrive = this.run.overdriveTimer > 0;
      const arcLvl = this.save.data.upgrades.arcSpan || 0;
      const deflectLvl = this.save.data.upgrades.deflectWindow || 0;
      const ricoLvl = this.save.data.upgrades.ricochetPower || 0;

      const shieldR = this.shieldRadius + (isParrying ? 7 : 0);
      const baseColor = skin.zoneAdaptive && this.state === "PLAYING" ? rgbStr(this.zoneRgb, 1) : skin.primary;
      const mainColor = isParrying || isOverdrive ? COLORS.gold : this.shieldImpactFlash > 0.2 ? COLORS.white : baseColor;

      const angles = rig.arcCount === 2 ? [this.shieldAngle, normalizeAngle(this.shieldAngle + Math.PI)] : [this.shieldAngle];

      ctx.save();
      ctx.strokeStyle = isParrying || isOverdrive ? "rgba(255, 184, 0, 0.35)" : `rgba(${skin.glowRgb}, 0.18)`;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      ctx.moveTo(Math.cos(this.shieldAngle) * (this.coreRadius + 10), Math.sin(this.shieldAngle) * (this.coreRadius + 10));
      ctx.lineTo(Math.cos(this.shieldAngle) * (shieldR + 46), Math.sin(this.shieldAngle) * (shieldR + 46));
      ctx.stroke();
      ctx.restore();

      for (const centerA of angles) {
        const startA = centerA - halfArc;
        const endA = centerA + halfArc;

        if (this.hoveredUpgrade === "arcSpan" && arcLvl < 5) {
          const nextHalf = (((104 + (arcLvl + 1) * 10) * rig.arcMult * Math.PI) / 180) * 0.5;
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, 0, shieldR, centerA - nextHalf, centerA + nextHalf);
          ctx.strokeStyle = COLORS.gold;
          ctx.globalAlpha = 0.45 + Math.sin(this.clock * 8) * 0.2;
          ctx.lineWidth = 6;
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, shieldR, startA, endA);
        ctx.strokeStyle = isParrying || isOverdrive ? COLORS.gold : baseColor;
        ctx.globalAlpha = isParrying ? 0.55 : 0.22 + ricoLvl * 0.04;
        ctx.lineWidth = (isParrying ? 16 : 11) + ricoLvl * 1.2 + (rig.id === "buckler" ? 4 : 0);
        ctx.lineCap = "butt";
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, shieldR, startA, endA);
        ctx.strokeStyle = mainColor;
        ctx.lineWidth = (isParrying ? 5.6 : 4.3) + (rig.id === "buckler" ? 2.2 : 0);
        ctx.lineCap = "butt";
        ctx.stroke();
        ctx.restore();

        if (rig.id === "buckler") {
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, 0, shieldR + 7, startA + 0.04, endA - 0.04);
          ctx.strokeStyle = isParrying ? COLORS.white : COLORS.gold;
          ctx.globalAlpha = 0.78;
          ctx.lineWidth = 2.4;
          ctx.stroke();
          ctx.restore();
        }

        if (deflectLvl > 0 || isParrying || this.hoveredUpgrade === "deflectWindow") {
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, 0, shieldR - 7, startA + 0.06, endA - 0.06);
          ctx.strokeStyle = COLORS.gold;
          ctx.globalAlpha = isParrying ? 0.95 : 0.42 + deflectLvl * 0.1;
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.restore();
        }

        [startA, endA].forEach((a) => {
          ctx.fillStyle = isParrying ? COLORS.gold : skin.secondary;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * shieldR, Math.sin(a) * shieldR, 3.2, 0, Math.PI * 2);
          ctx.fill();
        });

        const cx = Math.cos(centerA) * (shieldR + (rig.id === "buckler" ? 13 : 9));
        const cy = Math.sin(centerA) * (shieldR + (rig.id === "buckler" ? 13 : 9));
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(centerA);
        ctx.beginPath();
        ctx.moveTo(5, 0); ctx.lineTo(-3, -4); ctx.lineTo(-3, 4);
        ctx.closePath();
        ctx.fillStyle = isParrying || isOverdrive ? COLORS.gold : baseColor;
        ctx.fill();
        ctx.restore();
      }
    }

    _drawBoss(ctx, b) {
      ctx.save();
      if (b.kind === "omegaRing") {
        ctx.beginPath();
        ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 42, 85, 0.35)";
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = COLORS.crimson;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([22, 12]);
        ctx.stroke();
        ctx.setLineDash([]);

        for (const n of b.nodes) {
          const a = b.rotation + n.offsetAngle;
          ctx.save();
          ctx.translate(Math.cos(a) * b.radius, Math.sin(a) * b.radius);
          ctx.rotate(a);
          ctx.fillStyle = n.flash > 0.1 ? COLORS.white : n.charge > 0.2 ? COLORS.gold : "#1D0710";
          ctx.strokeStyle = n.charge > 0.2 ? COLORS.gold : COLORS.crimson;
          ctx.lineWidth = 2.2;
          ctx.fillRect(-10, -10, 20, 20);
          ctx.strokeRect(-10, -10, 20, 20);
          ctx.restore();
        }
      } else if (b.kind === "railSovereign") {
        ctx.beginPath();
        ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 42, 85, 0.18)";
        ctx.lineWidth = 1;
        ctx.setLineDash([8, 10]);
        ctx.stroke();
        ctx.setLineDash([]);

        const angles = [b.angle, normalizeAngle(b.angle + Math.PI)];
        for (const a of angles) {
          const px = Math.cos(a) * b.radius;
          const py = Math.sin(a) * b.radius;

          if (b.phase === "LOCKING") {
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(0, 0);
            ctx.strokeStyle = COLORS.gold;
            ctx.globalAlpha = 0.55;
            ctx.lineWidth = 1.6;
            ctx.setLineDash([7, 7]);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.globalAlpha = 1;
          } else if (b.phase === "SWEEPING") {
            const blocked = this.isAngleCoveredByShield(a);
            const stopR = blocked ? this.shieldRadius : this.coreRadius;
            const ex = Math.cos(a) * stopR;
            const ey = Math.sin(a) * stopR;

            ctx.beginPath();
            ctx.moveTo(px, py); ctx.lineTo(ex, ey);
            ctx.strokeStyle = "rgba(255, 42, 85, 0.45)";
            ctx.lineWidth = 12; ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(px, py); ctx.lineTo(ex, ey);
            ctx.strokeStyle = COLORS.crimson;
            ctx.lineWidth = 4; ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(px, py); ctx.lineTo(ex, ey);
            ctx.strokeStyle = COLORS.white;
            ctx.lineWidth = 1.4; ctx.stroke();

            if (blocked) {
              ctx.beginPath();
              ctx.arc(ex, ey, 8, 0, Math.PI * 2);
              ctx.fillStyle = this.deflectActiveTimer > 0 ? COLORS.gold : this.getSkin().primary;
              ctx.fill();
            }
          }

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(a + Math.PI);
          ctx.beginPath();
          ctx.moveTo(22, 0); ctx.lineTo(-14, -16); ctx.lineTo(-8, 0); ctx.lineTo(-14, 16);
          ctx.closePath();
          ctx.fillStyle = b.flash > 0.1 ? COLORS.white : "#240814";
          ctx.fill();
          ctx.strokeStyle = b.phase === "SWEEPING" ? COLORS.gold : COLORS.crimson;
          ctx.lineWidth = 2.4;
          ctx.stroke();
          ctx.restore();
        }
      } else if (b.kind === "prismWarden") {
        const wx = Math.cos(b.angle) * b.radius;
        const wy = Math.sin(b.angle) * b.radius;
        ctx.save();
        ctx.translate(wx, wy);
        ctx.rotate(Math.atan2(-wy, -wx));

        ctx.beginPath();
        ctx.arc(0, 0, 32, -0.85, 0.85);
        ctx.strokeStyle = b.mirrorFlash > 0.1 ? COLORS.white : COLORS.gold;
        ctx.lineWidth = b.mirrorFlash > 0.1 ? 5 : 3;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(22, 0); ctx.lineTo(0, -20); ctx.lineTo(-22, 0); ctx.lineTo(0, 20);
        ctx.closePath();
        ctx.fillStyle = b.flash > 0.1 ? COLORS.white : "#240814";
        ctx.fill();
        ctx.strokeStyle = COLORS.crimson;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.gold;
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawEnemy(ctx, e) {
      if (e.type === "dart") {
        if (e.telegraph > 0) {
          const fromCoreA = Math.atan2(e.y, e.x);
          const toCoreA = Math.atan2(-e.y, -e.x);
          const edgeR = Math.min(Math.hypot(e.x, e.y), 315);
          const tx = Math.cos(fromCoreA) * edgeR;
          const ty = Math.sin(fromCoreA) * edgeR;

          // Clear dashed incoming trajectory line toward shield ring for effortless readability
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(Math.cos(fromCoreA) * (this.shieldRadius + 10), Math.sin(fromCoreA) * (this.shieldRadius + 10));
          ctx.strokeStyle = COLORS.crimson;
          ctx.globalAlpha = 0.24 + Math.sin(this.clock * 18) * 0.12;
          ctx.lineWidth = 1.2;
          ctx.setLineDash([5, 7]);
          ctx.stroke();
          ctx.restore();

          ctx.save();
          ctx.translate(tx, ty);
          ctx.rotate(toCoreA);
          ctx.strokeStyle = COLORS.crimson;
          ctx.globalAlpha = 0.55 + Math.sin(this.clock * 22) * 0.38;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(11, 0); ctx.lineTo(-8, -8.5);
          ctx.moveTo(11, 0); ctx.lineTo(-8, 8.5);
          ctx.stroke();
          ctx.restore();
          return;
        }
        if (e.trail.length > 1) {
          ctx.beginPath();
          for (let i = 0; i < e.trail.length; i++) {
            if (i === 0) ctx.moveTo(e.trail[i].x, e.trail[i].y);
            else ctx.lineTo(e.trail[i].x, e.trail[i].y);
          }
          ctx.strokeStyle = "rgba(255, 42, 85, 0.35)";
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        if (e.isArchitectVector) {
          ctx.save();
          ctx.translate(e.x, e.y);
          ctx.beginPath();
          ctx.arc(0, 0, 17 + Math.sin(this.clock * 14) * 2.5, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255, 184, 0, 0.65)";
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.rotate(Math.atan2(-e.y, -e.x));
          ctx.beginPath();
          ctx.moveTo(16, 0); ctx.lineTo(-10, -9); ctx.lineTo(-4, 0); ctx.lineTo(-10, 9);
          ctx.closePath();
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
          ctx.strokeStyle = COLORS.gold;
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.restore();

          ctx.save();
          ctx.font = "700 9.5px 'JetBrains Mono', monospace";
          ctx.fillStyle = COLORS.gold;
          ctx.textAlign = "center";
          ctx.fillText(e.archTag, e.x, e.y - 20);
          ctx.restore();
          return;
        }
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(Math.atan2(-e.y, -e.x));
        ctx.beginPath();
        ctx.moveTo(13, 0); ctx.lineTo(-9, -7.5); ctx.lineTo(-4, 0); ctx.lineTo(-9, 7.5);
        ctx.closePath();
        ctx.fillStyle = COLORS.crimson;
        ctx.fill();
        ctx.strokeStyle = "#FFD1DC";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      } else if (e.type === "blinker") {
        // PHASE BLINKER VISUALS
        if (e.telegraph > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(e.x, e.y, 16 * (e.telegraph / 0.45), 0, Math.PI * 2);
          ctx.strokeStyle = "#C084FC";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
          return;
        }

        // Glitch preview ghost arc when CHARGING
        if (e.state === "CHARGING") {
          const curA = Math.atan2(e.y, e.x);
          const curR = Math.hypot(e.x, e.y);
          const destA = normalizeAngle(curA + e.blinkOffset);
          ctx.save();
          ctx.strokeStyle = "#C084FC";
          ctx.globalAlpha = 0.55;
          ctx.lineWidth = 1.4;
          ctx.setLineDash([4, 5]);
          ctx.beginPath();
          ctx.moveTo(e.x, e.y);
          ctx.lineTo(Math.cos(destA) * curR, Math.sin(destA) * curR);
          ctx.stroke();
          ctx.restore();
        }

        if (e.trail.length > 1) {
          ctx.beginPath();
          for (let i = 0; i < e.trail.length; i++) {
            if (i === 0) ctx.moveTo(e.trail[i].x, e.trail[i].y);
            else ctx.lineTo(e.trail[i].x, e.trail[i].y);
          }
          ctx.strokeStyle = "rgba(192, 132, 252, 0.45)";
          ctx.lineWidth = 3;
          ctx.stroke();
        }

        const jitter = e.state === "CHARGING" ? rand(-2.5, 2.5) : 0;
        ctx.save();
        ctx.translate(e.x + jitter, e.y + jitter);
        ctx.rotate(Math.atan2(-e.y, -e.x));
        ctx.beginPath();
        ctx.moveTo(15, 0); ctx.lineTo(0, -10); ctx.lineTo(-12, -4); ctx.lineTo(-7, 0); ctx.lineTo(-12, 4); ctx.lineTo(0, 10);
        ctx.closePath();
        ctx.fillStyle = "#1E0B2C";
        ctx.fill();
        ctx.strokeStyle = e.state === "LUNGE" ? COLORS.crimson : "#C084FC";
        ctx.lineWidth = 2;
        ctx.stroke();
        // White-hot readable core
        ctx.fillStyle = COLORS.white;
        ctx.beginPath();
        ctx.arc(2, 0, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (e.type === "sniper") {
        const aimA = Math.atan2(-e.y, -e.x);
        if (e.state === "LOCKING") {
          const pct = clamp(e.lockTimer / e.lockDuration, 0, 1);
          const imminent = pct > 0.78;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(e.x, e.y); ctx.lineTo(0, 0);
          ctx.strokeStyle = imminent ? COLORS.gold : COLORS.crimson;
          ctx.globalAlpha = imminent ? 0.85 : 0.25 + pct * 0.45;
          ctx.lineWidth = imminent ? 2.4 : 1.1;
          ctx.setLineDash(imminent ? [] : [6, 6]);
          ctx.stroke();
          ctx.restore();
        }
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(aimA);
        ctx.beginPath();
        ctx.moveTo(16, 0); ctx.lineTo(0, -11); ctx.lineTo(-14, 0); ctx.lineTo(0, 11);
        ctx.closePath();
        ctx.fillStyle = "#1B0912";
        ctx.fill();
        ctx.strokeStyle = e.state === "LOCKING" && e.lockTimer / e.lockDuration > 0.78 ? COLORS.gold : COLORS.crimson;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = COLORS.white;
        ctx.beginPath();
        ctx.arc(2, 0, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (e.type === "splitter") {
        if (e.telegraph > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(e.x, e.y, 18 * (e.telegraph / 0.6), 0, Math.PI * 2);
          ctx.strokeStyle = COLORS.crimson;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
          return;
        }
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(e.spin);
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          if (i === 0) ctx.moveTo(Math.cos(a) * e.radius, Math.sin(a) * e.radius);
          else ctx.lineTo(Math.cos(a) * e.radius, Math.sin(a) * e.radius);
        }
        ctx.closePath();
        ctx.fillStyle = "#220A16";
        ctx.fill();
        ctx.strokeStyle = COLORS.crimson;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-8, 0); ctx.lineTo(8, 0);
        ctx.moveTo(0, -8); ctx.lineTo(0, 8);
        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }
    }

    _drawProjectile(ctx, p) {
      ctx.save();
      if (p.kind === "sniperBolt") {
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.atan2(p.vy, p.vx));
        ctx.fillStyle = COLORS.gold;
        ctx.fillRect(-16, -2.5, 32, 5);
        ctx.fillStyle = COLORS.white;
        ctx.fillRect(-10, -1.2, 22, 2.4);
      } else if (p.kind === "rallyBolt") {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 184, 0, 0.35)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.gold;
        ctx.fill();
        ctx.strokeStyle = COLORS.white;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.strokeStyle = COLORS.white;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawRicochet(ctx, r) {
      if (r.trail.length > 1) {
        ctx.beginPath();
        for (let i = 0; i < r.trail.length; i++) {
          if (i === 0) ctx.moveTo(r.trail[i].x, r.trail[i].y);
          else ctx.lineTo(r.trail[i].x, r.trail[i].y);
        }
        ctx.strokeStyle = "rgba(255, 184, 0, 0.72)";
        ctx.lineWidth = 4;
        ctx.stroke();
      }
      ctx.save();
      ctx.translate(r.x, r.y);
      ctx.rotate(Math.atan2(r.vy, r.vx));
      ctx.fillStyle = COLORS.gold;
      ctx.beginPath();
      ctx.moveTo(14, 0); ctx.lineTo(-8, -5); ctx.lineTo(-4, 0); ctx.lineTo(-8, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     7. UI CONTROLLER
     ------------------------------------------------------------------------ */
  class UIController {
    constructor(saveMgr, audio) {
      this.save = saveMgr;
      this.audio = audio;
      this.game = null;
      this.activeModal = null;
      this.armoryTab = "systems";
      this.telemetryTab = "overview";
      this.manualTab = "combat";
      this.plaqueClicks = 0;
      this.plaqueClickTimer = null;
      this.lastDebrief = null;
      this.calloutTimer = null;
      this.flashTimer = null;
      this.resetArmed = false;

      this._cacheElements();
      this._bindEvents();
      this.applySettingsToDOM();
      this.syncMuteUI();
      this.syncFullscreenUI();
      this.refreshAllMenus();
      this._startContractCountdown();
    }

    bindGame(game) {
      this.game = game;
    }

    _cacheElements() {
      this.el = {
        titleOverlay: document.getElementById("title-overlay"),
        combatHud: document.getElementById("combat-hud"),
        fxChromatic: document.getElementById("fx-chromatic-flash"),
        fpsBadge: document.getElementById("fps-badge"),
        btnFullscreen: document.getElementById("btn-fullscreen"),
        titleShards: document.getElementById("title-shards"),
        titleRigChip: document.getElementById("title-rig-chip"),
        modeSeedLabel: document.getElementById("mode-seed-label"),
        btnDeploySub: document.getElementById("btn-deploy-sub"),
        armoryShards: document.getElementById("armory-shards"),
        armoryRigList: document.getElementById("armory-rig-list"),
        armorySkinList: document.getElementById("armory-skin-list"),
        armoryModuleList: document.getElementById("armory-module-list"),
        armoryFxList: document.getElementById("armory-fx-list"),
        armoryTabSystems: document.getElementById("armory-tab-systems"),
        armoryTabModules: document.getElementById("armory-tab-modules"),
        armoryTabSkins: document.getElementById("armory-tab-skins"),
        hudUltName: document.getElementById("hud-ult-name"),
        touchUltTitle: document.getElementById("touch-ult-title"),
        hudPracticeBar: document.getElementById("hud-practice-bar"),
        hudArchitectBadge: document.getElementById("hud-architect-badge"),
        hudArchitectName: document.getElementById("hud-architect-name"),
        inputCallsign: document.getElementById("input-callsign"),
        callsignClearancePill: document.getElementById("callsign-clearance-pill"),
        architectPlaque: document.getElementById("architect-plaque"),
        manualCombatGrid: document.getElementById("manual-combat-grid"),
        manualAugmentsGrid: document.getElementById("manual-augments-grid"),
        manualCodexGrid: document.getElementById("manual-codex-grid"),
        btnGlassCannon: document.getElementById("btn-glass-cannon"),
        titleRivalBanner: document.getElementById("title-rival-banner"),
        titleRivalText: document.getElementById("title-rival-text"),
        hudRivalBar: document.getElementById("hud-rival-bar"),
        hudRivalLabel: document.getElementById("hud-rival-label"),
        hudRivalStatus: document.getElementById("hud-rival-status"),
        hudRivalFill: document.getElementById("hud-rival-fill"),
        hudTransmission: document.getElementById("hud-transmission"),
        transCode: document.getElementById("trans-code"),
        transSender: document.getElementById("trans-sender"),
        transQuote: document.getElementById("trans-quote"),
        fxBossSlash: document.getElementById("fx-boss-slash"),
        fxBossSlashName: document.getElementById("fx-boss-slash-name"),
        telemetryTabHof: document.getElementById("telemetry-tab-hof"),
        hofList: document.getElementById("hof-list"),
        inputRivalCode: document.getElementById("input-rival-code"),
        navArmoryMeta: document.getElementById("nav-armory-meta"),
        navContractsMeta: document.getElementById("nav-contracts-meta"),
        navTelemetryMeta: document.getElementById("nav-telemetry-meta"),
        contractsBadge: document.getElementById("contracts-badge"),

        hudHpText: document.getElementById("hud-hp-text"),
        hudHpFill: document.getElementById("hud-hp-fill"),
        hudTime: document.getElementById("hud-time"),
        hudModeTag: document.getElementById("hud-mode-tag"),
        hudZoneDot: document.getElementById("hud-zone-dot"),
        hudZoneLabel: document.getElementById("hud-zone-label"),
        hudAugments: document.getElementById("hud-augments"),
        hudScore: document.getElementById("hud-score"),
        hudCombo: document.getElementById("hud-combo"),
        hudStreakPips: document.getElementById("hud-streak-pips"),
        hudOverdriveBar: document.getElementById("hud-overdrive-bar"),
        hudOverdriveTime: document.getElementById("hud-overdrive-time"),
        hudOverdriveFill: document.getElementById("hud-overdrive-fill"),
        hudEventBanner: document.getElementById("hud-event-banner"),
        hudEventName: document.getElementById("hud-event-name"),
        hudEventTimer: document.getElementById("hud-event-timer"),
        hudBossBar: document.getElementById("hud-boss-bar"),
        hudBossName: document.getElementById("hud-boss-name"),
        hudBossPct: document.getElementById("hud-boss-pct"),
        hudBossFill: document.getElementById("hud-boss-fill"),
        hudNovaPanel: document.querySelector(".hud-nova-panel"),
        hudNovaPct: document.getElementById("hud-nova-pct"),
        hudNovaFill: document.getElementById("hud-nova-fill"),
        hudNovaStatus: document.getElementById("hud-nova-status"),
        hudRunShards: document.getElementById("hud-run-shards"),
        hudCallout: document.getElementById("hud-callout"),
        hudDeflectFill: document.getElementById("hud-deflect-fill"),
        hudDeflectState: document.getElementById("hud-deflect-state"),

        modals: {
          armory: document.getElementById("modal-armory"),
          contracts: document.getElementById("modal-contracts"),
          telemetry: document.getElementById("modal-telemetry"),
          settings: document.getElementById("modal-settings"),
          draft: document.getElementById("modal-draft"),
          pause: document.getElementById("modal-pause"),
          gameover: document.getElementById("modal-gameover"),
          manual: document.getElementById("modal-manual"),
          creators: document.getElementById("modal-creators")
        },

        armoryList: document.getElementById("armory-list"),
        contractsList: document.getElementById("contracts-list"),
        contractTimer: document.getElementById("contract-timer"),
        telemetryKpis: document.getElementById("telemetry-kpis"),
        telemetryTabOverview: document.getElementById("telemetry-tab-overview"),
        telemetryTabMedals: document.getElementById("telemetry-tab-medals"),
        tabMedalsLabel: document.getElementById("tab-medals-label"),
        medalsGrid: document.getElementById("medals-grid"),
        hudCalibration: document.getElementById("hud-calibration"),
        calStepTag: document.getElementById("cal-step-tag"),
        calTitle: document.getElementById("cal-title"),
        calDesc: document.getElementById("cal-desc"),
        calDots: document.getElementById("cal-dots"),
        btnTouchDeflect: document.getElementById("btn-touch-deflect"),
        btnTouchNova: document.getElementById("btn-touch-nova"),
        touchNovaSub: document.getElementById("touch-nova-sub"),
        sparklineCanvas: document.getElementById("sparklineCanvas"),
        sparklineMeta: document.getElementById("sparkline-meta"),
        recentRunsList: document.getElementById("recent-runs-list"),
        audioVisualizer: document.getElementById("audioVisualizer"),
        draftCards: document.getElementById("draft-cards"),
        toastContainer: document.getElementById("toast-container"),

        sliderMaster: document.getElementById("slider-master"),
        sliderSfx: document.getElementById("slider-sfx"),
        sliderMusic: document.getElementById("slider-music"),
        valMaster: document.getElementById("val-master"),
        valSfx: document.getElementById("val-sfx"),
        valMusic: document.getElementById("val-music"),
        toggleShake: document.getElementById("toggle-shake"),
        toggleHitstop: document.getElementById("toggle-hitstop"),
        toggleScanlines: document.getElementById("toggle-scanlines"),
        toggleLowFx: document.getElementById("toggle-lowfx"),
        toggleFps: document.getElementById("toggle-fps"),
        btnResetSave: document.getElementById("btn-reset-save")
      };
    }

    _bindEvents() {
      document.addEventListener("mouseover", (e) => {
        const btn = e.target.closest("button");
        if (btn && !btn.disabled && btn !== this._lastHoverBtn) {
          this._lastHoverBtn = btn;
          this.audio.playHover();
        }
      });

      document.addEventListener("click", (e) => {
        // One-Click Audio Mute Toggle
        if (e.target.closest("[data-toggle-mute]")) {
          this.toggleMute();
          return;
        }

        // Armory Sub-Tabs
        const tabBtn = e.target.closest("[data-armory-tab]");
        if (tabBtn) {
          this.audio.playClick();
          this.armoryTab = tabBtn.dataset.armoryTab;
          this.renderArmory();
          return;
        }

        // Telemetry Sub-Tabs (Overview vs Service Medals)
        const telTab = e.target.closest("[data-telemetry-tab]");
        if (telTab) {
          this.audio.playClick();
          this.telemetryTab = telTab.dataset.telemetryTab;
          this.renderTelemetry();
          return;
        }

        // v5.0 Visual Field Manual Tabs
        const manTab = e.target.closest("[data-manual-tab]");
        if (manTab) {
          this.audio.playClick();
          this.manualTab = manTab.dataset.manualTab;
          this.renderManual();
          return;
        }

        // v5.0 Practice Range Launch Buttons inside Manual
        const pracLaunch = e.target.closest("[data-launch-practice]");
        if (pracLaunch) {
          this.audio.playClick();
          this.closeModal();
          if (this.game) this.game.startPractice(pracLaunch.dataset.launchPractice);
          return;
        }

        // v5.0 Live Practice Range Target Switcher
        const pracTarget = e.target.closest("[data-practice-target]");
        if (pracTarget) {
          this.audio.playClick();
          if (this.game) this.game.setPracticeTarget(pracTarget.dataset.practiceTarget);
          return;
        }

        const modeBtn = e.target.closest("[data-mode]");
        if (modeBtn) {
          this.audio.playClick();
          this.save.data.selectedMode = modeBtn.dataset.mode;
          this.save.save();
          this.refreshAllMenus();
          return;
        }

        const rigBtn = e.target.closest("[data-select-rig]");
        if (rigBtn) {
          this.audio.playClick();
          this.save.data.selectedRig = rigBtn.dataset.selectRig;
          this.save.save();
          if (this.game) this.game.triggerUpgradePulse();
          this.refreshAllMenus();
          if (this.activeModal === "armory") this.renderArmory();
          return;
        }

        const openBtn = e.target.closest("[data-open-modal]");
        if (openBtn) {
          this.audio.playClick();
          this.openModal(openBtn.dataset.openModal);
          return;
        }
        if (e.target.closest("[data-close-modal]")) {
          this.audio.playClick();
          this.closeModal();
          return;
        }
        if (e.target.classList.contains("modal-backdrop") && this.activeModal && this.activeModal !== "gameover" && this.activeModal !== "draft") {
          if (this.activeModal === "pause") this.game.togglePause();
          else {
            this.audio.playClick();
            this.closeModal();
          }
        }
      });

      // Minimalistic Fullscreen Button (ESC exits natively via browser Fullscreen API)
      this.el.btnFullscreen.addEventListener("click", () => {
        this.audio.playClick();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      });
      document.addEventListener("fullscreenchange", () => this.syncFullscreenUI());

      document.getElementById("btn-deploy").addEventListener("click", () => {
        this.audio.playClick();
        this.closeModal();
        this.game.startRun(false);
      });

      document.getElementById("btn-hud-pause").addEventListener("click", () => this.game.togglePause());
      document.getElementById("btn-resume").addEventListener("click", () => this.game.togglePause());
      document.getElementById("btn-pause-restart").addEventListener("click", () => {
        this.audio.playClick();
        this.hidePauseModal();
        this.game.startRun(true);
      });
      document.getElementById("btn-pause-settings").addEventListener("click", () => {
        this.audio.playClick();
        this.openModal("settings");
      });
      document.getElementById("btn-pause-abort").addEventListener("click", () => {
        this.audio.playClick();
        this.closeModal();
        this.game.abortToTitle();
      });

      document.getElementById("btn-go-restart").addEventListener("click", () => {
        this.audio.playClick();
        this.closeModal();
        this.game.startRun(true);
      });
      document.getElementById("btn-go-armory").addEventListener("click", () => {
        this.audio.playClick();
        this.closeModal();
        this.game.abortToTitle();
        this.openModal("armory");
      });
      document.getElementById("btn-go-menu").addEventListener("click", () => {
        this.audio.playClick();
        this.closeModal();
        this.game.abortToTitle();
      });

      const bindSlider = (input, valEl, key) => {
        input.addEventListener("input", () => {
          this.audio.unlock();
          const pct = Number(input.value);
          valEl.textContent = `${pct}%`;
          this.save.data.settings[key] = pct / 100;
          if (key === "masterVol" && pct > 0 && this.save.data.settings.muted) {
            this.save.data.settings.muted = false;
            this.syncMuteUI();
          }
          this.audio.applyVolumes();
          this.save.save();
        });
      };
      bindSlider(this.el.sliderMaster, this.el.valMaster, "masterVol");
      bindSlider(this.el.sliderSfx, this.el.valSfx, "sfxVol");
      bindSlider(this.el.sliderMusic, this.el.valMusic, "musicVol");

      document.getElementById("btn-test-audio").addEventListener("click", () => this.audio.playChime());

      // v4.0 Skip & Replay Calibration
      document.getElementById("btn-skip-cal").addEventListener("click", () => {
        this.audio.playClick();
        if (this.game) this.game.finishCalibration(true);
      });
      document.getElementById("btn-replay-calibration").addEventListener("click", () => {
        this.audio.playClick();
        this.save.data.onboardingDone = false;
        this.save.save();
        this.closeModal();
        if (this.game) this.game.startRun(false);
      });

      // v4.0 Beat-My-Score Shareable Scorecards
      document.getElementById("btn-copy-challenge").addEventListener("click", () => this.copyChallengeCard());
      document.getElementById("btn-save-scorecard").addEventListener("click", () => this.downloadPngScorecard());

      // v5.0 Exit Practice Range
      document.getElementById("btn-practice-exit").addEventListener("click", () => {
        this.audio.playClick();
        if (this.game) this.game.abortToTitle();
      });

      // v6.0 Glass Cannon Flex Mutator Toggle
      this.el.btnGlassCannon.addEventListener("click", () => {
        this.audio.playClick();
        this.save.data.glassCannon = !this.save.data.glassCannon;
        this.save.save();
        this.refreshAllMenus();
        this.showToast(this.save.data.glassCannon ? "☠ GLASS CANNON ARMED (1 HP · 3× SCORE & SHARDS)" : "STANDARD CONTAINMENT RESTORED", this.save.data.glassCannon ? "crimson" : "cyan");
      });

      // v6.0 Rival Challenge Load / Clear
      document.getElementById("btn-clear-rival").addEventListener("click", () => {
        this.audio.playClick();
        if (this.game) this.game.rival = null;
        this.refreshAllMenus();
      });
      document.getElementById("btn-load-rival").addEventListener("click", () => {
        const raw = (this.el.inputRivalCode.value || "").trim();
        if (this.parseAndSetRival(raw)) {
          this.el.inputRivalCode.value = "";
          this.audio.playChime();
          this.closeModal();
          this.showToast(`RIVAL TARGET LOCKED: ${this.game.rival.name} (${this.game.rival.score.toLocaleString()})`, "gold");
        } else {
          this.showToast("FORMAT: NAME:SCORE:RANK (E.G. AKSHIT:18450:S)", "crimson");
        }
      });

      // v6.0 About Creators — Test Architect Aura Button
      document.getElementById("btn-preview-architect-aura").addEventListener("click", () => {
        this.audio.playClick();
        this.closeModal();
        if (this.game) {
          this.game.architectShowcaseTimer = 7.5;
          this.game.spawnShockwave(0, 0, COLORS.gold, 320, 4);
          this.game.spawnParticles(0, 0, COLORS.cyan, 28, 220);
          this.game.spawnParticles(0, 0, COLORS.gold, 28, 240);
          this.audio.playOverdriveIgnite();
        }
      });

      // v5.0 Custom Pilot Callsign Save + Secret Architect Detection
      const saveCallsignFn = () => {
        const val = (this.el.inputCallsign.value || "").trim().toUpperCase().slice(0, 20);
        this.el.inputCallsign.value = val;
        this.save.data.callsign = val;
        this.save.save();
        this.audio.playChime();
        if (val === "AKSHIT" || val === "AKSHIT AKKAPATRUNI" || val === "AARYAN" || val === "AARYAN KUMAR SINGH") {
          if (this.game) this.game.triggerArchitectEasterEgg(`ARCHITECT RECOGNIZED // WELCOME ${val}`);
        } else {
          this.showToast(val ? `PILOT CALLSIGN SET: ${val}` : "PILOT CALLSIGN CLEARED", "cyan");
        }
        this.renderTelemetry();
        this.refreshAllMenus();
      };
      document.getElementById("btn-save-callsign").addEventListener("click", saveCallsignFn);
      this.el.inputCallsign.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") saveCallsignFn();
      });

      // v5.0 Secret 5-Click Architects Plaque Easter Egg!
      this.el.architectPlaque.addEventListener("click", () => {
        this.audio.playClick();
        this.plaqueClicks++;
        clearTimeout(this.plaqueClickTimer);
        this.plaqueClickTimer = setTimeout(() => { this.plaqueClicks = 0; }, 1600);
        if (this.plaqueClicks >= 5) {
          this.plaqueClicks = 0;
          this.el.architectPlaque.classList.add("architect-lit");
          setTimeout(() => this.el.architectPlaque.classList.remove("architect-lit"), 2200);
          if (this.game) this.game.triggerArchitectEasterEgg("SECRET OVERRIDE");
        }
      });

      // v4.0 Mobile Touch Combat Thumb Buttons (zero-delay touchstart + fallback click)
      const fireTouchDeflect = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (this.game) this.game.triggerDeflect();
      };
      const fireTouchNova = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (this.game) this.game.triggerEmpNova();
      };
      this.el.btnTouchDeflect.addEventListener("touchstart", fireTouchDeflect, { passive: false });
      this.el.btnTouchDeflect.addEventListener("mousedown", fireTouchDeflect);
      this.el.btnTouchNova.addEventListener("touchstart", fireTouchNova, { passive: false });
      this.el.btnTouchNova.addEventListener("mousedown", fireTouchNova);

      const bindToggle = (input, key) => {
        input.addEventListener("change", () => {
          this.audio.playClick();
          this.save.data.settings[key] = input.checked;
          this.applySettingsToDOM();
          this.save.save();
        });
      };
      bindToggle(this.el.toggleShake, "shake");
      bindToggle(this.el.toggleHitstop, "hitstop");
      bindToggle(this.el.toggleScanlines, "scanlines");
      bindToggle(this.el.toggleLowFx, "lowFx");
      bindToggle(this.el.toggleFps, "showFps");

      this.el.btnResetSave.addEventListener("click", () => {
        this.audio.playClick();
        if (!this.resetArmed) {
          this.resetArmed = true;
          this.el.btnResetSave.textContent = "CONFIRM PURGE? CLICK AGAIN";
          setTimeout(() => {
            this.resetArmed = false;
            this.el.btnResetSave.textContent = "PURGE LOCAL SAVE DATA";
          }, 3500);
        } else {
          this.resetArmed = false;
          this.el.btnResetSave.textContent = "PURGE LOCAL SAVE DATA";
          this.save.resetAll();
          this.audio.settings = this.save.data.settings;
          this.audio.applyVolumes();
          this.applySettingsToDOM();
          this.syncMuteUI();
          this.refreshAllMenus();
          this.showToast("LOCAL TELEMETRY PURGED // RESET TO v6.1 DEFAULTS", "crimson");
        }
      });
    }

    toggleMute() {
      this.audio.unlock();
      this.save.data.settings.muted = !this.save.data.settings.muted;
      this.audio.applyVolumes();
      this.save.save();
      this.syncMuteUI();
      if (!this.save.data.settings.muted) this.audio.playClick();
      this.showToast(this.save.data.settings.muted ? "AUDIO MUTED" : "AUDIO UNMUTED", this.save.data.settings.muted ? "crimson" : "cyan");
    }

    syncMuteUI() {
      const muted = !!this.save.data.settings.muted;
      document.querySelectorAll(".mute-toggle-btn").forEach((btn) => {
        btn.classList.toggle("is-muted", muted);
        btn.title = muted ? "Unmute Audio" : "Mute Audio";
        const onIcon = btn.querySelector(".icon-sound-on");
        const offIcon = btn.querySelector(".icon-sound-off");
        if (onIcon) onIcon.classList.toggle("hidden", muted);
        if (offIcon) offIcon.classList.toggle("hidden", !muted);
      });
    }

    syncFullscreenUI() {
      const isFs = !!document.fullscreenElement;
      this.el.btnFullscreen.classList.toggle("is-active-fs", isFs);
      this.el.btnFullscreen.querySelector(".icon-fs-enter").classList.toggle("hidden", isFs);
      this.el.btnFullscreen.querySelector(".icon-fs-exit").classList.toggle("hidden", !isFs);
    }

    triggerChromaticFlash(tone = "crimson") {
      if (!this.save.data.settings.hitstop) return;
      clearTimeout(this.flashTimer);
      this.el.fxChromatic.className = `fx-chromatic-flash flash-${tone}`;
      this.flashTimer = setTimeout(() => {
        this.el.fxChromatic.className = "fx-chromatic-flash";
      }, 170);
    }

    applySettingsToDOM() {
      const s = this.save.data.settings;
      this.el.sliderMaster.value = Math.round(s.masterVol * 100);
      this.el.valMaster.textContent = `${Math.round(s.masterVol * 100)}%`;
      this.el.sliderSfx.value = Math.round(s.sfxVol * 100);
      this.el.valSfx.textContent = `${Math.round(s.sfxVol * 100)}%`;
      this.el.sliderMusic.value = Math.round(s.musicVol * 100);
      this.el.valMusic.textContent = `${Math.round(s.musicVol * 100)}%`;

      this.el.toggleShake.checked = !!s.shake;
      this.el.toggleHitstop.checked = !!s.hitstop;
      this.el.toggleScanlines.checked = !!s.scanlines;
      this.el.toggleLowFx.checked = !!s.lowFx;
      this.el.toggleFps.checked = !!s.showFps;

      document.body.classList.toggle("no-scanlines", !s.scanlines);
      this.el.fpsBadge.classList.toggle("hidden", !s.showFps);
    }

    updateFps(fps) {
      if (this.save.data.settings.showFps) this.el.fpsBadge.textContent = `${fps} FPS`;
    }

    enterCombatUI(run) {
      document.body.classList.remove("state-title", "modal-open-armory");
      document.body.classList.add("state-playing");
      this.el.combatHud.classList.remove("hidden");
      this.el.hudBossBar.classList.add("hidden");
      this.el.hudOverdriveBar.classList.add("hidden");
      this.el.hudEventBanner.classList.add("hidden");
      this.renderHudAugments(run.augments);
      const mod = this.game ? this.game.getCoreModule() : CORE_MODULES[0];
      this.el.hudUltName.textContent = mod.name;
      if (this.el.touchUltTitle) this.el.touchUltTitle.textContent = mod.short;
      const isArch = this.game && this.game.isArchitectCallsign();
      this.el.hudArchitectBadge.classList.toggle("hidden", !isArch);
      if (isArch) this.el.hudArchitectName.textContent = this.save.data.callsign;
      this.closeModal();
    }

    /* --- v6.0 Boss Warning Slash, Live Transmissions & Rival Parser --- */
    showBossSlash(bossShortName) {
      clearTimeout(this._slashTimer);
      this.el.fxBossSlashName.textContent = `// ${bossShortName} //`;
      this.el.fxBossSlash.classList.remove("hidden");
      this._slashTimer = setTimeout(() => {
        this.el.fxBossSlash.classList.add("hidden");
      }, 900);
    }

    showTransmission(sender, code, quote, tone = "cyan") {
      clearTimeout(this._transTimer);
      this.el.transCode.textContent = code;
      this.el.transSender.textContent = `MISSION CONTROL // ${sender}`;
      this.el.transQuote.textContent = `"${quote}"`;
      this.el.hudTransmission.className = `transmission-card glass-panel tone-${tone}`;
      this._transTimer = setTimeout(() => this.hideTransmission(), 3800);
    }

    hideTransmission() {
      clearTimeout(this._transTimer);
      if (this.el.hudTransmission) this.el.hudTransmission.classList.add("hidden");
    }

    parseAndSetRival(raw) {
      if (!raw || !this.game) return false;
      const parts = raw.replace(/^\?rival=/i, "").split(":");
      if (parts.length < 2) return false;
      const name = decodeURIComponent(parts[0]).trim().toUpperCase().slice(0, 16) || "RIVAL";
      const score = parseInt(parts[1].replace(/[^0-9]/g, ""), 10);
      const rank = (parts[2] || "A").toUpperCase().slice(0, 2);
      if (!Number.isFinite(score) || score <= 0) return false;
      this.game.rival = { name, score, rank };
      this.refreshAllMenus();
      return true;
    }

    showPracticeBar(target) {
      this.el.hudPracticeBar.classList.remove("hidden");
      document.querySelectorAll("[data-practice-target]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.practiceTarget === target);
      });
    }

    hidePracticeBar() {
      this.el.hudPracticeBar.classList.add("hidden");
    }

    /* --- v5.0 Visual Field Manual Renderer --- */
    renderManual() {
      document.querySelectorAll("[data-manual-tab]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.manualTab === this.manualTab);
      });
      ["combat", "augments", "codex", "practice"].forEach((tab) => {
        const el = document.getElementById(`manual-tab-${tab}`);
        if (el) el.classList.toggle("hidden", this.manualTab !== tab);
      });

      if (!this._manualBuilt) {
        this._manualBuilt = true;
        this.el.manualCombatGrid.innerHTML = MANUAL_COMBAT_CARDS.map((c) => `
          <article class="manual-card tone-${c.tone}">
            <div class="manual-svg-box">${c.svg}</div>
            <div class="manual-card-body">
              <div class="mono micro text-${c.tone}">${c.tag}</div>
              <div class="manual-card-title">${c.title}</div>
              <p class="manual-card-desc">${c.desc}</p>
              <div class="manual-tip">${c.tip}</div>
            </div>
          </article>`).join("");

        this.el.manualAugmentsGrid.innerHTML = MANUAL_AUGMENTS_ART.map((a) => `
          <article class="manual-card manual-art-row tone-${a.tone}">
            <div class="manual-svg-box">${a.svg}</div>
            <div class="manual-card-body">
              <div class="mono micro text-${a.tone}">${a.tag}</div>
              <div class="manual-card-title">${a.name}</div>
              <p class="manual-card-desc">${a.desc}</p>
              <div class="manual-tip">${a.tip}</div>
            </div>
          </article>`).join("");

        this.el.manualCodexGrid.innerHTML = MANUAL_CODEX_ART.map((x) => `
          <article class="manual-card manual-art-row tone-${x.tone}">
            <div class="manual-svg-box">${x.svg}</div>
            <div class="manual-card-body">
              <div class="mono micro text-${x.tone}">${x.tag}</div>
              <div class="manual-card-title">${x.name}</div>
              <p class="manual-card-desc">${x.desc}</p>
              <div class="manual-tip">${x.tip}</div>
            </div>
          </article>`).join("");
      }
    }

    enterTitleUI() {
      document.body.classList.remove("state-playing", "overdrive-active");
      document.body.classList.add("state-title");
      this.el.combatHud.classList.add("hidden");
      this.refreshAllMenus();
    }

    openModal(name) {
      Object.values(this.el.modals).forEach((m) => m.classList.add("hidden"));
      document.body.classList.remove("modal-open-armory");
      const target = this.el.modals[name];
      if (!target) return;
      target.classList.remove("hidden");
      this.activeModal = name;

      if (name === "armory") {
        document.body.classList.add("modal-open-armory");
        this.renderArmory();
      } else if (name === "contracts") {
        this.save.ensureDailyContracts();
        this.renderContracts();
      } else if (name === "telemetry") {
        this.renderTelemetry();
      } else if (name === "manual") {
        this.renderManual();
      }
      if (this.game) this.game.updateCameraTargets();
    }

    closeModal() {
      const wasSettingsInPause = this.activeModal === "settings" && this.game && this.game.state === "PAUSED";
      Object.values(this.el.modals).forEach((m) => m.classList.add("hidden"));
      document.body.classList.remove("modal-open-armory");
      this.activeModal = null;
      if (this.game) {
        this.game.hoveredUpgrade = null;
        this.game.previewSkinId = null;
        this.game.updateCameraTargets();
      }
      if (wasSettingsInPause) this.showPauseModal(this.game.run);
    }

    showDraftModal(picks) {
      this.el.draftCards.innerHTML = "";
      picks.forEach((aug, idx) => {
        const card = document.createElement("button");
        card.className = `draft-card tone-${aug.tone}`;
        card.innerHTML = `
          <div class="draft-card-top">
            <span class="draft-icon text-${aug.tone}">${aug.icon}</span>
            <span class="draft-key mono micro">[${idx + 1}]</span>
          </div>
          <div class="ui-meta-xs text-${aug.tone}">${aug.tag}</div>
          <div class="draft-name">${aug.name}</div>
          <div class="draft-desc">${aug.desc}</div>
          <div class="draft-cta mono micro">INTEGRATE MODULE →</div>
        `;
        card.addEventListener("click", () => this.game.selectDraftIndex(idx));
        this.el.draftCards.appendChild(card);
      });
      this.openModal("draft");
    }

    renderHudAugments(augIds) {
      if (!augIds || !augIds.length) {
        this.el.hudAugments.innerHTML = "";
        return;
      }
      const counts = {};
      augIds.forEach((id) => { counts[id] = (counts[id] || 0) + 1; });
      this.el.hudAugments.innerHTML = Object.entries(counts)
        .map(([id, n]) => {
          const def = DRAFT_AUGMENTS.find((a) => a.id === id);
          return `<span class="aug-badge">${def ? def.icon : "◈"} ${def ? def.name : id}${n > 1 ? ` ×${n}` : ""}</span>`;
        })
        .join("");
    }

    /* --- 1. Armory: Systems/Rigs + Overclocks + Core Modules + Skins & FX --- */
    renderArmory() {
      this.el.armoryShards.textContent = this.save.data.shards.toLocaleString();
      this.el.titleShards.textContent = this.save.data.shards.toLocaleString();

      document.querySelectorAll("[data-armory-tab]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.armoryTab === this.armoryTab);
      });
      this.el.armoryTabSystems.classList.toggle("hidden", this.armoryTab !== "systems");
      this.el.armoryTabModules.classList.toggle("hidden", this.armoryTab !== "modules");
      this.el.armoryTabSkins.classList.toggle("hidden", this.armoryTab !== "skins");

      if (this.armoryTab === "modules") {
        this._renderModulesTab();
        return;
      }
      if (this.armoryTab === "skins") {
        this._renderSkinsTab();
        return;
      }

      this.el.armoryRigList.innerHTML = SHIELD_RIGS.map((r) => {
        const eq = this.save.data.selectedRig === r.id;
        return `
          <button class="rig-card ${eq ? "equipped" : ""}" data-select-rig="${r.id}">
            <div class="ui-meta-xs ${eq ? "text-gold" : "text-cyan"}">${eq ? "EQUIPPED" : "SELECT"}</div>
            <div class="rig-card-title">${r.name}</div>
            <div class="rig-card-desc">${r.desc}</div>
          </button>`;
      }).join("");

      this.el.armoryList.innerHTML = "";
      for (const upg of UPGRADES) {
        const lvl = this.save.data.upgrades[upg.id] || 0;
        const isMax = lvl >= upg.maxLevel;
        const isOC = !!(this.save.data.overclocks && this.save.data.overclocks[upg.id]);
        const cost = isMax ? upg.ocCost : this.save.getUpgradeCost(upg);
        const canAfford = this.save.data.shards >= cost;

        const currVal = upg.compute(lvl);
        const nextVal = isMax ? currVal : upg.compute(lvl + 1);
        const minVal = upg.compute(0);
        const maxVal = upg.compute(upg.maxLevel);
        const range = Math.max(0.001, maxVal - minVal);
        const currPct = clamp(((currVal - minVal) / range) * 80 + 20, 20, 100);
        const nextPct = clamp(((nextVal - minVal) / range) * 80 + 20, 20, 100);
        const deltaPct = Math.max(0, nextPct - currPct);

        const pipsHtml = Array.from({ length: upg.maxLevel }, (_, idx) => {
          const cls = idx < lvl ? "filled" : idx === lvl && !isMax ? "next-preview" : "";
          return `<span class="tier-pip ${cls}"></span>`;
        }).join("");

        const btnClass = isOC ? "is-oc-done" : isMax ? "is-oc-ready" : "";
        const btnLabel = isOC ? "★ OVERCLOCKED" : isMax ? `⚡ OC ◈ ${cost}` : `◈ ${cost}`;

        const card = document.createElement("div");
        card.className = `upgrade-card ${isOC ? "overclocked" : isMax ? "maxed" : ""}`;
        card.innerHTML = `
          <div class="upg-top">
            <div>
              <div class="upg-name">${upg.name} <span class="mono micro ${isOC ? "text-gold" : "text-cyan"}">${isOC ? "★ OC" : `LV.${lvl}/${upg.maxLevel}`}</span></div>
              <div class="upg-desc">${upg.desc}</div>
            </div>
            <button class="upg-buy-btn ${btnClass}" ${isOC || !canAfford ? "disabled" : ""}>
              ${btnLabel}
            </button>
          </div>
          <div class="delta-meta mono micro">
            <div class="tier-pips">${pipsHtml}</div>
            <div class="tabular">
              <span class="text-cyan">${upg.format(currVal)}</span>
              ${!isMax ? `<span class="text-muted"> → </span><span class="text-gold">${upg.format(nextVal)}</span>` : `<span class="text-gold"> // ${isOC ? "MASTERED" : "OC READY"}</span>`}
            </div>
          </div>
          <div class="delta-bar-track">
            <div class="delta-bar-current" style="width:${currPct}%"></div>
            ${!isMax ? `<div class="delta-bar-preview" style="left:${currPct}%;width:${deltaPct}%"></div>` : ""}
          </div>
          <div class="oc-perk-line ${isOC ? "" : "locked"}">
            <strong>${isOC ? "★" : "⚡"} OVERCLOCK — ${upg.ocName}:</strong> ${upg.ocDesc}
          </div>
        `;

        card.addEventListener("mouseenter", () => { if (this.game) this.game.hoveredUpgrade = upg.id; });
        card.addEventListener("mouseleave", () => { if (this.game && this.game.hoveredUpgrade === upg.id) this.game.hoveredUpgrade = null; });

        const buyBtn = card.querySelector(".upg-buy-btn");
        if (!isOC) {
          buyBtn.addEventListener("click", () => {
            if (this.save.data.shards < cost) return;
            this.save.data.shards -= cost;
            if (!isMax) {
              this.save.data.upgrades[upg.id] = lvl + 1;
              this.showToast(`${upg.name} UPGRADED TO LV.${lvl + 1}`, "gold");
            } else {
              if (!this.save.data.overclocks) this.save.data.overclocks = {};
              this.save.data.overclocks[upg.id] = true;
              this.audio.playOverdriveIgnite();
              this.showToast(`★ MASTERY OVERCLOCK UNLOCKED: ${upg.ocName}!`, "gold");
            }
            this.save.save();
            this.audio.playChime();
            if (this.game) this.game.triggerUpgradePulse();
            this.renderArmory();
            this.refreshAllMenus();
          });
        }
        this.el.armoryList.appendChild(card);
      }
    }

    _renderModulesTab() {
      this.el.armoryModuleList.innerHTML = "";
      const unlocked = this.save.data.unlockedModules || ["empNova"];
      const equipped = this.save.data.selectedModule || "empNova";

      for (const mod of CORE_MODULES) {
        const isOwned = unlocked.includes(mod.id);
        const isEq = equipped === mod.id;
        const canAfford = this.save.data.shards >= mod.cost;

        const card = document.createElement("div");
        card.className = `skin-card ${isEq ? "equipped" : ""}`;
        card.innerHTML = `
          <div class="skin-left">
            <div class="skin-swatch" style="background: radial-gradient(circle at 35% 35%, #FFFFFF, ${mod.color}); box-shadow: 0 0 14px ${mod.color};"></div>
            <div>
              <div class="skin-name">${mod.name}</div>
              <div class="skin-desc">${mod.desc}</div>
            </div>
          </div>
          <button class="skin-action-btn ${isEq ? "equipped" : !isOwned ? "buy" : ""}" ${isEq || (!isOwned && !canAfford) ? "disabled" : ""}>
            ${isEq ? "EQUIPPED" : isOwned ? "EQUIP" : `◈ ${mod.cost}`}
          </button>
        `;
        const btn = card.querySelector(".skin-action-btn");
        if (!isEq) {
          btn.addEventListener("click", () => {
            if (!isOwned) {
              if (this.save.data.shards < mod.cost) return;
              this.save.data.shards -= mod.cost;
              this.save.data.unlockedModules.push(mod.id);
              this.showToast(`CORE MODULE UNLOCKED // ${mod.name}`, "gold");
            } else {
              this.showToast(`CORE MODULE EQUIPPED // ${mod.name}`, "cyan");
            }
            this.save.data.selectedModule = mod.id;
            this.save.save();
            this.audio.playChime();
            if (this.game) this.game.triggerUpgradePulse();
            this.renderArmory();
            this.refreshAllMenus();
          });
        }
        this.el.armoryModuleList.appendChild(card);
      }
    }

    _renderSkinsTab() {
      this.el.armorySkinList.innerHTML = "";
      const unlocked = this.save.data.unlockedSkins || ["cryo"];
      const equipped = this.save.data.selectedSkin || "cryo";

      for (const skin of COSMETIC_SKINS) {
        const isOwned = unlocked.includes(skin.id);
        if (skin.secret && !isOwned) continue;
        const isEquipped = equipped === skin.id;
        const canAfford = this.save.data.shards >= skin.cost;

        const card = document.createElement("div");
        card.className = `skin-card ${isEquipped ? "equipped" : ""}`;
        card.innerHTML = `
          <div class="skin-left">
            <div class="skin-swatch" style="background: radial-gradient(circle at 35% 35%, ${skin.secondary}, ${skin.primary}); box-shadow: 0 0 14px rgba(${skin.glowRgb}, 0.55);"></div>
            <div>
              <div class="skin-name">${skin.name}</div>
              <div class="skin-desc">${skin.desc}</div>
            </div>
          </div>
          <button class="skin-action-btn ${isEquipped ? "equipped" : !isOwned ? "buy" : ""}" ${isEquipped || (!isOwned && !canAfford) ? "disabled" : ""}>
            ${isEquipped ? "EQUIPPED" : isOwned ? "EQUIP" : `◈ ${skin.cost}`}
          </button>
        `;

        card.addEventListener("mouseenter", () => {
          if (this.game) this.game.previewSkinId = skin.id;
        });
        card.addEventListener("mouseleave", () => {
          if (this.game && this.game.previewSkinId === skin.id) this.game.previewSkinId = null;
        });

        const btn = card.querySelector(".skin-action-btn");
        if (!isEquipped) {
          btn.addEventListener("click", () => {
            if (!isOwned) {
              if (this.save.data.shards < skin.cost) return;
              this.save.data.shards -= skin.cost;
              this.save.data.unlockedSkins.push(skin.id);
              this.showToast(`SKIN UNLOCKED // ${skin.name}`, "gold");
            } else {
              this.showToast(`SKIN EQUIPPED // ${skin.name}`, "cyan");
            }
            this.save.data.selectedSkin = skin.id;
            this.save.save();
            this.audio.playChime();
            if (this.game) {
              this.game.previewSkinId = null;
              this.game.triggerUpgradePulse();
            }
            this.renderArmory();
            this.refreshAllMenus();
          });
        }

        this.el.armorySkinList.appendChild(card);
      }

      // Render Unlockable Deflect Impact FX
      this.el.armoryFxList.innerHTML = "";
      const unlockedFx = this.save.data.unlockedFx || ["solarClassic"];
      const equippedFx = this.save.data.selectedFx || "solarClassic";
      for (const fx of DEFLECT_FX) {
        const isOwned = unlockedFx.includes(fx.id);
        const isEq = equippedFx === fx.id;
        const canAfford = this.save.data.shards >= fx.cost;

        const card = document.createElement("div");
        card.className = `skin-card ${isEq ? "equipped" : ""}`;
        card.innerHTML = `
          <div class="skin-left">
            <div class="skin-swatch" style="background: radial-gradient(circle at 35% 35%, #FFFFFF, ${fx.color}); box-shadow: 0 0 12px ${fx.color};"></div>
            <div>
              <div class="skin-name">${fx.name}</div>
              <div class="skin-desc">${fx.desc}</div>
            </div>
          </div>
          <button class="skin-action-btn ${isEq ? "equipped" : !isOwned ? "buy" : ""}" ${isEq || (!isOwned && !canAfford) ? "disabled" : ""}>
            ${isEq ? "EQUIPPED" : isOwned ? "EQUIP" : `◈ ${fx.cost}`}
          </button>
        `;
        const btn = card.querySelector(".skin-action-btn");
        if (!isEq) {
          btn.addEventListener("click", () => {
            if (!isOwned) {
              if (this.save.data.shards < fx.cost) return;
              this.save.data.shards -= fx.cost;
              this.save.data.unlockedFx.push(fx.id);
              this.showToast(`DEFLECT FX UNLOCKED // ${fx.name}`, "gold");
            } else {
              this.showToast(`DEFLECT FX EQUIPPED // ${fx.name}`, "cyan");
            }
            this.save.data.selectedFx = fx.id;
            this.save.save();
            this.audio.playChime();
            if (this.game) this.game._spawnDeflectFx(0, 0, 140);
            this.renderArmory();
          });
        }
        this.el.armoryFxList.appendChild(card);
      }
    }

    /* --- 2. Daily Contracts --- */
    renderContracts() {
      const items = this.save.data.contracts.items;
      this.el.contractsList.innerHTML = "";
      const radius = 34;
      const circumference = 2 * Math.PI * radius;

      items.forEach((c, idx) => {
        const pct = clamp(c.progress / c.target, 0, 1);
        const offset = circumference * (1 - pct);
        const ready = c.progress >= c.target && !c.claimed;

        const card = document.createElement("div");
        card.className = `contract-card ${ready ? "ready" : ""} ${c.claimed ? "claimed" : ""}`;
        card.innerHTML = `
          <div class="ui-meta-xs text-muted">DIRECTIVE 0${idx + 1}</div>
          <div class="ring-wrap">
            <svg class="ring-svg" width="84" height="84" viewBox="0 0 84 84">
              <circle class="ring-bg" cx="42" cy="42" r="${radius}"></circle>
              <circle class="ring-fg" cx="42" cy="42" r="${radius}"
                stroke-dasharray="${circumference.toFixed(1)}"
                stroke-dashoffset="${offset.toFixed(1)}"></circle>
            </svg>
            <span class="ring-label mono tabular ${ready || c.claimed ? "text-gold" : "text-cyan"}">${Math.round(pct * 100)}%</span>
          </div>
          <div class="contract-title">${c.title}</div>
          <div class="contract-desc">${c.desc}</div>
          <div class="mono micro tabular text-muted">${c.progress.toLocaleString()} / ${c.target.toLocaleString()}</div>
          <button class="claim-btn ${ready ? "ready" : c.claimed ? "claimed" : ""}" ${ready ? "" : "disabled"}>
            ${c.claimed ? "CLAIMED // VERIFIED" : ready ? `CLAIM +${c.reward} ◈` : `REWARD: +${c.reward} ◈`}
          </button>
        `;

        const btn = card.querySelector(".claim-btn");
        if (ready) btn.addEventListener("click", () => this.claimContract(idx, card));
        this.el.contractsList.appendChild(card);
      });
    }

    claimContract(idx, cardEl = null) {
      const c = this.save.data.contracts.items[idx];
      if (!c || c.claimed || c.progress < c.target) return;
      c.claimed = true;
      this.save.data.shards += c.reward;
      this.save.data.stats.totalShardsEarned += c.reward;
      this.save.save();
      this.audio.playChime();
      this.showToast(`DIRECTIVE COMPLETE // +${c.reward} ◈ CREDITED`, "gold");
      if (this.game) this.game.triggerUpgradePulse();
      if (cardEl) {
        cardEl.classList.add("claim-flash");
        setTimeout(() => this.renderContracts(), 380);
      } else {
        this.renderContracts();
      }
      this.refreshAllMenus();
    }

    _startContractCountdown() {
      const updateTimer = () => {
        const rotated = this.save.ensureDailyContracts();
        if (rotated && this.activeModal === "contracts") this.renderContracts();
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        const diff = Math.max(0, Math.floor((midnight - now) / 1000));
        const h = String(Math.floor(diff / 3600)).padStart(2, "0");
        const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
        const s = String(diff % 60).padStart(2, "0");
        this.el.contractTimer.textContent = `${h}:${m}:${s}`;
      };
      updateTimer();
      setInterval(updateTimer, 1000);
    }

    /* --- v4.0 Calibration HUD Controls --- */
    updateCalibrationUI(step) {
      const isTouch = document.body.classList.contains("touch-device") || window.matchMedia("(pointer: coarse)").matches;
      const steps = {
        1: {
          tag: "LIVE CALIBRATION · 1 / 3",
          title: "AIM & BLOCK VECTOR",
          desc: isTouch
            ? "Drag anywhere on the arena to rotate your shield and block the incoming dart."
            : "Move your mouse to align your plasma shield with the incoming crimson dart."
        },
        2: {
          tag: "LIVE CALIBRATION · 2 / 3",
          title: "PERFECT DEFLECT",
          desc: isTouch
            ? "Tap DEFLECT (or tap the arena) right as the golden orb reaches your shield!"
            : "Left-Click right as the golden orb hits your shield to launch a lethal ricochet!"
        },
        3: {
          tag: "LIVE CALIBRATION · 3 / 3",
          title: "EMP PHASE NOVA",
          desc: isTouch
            ? "Nova is at 100%! Tap the cyan EMP NOVA button to purge the entire wave."
            : "Nova is at 100%! Press SPACE or Right-Click to purge every threat on screen."
        }
      };
      const cfg = steps[step] || steps[1];
      this.el.calStepTag.textContent = cfg.tag;
      this.el.calTitle.textContent = cfg.title;
      this.el.calDesc.textContent = cfg.desc;
      Array.from(this.el.calDots.children).forEach((dot, idx) => {
        dot.classList.toggle("done", idx + 1 < step);
        dot.classList.toggle("active", idx + 1 === step);
      });
      this.el.hudCalibration.classList.remove("hidden");
    }

    hideCalibration() {
      this.el.hudCalibration.classList.add("hidden");
    }

    /* --- 3. Telemetry Dossier & Service Medals --- */
    renderTelemetry() {
      if (this.el.inputCallsign) {
        this.el.inputCallsign.value = this.save.data.callsign || "";
        const isArch = this.game && this.game.isArchitectCallsign();
        this.el.callsignClearancePill.classList.toggle("hidden", !isArch);
      }
      const unlocked = this.save.data.unlockedMedals || [];
      this.el.tabMedalsLabel.textContent = `MEDALS (${unlocked.length}/${MEDALS.length})`;
      document.querySelectorAll("[data-telemetry-tab]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.telemetryTab === this.telemetryTab);
      });
      this.el.telemetryTabOverview.classList.toggle("hidden", this.telemetryTab !== "overview");
      this.el.telemetryTabHof.classList.toggle("hidden", this.telemetryTab !== "hof");
      this.el.telemetryTabMedals.classList.toggle("hidden", this.telemetryTab !== "medals");

      if (this.telemetryTab === "hof") {
        const hof = this.save.data.hallOfFame || [];
        if (!hof.length) {
          this.el.hofList.innerHTML = `<div class="ui-meta text-muted">No Hall of Fame records yet. Complete a sortie to claim the #1 spot!</div>`;
        } else {
          this.el.hofList.innerHTML = hof.map((entry, idx) => `
            <div class="hof-row mono tabular ${idx === 0 ? "top-1" : ""}">
              <span class="hof-pos">#${idx + 1}</span>
              <span class="mini-rank" style="color:${rankHex(entry.rank)}">${entry.rank}</span>
              <span class="hof-pilot">${entry.pilot}${entry.glassCannon ? `<span class="hof-gc-tag">☠ 1HP</span>` : ""}</span>
              <span class="text-cyan">${entry.score.toLocaleString()} PTS</span>
              <span class="text-muted">${entry.mode} · ${entry.rig}</span>
            </div>`).join("");
        }
        return;
      }

      if (this.telemetryTab === "medals") {
        this.el.medalsGrid.innerHTML = MEDALS.map((m) => {
          const got = unlocked.includes(m.id);
          return `
            <div class="medal-card ${got ? "unlocked" : ""}">
              <div class="medal-icon">${m.icon}</div>
              <div class="medal-body">
                <div class="medal-top-row">
                  <span class="medal-name">${m.name}</span>
                  <span class="medal-reward mono">${got ? "UNLOCKED ✓" : `+${m.reward} ◈`}</span>
                </div>
                <div class="medal-desc">${m.desc}</div>
              </div>
            </div>`;
        }).join("");
        return;
      }

      const st = this.save.data.stats;
      const kpis = [
        { label: "BEST SCORE", val: st.bestScore.toLocaleString(), cls: "text-cyan" },
        { label: "PEAK RANK", val: st.bestRank, cls: "text-gold" },
        { label: "LONGEST SURVIVAL", val: formatShortTime(st.longestSurvival), cls: "text-white" },
        { label: "BOSS RUSH CLEARS", val: String(st.bossRushClears || 0), cls: "text-gold" },
        { label: "PERFECT DEFLECTS", val: st.totalDeflects.toLocaleString(), cls: "text-gold" },
        { label: "HOSTILES PURGED", val: st.totalKills.toLocaleString(), cls: "text-crimson" },
        { label: "BOSSES PURGED", val: st.bossesPurged.toLocaleString(), cls: "text-crimson" },
        { label: "LIFETIME SHARDS", val: `${st.totalShardsEarned.toLocaleString()} ◈`, cls: "text-gold" }
      ];

      this.el.telemetryKpis.innerHTML = kpis
        .map((k) => `<div class="kpi-tile"><span class="ui-meta-xs text-muted">${k.label}</span><strong class="kpi-val mono tabular ${k.cls}">${k.val}</strong></div>`)
        .join("");

      this._drawSparkline(st.recentRuns);

      if (!st.recentRuns.length) {
        this.el.recentRunsList.innerHTML = `<div class="ui-meta text-muted">No recorded sorties yet. Initiate defense to generate combat telemetry.</div>`;
      } else {
        this.el.recentRunsList.innerHTML = st.recentRuns
          .slice(0, 5)
          .map(
            (r) => `
          <div class="run-row mono tabular">
            <span class="mini-rank" style="color:${rankHex(r.rank)}">${r.rank}</span>
            <span>${r.score.toLocaleString()} PTS</span>
            <span class="text-cyan">${r.mode || "ENDLESS"}</span>
            <span class="text-muted">${formatShortTime(r.time)}</span>
            <span class="text-white">${r.deflects} DEFL</span>
            <span class="text-gold">+${r.shards} ◈</span>
          </div>`
          )
          .join("");
      }
    }

    _drawSparkline(runs) {
      const canvas = this.el.sparklineCanvas;
      const ctx = canvas.getContext("2d");
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(0, 229, 255, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        const y = (h / 4) * i;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      if (!runs || !runs.length) {
        this.el.sparklineMeta.textContent = "AWAITING TELEMETRY";
        ctx.fillStyle = COLORS.muted;
        ctx.font = "12px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Complete a sortie to plot your performance trajectory", w / 2, h / 2 + 4);
        return;
      }

      const ordered = [...runs].reverse();
      const scores = ordered.map((r) => r.score);
      const maxS = Math.max(1000, ...scores);
      const avgS = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      this.el.sparklineMeta.textContent = `AVG: ${avgS.toLocaleString()} // PEAK: ${Math.max(...scores).toLocaleString()}`;

      const padX = 26, padY = 18, plotW = w - padX * 2, plotH = h - padY * 2;
      const avgY = h - padY - (avgS / maxS) * plotH;
      ctx.save();
      ctx.setLineDash([4, 5]);
      ctx.strokeStyle = "rgba(255, 184, 0, 0.36)";
      ctx.beginPath(); ctx.moveTo(padX, avgY); ctx.lineTo(w - padX, avgY); ctx.stroke();
      ctx.restore();

      const pts = ordered.map((r, i) => ({
        x: ordered.length === 1 ? w / 2 : padX + (i / (ordered.length - 1)) * plotW,
        y: h - padY - (r.score / maxS) * plotH,
        r
      }));

      if (pts.length > 1) {
        const grad = ctx.createLinearGradient(0, padY, 0, h - padY);
        grad.addColorStop(0, "rgba(0, 229, 255, 0.28)");
        grad.addColorStop(1, "rgba(0, 229, 255, 0.0)");
        ctx.beginPath();
        ctx.moveTo(pts[0].x, h - padY);
        pts.forEach((p) => ctx.lineTo(p.x, p.y));
        ctx.lineTo(pts[pts.length - 1].x, h - padY);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      const peakScore = Math.max(...scores);
      pts.forEach((p) => {
        const isPeak = p.r.score === peakScore;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isPeak ? 4.5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = isPeak ? COLORS.gold : COLORS.cyan;
        ctx.fill();
        ctx.strokeStyle = COLORS.obsidian;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
    }

    renderAudioVisualizer() {
      if (this.activeModal !== "settings") return;
      const canvas = this.el.audioVisualizer;
      const ctx = canvas.getContext("2d");
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const bars = 28, gap = 3, barW = (w - gap * (bars + 1)) / bars;
      if (this.audio.analyser && this.audio.freqData && !this.save.data.settings.muted) {
        this.audio.analyser.getByteFrequencyData(this.audio.freqData);
        for (let i = 0; i < bars; i++) {
          const norm = (this.audio.freqData[i] || 0) / 255;
          const bh = Math.max(3, norm * (h - 10));
          ctx.fillStyle = norm > 0.65 ? COLORS.gold : COLORS.cyan;
          ctx.fillRect(gap + i * (barW + gap), h - bh - 3, barW, bh);
        }
      } else {
        const muted = !!this.save.data.settings.muted;
        const t = performance.now() / 500;
        for (let i = 0; i < bars; i++) {
          const bh = muted ? 3 : 4 + Math.abs(Math.sin(t + i * 0.35)) * 10;
          ctx.fillStyle = muted ? "rgba(255, 42, 85, 0.35)" : "rgba(0, 229, 255, 0.32)";
          ctx.fillRect(gap + i * (barW + gap), h - bh - 3, barW, bh);
        }
      }
    }

    updateCombatHUD(run, deflectCd, deflectActive, zone) {
      const hpPct = clamp((run.hp / run.maxHp) * 100, 0, 100);
      this.el.hudHpText.textContent = `${Math.ceil(run.hp)} / ${run.maxHp}`;
      this.el.hudHpFill.style.width = `${hpPct}%`;
      this.el.hudHpFill.className = `bar-fill ${hpPct <= 35 ? "crimson" : hpPct <= 65 ? "gold" : "cyan"}`;

      this.el.hudTime.textContent = formatTime(run.time);
      this.el.hudModeTag.textContent =
        run.mode === "daily" ? `SEED ${run.seedTag}` : run.mode === "bossrush" ? `BOSS ${Math.min(3, run.bossesDefeated + 1)}/3` : `T-${String(run.tier).padStart(2, "0")}`;

      if (zone) {
        this.el.hudZoneLabel.textContent = zone.tag;
        this.el.hudZoneDot.style.background = zone.hex;
        this.el.hudZoneDot.style.boxShadow = `0 0 10px ${zone.hex}`;
      }

      this.el.hudScore.textContent = String(run.score).padStart(6, "0");
      this.el.hudCombo.textContent = `x${run.combo.toFixed(1)}`;
      this.el.hudRunShards.textContent = run.shards.toLocaleString();

      const pips = this.el.hudStreakPips.children;
      for (let i = 0; i < pips.length; i++) {
        pips[i].classList.toggle("lit", run.overdriveTimer > 0 || i < run.perfectStreak);
      }

      if (run.overdriveTimer > 0) {
        this.el.hudOverdriveBar.classList.remove("hidden");
        this.el.hudOverdriveTime.textContent = `${run.overdriveTimer.toFixed(1)}s`;
        this.el.hudOverdriveFill.style.width = `${(run.overdriveTimer / 5.5) * 100}%`;
      } else {
        this.el.hudOverdriveBar.classList.add("hidden");
      }

      if (this.game && this.game.rival && !this.game.practice.active) {
        const rv = this.game.rival;
        const pct = clamp(Math.floor((run.score / rv.score) * 100), 0, 100);
        this.el.hudRivalBar.classList.remove("hidden");
        this.el.hudRivalBar.classList.toggle("rival-beaten", !!run.rivalBeaten);
        this.el.hudRivalLabel.textContent = run.rivalBeaten
          ? `★ RIVAL DEFEATED: ${rv.name} (${rv.score.toLocaleString()})`
          : `RIVAL: ${rv.name} · ${rv.score.toLocaleString()} PTS`;
        this.el.hudRivalStatus.textContent = run.rivalBeaten ? "VICTORY!" : `${pct}%`;
        this.el.hudRivalFill.style.width = `${pct}%`;
      } else {
        this.el.hudRivalBar.classList.add("hidden");
      }

      if (run.activeEvent) {
        this.el.hudEventBanner.classList.remove("hidden");
        this.el.hudEventName.textContent = run.activeEvent.name;
        this.el.hudEventTimer.textContent = `${run.activeEvent.timer.toFixed(1)}s`;
      } else {
        this.el.hudEventBanner.classList.add("hidden");
      }

      const novaPct = Math.floor(run.novaCharge);
      this.el.hudNovaPct.textContent = `${novaPct}%`;
      this.el.hudNovaFill.style.width = `${novaPct}%`;
      const ready = novaPct >= 100;
      this.el.hudNovaPanel.classList.toggle("nova-ready", ready);
      this.el.hudNovaStatus.textContent = ready ? "READY · RMB / SPACE" : "Charging";
      this.el.hudNovaStatus.className = ready ? "ui-meta-xs text-cyan" : "ui-meta-xs text-muted";
      if (this.el.btnTouchNova) {
        this.el.btnTouchNova.disabled = !ready;
        this.el.touchNovaSub.textContent = ready ? "READY!" : `${novaPct}%`;
      }

      if (deflectActive > 0) {
        this.el.hudDeflectFill.style.width = "100%";
        this.el.hudDeflectState.textContent = "ACTIVE";
        this.el.hudDeflectState.className = "mono micro text-gold";
      } else if (deflectCd > 0) {
        this.el.hudDeflectFill.style.width = `${clamp((1 - deflectCd / 0.4) * 100, 0, 100)}%`;
        this.el.hudDeflectState.textContent = "RECHARGING";
        this.el.hudDeflectState.className = "mono micro text-muted";
      } else {
        this.el.hudDeflectFill.style.width = "100%";
        this.el.hudDeflectState.textContent = "READY";
        this.el.hudDeflectState.className = "mono micro text-gold";
      }
    }

    updateBossHUD(boss) {
      if (!boss) {
        this.el.hudBossBar.classList.add("hidden");
        return;
      }
      this.el.hudBossBar.classList.remove("hidden");
      this.el.hudBossName.textContent = boss.name;
      const pct = Math.ceil((boss.hp / boss.maxHp) * 100);
      this.el.hudBossPct.textContent = `${pct}%`;
      this.el.hudBossFill.style.width = `${pct}%`;
    }

    bumpComboEl() {
      this.el.hudCombo.classList.remove("combo-bump");
      void this.el.hudCombo.offsetWidth;
      this.el.hudCombo.classList.add("combo-bump");
      setTimeout(() => this.el.hudCombo.classList.remove("combo-bump"), 140);
    }

    showCallout(text, tone = "cyan") {
      clearTimeout(this.calloutTimer);
      this.el.hudCallout.textContent = text;
      this.el.hudCallout.className = `hud-callout display-font visible text-${tone}`;
      this.calloutTimer = setTimeout(() => this.el.hudCallout.classList.remove("visible"), 2200);
    }

    showPauseModal(run) {
      document.getElementById("pause-time").textContent = formatShortTime(run.time);
      document.getElementById("pause-score").textContent = run.score.toLocaleString();
      document.getElementById("pause-deflects").textContent = run.deflects;
      document.getElementById("pause-shards").textContent = `+${run.shards}`;
      this.openModal("pause");
    }

    hidePauseModal() {
      this.el.modals.pause.classList.add("hidden");
      if (this.activeModal === "pause") this.activeModal = null;
    }

    showGameOverModal({ run, rank, isNewRecord, victory, contractDeltas }) {
      this.lastDebrief = { run: { ...run }, rank, isNewRecord, victory };
      const statusTag = document.getElementById("go-status-tag");
      const titleEl = document.getElementById("gameover-title");
      if (victory) {
        statusTag.textContent = "Sector Cleared · Boss Rush Victory";
        statusTag.className = "ui-eyebrow text-gold";
        titleEl.textContent = "MISSION ACCOMPLISHED";
      } else {
        statusTag.textContent = "Core Breach · Sortie Terminated";
        statusTag.className = "ui-eyebrow text-crimson";
        titleEl.textContent = "AFTER-ACTION DEBRIEF";
      }

      const badge = document.getElementById("go-rank-badge");
      badge.textContent = rank;
      badge.className = `rank-badge ${rankColorClass(rank)}`;

      document.getElementById("go-score").textContent = run.score.toLocaleString();
      document.getElementById("go-record-tag").classList.toggle("hidden", !isNewRecord || run.score === 0);
      document.getElementById("go-time").textContent = formatTime(run.time);
      document.getElementById("go-deflects").textContent = run.deflects;
      document.getElementById("go-shards").textContent = `+${run.shards} ◈`;
      document.getElementById("go-mode").textContent = run.mode === "daily" ? `DAILY ${run.seedTag}` : run.mode.toUpperCase();
      const rigDef = SHIELD_RIGS.find((r) => r.id === run.rigId) || SHIELD_RIGS[0];
      document.getElementById("go-rig").textContent = rigDef.short;
      document.getElementById("go-zone").textContent = `Z-0${run.peakZone || 1}`;
      document.getElementById("go-bosses").textContent = run.bossesDefeated;

      const list = document.getElementById("go-contracts-list");
      list.innerHTML = "";
      contractDeltas.forEach(({ contract, delta }, idx) => {
        const ready = contract.progress >= contract.target && !contract.claimed;
        const row = document.createElement("div");
        row.className = "go-contract-row mono tabular";
        row.innerHTML = `
          <span>${contract.title} <span class="text-muted">(${contract.progress}/${contract.target})</span></span>
          <div>
            ${delta > 0 ? `<span class="text-cyan">+${delta}</span> ` : ""}
            ${
              ready
                ? `<button class="btn-chip mono micro text-gold" data-quick-claim="${idx}">CLAIM +${contract.reward} ◈</button>`
                : contract.claimed
                ? `<span class="text-muted">CLAIMED</span>`
                : `<span class="text-muted">IN PROGRESS</span>`
            }
          </div>
        `;
        const btn = row.querySelector("[data-quick-claim]");
        if (btn) {
          btn.addEventListener("click", () => {
            this.claimContract(idx);
            btn.replaceWith(Object.assign(document.createElement("span"), { className: "text-gold", textContent: "CLAIMED ✓" }));
          });
        }
        list.appendChild(row);
      });

      this.openModal("gameover");
      this.refreshAllMenus();
    }

    /* --- v4.0 Beat-My-Score Shareable Challenge Card & PNG Export --- */
    copyChallengeCard() {
      if (!this.lastDebrief) return;
      const { run, rank, victory } = this.lastDebrief;
      const rigDef = SHIELD_RIGS.find((r) => r.id === run.rigId) || SHIELD_RIGS[0];
      const modeStr = run.mode === "daily" ? `Daily Seed ${run.seedTag}` : run.mode === "bossrush" ? (victory ? "Boss Rush CLEAR" : "Boss Rush") : "Endless";
      const pilotTag = this.save.data.callsign ? `👤 Pilot: ${this.save.data.callsign}${this.game && this.game.isArchitectCallsign() ? " [★ ARCHITECT]" : ""}` : null;
      const rawName = (this.save.data.callsign || "AGENT").replace(/[:\s]+/g, "_");
      const rivalCode = `${rawName}:${run.score}:${rank}`;
      let inIframe = false;
      try { inIframe = window.self !== window.top; } catch (_) { inIframe = true; }
      const isWebHosted = !inIframe && (window.location.protocol === "http:" || window.location.protocol === "https:");
      const shareUrl = isWebHosted ? `${window.location.origin}${window.location.pathname}?rival=${encodeURIComponent(rivalCode)}` : null;
      const text = [
        `⚡ DEAD CENTER v6.1 — BEAT MY SCORE${run.glassCannon ? " [☠ GLASS CANNON 1HP]" : ""}`,
        ...(pilotTag ? [pilotTag] : []),
        `🏆 Rank: ${rank}  |  Score: ${run.score.toLocaleString()} PTS`,
        `⏱ Time: ${formatTime(run.time)}  |  Deflects: ${run.deflects}  |  Peak Zone: Z-0${run.peakZone || 1}`,
        `🛡 Rig: ${rigDef.name}  |  Mode: ${modeStr}`,
        shareUrl ? `🔗 Beat my score: ${shareUrl}` : `🎯 Rival Code (Paste in Dossier → Hall of Fame): ${rivalCode}`,
        `Created by Akshit Akkapatruni & Aaryan Kumar Singh`
      ].join("\n");

      const finish = () => {
        this.audio.playChime();
        this.showToast("CHALLENGE CARD COPIED TO CLIPBOARD!", "cyan");
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(finish).catch(() => this._fallbackCopy(text, finish));
      } else {
        this._fallbackCopy(text, finish);
      }
    }

    _fallbackCopy(text, onDone) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      ta.remove();
      onDone();
    }

    downloadPngScorecard() {
      if (!this.lastDebrief) return;
      const { run, rank, victory } = this.lastDebrief;
      const rigDef = SHIELD_RIGS.find((r) => r.id === run.rigId) || SHIELD_RIGS[0];
      const skin = COSMETIC_SKINS.find((s) => s.id === (this.save.data.selectedSkin || "cryo")) || COSMETIC_SKINS[0];
      const accent = skin.primary;

      const c = document.createElement("canvas");
      c.width = 1200;
      c.height = 630;
      const ctx = c.getContext("2d");

      // Smoked Obsidian Backdrop + Subtle Glow
      ctx.fillStyle = "#06090F";
      ctx.fillRect(0, 0, 1200, 630);
      const rad = ctx.createRadialGradient(930, 315, 25, 930, 315, 360);
      rad.addColorStop(0, `rgba(${skin.glowRgb}, 0.22)`);
      rad.addColorStop(1, "rgba(6, 9, 15, 0)");
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, 1200, 630);

      // Outer Tactical Border & Corner Brackets
      ctx.strokeStyle = "rgba(0, 229, 255, 0.28)";
      ctx.lineWidth = 2;
      ctx.strokeRect(28, 28, 1144, 574);
      ctx.strokeStyle = "#00E5FF";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(28, 66); ctx.lineTo(28, 28); ctx.lineTo(66, 28);
      ctx.moveTo(1172, 564); ctx.lineTo(1172, 602); ctx.lineTo(1134, 602);
      ctx.stroke();

      // Right-side Live Core & Shield Vector Emblem
      ctx.save();
      ctx.translate(930, 315);
      [92, 155, 215].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 0 ? `rgba(${skin.glowRgb}, 0.35)` : "rgba(0, 229, 255, 0.12)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.fillStyle = "#04070D";
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 108, -1.15, 0.55);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 9;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 96, -1.05, 0.45);
      ctx.strokeStyle = "#FFB800";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();

      // Left-side Branding & Challenge Copy
      ctx.fillStyle = "#00E5FF";
      ctx.font = "700 16px 'JetBrains Mono', Consolas, monospace";
      ctx.fillText(victory ? "BOSS RUSH VICTORY // BEAT MY SCORE" : "AFTER-ACTION SCORECARD // BEAT MY SCORE", 72, 86);

      ctx.fillStyle = "#EDF5FF";
      ctx.font = "800 58px 'Segoe UI', Inter, sans-serif";
      ctx.fillText("DEAD", 70, 152);
      ctx.fillStyle = "#00E5FF";
      ctx.fillText("CENTER", 256, 152);

      // Rank Badge
      const rColor = rankHex(rank);
      ctx.strokeStyle = rColor;
      ctx.lineWidth = 3;
      ctx.fillStyle = "rgba(12, 18, 30, 0.85)";
      ctx.fillRect(72, 188, 118, 118);
      ctx.strokeRect(72, 188, 118, 118);
      ctx.fillStyle = rColor;
      ctx.font = "800 58px 'JetBrains Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(rank, 131, 266);
      ctx.textAlign = "left";

      // Primary Score
      const callsignStr = this.save.data.callsign ? `PILOT: ${this.save.data.callsign}${this.game && this.game.isArchitectCallsign() ? " ★ ARCHITECT" : ""}` : "FINAL SCORE";
      ctx.fillStyle = this.save.data.callsign ? "#FFB800" : "#849AB6";
      ctx.font = "700 15px 'JetBrains Mono', Consolas, monospace";
      ctx.fillText(callsignStr, 218, 218);
      ctx.fillStyle = "#EDF5FF";
      ctx.font = "700 54px 'JetBrains Mono', Consolas, monospace";
      ctx.fillText(run.score.toLocaleString(), 216, 280);

      // 4 Stat Tiles
      const modeLabel = run.mode === "daily" ? `DAILY ${run.seedTag}` : run.mode.toUpperCase();
      const tiles = [
        { k: "SURVIVAL TIME", v: formatTime(run.time), col: "#EDF5FF" },
        { k: "PERFECT DEFLECTS", v: String(run.deflects), col: "#FFB800" },
        { k: "MODE / RIG", v: `${modeLabel} · ${rigDef.short}${run.glassCannon ? " · ☠1HP" : ""}`, col: run.glassCannon ? "#FF2A55" : "#00E5FF" },
        { k: "PEAK ZONE / BOSSES", v: `Z-0${run.peakZone || 1} · ${run.bossesDefeated} PURGED`, col: "#FF2A55" }
      ];
      tiles.forEach((t, idx) => {
        const colX = 72 + (idx % 2) * 310;
        const rowY = 342 + Math.floor(idx / 2) * 96;
        ctx.fillStyle = "rgba(12, 18, 30, 0.82)";
        ctx.fillRect(colX, rowY, 290, 78);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.10)";
        ctx.lineWidth = 1;
        ctx.strokeRect(colX, rowY, 290, 78);
        ctx.fillStyle = "#849AB6";
        ctx.font = "600 12px Inter, sans-serif";
        ctx.fillText(t.k, colX + 16, rowY + 26);
        ctx.fillStyle = t.col;
        ctx.font = "700 22px 'JetBrains Mono', Consolas, monospace";
        ctx.fillText(t.v, colX + 16, rowY + 58);
      });

      // Footer Architects Signature
      ctx.fillStyle = "#849AB6";
      ctx.font = "600 14px Inter, sans-serif";
      ctx.fillText("ARCHITECTS // AKSHIT AKKAPATRUNI & AARYAN KUMAR SINGH", 72, 574);
      ctx.fillStyle = "#FFB800";
      ctx.font = "700 14px 'JetBrains Mono', Consolas, monospace";
      ctx.textAlign = "right";
      ctx.fillText("DEAD CENTER v6.1", 1128, 574);

      const link = document.createElement("a");
      link.download = `DEAD-CENTER-Scorecard-${run.score}.png`;
      link.href = c.toDataURL("image/png");
      link.click();
      this.audio.playChime();
      this.showToast("PNG SCORECARD SAVED!", "gold");
    }

    refreshAllMenus() {
      const d = this.save.data;
      this.el.titleShards.textContent = d.shards.toLocaleString();
      this.el.armoryShards.textContent = d.shards.toLocaleString();

      const rig = SHIELD_RIGS.find((r) => r.id === d.selectedRig) || SHIELD_RIGS[0];
      const skin = COSMETIC_SKINS.find((s) => s.id === d.selectedSkin) || COSMETIC_SKINS[0];
      this.el.titleRigChip.textContent = `Rig: ${rig.name} · ${skin.name}`;
      this.el.modeSeedLabel.textContent = `SEED ${getTodaySeedTag()}`;

      document.querySelectorAll("[data-mode]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mode === d.selectedMode);
      });
      document.querySelectorAll(".rig-pill").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.selectRig === d.selectedRig);
      });

      const modeMap = { endless: "ENDLESS · INITIATE DEFENSE", daily: `DAILY ${getTodaySeedTag()} · INITIATE DEFENSE`, bossrush: "BOSS RUSH · INITIATE DEFENSE" };
      this.el.btnDeploySub.textContent = modeMap[d.selectedMode] || "DEPLOY";

      const totalLvl = Object.values(d.upgrades).reduce((a, b) => a + b, 0);
      this.el.navArmoryMeta.textContent = `${rig.short} · Lv ${totalLvl}/${UPGRADES.length * 5}`;

      const completed = d.contracts.items.filter((c) => c.progress >= c.target).length;
      const claimable = d.contracts.items.some((c) => c.progress >= c.target && !c.claimed);
      this.el.navContractsMeta.textContent = claimable ? "Claim Ready" : `${completed}/3 Done`;
      this.el.contractsBadge.classList.toggle("hidden", !claimable);

      if (this.el.btnGlassCannon) {
        this.el.btnGlassCannon.classList.toggle("active", !!d.glassCannon);
      }
      if (this.el.titleRivalBanner) {
        const rv = this.game && this.game.rival;
        this.el.titleRivalBanner.classList.toggle("hidden", !rv);
        if (rv) this.el.titleRivalText.textContent = `RIVAL TARGET: ${rv.name} · ${rv.score.toLocaleString()} PTS (${rv.rank})`;
      }
      this.el.navTelemetryMeta.textContent = `Medals ${(d.unlockedMedals || []).length}/${MEDALS.length}` + (d.stats.runs > 0 ? ` · ${d.stats.bestRank}` : "");
    }

    showToast(msg, tone = "cyan") {
      const t = document.createElement("div");
      t.className = `toast ${tone}`;
      t.textContent = msg;
      this.el.toastContainer.appendChild(t);
      setTimeout(() => {
        t.style.opacity = "0";
        t.style.transform = "translateX(14px)";
        t.style.transition = "all 0.25s ease";
        setTimeout(() => t.remove(), 260);
      }, 2500);
    }
  }

  /* ------------------------------------------------------------------------
     8. BOOTSTRAP & GLOBAL INPUT WIRING
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("gameCanvas");
  const saveMgr = new SaveManager();
  const audio = new AudioEngine(saveMgr.data.settings);
  const ui = new UIController(saveMgr, audio);
  const game = new TacticalGame(canvas, saveMgr, audio, ui);
  ui.bindGame(game);

  // v6.0 Auto-load ?rival=NAME:SCORE:RANK from URL when hosted online!
  try {
    const params = new URLSearchParams(window.location.search);
    const rivalParam = params.get("rival");
    if (rivalParam) ui.parseAndSetRival(rivalParam);
  } catch (_) {}

  // v6.1 CrazyGames / Embedded Iframe Detection (auto-hides custom fullscreen button)
  try {
    if (window.self !== window.top || /crazygames/i.test(window.location.hostname)) {
      document.body.classList.add("in-iframe");
    }
  } catch (_) {
    document.body.classList.add("in-iframe");
  }

  // Real mouse movement clears touch-device class (prevents false mobile HUD on touchscreen laptops)
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") {
      document.body.classList.remove("touch-device");
      game.touchAimActive = false;
      game.mouse.x = e.clientX;
      game.mouse.y = e.clientY;
    }
  });

  window.addEventListener("mousemove", (e) => {
    if (!game.touchAimActive) {
      game.mouse.x = e.clientX;
      game.mouse.y = e.clientY;
    }
  });

  canvas.addEventListener("mousedown", (e) => {
    if (document.body.classList.contains("touch-device")) return;
    audio.unlock();
    if (e.button === 0) game.triggerDeflect();
    else if (e.button === 2) game.triggerEmpNova();
  });

  // v6.1 Bulletproof Multi-Touch Drag-to-Aim + Quick Tap-to-Deflect (window-tracked so drags never drop!)
  let touchAimId = null;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;
  let touchMovedDist = 0;

  canvas.addEventListener("touchstart", (e) => {
    document.body.classList.add("touch-device");
    audio.unlock();
    if (touchAimId === null && e.changedTouches.length > 0) {
      const t = e.changedTouches[0];
      touchAimId = t.identifier;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchStartTime = performance.now();
      touchMovedDist = 0;
      game.touchAimActive = true;
      game.mouse.x = t.clientX;
      game.mouse.y = t.clientY;
    }
    e.preventDefault();
  }, { passive: false });

  window.addEventListener("touchmove", (e) => {
    if (touchAimId === null) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.identifier === touchAimId) {
        touchMovedDist = Math.max(touchMovedDist, Math.hypot(t.clientX - touchStartX, t.clientY - touchStartY));
        game.mouse.x = t.clientX;
        game.mouse.y = t.clientY;
        if (e.cancelable) e.preventDefault();
        break;
      }
    }
  }, { passive: false });

  const endAimTouch = (e) => {
    if (touchAimId === null) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.identifier === touchAimId) {
        const dtMs = performance.now() - touchStartTime;
        if (dtMs < 240 && touchMovedDist < 24) {
          game.triggerDeflect();
        }
        touchAimId = null;
        game.touchAimActive = false;
        break;
      }
    }
  };
  window.addEventListener("touchend", endAimTouch, { passive: true });
  window.addEventListener("touchcancel", endAimTouch, { passive: true });

  // v6.1 iOS / Mobile Tab-Switch & Audio Resume Safety (CrazyGames Technical Requirement)
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      touchAimId = null;
      game.touchAimActive = false;
      if (game.state === "PLAYING") game.togglePause();
    } else if (audio.ctx && audio.ctx.state === "suspended") {
      audio.ctx.resume().catch(() => {});
    }
  });

  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  let secretKeyBuf = "";
  window.addEventListener("keydown", (e) => {
    if (document.activeElement && document.activeElement.tagName === "INPUT") return;
    if (e.repeat) return;
    audio.unlock();

    if (game.state === "TITLE" && e.key && e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
      secretKeyBuf = (secretKeyBuf + e.key.toUpperCase()).slice(-9);
      if (secretKeyBuf === "ARCHITECT") {
        secretKeyBuf = "";
        game.triggerArchitectEasterEgg("CODE ARCHITECT ACCEPTED");
      }
    }

    if (game.state === "DRAFT") {
      if (e.code === "Digit1") game.selectDraftIndex(0);
      else if (e.code === "Digit2") game.selectDraftIndex(1);
      else if (e.code === "Digit3") game.selectDraftIndex(2);
      return;
    }

    if (e.code === "Space") {
      if (game.state === "PLAYING") {
        e.preventDefault();
        game.triggerEmpNova();
      }
    } else if (e.code === "Escape") {
      // If currently in Fullscreen, let browser exit Fullscreen cleanly without triggering pause/modal noise
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
        return;
      }
      e.preventDefault();
      if (game.state === "PLAYING") {
        game.togglePause();
      } else if (game.state === "PAUSED") {
        if (ui.activeModal === "settings") ui.closeModal();
        else game.togglePause();
      } else if (ui.activeModal && ui.activeModal !== "gameover") {
        audio.playClick();
        ui.closeModal();
      }
    } else if (e.code === "KeyR") {
      if (game.state === "PLAYING" || game.state === "PAUSED" || game.state === "GAMEOVER") {
        e.preventDefault();
        ui.closeModal();
        game.startRun(true);
      }
    }
  });

  window.addEventListener("resize", () => game.resize());

  requestAnimationFrame((t) => game.tick(t));
})();
