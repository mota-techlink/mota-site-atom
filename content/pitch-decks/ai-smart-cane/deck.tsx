"use client";

import React, { useMemo, useRef } from "react";
import { DeckAccessProvider, DeckLocaleProvider, LoginGate } from "@/components/pitch-deck";
import type { DeckAccess } from "@/config/pitch-decks";
import { DEFAULT_PREVIEW_SLIDES } from "@/config/pitch-decks";
import { SECTION_IDS, LOCALES, LOCALE_LABELS } from "./constants";
import { ActiveSlideCtx, PageNavCtx, usePageNav } from "./hooks";
import { FloatingNav, ProgressRail, SectionDots } from "./nav";
import {
  CommercialSection,
  CostSection,
  CtaSection,
  DataSection,
  DifferentiationSection,
  HeroSection,
  InteractionSection,
  ModelSection,
  OpenSourceSection,
  ProblemSection,
  RisksSection,
  RoadmapSection,
  SafetySection,
  SystemSection,
  TrainingSection,
  VisionSection,
} from "./sections";

const SECTIONS = [
  HeroSection,
  ProblemSection,
  VisionSection,
  SystemSection,
  InteractionSection,
  OpenSourceSection,
  ModelSection,
  SafetySection,
  DataSection,
  TrainingSection,
  CostSection,
  DifferentiationSection,
  CommercialSection,
  RisksSection,
  RoadmapSection,
  CtaSection,
] as const;

const STYLES = `
.msc-slide{position:absolute;inset:0;overflow:hidden}
.msc-slide[data-state=idle]{visibility:hidden;pointer-events:none}
.msc-slide[data-state=active]{z-index:2;animation:msc-in .72s cubic-bezier(.22,1,.36,1) both}
.msc-slide[data-state=exiting]{z-index:1;pointer-events:none;animation:msc-out .72s cubic-bezier(.22,1,.36,1) both}
@keyframes msc-in{from{transform:translateY(100%);opacity:.5}to{transform:translateY(0);opacity:1}}
@keyframes msc-out{from{transform:translateY(0);opacity:1}to{transform:translateY(-100%);opacity:.35}}
.scrollbar-none{scrollbar-width:none}
.scrollbar-none::-webkit-scrollbar{display:none}

.msc-section{
  --cyan:#67e8f9;
  --cyan-soft:#a5f3fc;
  --ink:#f7fbfc;
  --muted:rgba(232,246,249,.64);
  --faint:rgba(232,246,249,.12);
  position:relative;
  isolation:isolate;
  background:
    radial-gradient(circle at 8% 12%,rgba(8,145,178,.12),transparent 33rem),
    linear-gradient(135deg,#071015 0%,#09171d 52%,#061015 100%);
}
.ed-section{background:#0b1417}
.ed-section-0{background:
  radial-gradient(circle at 76% 34%,rgba(8,145,178,.34),transparent 34rem),
  radial-gradient(circle at 12% 88%,rgba(37,99,235,.16),transparent 26rem),
  linear-gradient(140deg,#051015 0%,#08191f 46%,#04100f 100%)}
.ed-section-1{background:linear-gradient(160deg,#0a1417 0%,#0b1a1d 55%,#0a1315 100%)}
.ed-section-2{background:radial-gradient(circle at 50% 55%,rgba(8,145,178,.2),transparent 30rem),linear-gradient(180deg,#071116,#0a171c)}
.ed-section-3{background:linear-gradient(180deg,#071219 0%,#091a20 60%,#061116 100%)}
.ed-section-4{background:linear-gradient(120deg,#081418 0%,#0a1a1e 60%,#081317 100%)}
.ed-section-5{background:linear-gradient(180deg,#081217 0%,#0b181c 100%)}
.ed-section-6{background:radial-gradient(circle at 20% 20%,rgba(8,145,178,.16),transparent 26rem),#091518}
.ed-section-7{background:linear-gradient(180deg,#061217 0%,#0a1b20 70%,#071316 100%)}
.ed-section-8{background:radial-gradient(circle at 82% 78%,rgba(8,145,178,.18),transparent 28rem),#081418}
.ed-section-9{background:linear-gradient(150deg,#07131a 0%,#0a1a1d 100%)}
.ed-section-10{background:linear-gradient(180deg,#081217 0%,#091a1e 100%)}
.ed-section-11{background:linear-gradient(90deg,#081316 0%,#0c1c20 52%,#081316 100%)}
.ed-section-12{background:radial-gradient(circle at 86% 16%,rgba(8,145,178,.18),transparent 24rem),#081418}
.ed-section-13{background:linear-gradient(180deg,#14170f 0%,#181b17 60%,#0d100c 100%)}
.ed-section-14{background:linear-gradient(180deg,#071318 0%,#0a181d 100%)}
.ed-section-15{background:radial-gradient(circle at 24% 20%,rgba(8,145,178,.24),transparent 28rem),linear-gradient(150deg,#061114,#0a181c 60%,#061014)}

.msc-stage{
  position:relative;
  z-index:2;
  width:min(100%,90rem);
  min-height:100%;
  margin:0 auto;
  padding:clamp(4.6rem,8.5vh,6.4rem) clamp(1.2rem,4.5vw,4.5rem) clamp(2rem,4.5vh,3.4rem);
  display:flex;
  flex-direction:column;
  justify-content:flex-start;
}
/* From the data story onward, center compact compositions without pushing
   dense slides above the viewport when their content needs to scroll. */
.ed-section-8 .msc-stage,
.ed-section-9 .msc-stage,
.ed-section-10 .msc-stage,
.ed-section-11 .msc-stage,
.ed-section-12 .msc-stage,
.ed-section-13 .msc-stage,
.ed-section-14 .msc-stage,
.ed-section-15 .msc-stage{justify-content:safe center}
.msc-heading{position:relative;max-width:62rem;margin-bottom:clamp(1rem,2.4vh,1.9rem)}
.msc-badge,.msc-kicker{display:inline-flex;color:var(--cyan-soft);font-size:.66rem;font-weight:750;letter-spacing:.2em;text-transform:uppercase}
.msc-badge{align-items:center;gap:.6rem;margin-bottom:clamp(.45rem,1.3vh,.9rem)}
.msc-badge:before{content:"";width:2.2rem;height:1px;background:var(--cyan)}
.msc-heading h1,.msc-heading h2{color:var(--ink);font-weight:720;letter-spacing:-.05em;line-height:1.02;margin:0 0 clamp(.5rem,1.4vh,1rem);text-wrap:balance}
.msc-heading h1 svg,.msc-heading h2 svg{display:inline-block;width:.76em;height:.76em;margin-right:.22em;vertical-align:-.02em;color:var(--cyan);stroke-width:1.5}
.msc-heading h1{font-size:clamp(2.3rem,min(5.4vw,7.4vh),4.8rem);max-width:74rem}
.msc-heading h2{font-size:clamp(1.95rem,min(4vw,5.6vh),3.6rem);max-width:72rem}
.msc-heading>p{color:var(--muted);font-size:clamp(.9rem,1.75vh,1.1rem);line-height:1.5;max-width:62rem;margin:0}
.ed-heading>p{max-width:64rem}
.msc-footnote{position:relative;z-index:3;max-width:56rem;margin:clamp(.6rem,1.8vh,1.2rem) 0 0 auto;color:rgba(232,246,249,.48);font-size:.72rem;line-height:1.5}
.ed-folio{position:absolute;right:3.2vw;bottom:1.6rem;color:rgba(232,246,249,.38);font-size:.66rem;letter-spacing:.14em;z-index:3}

.ed-label{display:block;margin-bottom:clamp(.4rem,1.1vh,.7rem);color:var(--cyan-soft);font-size:.64rem;font-weight:750;letter-spacing:.16em;text-transform:uppercase}
.ed-value{margin-bottom:.4rem;color:var(--cyan);font-size:clamp(1.2rem,2vw,2rem);font-weight:700;letter-spacing:-.04em;line-height:1}
.ed-item{min-width:0;padding:.7rem .85rem;border:1px solid rgba(103,232,249,.16);border-radius:.8rem;background:linear-gradient(180deg,rgba(103,232,249,.06),rgba(255,255,255,.012))}
.ed-item h3,.ed-video h3{margin:0 0 .3rem;color:var(--ink);font-size:clamp(.86rem,1.7vh,1.08rem);font-weight:680;line-height:1.25}
.ed-item p,.ed-video p{margin:0;color:var(--muted);font-size:clamp(.72rem,1.5vh,.86rem);line-height:1.5}
.ed-item-icon{display:inline-block;margin-right:.45em;color:var(--cyan);font-size:.85em;vertical-align:.04em}
.msc-link{display:inline-flex;align-items:center;gap:.4rem;margin-top:.55rem;color:var(--cyan);font-size:.74rem;font-weight:650;text-decoration:underline;text-decoration-color:rgba(103,232,249,.4);text-underline-offset:4px}
.msc-link:hover{color:#e0faff;text-decoration-color:currentColor}
.msc-link:focus-visible,.pitch-deck-page a:focus-visible,.pitch-deck-page button:focus-visible{outline:2px solid var(--cyan);outline-offset:4px;border-radius:3px}

/* ---- hover system (applies to real DOM nodes only) ---- */
.pitch-deck-page a,.pitch-deck-page button{transition:transform .24s cubic-bezier(.22,1,.36,1),box-shadow .24s ease,filter .24s ease,color .2s ease,background-color .2s ease}
.ed-card,.hero-chip,.hero-marker,.vis-item,.sys-node,.sys-bus,.sys-world,.sys-sync,.mdl-stage,.mdl-panel,.mdl-target,.sft-node,.sft-check,.sft-outcome,.hud-card,.hud-loop,.eve-tier,.eve-step,.eve-metric,.eve-gate-panel,.inv-stage,.inv-alloc-card,.dif-col,.com-phase,.com-partner,.rsk-item,.rsk-radial,.rdm-item,.cta-step,.cta-closing,.cta-ref,.prob-scene,.os-link,.int-step,.int-cards .ed-item,.mdl-target,.sys-link,.vis-node{transition:transform .24s cubic-bezier(.22,1,.36,1),box-shadow .24s ease,border-color .24s ease,background-color .24s ease}
@media(hover:hover){
  .pitch-deck-page a:hover,.pitch-deck-page button:hover{transform:translateY(-6px) scale(1.02);box-shadow:0 14px 28px rgba(4,18,24,.55),0 0 0 1px rgba(103,232,249,.35);filter:drop-shadow(0 6px 14px rgba(103,232,249,.28))}
  .ed-card:hover,.hero-chip:hover,.hero-marker:hover,.vis-item:hover,.sys-bus:hover,.sys-world:hover,.sys-sync:hover,.mdl-panel:hover,.mdl-target:hover,.sft-check:hover,.sft-outcome:hover,.hud-card:hover,.hud-loop:hover,.eve-tier:hover,.eve-step:hover,.eve-metric:hover,.eve-gate-panel:hover,.inv-stage:hover,.inv-alloc-card:hover,.dif-col:hover,.com-phase:hover,.com-partner:hover,.rsk-item:hover,.rsk-radial:hover,.rdm-item:hover,.cta-step:hover,.cta-closing:hover,.cta-ref:hover,.prob-scene:hover,.os-link:hover,.int-step:hover{transform:translateY(-6px) scale(1.02);border-color:rgba(165,243,252,.62);box-shadow:0 18px 38px rgba(3,14,18,.6),0 0 0 1px rgba(103,232,249,.32),0 0 26px rgba(103,232,249,.22);background-color:rgba(103,232,249,.08)}
  .sys-node:hover,.mdl-stage:hover,.sft-node:hover,.vis-node:hover{transform:translateY(-6px) scale(1.02);border-color:rgba(165,243,252,.7);box-shadow:0 18px 38px rgba(3,14,18,.62),0 0 0 1px rgba(103,232,249,.4),0 0 30px rgba(103,232,249,.3)}
  .vis-node:hover{transform:translate(-50%,calc(-50% - 6px)) scale(1.02)}
  .cane-scene-art svg:hover{filter:brightness(1.12) drop-shadow(0 0 14px rgba(103,232,249,.3))}
  .dif-table tbody tr:hover{background:rgba(103,232,249,.05)}
}

/* ---- inline scene frames ---- */
.cane-scene{position:relative;overflow:hidden;border-radius:.8rem;border:1px solid rgba(103,232,249,.2);background:#061418;aspect-ratio:24/13}
.cane-scene-art{position:absolute;inset:0}
.cane-scene-art svg{width:100%;height:100%;display:block;transition:filter .3s ease}
.cane-scene-tags{position:absolute;left:.45rem;top:.45rem;right:.45rem;display:flex;flex-wrap:wrap;gap:.3rem;pointer-events:none}
.cane-scene-amber{border-color:rgba(251,191,36,.3);box-shadow:inset 0 0 40px rgba(251,191,36,.08)}
.cane-scene-red{border-color:rgba(248,113,113,.3);box-shadow:inset 0 0 40px rgba(248,113,113,.1)}
.cane-scene-night{border-color:rgba(129,140,248,.3);box-shadow:inset 0 0 40px rgba(99,102,241,.12)}
.cane-scene-teal{border-color:rgba(103,232,249,.32);box-shadow:inset 0 0 40px rgba(8,145,178,.16)}
.prob-tag{display:inline-block;padding:.14rem .45rem;border-radius:999px;border:1px solid rgba(103,232,249,.4);background:rgba(4,16,20,.78);color:var(--cyan-soft);font-size:.58rem;letter-spacing:.1em;text-transform:uppercase}
.cane-arrow{width:1.3rem;height:.85rem;flex:none;color:var(--cyan)}

/* ---- 01 hero ---- */
.hero-wrap{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);gap:clamp(1.2rem,3.4vw,3.4rem);align-items:center}
.hero-copy{min-width:0;display:flex;flex-direction:column;gap:clamp(.55rem,1.5vh,1rem)}
.hero-kicker{align-self:flex-start;display:inline-block;padding:.2rem .6rem;border-radius:999px;border:1px solid rgba(103,232,249,.35);background:rgba(103,232,249,.08);color:var(--cyan-soft);font-size:.6rem;letter-spacing:.16em;text-transform:uppercase}
.hero-value .ed-label{margin-bottom:.35rem}
.hero-value-title{margin:0;color:var(--ink);font-size:clamp(1.25rem,min(2.5vw,4.2vh),2.3rem);font-weight:700;letter-spacing:-.04em;line-height:1.1;text-wrap:balance}
.hero-value-body{margin:.4rem 0 0;color:var(--muted);font-size:.84rem;line-height:1.55;max-width:34rem}
.hero-chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem}
.hero-chip{padding:.5rem .65rem;border:1px solid rgba(103,232,249,.22);border-radius:.7rem;background:linear-gradient(180deg,rgba(103,232,249,.09),rgba(4,16,20,.4))}
.hero-chip span{display:block;font-size:.54rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.hero-chip strong{display:block;margin-top:.18rem;color:var(--ink);font-size:.78rem;font-weight:650}
.hero-markers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem;padding-top:.55rem;border-top:1px solid var(--faint)}
.hero-marker strong{display:block;color:var(--cyan);font-size:clamp(.95rem,min(1.9vw,3.2vh),1.6rem);letter-spacing:-.04em;line-height:1}
.hero-marker span{display:block;margin-top:.15rem;font-size:.58rem;color:var(--muted);letter-spacing:.04em}
.hero-vis{position:relative;min-height:clamp(14rem,44vh,25rem);border-radius:1.15rem;overflow:hidden;border:1px solid rgba(103,232,249,.26);background:
  radial-gradient(circle at 62% 28%,rgba(8,145,178,.45),rgba(4,12,16,.2) 62%),
  linear-gradient(180deg,#0b232b 0%,#071418 70%,#040d10 100%);
  box-shadow:inset 0 1px 0 rgba(165,243,252,.14),0 24px 60px rgba(2,10,14,.55)}
.hero-device{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:clamp(.8rem,2.4vh,1.6rem)}
.hero-device svg{width:100%;height:100%;max-height:100%}
.hero-scan{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,transparent 0%,rgba(103,232,249,.16) 47%,rgba(103,232,249,.02) 53%,transparent 100%);background-size:100% 240%;animation:hero-scan 6.5s linear infinite;mix-blend-mode:screen}
@keyframes hero-scan{0%{background-position:0 -120%}100%{background-position:0 180%}}
.hero-path{position:absolute;left:8%;right:8%;bottom:8%;height:30%;border-bottom:2px dashed rgba(103,232,249,.4);border-radius:0 0 48% 48%/0 0 100% 100%;pointer-events:none;opacity:.75}
.hero-tag{position:absolute;padding:.2rem .5rem;border-radius:999px;border:1px solid rgba(103,232,249,.42);background:rgba(4,18,22,.84);color:#d6fbff;font-size:.56rem;letter-spacing:.06em;white-space:nowrap;backdrop-filter:blur(3px);pointer-events:none}
.hero-tag-live:before{content:"";display:inline-block;width:.36rem;height:.36rem;border-radius:50%;background:#34d399;margin-right:.3rem;box-shadow:0 0 8px #34d399;vertical-align:.04rem}
.hero-tag-a{left:5%;top:8%}
.hero-tag-b{right:5%;top:14%}
.hero-tag-c{left:8%;bottom:42%}
.hero-tag-d{right:4%;bottom:34%}
.hero-tag-e{left:38%;bottom:6%}
.hero-tag-f{right:6%;top:4%}
.hero-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(.6rem,1.8vw,1.2rem);margin-top:clamp(.7rem,2vh,1.3rem)}

/* ---- 02 problem ---- */
.prob-scenes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(.7rem,2vw,1.4rem)}
.prob-scene{padding:.55rem .6rem .65rem;border:1px solid rgba(103,232,249,.18);border-radius:.9rem;background:linear-gradient(180deg,rgba(9,30,35,.9),rgba(6,18,21,.85))}
.prob-scene .cane-scene{aspect-ratio:24/11}
.prob-scene h3{margin:.45rem 0 .2rem;color:var(--ink);font-size:clamp(.84rem,1.5vw,1.02rem);font-weight:680;line-height:1.25}
.prob-scene p{margin:0;color:var(--muted);font-size:clamp(.68rem,1.35vh,.8rem);line-height:1.45}
.prob-hint{display:inline-block;margin-top:.3rem;color:var(--cyan-soft);font-size:.58rem;letter-spacing:.1em;text-transform:uppercase}
.prob-lower{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(.8rem,2vw,1.6rem);margin-top:clamp(.6rem,1.6vh,1.1rem)}
.prob-gap-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}
.prob-cost{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;align-content:start}
.prob-cost .ed-label{grid-column:1/-1;margin-bottom:0}

/* ---- 03 vision loop ---- */
.vis-grid{display:grid;grid-template-columns:minmax(0,.76fr) minmax(0,1.16fr) minmax(0,.76fr);gap:clamp(.7rem,2vw,1.8rem);align-items:start}
.vis-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.45rem}
.vis-item{padding:.45rem .6rem;border:1px solid rgba(103,232,249,.16);border-radius:.65rem;background:rgba(6,20,26,.55)}
.vis-item strong{display:block;color:var(--ink);font-size:.76rem;font-weight:650}
.vis-item span{display:block;margin-top:.1rem;color:var(--muted);font-size:.64rem;line-height:1.4}
.vis-views{margin-top:.6rem;display:grid;gap:.45rem}
.vis-view{border-left:2px solid var(--cyan);padding-left:.55rem}
.vis-view h3{margin:0 0 .12rem;color:var(--ink);font-size:.76rem}
.vis-view p{margin:0;color:var(--muted);font-size:.64rem;line-height:1.4}
.vis-ring{position:relative;min-height:clamp(19rem,50vh,28rem)}
.vis-ring-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.vis-track{fill:none;stroke:rgba(103,232,249,.14);stroke-width:1}
.vis-dash{fill:none;stroke:rgba(103,232,249,.32);stroke-width:1.2;stroke-dasharray:2 9}
.vis-inner{fill:none;stroke:rgba(103,232,249,.1);stroke-dasharray:4 6}
.vis-arc{fill:none;stroke:#22d3ee;stroke-width:2;opacity:.55}
.vis-arc-dim{opacity:.22}
.vis-arc-return{stroke-dasharray:6 7;opacity:.85}
.vis-tip{fill:none;stroke:#67e8f9;stroke-width:2;stroke-linecap:round}
.vis-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:clamp(7.6rem,13.5vw,10.5rem);text-align:center;padding:.5rem .4rem;border-radius:999px;border:1px solid rgba(103,232,249,.35);background:radial-gradient(circle,rgba(8,145,178,.4),rgba(4,16,20,.92) 70%);box-shadow:0 0 28px rgba(103,232,249,.18)}
.vis-core span{display:block;color:var(--cyan-soft);font-size:.5rem;letter-spacing:.12em;text-transform:uppercase}
.vis-core strong{display:block;margin:.15rem 0;color:var(--ink);font-size:.78rem;line-height:1.2}
.vis-core p{margin:0;color:var(--muted);font-size:.56rem;line-height:1.35}
.vis-node{position:absolute;width:clamp(6.6rem,10.6vw,9.4rem);padding:.4rem .45rem;border:1px solid rgba(103,232,249,.26);border-radius:.65rem;background:rgba(6,22,27,.94);transform:translate(-50%,-50%);box-shadow:0 10px 24px rgba(2,10,14,.45)}
.vis-node-0{left:50%;top:5%}
.vis-node-1{left:85%;top:37%}
.vis-node-2{left:76%;top:90%}
.vis-node-3{left:24%;top:90%}
.vis-node-4{left:15%;top:37%}
.vis-step{display:inline-block;color:var(--cyan);font-size:.52rem;letter-spacing:.12em;font-weight:700}
.vis-node strong{display:block;color:var(--ink);font-size:.68rem;line-height:1.22;margin:.05rem 0 .12rem}
.vis-node p{margin:0;color:var(--muted);font-size:.54rem;line-height:1.35}
.vis-node code{display:inline-block;margin-top:.18rem;padding:.06rem .3rem;border-radius:.3rem;background:rgba(103,232,249,.12);color:var(--cyan-soft);font-size:.5rem;white-space:nowrap}
.vis-return{position:absolute;left:50%;bottom:2%;transform:translateX(-50%);color:var(--cyan-soft);font-size:.56rem;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;background:rgba(6,20,26,.85);padding:.1rem .4rem;border-radius:999px}

/* ---- 04 system ---- */
.sys-nodes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(.7rem,2vw,1.5rem)}
.sys-node{position:relative;padding:.7rem .85rem;border:1px solid rgba(103,232,249,.24);border-radius:.85rem;background:linear-gradient(180deg,rgba(103,232,249,.08),rgba(4,16,20,.5))}
.sys-id{position:absolute;right:.7rem;top:.6rem;color:var(--cyan);font-size:.58rem;letter-spacing:.14em}
.sys-role{display:inline-block;color:var(--cyan-soft);font-size:.54rem;letter-spacing:.14em;text-transform:uppercase}
.sys-node h3{margin:.1rem 0 .25rem;color:var(--ink);font-size:clamp(.86rem,1.4vw,1.05rem);font-weight:680}
.sys-node p{margin:0;color:var(--muted);font-size:clamp(.66rem,1.3vh,.76rem);line-height:1.45}
.sys-specs{display:flex;flex-wrap:wrap;gap:.25rem;margin-top:.4rem}
.sys-spec{padding:.1rem .4rem;border:1px solid rgba(103,232,249,.24);border-radius:999px;color:var(--cyan-soft);font-size:.54rem}
.sys-wire{height:clamp(1rem,2.4vh,1.7rem);margin:.15rem 0}
.sys-wire svg{width:100%;height:100%;overflow:visible}
.sys-wire path{fill:none;stroke:rgba(103,232,249,.45);stroke-width:1.4;vector-effect:non-scaling-stroke}
.sys-wire path:last-child{stroke:transparent}
.sys-bus{padding:.65rem .9rem;border:1px solid rgba(103,232,249,.34);border-radius:.85rem;background:linear-gradient(90deg,rgba(8,145,178,.22),rgba(5,18,23,.7))}
.sys-bus h3{margin:0 0 .2rem;color:var(--ink);font-size:.88rem;font-weight:680}
.sys-bus p{margin:0;color:var(--muted);font-size:.68rem;line-height:1.4}
.sys-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.3rem .8rem;margin-top:.45rem}
.sys-link{display:flex;flex-wrap:wrap;align-items:center;gap:.32rem;padding:.2rem .45rem;border:1px solid rgba(103,232,249,.14);border-radius:.5rem;font-size:.6rem;color:var(--muted)}
.sys-link strong{color:var(--ink);font-weight:650}
.sys-link span{color:var(--cyan)}
.sys-link em{font-style:normal;color:var(--muted)}
.sys-link code{color:var(--cyan-soft);font-size:.56rem}
.sys-bottom{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(.7rem,2vw,1.4rem);margin-top:.65rem}
.sys-world,.sys-sync{padding:.65rem .85rem;border:1px solid rgba(103,232,249,.18);border-radius:.85rem;background:rgba(6,20,26,.55)}
.sys-world h3,.sys-sync h3{margin:0 0 .2rem;color:var(--ink);font-size:.84rem;font-weight:680}
.sys-world p,.sys-sync p{margin:0;color:var(--muted);font-size:.66rem;line-height:1.45}
.sys-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.3rem .8rem;margin:.45rem 0 0}
.sys-fields dt{color:var(--muted);font-size:.54rem;letter-spacing:.12em;text-transform:uppercase}
.sys-fields dd{margin:.05rem 0 0;color:var(--ink);font-size:.66rem}

/* ---- 05 interaction ---- */
.int-grid{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);gap:clamp(.8rem,2.6vw,2.2rem);align-items:start}
.int-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.4rem}
.int-step{display:grid;grid-template-columns:2.8rem minmax(0,1fr);gap:.55rem;padding:.45rem .65rem;border:1px solid rgba(103,232,249,.1);border-radius:.7rem;background:rgba(6,20,26,.6);border-left:2px solid rgba(103,232,249,.45)}
.int-step-1{margin-left:.7rem}
.int-step-2{margin-left:1.4rem}
.int-step-3{margin-left:2.1rem}
.int-step-4{margin-left:2.8rem}
.int-level{color:var(--cyan);font-size:.66rem;letter-spacing:.1em;font-weight:750}
.int-body h3{display:flex;flex-wrap:wrap;gap:.45rem;align-items:baseline;margin:0 0 .15rem;color:var(--ink);font-size:.82rem;font-weight:680}
.int-cue{color:var(--cyan-soft);font-size:.54rem;letter-spacing:.12em;text-transform:uppercase;font-weight:600}
.int-body p{margin:0;color:var(--muted);font-size:.68rem;line-height:1.4}
.int-channels{display:flex;flex-wrap:wrap;gap:.22rem;margin-top:.28rem}
.int-channel{padding:.08rem .38rem;border-radius:999px;background:rgba(103,232,249,.12);color:var(--cyan-soft);font-size:.52rem}
.int-wave{padding:.35rem .5rem;border:1px solid rgba(103,232,249,.18);border-radius:.75rem;background:rgba(6,20,26,.6);margin-bottom:.6rem}
.int-wave svg{display:block;width:100%;height:auto}
.int-axis{stroke:rgba(232,246,249,.16);stroke-width:1}
.int-line{fill:none;stroke:#67e8f9;stroke-width:1.6;stroke-linejoin:round}
.int-dot{fill:#67e8f9}
.int-tick{fill:rgba(232,246,249,.45);font-size:10px}
.int-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}

/* ---- 06 open source ---- */
.os-top{display:grid;grid-template-columns:minmax(0,1.28fr) minmax(0,.72fr);gap:clamp(.8rem,2.2vw,1.8rem);align-items:start}
.ed-video{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:.8rem;align-items:center}
.ed-driving-art{overflow:hidden;border-radius:.85rem;border:1px solid rgba(103,232,249,.22);aspect-ratio:24/12}
.ed-driving-art svg{width:100%;height:100%;display:block}
.os-link{padding:.6rem .75rem;border:1px solid rgba(103,232,249,.18);border-radius:.8rem;margin-bottom:.5rem;background:rgba(6,20,26,.55)}
.os-link h3{margin:0 0 .2rem;color:var(--ink);font-size:.82rem;font-weight:680}
.os-link p{margin:0;color:var(--muted);font-size:.66rem;line-height:1.45}
.os-map{margin-top:.7rem}
.os-map-head,.os-map-row{display:grid;grid-template-columns:1fr 1.4rem 1fr;gap:.6rem;align-items:center}
.os-map-head{padding:0 .65rem .25rem;color:var(--muted);font-size:.54rem;letter-spacing:.14em;text-transform:uppercase}
.os-map-row{padding:.3rem .65rem;border:1px solid rgba(103,232,249,.12);border-radius:.55rem;margin-bottom:.28rem;font-size:.68rem;color:var(--muted)}
.os-map-row .os-to{color:var(--ink)}
.os-disclaimer{margin:.55rem 0 0;color:rgba(232,246,249,.45);font-size:.64rem;line-height:1.5}

/* ---- 07 model ---- */
.mdl-flow{display:flex;align-items:stretch;gap:.35rem}
.mdl-stage{flex:1 1 0;min-width:0;padding:.5rem .6rem;border:1px solid rgba(103,232,249,.2);border-radius:.75rem;background:linear-gradient(180deg,rgba(103,232,249,.07),rgba(5,18,23,.75))}
.mdl-tag{display:inline-block;padding:.06rem .32rem;border-radius:.3rem;background:var(--cyan-soft);color:#05202a;font-size:.5rem;font-weight:750;letter-spacing:.1em;text-transform:uppercase}
.mdl-step{display:block;margin-top:.2rem;color:var(--muted);font-size:.52rem;letter-spacing:.1em}
.mdl-stage h3{margin:.1rem 0 .18rem;color:var(--ink);font-size:.78rem;font-weight:680;line-height:1.2}
.mdl-stage p{margin:0;color:var(--muted);font-size:.62rem;line-height:1.38}
.mdl-arrow{align-self:center;width:1rem;height:.7rem;color:var(--cyan);flex:none}
.mdl-lower{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(.5rem,1.5vw,1rem);margin-top:.6rem}
.mdl-panel{padding:.55rem .75rem;border:1px solid rgba(103,232,249,.16);border-radius:.8rem;background:rgba(6,20,26,.55)}
.mdl-panel h3{margin:0 0 .18rem;color:var(--ink);font-size:.8rem;font-weight:680}
.mdl-panel p{margin:0;color:var(--muted);font-size:.62rem;line-height:1.4}
.mdl-inputs{display:flex;flex-wrap:wrap;gap:.25rem;margin-top:.35rem}
.mdl-input{display:flex;flex-direction:column;padding:.14rem .4rem;border:1px solid rgba(103,232,249,.22);border-radius:.4rem}
.mdl-input strong{color:var(--cyan-soft);font-size:.56rem;font-weight:650}
.mdl-input span{color:var(--muted);font-size:.5rem}
.mdl-train,.mdl-heads{list-style:none;margin:.35rem 0 0;padding:0;display:flex;flex-direction:column;gap:.25rem}
.mdl-train li,.mdl-heads li{color:var(--muted);font-size:.6rem;line-height:1.35}
.mdl-train li strong,.mdl-heads li strong{display:block;color:var(--ink);font-size:.66rem;font-weight:650}
.mdl-bottom{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(.6rem,1.8vw,1.2rem);margin-top:.6rem;align-items:end}
.mdl-chain{list-style:none;margin:.35rem 0 0;padding:0;display:flex;flex-wrap:wrap;gap:.25rem}
.mdl-chain li{display:flex;align-items:center;gap:.28rem;padding:.16rem .45rem;border:1px solid rgba(103,232,249,.22);border-radius:999px;color:var(--ink);font-size:.58rem}
.mdl-chain li span{color:var(--cyan);font-size:.5rem}
.mdl-target-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem}
.mdl-target{padding:.4rem .55rem;border:1px solid rgba(103,232,249,.26);border-radius:.65rem;background:rgba(6,20,26,.55)}
.mdl-target span{display:block;color:var(--muted);font-size:.5rem;letter-spacing:.12em;text-transform:uppercase}
.mdl-target strong{display:block;color:var(--cyan);font-size:.84rem;font-weight:700}
.mdl-target em{font-style:normal;color:var(--muted);font-size:.5rem}

/* ---- 08 safety ---- */
.sft-chain{display:flex;align-items:stretch;gap:.35rem}
.sft-node{flex:1 1 0;min-width:0;padding:.5rem .6rem;border:1px solid rgba(103,232,249,.2);border-radius:.75rem;background:linear-gradient(180deg,rgba(8,145,178,.18),rgba(5,18,23,.75))}
.sft-step{display:block;color:var(--cyan);font-size:.54rem;letter-spacing:.12em;font-weight:700}
.sft-gate{display:inline-block;margin:.2rem 0 .18rem;padding:.04rem .32rem;border-radius:.3rem;background:var(--cyan-soft);color:#05202a;font-size:.5rem;font-weight:750;letter-spacing:.08em;text-transform:uppercase}
.sft-node h3{margin:0 0 .15rem;color:var(--ink);font-size:.76rem;font-weight:680;line-height:1.2}
.sft-node p{margin:0;color:var(--muted);font-size:.6rem;line-height:1.38}
.sft-arrow{align-self:center;width:1rem;height:.7rem;color:var(--cyan);flex:none}
.sft-lower{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(.6rem,1.8vw,1.2rem);margin-top:.6rem}
.sft-check-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.4rem}
.sft-check{padding:.4rem .55rem;border:1px solid rgba(103,232,249,.16);border-radius:.65rem;background:rgba(6,20,26,.5)}
.sft-check span{display:block;color:var(--cyan);font-size:.52rem;letter-spacing:.12em;text-transform:uppercase}
.sft-check strong{display:block;color:var(--ink);font-size:.7rem;font-weight:650}
.sft-check p{margin:.1rem 0 0;color:var(--muted);font-size:.6rem;line-height:1.35}
.sft-outcome-list{display:grid;gap:.35rem}
.sft-outcome{padding:.45rem .65rem;border:1px solid rgba(103,232,249,.2);border-radius:.7rem;background:rgba(6,20,26,.55)}
.sft-outcome-label{display:block;color:var(--muted);font-size:.52rem;letter-spacing:.12em;text-transform:uppercase}
.sft-outcome h3{margin:.08rem 0 .12rem;color:var(--ink);font-size:.74rem;font-weight:680}
.sft-outcome p{margin:0;color:var(--muted);font-size:.6rem;line-height:1.38}
.sft-allow{border-color:rgba(52,211,153,.42);background:rgba(16,185,129,.08)}
.sft-hold{border-color:rgba(251,191,36,.45);background:rgba(251,191,36,.07)}
.sft-escalate{border-color:rgba(248,113,113,.45);background:rgba(248,113,113,.07)}
.sft-escalation{margin-top:.55rem;padding:.45rem .75rem;border:1px dashed rgba(103,232,249,.32);border-radius:.75rem}
.sft-escalation h3{margin:0 0 .1rem;color:var(--ink);font-size:.76rem}
.sft-escalation p{margin:0;color:var(--muted);font-size:.64rem;line-height:1.4}

/* ---- 09 HUD ---- */
.hud-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(.6rem,1.8vw,1.1rem)}
.hud-card{padding:.45rem .5rem .5rem;border:1px solid rgba(103,232,249,.2);border-radius:.85rem;background:linear-gradient(180deg,rgba(8,145,178,.1),rgba(5,18,23,.66))}
.hud-frame{position:relative}
.hud-frame .cane-scene{aspect-ratio:24/9}
.hud-overlay{position:absolute;inset:0;pointer-events:none}
.hud-bracket{position:absolute;width:16px;height:16px;border:2px solid rgba(103,232,249,.8)}
.hud-bracket-a{left:.4rem;top:.4rem;border-right:0;border-bottom:0}
.hud-bracket-b{right:.4rem;bottom:.4rem;border-left:0;border-top:0}
.hud-target{position:absolute;left:52%;top:24%;width:26%;height:42%;border:1px solid rgba(103,232,249,.8);border-radius:2px;box-shadow:0 0 14px rgba(103,232,249,.25)}
.hud-target:before,.hud-target:after{content:"";position:absolute;background:rgba(103,232,249,.75)}
.hud-target:before{left:50%;top:0;bottom:0;width:1px;opacity:.35}
.hud-target:after{top:50%;left:0;right:0;height:1px;opacity:.35}
.hud-read{position:absolute;left:.35rem;top:.35rem;display:flex;flex-direction:column;gap:1px;padding:.2rem .35rem;border-left:2px solid var(--cyan);border-radius:0 .3rem .3rem 0;background:rgba(3,14,18,.74);color:#d6fbff;font-size:.5rem;line-height:1.35}
.hud-action{position:absolute;left:.35rem;right:.35rem;bottom:.35rem;display:flex;align-items:center;gap:.35rem;padding:.2rem .4rem;border:1px solid rgba(103,232,249,.35);border-radius:.4rem;background:rgba(3,14,18,.82);color:#e6fdff;font-size:.54rem}
.hud-action em{font-style:normal;color:var(--cyan);font-size:.48rem;letter-spacing:.12em;text-transform:uppercase}
.hud-caption h3{margin:.35rem 0 .12rem;color:var(--ink);font-size:.8rem;font-weight:680}
.hud-caption p{margin:0;color:var(--muted);font-size:.62rem;line-height:1.4}
.hud-sample{margin:.5rem 0 0;color:rgba(232,246,249,.5);font-size:.62rem;line-height:1.45}
.hud-lower{display:grid;grid-template-columns:minmax(0,1fr) 4.6rem;gap:.6rem;margin-top:.55rem;align-items:stretch}
.hud-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.45rem}
.hud-loop{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.25rem;padding:.4rem;border:1px solid rgba(103,232,249,.24);border-radius:.75rem;background:rgba(6,20,26,.55)}
.hud-loop span{color:var(--cyan);font-size:1.5rem;line-height:1}
.hud-loop em{font-style:normal;color:var(--muted);font-size:.52rem;letter-spacing:.1em;text-transform:uppercase;text-align:center;line-height:1.3}
.hud-sync{margin-top:.6rem}
.hud-sync svg{display:block;width:100%;height:auto;border-radius:.7rem}

/* ---- 10 validation ---- */
.eve-top{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(0,.82fr);gap:clamp(.7rem,2vw,1.5rem);align-items:start}
.eve-tiers{display:flex;flex-direction:column;align-items:center;gap:.3rem}
.eve-tier{display:flex;align-items:center;gap:.55rem;padding:.32rem .6rem;border:1px solid rgba(103,232,249,.22);border-radius:.65rem;background:linear-gradient(90deg,rgba(8,145,178,.22),rgba(5,18,23,.55))}
.eve-level{flex:none;color:var(--cyan);font-size:.54rem;letter-spacing:.1em;font-weight:750}
.eve-tier-body{flex:1;min-width:0}
.eve-tier-body h3{margin:0;color:var(--ink);font-size:.72rem;font-weight:680;line-height:1.2}
.eve-tier-body p{margin:.05rem 0 0;color:var(--muted);font-size:.6rem;line-height:1.35}
.eve-gate{flex:none;max-width:8rem;text-align:right;color:var(--cyan-soft);font-size:.52rem;letter-spacing:.04em;line-height:1.3}
.eve-gate-panel{padding:.6rem .75rem;border:1px solid rgba(103,232,249,.28);border-radius:.8rem;background:rgba(6,20,26,.55)}
.eve-gate-panel h3{margin:0 0 .15rem;color:var(--ink);font-size:.82rem;font-weight:680}
.eve-gate-panel p{margin:0;color:var(--muted);font-size:.64rem;line-height:1.4}
.eve-gate-panel ul{margin:.35rem 0 0;padding-left:.95rem;display:grid;gap:.15rem;color:var(--muted);font-size:.62rem;line-height:1.35}
.eve-route{margin-top:.55rem}
.eve-route-flow{display:flex;align-items:stretch;gap:.25rem}
.eve-step{flex:1 1 0;min-width:0;padding:.35rem .45rem;border:1px solid rgba(103,232,249,.16);border-radius:.65rem;background:rgba(6,20,26,.5)}
.eve-step span{display:block;color:var(--cyan);font-size:.5rem;letter-spacing:.1em}
.eve-step strong{display:block;margin-top:.06rem;color:var(--ink);font-size:.68rem;font-weight:650;line-height:1.2}
.eve-step p{margin:.1rem 0 0;color:var(--muted);font-size:.58rem;line-height:1.35}
.eve-arrow{align-self:center;width:.85rem;height:.65rem;color:var(--cyan);flex:none}
.eve-metrics{margin-top:.55rem}
.eve-metric-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.4rem}
.eve-metric{padding:.4rem .55rem;border:1px solid rgba(103,232,249,.22);border-radius:.65rem;background:rgba(6,20,26,.55)}
.eve-metric span{display:block;color:var(--muted);font-size:.52rem;letter-spacing:.1em;text-transform:uppercase}
.eve-metric strong{display:block;margin-top:.12rem;color:var(--cyan);font-size:.8rem;font-weight:700}

/* ---- 11 cost ---- */
.inv-stage-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(.6rem,1.8vw,1.1rem)}
.inv-stage{padding:.6rem .8rem;border:1px solid rgba(103,232,249,.2);border-radius:.8rem;background:linear-gradient(180deg,rgba(8,145,178,.12),rgba(5,18,23,.6))}
.inv-period{display:inline-block;padding:.06rem .4rem;border:1px solid rgba(103,232,249,.28);border-radius:999px;color:var(--cyan-soft);font-size:.52rem;letter-spacing:.1em;text-transform:uppercase}
.inv-stage strong{display:block;margin:.3rem 0 .1rem;color:var(--cyan);font-size:clamp(1.05rem,1.9vw,1.55rem);font-weight:750;letter-spacing:-.03em;line-height:1}
.inv-stage h3{margin:0 0 .15rem;color:var(--ink);font-size:.78rem;font-weight:680}
.inv-stage p{margin:0;color:var(--muted);font-size:.64rem;line-height:1.4}
.inv-alloc{margin-top:.6rem}
.inv-alloc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(.5rem,1.6vw,1rem)}
.inv-alloc-card{padding:.55rem .75rem;border:1px solid rgba(103,232,249,.2);border-radius:.8rem;background:rgba(6,20,26,.55)}
.inv-alloc-top{display:flex;align-items:baseline;gap:.5rem}
.inv-alloc-top strong{color:var(--cyan);font-size:clamp(1.25rem,2.4vw,2rem);font-weight:750;letter-spacing:-.04em;line-height:1}
.inv-alloc-top span{color:var(--ink);font-size:.74rem;font-weight:650}
.inv-bar{height:.32rem;margin:.35rem 0;border-radius:999px;background:rgba(103,232,249,.12);overflow:hidden}
.inv-bar span{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#22d3ee,#a5f3fc)}
.inv-alloc-card p{margin:0;color:var(--muted);font-size:.62rem;line-height:1.4}
.inv-note{margin:.4rem 0 0;color:rgba(232,246,249,.45);font-size:.6rem;line-height:1.45}
.inv-split{margin-top:.55rem;display:flex;flex-wrap:wrap;align-items:center;gap:clamp(.8rem,2.2vw,1.6rem)}
.inv-ring{flex:none;width:clamp(6.5rem,15vw,10rem)}
.inv-ring svg{display:block;width:100%;height:auto}
.inv-split-copy em{display:block;font-style:normal;color:var(--cyan-soft);font-size:.54rem;letter-spacing:.12em;text-transform:uppercase;margin-bottom:.22rem}
.inv-split-copy p{margin:0;color:var(--muted);font-size:.64rem;line-height:1.45}

/* ---- 12 difference ---- */
.dif-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(.6rem,1.8vw,1.1rem)}
.dif-col{padding:.55rem .75rem;border:1px solid rgba(103,232,249,.16);border-radius:.8rem;background:rgba(6,20,26,.5)}
.dif-col-mota{border-color:rgba(103,232,249,.55);background:linear-gradient(180deg,rgba(8,145,178,.26),rgba(6,20,26,.6))}
.dif-tag{display:inline-block;color:var(--muted);font-size:.52rem;letter-spacing:.14em;text-transform:uppercase}
.dif-col h3{margin:.1rem 0 .15rem;color:var(--ink);font-size:.8rem;font-weight:680}
.dif-col p{margin:0;color:var(--muted);font-size:.64rem;line-height:1.4}
.dif-table-wrap{margin-top:.55rem;border:1px solid rgba(103,232,249,.16);border-radius:.8rem;overflow:hidden}
.dif-table{width:100%;border-collapse:collapse;font-size:.66rem}
.dif-table th,.dif-table td{padding:.34rem .65rem;text-align:left;border-top:1px solid rgba(103,232,249,.1);color:var(--muted);vertical-align:top}
.dif-table thead th{border-top:0;background:rgba(8,145,178,.14);color:var(--cyan-soft);font-size:.54rem;letter-spacing:.1em;text-transform:uppercase}
.dif-table tbody th{color:var(--ink);font-weight:650}
.dif-table tbody tr{transition:background-color .2s ease}
.dif-mota-cell{color:#e6fdff;background:rgba(103,232,249,.06)}
.dif-combo{margin-top:.6rem}
.dif-combo svg{display:block;width:100%;max-width:24rem;height:auto;margin:.2rem auto 0}

/* ---- 13 commercial ---- */
.com-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(13rem,.28fr);gap:clamp(.8rem,2.4vw,2rem);align-items:center}
.com-phases{display:flex;align-items:stretch;gap:.35rem}
.com-phase{flex:1 1 0;min-width:0;padding:.5rem .65rem;border:1px solid rgba(103,232,249,.18);border-radius:.75rem;background:linear-gradient(180deg,rgba(8,145,178,.12),rgba(5,18,23,.55))}
.com-phase span{display:block;color:var(--cyan);font-size:.52rem;letter-spacing:.12em;text-transform:uppercase}
.com-phase h3{margin:.08rem 0 .15rem;color:var(--ink);font-size:.78rem;font-weight:680;line-height:1.2}
.com-phase p{margin:0;color:var(--muted);font-size:.62rem;line-height:1.38}
.com-arrow{align-self:center;width:.95rem;height:.7rem;color:var(--cyan);flex:none}
.com-partners{margin-top:.6rem}
.com-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.5rem}
.com-partner{padding:.5rem .6rem;border:1px solid rgba(103,232,249,.16);border-radius:.75rem;background:rgba(6,20,26,.5)}
.com-icon{display:block;font-size:1.05rem;line-height:1}
.com-partner h3{margin:.25rem 0 .12rem;color:var(--ink);font-size:.74rem;font-weight:680}
.com-partner p{margin:0;color:var(--muted);font-size:.6rem;line-height:1.38}
.com-visual{display:flex;align-items:center;justify-content:center;min-height:8.5rem;border:1px solid rgba(103,232,249,.18);border-radius:1rem;background:radial-gradient(circle,rgba(8,145,178,.18),rgba(6,20,26,.42) 68%)}
.com-visual svg{width:100%;max-width:15rem;height:auto;overflow:visible}
.com-orbit{fill:none;stroke:rgba(103,232,249,.75);stroke-width:1.4;stroke-dasharray:4 4}
.com-orbit-dim{stroke:rgba(103,232,249,.28);stroke-dasharray:2 5}
.com-node{fill:#67e8f9;stroke:#071318;stroke-width:4}
.com-node-dim{fill:#155e75}
.com-cross{stroke:#071318;stroke-width:1.5}
.com-visual text{fill:rgba(232,246,249,.68);font-size:8px;font-weight:700;letter-spacing:1.2px}
.com-loop{margin-top:.6rem}
.com-loop svg{display:block;width:100%;max-width:20rem;height:auto;margin:.2rem auto 0}

/* ---- 14 risks ---- */
.rsk-boundary{padding:.45rem .85rem .5rem;border-top:2px solid #e8c776;border-radius:0 0 .6rem .6rem;background:rgba(232,199,118,.05)}
.rsk-boundary h3{margin:.05rem 0 .12rem;color:#fbf3dc;font-size:.85rem;font-weight:680}
.rsk-boundary p{margin:0;color:rgba(251,243,220,.68);font-size:.66rem;line-height:1.4}
.ed-section-13 .ed-label{color:#e8c776}
.rsk-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(.7rem,2vw,1.5rem);margin-top:.6rem;align-items:start}
.rsk-item{display:grid;grid-template-columns:1.5rem minmax(0,1fr);gap:.45rem;padding:.42rem .6rem;border:1px solid rgba(232,199,118,.2);border-radius:.7rem;background:rgba(9,13,10,.55);margin-bottom:.35rem}
.rsk-icon{font-size:1rem;line-height:1.2}
.rsk-item h3{margin:0 0 .1rem;color:#fbf3dc;font-size:.72rem;font-weight:680}
.rsk-item p{margin:0;color:rgba(251,243,220,.62);font-size:.6rem;line-height:1.38}
.rsk-mit{display:block;margin-top:.15rem;color:#e8c776;font-size:.6rem}
.rsk-mit em{font-style:normal;margin-right:.3rem;font-size:.5rem;letter-spacing:.1em;text-transform:uppercase}
.rsk-radial{padding:.55rem .75rem;border:1px solid rgba(232,199,118,.24);border-radius:.8rem;background:rgba(9,13,10,.5)}
.rsk-radial-wrap{position:relative;width:min(10.5rem,27vh);margin:.15rem auto}
.rsk-svg{display:block;width:100%;height:auto}
.rsk-ring{fill:none;stroke:rgba(232,199,118,.32);stroke-width:1}
.rsk-ring-dim{stroke:rgba(232,199,118,.14)}
.rsk-axis{fill:none;stroke:rgba(232,199,118,.4);stroke-width:1}
.rsk-shape{fill:rgba(232,199,118,.14);stroke:#e8c776;stroke-width:1.4}
.rsk-core{fill:#e8c776}
.rsk-radial-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.15rem;text-align:center}
.rsk-radial-center strong{color:#fbf3dc;font-size:.66rem}
.rsk-radial-center span{color:#e8c776;font-size:.5rem;letter-spacing:.1em;text-transform:uppercase}
.rsk-axes{display:flex;flex-wrap:wrap;justify-content:center;gap:.25rem;margin-top:.35rem}
.rsk-axes span{padding:.08rem .38rem;border:1px solid rgba(232,199,118,.3);border-radius:999px;color:#e8c776;font-size:.54rem}

/* ---- 15 roadmap ---- */
.rdm-wrap{display:grid;grid-template-columns:minmax(0,.26fr) minmax(0,1fr);gap:clamp(.8rem,2.6vw,2.2rem);align-items:start}
.rdm-horizon{padding-right:.9rem;border-right:1px solid var(--faint)}
.rdm-horizon strong{display:block;color:var(--cyan);font-size:clamp(2.8rem,min(6.4vw,11vh),5rem);font-weight:750;letter-spacing:-.07em;line-height:.85}
.rdm-horizon span{display:block;margin:.35rem 0 .25rem;color:var(--ink);font-size:.78rem;font-weight:650}
.rdm-horizon p{margin:0;color:var(--muted);font-size:.62rem;line-height:1.45}
.rdm-track-head{display:flex;justify-content:space-between;align-items:center}
.rdm-gate-tag{font-style:normal;color:var(--cyan-soft);font-size:.54rem;letter-spacing:.12em;text-transform:uppercase}
.rdm-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.45rem;position:relative}
.rdm-list:before{content:"";position:absolute;left:0;right:0;top:.5rem;height:1px;background:linear-gradient(90deg,rgba(103,232,249,.55),rgba(103,232,249,.1))}
.rdm-item{position:relative;padding:.95rem .55rem .5rem;border:1px solid rgba(103,232,249,.18);border-radius:.75rem;background:rgba(6,20,26,.55)}
.rdm-dot{position:absolute;left:.55rem;top:.38rem;width:.42rem;height:.42rem;border-radius:50%;background:var(--cyan);box-shadow:0 0 0 3px #071318,0 0 10px rgba(103,232,249,.7)}
.rdm-val{display:block;color:var(--cyan);font-size:.56rem;font-weight:750;letter-spacing:.1em}
.rdm-item h3{margin:.12rem 0 .15rem;color:var(--ink);font-size:.74rem;font-weight:680;line-height:1.2}
.rdm-item p{margin:0;color:var(--muted);font-size:.6rem;line-height:1.38}
.rdm-deliv{display:block;margin-top:.25rem;color:var(--cyan-soft);font-size:.58rem;line-height:1.3}
.rdm-deliv em{font-style:normal;margin-right:.28rem;color:var(--muted);font-size:.48rem;letter-spacing:.1em;text-transform:uppercase}
.rdm-curve{margin-top:.6rem}
.rdm-curve svg{display:block;width:100%;height:auto;border-radius:.7rem}

/* ---- 16 closing ---- */
.cta-grid{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:clamp(.8rem,2.6vw,2.2rem);align-items:start}
.cta-step{display:grid;grid-template-columns:2rem minmax(0,1fr);gap:.55rem;padding:.5rem .7rem;border:1px solid rgba(103,232,249,.2);border-radius:.8rem;background:rgba(6,20,26,.5);margin-bottom:.4rem}
.cta-num{color:var(--cyan);font-size:1rem;line-height:1.25}
.cta-step h3{margin:0 0 .15rem;color:var(--ink);font-size:.82rem;font-weight:680}
.cta-step p{margin:0;color:var(--muted);font-size:.66rem;line-height:1.4}
.cta-closing{padding:.7rem .9rem;border:1px solid rgba(103,232,249,.34);border-radius:.85rem;background:linear-gradient(180deg,rgba(8,145,178,.24),rgba(5,18,23,.6))}
.cta-closing h3{margin:0 0 .2rem;color:var(--ink);font-size:.92rem;font-weight:680}
.cta-closing p{margin:0;color:var(--muted);font-size:.68rem;line-height:1.5}
.cta-signal{display:flex;gap:.28rem;margin:.1rem 0 .45rem}
.cta-signal span{display:block;width:1.2rem;height:.22rem;border-radius:99px;background:var(--cyan);box-shadow:0 0 12px rgba(103,232,249,.55)}
.cta-signal span:nth-child(2){width:2.4rem;opacity:.65}.cta-signal span:nth-child(3){width:.7rem;opacity:.35}
.cta-action{display:inline-flex;align-items:center;gap:.6rem;margin-top:.7rem;padding:.45rem .7rem;border:1px solid rgba(165,243,252,.48);border-radius:999px;color:#e6fdff;font-size:.68rem;font-weight:750;text-decoration:none;background:rgba(103,232,249,.1)}
.cta-action span{font-size:1rem;line-height:.7}
.cta-ref{margin-top:.5rem;padding:.6rem .8rem;border:1px solid rgba(103,232,249,.18);border-radius:.8rem;background:rgba(6,20,26,.5)}
.cta-ref h4{margin:.08rem 0 .15rem;color:var(--ink);font-size:.78rem;font-weight:650}
.cta-ref p{margin:0;color:var(--muted);font-size:.62rem;line-height:1.45}

@media(max-width:1100px){
  .vis-grid{grid-template-columns:1fr;gap:1rem}
  .vis-ring{min-height:20rem;order:-1}
  .vis-col{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}
  .vis-col>.ed-label{grid-column:1/-1;margin-bottom:0}
  .vis-col-out .vis-views{grid-column:1/-1}
  .hud-cards{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:900px){
  .hero-wrap,.prob-lower,.sys-bottom,.int-grid,.os-top,.mdl-bottom,.sft-lower,.eve-top,.rdm-wrap,.cta-grid,.rsk-grid,.ed-video,.com-layout{grid-template-columns:1fr}
  .hero-cards,.prob-scenes,.sys-nodes,.inv-stage-grid,.dif-cols,.hud-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .mdl-lower,.com-grid,.eve-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .mdl-flow,.sft-chain,.eve-route-flow,.com-phases{flex-direction:column}
  .mdl-arrow,.sft-arrow,.eve-arrow,.com-arrow{transform:rotate(90deg);align-self:flex-start;margin-left:.4rem}
  .eve-step,.mdl-stage,.sft-node,.com-phase{flex:none}
  .rdm-horizon{border-right:0;border-bottom:1px solid var(--faint);padding:0 0 .6rem}
  .rdm-list{grid-template-columns:repeat(2,minmax(0,1fr))}
  .rsk-radial-wrap{width:min(13rem,40vw)}
}
@media(max-width:640px){
  .msc-stage{padding:5.6rem 1.15rem 3.4rem}
  .ed-folio{bottom:1rem;right:1rem}
  .msc-heading h1{font-size:clamp(2rem,10vw,3rem)}
  .msc-heading h2{font-size:clamp(1.7rem,7.5vw,2.4rem)}
  .hero-cards,.prob-scenes,.sys-nodes,.inv-stage-grid,.dif-cols,.hud-grid,.mdl-lower,.com-grid,.eve-metric-grid,.prob-gap-grid,.prob-cost,.int-cards,.sys-links,.sys-bottom,.mdl-target-grid,.sft-check-grid,.hud-lower,.inv-alloc-grid,.rdm-list,.mdl-bottom{grid-template-columns:1fr}
  .hero-chips,.hero-markers{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hero-vis{min-height:17rem}
  .int-step-1,.int-step-2,.int-step-3,.int-step-4{margin-left:0}
  .hud-lower{grid-template-columns:1fr}
  .hud-loop{flex-direction:row;gap:.5rem;justify-content:flex-start}
  .sys-fields{grid-template-columns:1fr}
  .rdm-horizon strong{font-size:3rem}
  .eve-tier{flex-wrap:wrap}
  .eve-gate{max-width:none;text-align:left}
  .vis-ring{min-height:26rem}
  .vis-node{width:7rem}
  .vis-node-1{left:80%}
  .vis-node-4{left:20%}
}
@media(max-height:760px) and (min-width:901px){
  .msc-stage{padding-top:4.2rem;padding-bottom:2rem}
  .msc-heading{margin-bottom:.7rem}
  .msc-heading>p{font-size:.85rem;line-height:1.4}
  .hero-vis{min-height:13.5rem}
  .vis-ring{min-height:17.5rem}
  .cane-scene{aspect-ratio:24/9}
  .prob-scene .cane-scene,.hud-frame .cane-scene{aspect-ratio:24/8}
  .rsk-radial-wrap{width:min(8.6rem,22vh)}
}
/* Keep the dense hero and HUD composition inside a desktop viewport. */
@media(min-width:1200px){
  .ed-section-8 .hud-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:.7rem}
  .ed-section-8 .hud-card{padding:.35rem .4rem .42rem}
  .ed-section-8 .hud-frame .cane-scene{aspect-ratio:24/7}
  .ed-section-8 .hud-caption h3{font-size:.72rem}
  .ed-section-8 .hud-caption p{font-size:.56rem}
  .ed-section-8 .hud-lower{margin-top:.4rem}
}
@media(max-height:950px) and (min-width:901px){
  .ed-section-0 .msc-stage{padding-top:4.5rem;padding-bottom:2rem}
  .ed-section-0 .msc-heading{margin-bottom:.8rem}
  .ed-section-0 .msc-heading h1{font-size:clamp(2.15rem,min(4.8vw,6.6vh),4.2rem);margin-bottom:.45rem}
  .ed-section-0 .hero-vis{min-height:clamp(11.5rem,34vh,19rem)}
  .ed-section-0 .hero-cards{margin-top:.65rem;gap:.7rem}
}
@media(max-height:760px) and (min-width:901px){
  .ed-section-0 .msc-stage{min-height:calc(100% - 2.2rem);padding-top:3.1rem;padding-bottom:1.1rem}
  .ed-section-0 .msc-heading{margin-bottom:.45rem}
  .ed-section-0 .hero-vis{min-height:7rem}
  .ed-section-0 .hero-wrap{height:22rem;overflow:hidden}
  .ed-section-0 .hero-copy{transform:scale(.9);transform-origin:top left}
  .ed-section-0 .hero-cards{margin-top:.3rem;margin-bottom:-5.2rem;gap:.55rem}
  .ed-section-8 .msc-stage{padding-top:3.8rem;padding-bottom:1.5rem}
  .ed-section-8 .msc-heading{margin-bottom:.55rem}
  .ed-section-8 .hud-lower{margin-top:.3rem}
}
/* 1080p desktop has less vertical headroom than the 4K canvas. Reduce the
   later-slide composition slightly so the centering rule has real free space
   instead of falling back to flex-start on an overflowing stage. */
@media(min-width:901px) and (max-width:2559px) and (min-height:761px) and (max-height:1200px){
  .ed-section-8 .msc-stage,
  .ed-section-9 .msc-stage,
  .ed-section-10 .msc-stage,
  .ed-section-11 .msc-stage,
  .ed-section-12 .msc-stage,
  .ed-section-13 .msc-stage,
  .ed-section-14 .msc-stage,
  .ed-section-15 .msc-stage{justify-content:center;zoom:.92}
}
/* Large presentation canvases scale the WHOLE stage uniformly via zoom, so body copy,
   cards, labels, tables and SVG diagrams stay proportional to the page-1 h1 scale instead
   of only the headings growing. Percentage min-height resolves against the containing block
   divided by zoom (zoom re-anchors the percentage), so min-height:100% yields a stage that
   exactly fills the slide vertically after zoom — no overflow, no dead bottom band.
   safe-center keeps dense slides from clipping. */
@media(min-width:2560px){
  .msc-stage{min-height:100%;padding-top:4rem;padding-bottom:3rem;justify-content:safe center;zoom:1.5}
  .ed-folio{right:4vw;bottom:2.2rem}
  .ed-section-12 .com-visual{min-height:10rem}
  .ed-section-15 .cta-closing h3{font-size:1.1rem}
}
@media(min-width:3200px){
  .msc-stage{min-height:100%;padding-top:4rem;padding-bottom:3rem;justify-content:safe center;zoom:1.85}
}
@media(min-width:3840px){
  .msc-stage{min-height:100%;padding-top:4rem;padding-bottom:3rem;justify-content:safe center;zoom:2}
}
@media(prefers-reduced-motion:reduce){
  .msc-slide[data-state=active],.msc-slide[data-state=exiting]{animation:none}
  .hero-scan{animation:none}
  .ed-card,.pitch-deck-page a,.pitch-deck-page button{transition:none}
}
`;

function Inner() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { activeIdx, exitingIdx, direction, goTo } = usePageNav(rootRef);
  const nav = useMemo(() => goTo, [goTo]);

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      className="pitch-deck-page relative h-full w-full overflow-hidden bg-[#071015] text-white outline-none"
    >
      <style>{STYLES}</style>
      <FloatingNav pastHero={activeIdx > 0} />
      <SectionDots activeIdx={activeIdx} goTo={goTo} />
      <ProgressRail activeIdx={activeIdx} />
      <ActiveSlideCtx.Provider value={activeIdx}>
        <PageNavCtx.Provider value={nav}>
          {SECTIONS.map((Section, index) => (
            <div
              key={SECTION_IDS[index]}
              className="msc-slide"
              data-state={index === activeIdx ? "active" : index === exitingIdx ? "exiting" : "idle"}
              data-dir={index === activeIdx || index === exitingIdx ? String(direction) : "0"}
            >
              <Section />
            </div>
          ))}
        </PageNavCtx.Provider>
      </ActiveSlideCtx.Provider>
      <LoginGate onBack={() => goTo(SECTION_IDS.length - 1)} />
    </div>
  );
}

export interface AiSmartCaneDeckProps {
  access?: DeckAccess;
  previewSlides?: number;
  isAuthenticated?: boolean;
  userRole?: string;
}

export function AiSmartCaneDeck({
  access = "public",
  previewSlides = DEFAULT_PREVIEW_SLIDES,
  isAuthenticated = false,
  userRole,
}: AiSmartCaneDeckProps = {}) {
  return (
    <DeckAccessProvider
      access={access}
      previewSlides={previewSlides}
      totalSlides={SECTIONS.length}
      serverAuth={isAuthenticated ? { isAuthenticated: true, role: userRole } : undefined}
    >
      <DeckLocaleProvider availableLocales={[...LOCALES]} localeLabels={LOCALE_LABELS}>
        <Inner />
      </DeckLocaleProvider>
    </DeckAccessProvider>
  );
}
