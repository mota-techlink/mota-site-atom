"use client";

import React from "react";

/* ------------------------------------------------------------------ */
/* Shared scene frame: inline SVG artwork + HTML overlay tags          */
/* ------------------------------------------------------------------ */

export function SceneFrame({
  children,
  tags,
  className = "",
  tone = "teal",
}: {
  children: React.ReactNode;
  tags?: React.ReactNode;
  className?: string;
  tone?: "teal" | "amber" | "night" | "red";
}) {
  return (
    <div className={`cane-scene cane-scene-${tone} ${className}`}>
      <div className="cane-scene-art" aria-hidden="true">{children}</div>
      {tags ? <div className="cane-scene-tags">{tags}</div> : null}
    </div>
  );
}

function Brackets({ color = "#67e8f9", opacity = 0.7 }: { color?: string; opacity?: number }) {
  return (
    <g stroke={color} strokeWidth="1.4" fill="none" opacity={opacity} strokeLinecap="round">
      <path d="M10 22V10h12" />
      <path d="M230 10h-12M230 22V10h0" transform="translate(0 0)" />
      <path d="M230 22V10h-12" />
      <path d="M10 118v12h12" />
      <path d="M230 118v12h-12" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 01 Problem scenes                                                   */
/* ------------------------------------------------------------------ */

export function StairsScene() {
  const step = "M0 132H34V114H74V96H114V78H154V60H194V42H240V140H0Z";
  return (
    <svg viewBox="0 0 240 140" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sc-st-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b1c25" />
          <stop offset="1" stopColor="#050d12" />
        </linearGradient>
        <linearGradient id="sc-st-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16323d" />
          <stop offset="1" stopColor="#0a161d" />
        </linearGradient>
      </defs>
      <rect width="240" height="140" fill="url(#sc-st-bg)" />
      <path d={step} fill="url(#sc-st-fill)" />
      <path
        d="M0 132H34V114H74V96H114V78H154V60H194V42H240"
        fill="none"
        stroke="#67e8f9"
        strokeWidth="1.8"
        opacity="0.85"
      />
      {[34, 74, 114, 154, 194].map((x, i) => (
        <line
          key={x}
          x1={x}
          y1={42 + (4 - i) * 18}
          x2={x}
          y2={140}
          stroke="#67e8f9"
          strokeWidth="0.8"
          opacity="0.2"
        />
      ))}
      {/* sightline from an elevated wearing position to the step edges */}
      <path
        d="M34 30L38 114M34 30L78 96M34 30L118 78"
        stroke="#a5f3fc"
        strokeWidth="0.8"
        strokeDasharray="3 4"
        opacity="0.4"
      />
      <circle cx="34" cy="26" r="4" fill="#a5f3fc" opacity="0.9" />
      <circle cx="34" cy="26" r="9" fill="none" stroke="#67e8f9" strokeWidth="1" opacity="0.5" />
      {/* first riser alert */}
      <g transform="translate(44 99)">
        <rect x="-9" y="-9" width="18" height="18" rx="3" fill="#fbbf24" opacity="0.16" stroke="#fbbf24" strokeWidth="1" />
        <path d="M0 -5L4.5 3.5h-9Z" fill="none" stroke="#fbbf24" strokeWidth="1.2" />
        <line x1="0" y1="0" x2="0" y2="1.5" stroke="#fbbf24" strokeWidth="1.2" />
      </g>
      <Brackets />
    </svg>
  );
}

export function NightGlareScene() {
  return (
    <svg viewBox="0 0 240 140" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sc-gr-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04101c" />
          <stop offset="0.55" stopColor="#081a26" />
          <stop offset="1" stopColor="#020709" />
        </linearGradient>
        <radialGradient id="sc-gr-glare" cx="0.82" cy="0.2" r="0.72">
          <stop offset="0" stopColor="#fff7d6" stopOpacity="0.95" />
          <stop offset="0.22" stopColor="#fde68a" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#67e8f9" stopOpacity="0.1" />
          <stop offset="1" stopColor="#04101c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="140" fill="url(#sc-gr-bg)" />
      <rect width="240" height="140" fill="url(#sc-gr-glare)" />
      {/* low-contrast ground path */}
      <path d="M18 140L96 64h56l70 76Z" fill="#0d222c" opacity="0.8" />
      <path d="M60 140L104 68M186 140L138 68" stroke="#cffafe" strokeWidth="1" opacity="0.22" />
      <path
        d="M120 136V112M120 100V84M120 72V64"
        stroke="#e2e8f0"
        strokeWidth="1.2"
        strokeDasharray="5 5"
        opacity="0.4"
      />
      {/* glare burst + rays */}
      <g opacity="0.75">
        <path d="M198 24L152 58M198 24L170 82M198 24L120 40M198 24L214 78" stroke="#fef3c7" strokeWidth="0.8" opacity="0.55" />
        <circle cx="198" cy="24" r="16" fill="#fef3c7" opacity="0.35" />
        <circle cx="198" cy="24" r="6" fill="#fffbeb" opacity="0.9" />
      </g>
      {/* kerb / obstacle silhouettes in the haze */}
      <path d="M92 92h30v6H92z" fill="#0b1a21" stroke="#94a3b8" strokeWidth="0.6" opacity="0.7" />
      <path d="M104 112h24v5h-24z" fill="#0b1a21" stroke="#94a3b8" strokeWidth="0.6" opacity="0.5" />
      <g transform="translate(106 96)">
        <rect x="-4" y="-18" width="52" height="34" rx="4" fill="none" stroke="#67e8f9" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
      </g>
      <rect width="240" height="140" fill="#04101c" opacity="0.18" />
      <Brackets opacity={0.5} />
    </svg>
  );
}

export function LateScene() {
  return (
    <svg viewBox="0 0 240 140" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sc-lt-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#12090a" />
          <stop offset="0.6" stopColor="#0a1318" />
          <stop offset="1" stopColor="#040b0e" />
        </linearGradient>
        <radialGradient id="sc-lt-zone" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f87171" stopOpacity="0.5" />
          <stop offset="0.55" stopColor="#fbbf24" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="140" fill="url(#sc-lt-bg)" />
      {/* ground + step edge ahead */}
      <path d="M0 102H240" stroke="#64748b" strokeWidth="1" opacity="0.6" />
      <path d="M0 112H240" stroke="#67e8f9" strokeWidth="0.8" opacity="0.25" />
      <path d="M150 102V140" stroke="#f87171" strokeWidth="1.2" opacity="0.55" />
      {/* contact range semicircle around the tip */}
      <path d="M150 108a40 40 0 0 0 0-80Z" fill="url(#sc-lt-zone)" opacity="0.65" />
      <path d="M150 108a26 26 0 0 0 0-52M150 108a40 40 0 0 0 0-80" fill="none" stroke="#fbbf24" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.7" />
      {/* cane shaft + handle */}
      <path d="M32 18L150 108" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 22a12 12 0 0 1 18-6" fill="none" stroke="#e2e8f0" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="150" cy="108" r="7" fill="none" stroke="#a5f3fc" strokeWidth="1.6" />
      <circle cx="150" cy="108" r="2.4" fill="#a5f3fc" />
      {/* distance brackets showing how little room is left */}
      <g stroke="#fbbf24" strokeWidth="1" opacity="0.7">
        <path d="M160 65v-8M160 57h22M182 57v8" />
      </g>
      <g transform="translate(198 52)">
        <rect x="-16" y="-11" width="40" height="22" rx="4" fill="#fbbf24" opacity="0.12" stroke="#fbbf24" strokeWidth="0.9" />
        <path d="M-2 -5l5 5-5 5M4 -5l5 5-5 5" fill="none" stroke="#fbbf24" strokeWidth="1.2" />
      </g>
      <Brackets opacity={0.45} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* HUD scenes (interaction + data pages)                               */
/* ------------------------------------------------------------------ */

export function ObstacleScene() {
  return (
    <svg viewBox="0 0 220 130" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sc-ob-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#08161d" />
          <stop offset="1" stopColor="#040d11" />
        </linearGradient>
      </defs>
      <rect width="220" height="130" fill="url(#sc-ob-bg)" />
      {/* ground perspective */}
      <path d="M0 130L70 62h80l70 68Z" fill="#0c2029" opacity="0.8" />
      <path d="M0 130L70 62M220 130L150 62" stroke="#67e8f9" strokeWidth="0.7" opacity="0.25" />
      <path d="M110 130V62" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 6" opacity="0.35" />
      {/* obstacle: bollard */}
      <rect x="102" y="54" width="16" height="44" rx="4" fill="#1c2f38" stroke="#94a3b8" strokeWidth="0.8" />
      <rect x="102" y="68" width="16" height="7" fill="#fbbf24" opacity="0.7" />
      {/* target box + ticks */}
      <g stroke="#fbbf24" strokeWidth="1.2" fill="none">
        <rect x="92" y="42" width="36" height="64" rx="4" strokeDasharray="5 4" opacity="0.85" />
        <path d="M88 48v-10h10M132 48v-10h-10M88 100v10h10M132 100v10h-10" strokeWidth="1.6" />
      </g>
      {/* suggested detour */}
      <path d="M110 122C82 116 60 104 44 88" fill="none" stroke="#67e8f9" strokeWidth="1.8" strokeDasharray="2 5" strokeLinecap="round" />
      <path d="M44 88l12 2M44 88l4 11" stroke="#67e8f9" strokeWidth="1.6" fill="none" />
      {/* depth ruler */}
      <g transform="translate(198 30)" opacity="0.85">
        <line x1="0" y1="0" x2="0" y2="66" stroke="#67e8f9" strokeWidth="0.8" opacity="0.5" />
        <line x1="-4" y1="10" x2="4" y2="10" stroke="#67e8f9" strokeWidth="1" />
        <line x1="-4" y1="34" x2="4" y2="34" stroke="#67e8f9" strokeWidth="1" opacity="0.6" />
        <line x1="-4" y1="58" x2="4" y2="58" stroke="#67e8f9" strokeWidth="1" opacity="0.35" />
        <rect x="-6" y="28" width="12" height="6" rx="2" fill="#67e8f9" />
      </g>
      <Brackets opacity={0.4} />
    </svg>
  );
}

export function CrossingScene() {
  return (
    <svg viewBox="0 0 220 130" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sc-cr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#07141b" />
          <stop offset="1" stopColor="#030b0f" />
        </linearGradient>
      </defs>
      <rect width="220" height="130" fill="url(#sc-cr-bg)" />
      {/* crossing road bands */}
      <path d="M0 78h220v34H0z" fill="#0c1e27" opacity="0.9" />
      <path d="M0 78h220M0 112h220" stroke="#67e8f9" strokeWidth="0.8" opacity="0.35" />
      {/* zebra stripes */}
      {[20, 48, 76, 104, 132, 160, 188].map((x) => (
        <rect key={x} x={x} y="84" width="14" height="22" fill="#cbd5e1" opacity="0.16" />
      ))}
      {/* path holds a straight line across */}
      <path d="M110 128C106 106 108 88 112 56" fill="none" stroke="#67e8f9" strokeWidth="1.8" strokeDasharray="3 5" strokeLinecap="round" />
      <circle cx="112" cy="50" r="4" fill="#a5f3fc" />
      <path d="M104 58l8-10 8 10" fill="none" stroke="#a5f3fc" strokeWidth="1.6" />
      {/* kerb target */}
      <g stroke="#67e8f9" strokeWidth="1.1" fill="none" opacity="0.75">
        <rect x="18" y="72" width="46" height="14" rx="3" strokeDasharray="4 4" />
        <path d="M14 88v8M14 76v-4h8M64 76v-4h-8" strokeWidth="1.5" />
      </g>
      {/* side object on the right */}
      <rect x="154" y="58" width="14" height="26" rx="3" fill="#1c2f38" stroke="#94a3b8" strokeWidth="0.8" />
      <rect x="148" y="50" width="26" height="40" rx="4" fill="none" stroke="#94a3b8" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.55" />
      <Brackets opacity={0.4} />
    </svg>
  );
}

export function HazeScene() {
  return (
    <svg viewBox="0 0 220 130" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sc-hz-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061320" />
          <stop offset="1" stopColor="#020809" />
        </linearGradient>
        <radialGradient id="sc-hz-light" cx="0.2" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fef3c7" stopOpacity="0.65" />
          <stop offset="0.4" stopColor="#fde68a" stopOpacity="0.2" />
          <stop offset="1" stopColor="#061320" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="220" height="130" fill="url(#sc-hz-bg)" />
      <rect width="220" height="130" fill="url(#sc-hz-light)" />
      <path d="M0 130L80 64h60l80 66Z" fill="#0b2029" opacity="0.75" />
      <path d="M110 130V64" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 6" opacity="0.3" />
      {/* distant glare source */}
      <circle cx="44" cy="40" r="14" fill="#fef3c7" opacity="0.35" />
      <circle cx="44" cy="40" r="4.5" fill="#fffbeb" opacity="0.85" />
      <path d="M44 40L100 70M44 40L84 44M44 40L66 92" stroke="#fef3c7" strokeWidth="0.7" opacity="0.35" />
      {/* low-contrast kerb */}
      <path d="M138 96h42v8h-42z" fill="#0e1c23" stroke="#94a3b8" strokeWidth="0.7" opacity="0.55" />
      <g stroke="#67e8f9" strokeWidth="1.1" fill="none" opacity="0.6">
        <rect x="132" y="88" width="54" height="24" rx="4" strokeDasharray="4 4" />
        <path d="M128 104v8M128 92v-4h6" strokeWidth="1.5" />
      </g>
      <rect width="220" height="130" fill="#04101c" opacity="0.2" />
      <Brackets opacity={0.35} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 05 Open-source reference: autonomous driving illustration           */
/* ------------------------------------------------------------------ */

export function DrivingScene() {
  return (
    <svg viewBox="0 0 260 140" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sc-dr-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1a22" />
          <stop offset="1" stopColor="#040c10" />
        </linearGradient>
        <linearGradient id="sc-dr-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12262f" />
          <stop offset="1" stopColor="#0a171d" />
        </linearGradient>
      </defs>
      <rect width="260" height="140" fill="url(#sc-dr-bg)" />
      {/* horizon glow */}
      <rect x="0" y="52" width="260" height="16" fill="#67e8f9" opacity="0.05" />
      {/* road surface */}
      <path d="M84 54h92l84 86H0Z" fill="url(#sc-dr-road)" />
      {/* lane lines */}
      <path d="M92 54L24 140M168 54L236 140" stroke="#67e8f9" strokeWidth="1.4" opacity="0.75" />
      <path d="M130 58V140" stroke="#e2e8f0" strokeWidth="1.6" strokeDasharray="8 9" opacity="0.5" />
      {/* detected lane wedge */}
      <path d="M92 54L24 140H118L126 54Z" fill="#67e8f9" opacity="0.07" />
      {/* lead vehicle box */}
      <g stroke="#fbbf24" strokeWidth="1.2" fill="none">
        <rect x="106" y="72" width="48" height="24" rx="4" strokeDasharray="5 4" />
        <path d="M102 78v-10h10M158 78v-10h-10" strokeWidth="1.5" />
      </g>
      <rect x="114" y="80" width="32" height="12" rx="3" fill="#fbbf24" opacity="0.25" />
      {/* ego chevron + steering arc */}
      <path d="M130 138l-14-16h28Z" fill="#67e8f9" opacity="0.9" />
      <path d="M180 108a44 44 0 0 1 34-24" fill="none" stroke="#a5f3fc" strokeWidth="1.5" strokeDasharray="3 4" />
      <path d="M214 84l-8-2M214 84l-2 8" stroke="#a5f3fc" strokeWidth="1.5" fill="none" />
      {/* scan grid */}
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="0" y1={72 + i * 18} x2="260" y2={72 + i * 18} stroke="#67e8f9" strokeWidth="0.4" opacity="0.14" />
      ))}
      <Brackets color="#67e8f9" opacity={0.35} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 00 Hero: product schematic (headset + cane + edge pack)             */
/* ------------------------------------------------------------------ */

export function HeroDevice() {
  return (
    <svg viewBox="0 0 460 400" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="hr-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#67e8f9" stopOpacity="0" />
          <stop offset="0.55" stopColor="#67e8f9" stopOpacity="0.1" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id="hr-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#67e8f9" stopOpacity="0.45" />
          <stop offset="1" stopColor="#67e8f9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hr-dev" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#16323d" />
          <stop offset="1" stopColor="#081419" />
        </linearGradient>
      </defs>
      {/* floor depth field */}
      <rect x="0" y="150" width="460" height="250" fill="url(#hr-depth)" />
      <line x1="0" y1="168" x2="460" y2="168" stroke="#67e8f9" strokeWidth="0.8" opacity="0.22" />
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
        <line
          key={k}
          x1={230 + k * 34}
          y1="168"
          x2={230 + k * 132}
          y2="400"
          stroke="#67e8f9"
          strokeWidth="0.6"
          opacity="0.14"
        />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1="0" y1={206 + i * 42} x2="460" y2={206 + i * 42} stroke="#67e8f9" strokeWidth="0.5" opacity={0.16 - i * 0.02} />
      ))}
      {/* path with waypoints */}
      <path
        d="M210 392C222 340 220 296 234 252C246 212 250 194 256 168"
        fill="none"
        stroke="#67e8f9"
        strokeWidth="2.2"
        strokeDasharray="3 9"
        strokeLinecap="round"
        opacity="0.85"
      />
      {[
        { x: 216, y: 356, r: 4 },
        { x: 226, y: 296, r: 4.5 },
        { x: 240, y: 232, r: 5 },
      ].map((p) => (
        <g key={p.y}>
          <circle cx={p.x} cy={p.y} r={p.r * 3.4} fill="#67e8f9" opacity="0.12" />
          <circle cx={p.x} cy={p.y} r={p.r} fill="#a5f3fc" />
        </g>
      ))}
      {/* scan arcs from the headset lens */}
      <g fill="none" stroke="#67e8f9" strokeLinecap="round">
        <path d="M146 156a118 118 0 0 1 96 96" strokeWidth="1" opacity="0.5" strokeDasharray="2 6" />
        <path d="M146 156a160 160 0 0 1 128 128" strokeWidth="0.9" opacity="0.32" strokeDasharray="2 8" />
        <path d="M146 156a84 84 0 0 1 68 68" strokeWidth="1.2" opacity="0.65" />
      </g>
      {/* headset / ear-worn node */}
      <g transform="translate(86 112)">
        <circle cx="60" cy="44" r="58" fill="url(#hr-glow)" />
        <rect x="0" y="14" width="62" height="42" rx="16" fill="url(#hr-dev)" stroke="#67e8f9" strokeWidth="1.4" />
        <circle cx="42" cy="35" r="11" fill="#04141a" stroke="#a5f3fc" strokeWidth="1.6" />
        <circle cx="42" cy="35" r="4" fill="#67e8f9" />
        <path d="M12 22h16M12 28h10" stroke="#67e8f9" strokeWidth="1.4" opacity="0.6" />
        <path d="M56 56c0 18-10 26-26 26" fill="none" stroke="#67e8f9" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
        <circle cx="30" cy="82" r="4.5" fill="#a5f3fc" />
      </g>
      {/* cane */}
      <g>
        <circle cx="336" cy="330" r="70" fill="url(#hr-glow)" opacity="0.7" />
        <path d="M356 186L300 342" stroke="#e2e8f0" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M356 186L300 342" stroke="#67e8f9" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <path d="M330 184a26 26 0 0 1 44-12" fill="none" stroke="#e2e8f0" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="338" y="230" width="12" height="22" rx="4" fill="#0d222c" stroke="#67e8f9" strokeWidth="1.2" transform="rotate(18 344 241)" />
        <circle cx="300" cy="342" r="11" fill="none" stroke="#a5f3fc" strokeWidth="1.6" />
        <circle cx="300" cy="342" r="24" fill="none" stroke="#67e8f9" strokeWidth="0.9" opacity="0.5" strokeDasharray="3 5" />
        <circle cx="300" cy="342" r="4" fill="#a5f3fc" />
      </g>
      {/* edge processor pack */}
      <g transform="translate(118 244)">
        <rect x="0" y="0" width="76" height="62" rx="12" fill="url(#hr-dev)" stroke="#67e8f9" strokeWidth="1.3" />
        <rect x="14" y="14" width="24" height="24" rx="4" fill="none" stroke="#67e8f9" strokeWidth="1.2" />
        <circle cx="26" cy="26" r="5" fill="#67e8f9" />
        <path d="M48 18h18M48 26h12M48 34h18M14 48h48" stroke="#67e8f9" strokeWidth="1.4" opacity="0.55" />
        <path d="M76 20c22 0 34 14 40 30" fill="none" stroke="#67e8f9" strokeWidth="1" strokeDasharray="2 5" opacity="0.5" />
      </g>
      {/* links between devices */}
      <path d="M148 200L156 244" stroke="#67e8f9" strokeWidth="1" strokeDasharray="2 4" opacity="0.5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Small reusable connector arrow                                      */
/* ------------------------------------------------------------------ */

export function FlowArrow({ className = "", vertical = false }: { className?: string; vertical?: boolean }) {
  return (
    <svg
      className={`cane-arrow ${className}`}
      viewBox={vertical ? "0 0 12 28" : "0 0 28 12"}
      aria-hidden="true"
    >
      <path
        d={vertical ? "M6 0V22M1 17l5 6 5-6" : "M0 6H22M17 1l6 5-6 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Data page — synchronized sensor streams (p9)                       */
/* ------------------------------------------------------------------ */

export function SyncStrip({ items, out }: { items: { tag: string; label: string }[]; out: string }) {
  const dots = ["#67e8f9", "#fbbf24", "#a5f3fc"];
  return (
    <svg viewBox="0 0 460 92" role="img" aria-label={out}>
      <rect x="0" y="0" width="460" height="92" rx="10" fill="rgba(6,20,26,.45)" stroke="rgba(103,232,249,.22)" />
      {items.map((s, i) => {
        const x = 26 + i * 82;
        return (
          <g key={s.tag}>
            <rect x={x} y="22" width="64" height="48" rx="8" fill="rgba(4,16,20,.8)" stroke="rgba(103,232,249,.35)" />
            <circle cx={x + 12} cy="34" r="3.2" fill={dots[i % 3]} />
            <text x={x + 20} y="37" fill="#a5f3fc" fontSize="8.5" fontWeight="700" letterSpacing="1">{s.tag}</text>
            <text x={x + 32} y="58" textAnchor="middle" fill="rgba(232,246,249,.72)" fontSize="7">{s.label}</text>
            <path d={`M${x + 64} 46h14`} stroke="#67e8f9" strokeWidth="1.4" fill="none" />
            <path d={`M${x + 73} 43l5 3-5 3`} fill="none" stroke="#67e8f9" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      <rect x="302" y="22" width="132" height="48" rx="8" fill="rgba(103,232,249,.1)" stroke="#67e8f9" strokeWidth="1.4" />
      <path d="M316 42v8M312 46h8" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" />
      <text x="330" y="44" fill="#e2e8f0" fontSize="9.5" fontWeight="700" letterSpacing=".5">{out}</text>
      <text x="330" y="58" fill="rgba(232,246,249,.55)" fontSize="7">TIMESTAMPED · ONE VIEW</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Investment page — allocation donut (p11)                           */
/* ------------------------------------------------------------------ */

export function BudgetRing({ a, b, center }: { a: number; b: number; center: string }) {
  const rest = Math.max(0, 100 - a - b);
  const seg = (start: number, pct: number, color: string, key: string) => (
    <circle
      key={key}
      cx="70" cy="70" r="52"
      fill="none"
      stroke={color}
      strokeWidth="15"
      strokeLinecap="round"
      pathLength={100}
      strokeDasharray={`${pct} ${100 - pct}`}
      strokeDashoffset={-start}
      transform="rotate(-90 70 70)"
    />
  );
  return (
    <svg viewBox="0 0 140 140" role="img" aria-label={center}>
      <circle cx="70" cy="70" r="52" fill="none" stroke="rgba(232,246,249,.08)" strokeWidth="15" />
      {seg(0, a, "#67e8f9", "a")}
      {seg(a, b, "#fbbf24", "b")}
      {seg(a + b, rest, "rgba(103,232,249,.16)", "rest")}
      <text x="70" y="66" textAnchor="middle" fill="#f7fbfc" fontSize="16" fontWeight="700" letterSpacing="-.5">{center}</text>
      <text x="70" y="82" textAnchor="middle" fill="rgba(232,246,249,.5)" fontSize="7.5" letterSpacing="1">SPLIT</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Difference page — combination Venn (p12)                            */
/* ------------------------------------------------------------------ */

export function ComboVenn({ a, b, c, center }: { a: string; b: string; c: string; center: string }) {
  return (
    <svg viewBox="0 0 220 150" role="img" aria-label={`${a} + ${b} + ${c} = ${center}`}>
      <circle cx="78" cy="78" r="46" fill="rgba(103,232,249,.16)" stroke="#67e8f9" strokeWidth="1.2" />
      <circle cx="142" cy="78" r="46" fill="rgba(251,191,36,.14)" stroke="#fbbf24" strokeWidth="1.2" />
      <circle cx="110" cy="52" r="46" fill="rgba(148,163,184,.18)" stroke="#94a3b8" strokeWidth="1.2" />
      <text x="40" y="118" textAnchor="middle" fill="#a5f3fc" fontSize="8" fontWeight="700" letterSpacing="1">{a}</text>
      <text x="180" y="118" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="700" letterSpacing="1">{b}</text>
      <text x="110" y="20" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="700" letterSpacing="1">{c}</text>
      <text x="110" y="80" textAnchor="middle" fill="#f7fbfc" fontSize="13" fontWeight="750" letterSpacing=".5">{center}</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Commercial page — validation flywheel (p13)                         */
/* ------------------------------------------------------------------ */

export function FlywheelLoop({ nodes }: { nodes: string[] }) {
  const pos: { x: number; y: number; t: "middle" | "end" | "start" }[] = [
    { x: 110, y: 22, t: "middle" },
    { x: 196, y: 75, t: "end" },
    { x: 110, y: 128, t: "middle" },
    { x: 24, y: 75, t: "start" },
  ];
  const pts = [
    { x: 110, y: 40 },
    { x: 178, y: 75 },
    { x: 110, y: 110 },
    { x: 42, y: 75 },
  ];
  return (
    <svg viewBox="0 0 220 150" role="img" aria-label={nodes.join(" → ")}>
      <circle cx="110" cy="75" r="46" fill="none" stroke="rgba(103,232,249,.2)" strokeWidth="1.2" strokeDasharray="3 4" />
      <path d="M150 48a46 46 0 0 1 0 54" fill="none" stroke="#67e8f9" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M157 78l-7-6" fill="none" stroke="#67e8f9" strokeWidth="1.6" strokeLinecap="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="7" fill="rgba(4,16,20,.9)" stroke={i === 0 ? "#67e8f9" : "rgba(103,232,249,.4)"} strokeWidth="1.4" />
          <circle cx={p.x} cy={p.y} r="2.4" fill="#a5f3fc" />
        </g>
      ))}
      {pos.map((p, i) => (
        <text key={i} x={p.x} y={p.y} textAnchor={p.t} fill="rgba(232,246,249,.8)" fontSize="7.5" fontWeight="700" letterSpacing=".5">{nodes[i]}</text>
      ))}
      <text x="110" y="75" textAnchor="middle" fill="#f7fbfc" fontSize="8.5" fontWeight="750" letterSpacing=".5">VALIDATE</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Roadmap page — evidence curve with gate (p15)                       */
/* ------------------------------------------------------------------ */

export function GateCurve({ points, gate }: { points: string[]; gate: string }) {
  const xs = [46, 168, 290, 412];
  const yLine = 74;
  return (
    <svg viewBox="0 0 460 108" role="img" aria-label={gate}>
      <path d="M46 78C150 78 168 40 290 40C350 40 370 60 412 60" fill="none" stroke="rgba(103,232,249,.5)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M290 40V16" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M290 16h30l-9-6M320 16l-9 6" stroke="#fbbf24" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="330" y="19" fill="#fbbf24" fontSize="7.5" fontWeight="700" letterSpacing=".5">{gate}</text>
      {xs.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={i === 2 ? 40 : (i === 0 ? 78 : 60)} r={i === 2 ? 8 : 6} fill={i === 2 ? "rgba(251,191,36,.22)" : "rgba(103,232,249,.16)"} stroke={i === 2 ? "#fbbf24" : "#67e8f9"} strokeWidth="1.4" />
          <text x={x} y={yLine + 22} textAnchor="middle" fill="rgba(232,246,249,.85)" fontSize="8" fontWeight="700" letterSpacing=".5">{points[i]}</text>
        </g>
      ))}
    </svg>
  );
}
