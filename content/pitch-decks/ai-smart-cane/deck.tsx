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
.msc-stage{
  position:relative;
  z-index:2;
  width:min(100%,92rem);
  min-height:100%;
  margin:0 auto;
  padding:clamp(6.5rem,10vh,9rem) clamp(1.5rem,6vw,6rem) clamp(5rem,9vh,7rem);
  display:flex;
  flex-direction:column;
  justify-content:center;
}
.msc-scene{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.msc-orb{position:absolute;border-radius:999px;filter:blur(1px)}
.msc-orb-a{width:28rem;height:28rem;right:-11rem;top:-8rem;background:radial-gradient(circle at 35% 35%,rgba(103,232,249,.2),rgba(8,145,178,.035) 55%,transparent 72%)}
.msc-orb-b{width:13rem;height:13rem;left:8%;bottom:-6rem;background:rgba(37,99,235,.08);filter:blur(45px)}
.msc-curve{position:absolute;width:58rem;height:34rem;right:-20rem;top:20%;border:1px solid rgba(103,232,249,.13);border-left-color:transparent;border-bottom-color:transparent;border-radius:50%;transform:rotate(-18deg)}
.msc-slash{position:absolute;width:54rem;height:1px;left:-18rem;bottom:15%;background:linear-gradient(90deg,transparent,rgba(103,232,249,.25),transparent);transform:rotate(-16deg);transform-origin:center}
.msc-section-number{position:absolute;right:4.5vw;bottom:5vh;color:rgba(255,255,255,.035);font-size:clamp(7rem,19vw,17rem);font-weight:800;line-height:.75;letter-spacing:-.08em}
.msc-heading{position:relative;max-width:60rem;margin-bottom:clamp(2.2rem,5vh,4.5rem)}
.msc-badge,.msc-kicker{display:inline-flex;color:var(--cyan-soft);font-size:.68rem;font-weight:750;letter-spacing:.2em;text-transform:uppercase}
.msc-badge{align-items:center;gap:.65rem;margin-bottom:1.35rem}
.msc-badge:before{content:"";width:2.4rem;height:1px;background:var(--cyan)}
.msc-heading h1,.msc-heading h2{color:var(--ink);font-weight:720;letter-spacing:-.055em;line-height:.98;margin:0 0 1.4rem;text-wrap:balance}
.msc-heading h1{font-size:clamp(3.2rem,8vw,8rem);max-width:70rem}
.msc-heading h2{font-size:clamp(2.6rem,5.6vw,5.7rem);max-width:63rem}
.msc-heading>p{color:var(--muted);font-size:clamp(1rem,1.55vw,1.3rem);line-height:1.72;max-width:47rem;margin:0}
.msc-item{position:relative;min-width:0}
.msc-item-mark{color:var(--cyan-soft);font-size:.7rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.msc-item-copy h3{color:var(--ink);font-size:clamp(1rem,1.5vw,1.3rem);font-weight:680;line-height:1.25;margin:.45rem 0 .55rem}
.msc-item-copy p{color:var(--muted);font-size:.9rem;line-height:1.62;margin:0}
.msc-value{color:var(--cyan);font-size:clamp(1.75rem,3vw,3rem);line-height:1;font-weight:750;letter-spacing:-.04em;margin-bottom:.75rem}
.msc-link{display:inline-flex;align-items:center;gap:.45rem;margin-top:1rem;color:var(--cyan);font-size:.78rem;font-weight:650;text-decoration:underline;text-decoration-color:rgba(103,232,249,.4);text-underline-offset:5px}
.msc-link:hover{color:#cffafe;text-decoration-color:currentColor}
.msc-link:focus-visible{outline:2px solid var(--cyan);outline-offset:5px;border-radius:2px}
.msc-footnote{position:relative;z-index:3;max-width:52rem;margin:2.5rem 0 0 auto;color:rgba(232,246,249,.48);font-size:.78rem;line-height:1.65}

/* Full-bleed opening */
.msc-hero{background:linear-gradient(112deg,#061015 0 55%,#0a1d24 55% 100%)}
.msc-hero .msc-stage{width:100%;max-width:none;padding-left:clamp(1.5rem,7vw,8rem);padding-right:clamp(1.5rem,5vw,6rem)}
.msc-hero .msc-scene:after{content:"";position:absolute;inset:-20% -10% auto 48%;height:130%;background:linear-gradient(135deg,transparent 30%,rgba(103,232,249,.055) 30% 31%,transparent 31% 42%,rgba(103,232,249,.035) 42% 60%,transparent 60%);transform:skewX(-9deg)}
.msc-hero-composition{position:relative;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(20rem,.68fr);grid-template-rows:auto auto;gap:clamp(2rem,5vw,6rem);align-items:end}
.msc-hero .msc-heading{grid-column:1;max-width:78rem;margin:0;z-index:2}
.msc-hero .msc-heading>p{max-width:51rem}
.msc-hero-orbit{position:absolute;right:5%;top:-12%;width:clamp(17rem,31vw,33rem);aspect-ratio:1;display:grid;place-items:center}
.msc-hero-core{width:22%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;color:#061015;background:var(--cyan);font-size:clamp(1.7rem,3vw,3.2rem);font-weight:850;box-shadow:0 0 5rem rgba(103,232,249,.25)}
.msc-hero-ring{position:absolute;border-radius:50%;border:1px solid rgba(103,232,249,.24)}
.msc-hero-ring-a{inset:15%;border-left-color:transparent;transform:rotate(22deg)}
.msc-hero-ring-b{inset:0;border-bottom-color:transparent;border-right-color:rgba(103,232,249,.08);transform:rotate(-30deg)}
.msc-hero-notes{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(1.5rem,4vw,5rem);padding-top:2rem}
.msc-hero-notes .msc-item{padding-top:1.1rem}
.msc-hero-notes .msc-item:before{content:"";position:absolute;top:0;left:0;width:2.75rem;height:2px;background:var(--cyan)}
.msc-hero-notes .msc-item:nth-child(2){transform:translateY(1.75rem)}
.msc-hero-notes .msc-item:nth-child(3){transform:translateY(-1rem)}

/* Asymmetric editorial split */
.msc-split-composition{display:grid;grid-template-columns:minmax(0,.9fr) minmax(24rem,1.1fr);gap:clamp(3rem,8vw,9rem);align-items:start}
.msc-split .msc-heading{position:sticky;top:7rem;margin:0}
.msc-split-list{display:flex;flex-direction:column}
.msc-split-list .msc-item{display:grid;grid-template-columns:4rem 1fr;gap:1.25rem;padding:1.45rem 0}
.msc-split-list .msc-item+.msc-item{border-top:1px solid var(--faint)}
.msc-split-list .msc-item-mark{font-size:.78rem;padding-top:.45rem}
.msc-split-list .msc-item:nth-child(even){margin-left:clamp(0rem,5vw,5rem)}

/* Constellation / offset field */
.msc-offset .msc-heading{margin-left:clamp(0rem,8vw,9rem)}
.msc-offset-field{position:relative;display:grid;grid-template-columns:repeat(12,1fr);gap:2rem;min-height:20rem}
.msc-offset-path{position:absolute;left:7%;right:5%;top:46%;height:9rem;border-top:1px solid rgba(103,232,249,.18);border-radius:50%;transform:rotate(-4deg)}
.msc-offset-field .msc-item{z-index:1}
.msc-offset-field .msc-item:nth-child(1){grid-column:1/5;grid-row:1;padding-top:1rem}
.msc-offset-field .msc-item:nth-child(2){grid-column:5/9;grid-row:1;margin-top:5rem}
.msc-offset-field .msc-item:nth-child(3){grid-column:9/13;grid-row:1;margin-top:-1.5rem}
.msc-offset-field .msc-item:nth-child(4){grid-column:4/9;grid-row:2;margin-top:1rem}
.msc-offset-field .msc-item-mark{width:2.6rem;height:2.6rem;display:grid;place-items:center;border-radius:50%;background:rgba(103,232,249,.1)}

/* System flow without cards */
.msc-flow .msc-heading{max-width:74rem}
.msc-flow-track{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(1.5rem,4vw,4rem);padding-top:3rem}
.msc-flow-track:before{content:"";position:absolute;left:5%;right:5%;top:4.25rem;height:1px;background:linear-gradient(90deg,transparent,var(--cyan),rgba(103,232,249,.12),var(--cyan),transparent)}
.msc-flow-node{padding-top:4.5rem}
.msc-flow-node .msc-item-mark{position:absolute;top:0;left:0;width:2.6rem;height:2.6rem;display:grid;place-items:center;border-radius:50%;color:#071015;background:var(--cyan);box-shadow:0 0 0 .55rem rgba(103,232,249,.08)}
.msc-flow-node:nth-child(even){transform:translateY(3.5rem)}

/* Interaction signals */
.msc-signal-composition{display:grid;grid-template-columns:minmax(21rem,.8fr) minmax(31rem,1.2fr);gap:clamp(2rem,7vw,8rem);align-items:center}
.msc-signal .msc-heading{margin:0}
.msc-signal-field{position:relative;min-height:32rem}
.msc-signal-radar{position:absolute;inset:50% auto auto 50%;width:18rem;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:1px solid rgba(103,232,249,.18)}
.msc-signal-radar:before,.msc-signal-radar:after,.msc-signal-radar span{content:"";position:absolute;inset:18%;border-radius:50%;border:1px solid rgba(103,232,249,.14)}
.msc-signal-radar:after{inset:37%;background:radial-gradient(circle,rgba(103,232,249,.22),transparent 70%)}
.msc-signal-radar span:nth-child(1){inset:50% auto auto 50%;width:46%;height:1px;border:0;border-top:1px solid rgba(103,232,249,.2);border-radius:0;transform-origin:left;transform:rotate(30deg)}
.msc-signal-field .msc-item{position:absolute;width:min(17rem,40%)}
.msc-signal-field .msc-item:nth-of-type(1){left:0;top:0}
.msc-signal-field .msc-item:nth-of-type(2){right:0;top:3rem}
.msc-signal-field .msc-item:nth-of-type(3){left:3rem;bottom:0}
.msc-signal-field .msc-item:nth-of-type(4){right:1rem;bottom:1rem}
.msc-signal-field .msc-item-mark{font-size:1rem;color:var(--cyan)}

/* Open-source study */
.msc-source .msc-heading{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(18rem,.55fr);column-gap:5rem;max-width:none;align-items:end}
.msc-source .msc-heading .msc-badge,.msc-source .msc-heading h2{grid-column:1}
.msc-source .msc-heading>p{grid-column:2;grid-row:1/3;align-self:end}
.msc-video-layout{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(17rem,.55fr);gap:clamp(1.5rem,4vw,4rem);align-items:end;margin-bottom:2.5rem}
.msc-video-frame{aspect-ratio:16/9;overflow:hidden;background:#000;clip-path:polygon(0 0,100% 0,96% 100%,0 100%);box-shadow:0 2rem 6rem rgba(0,0,0,.28)}
.msc-video-copy{padding-bottom:1.5rem}
.msc-video-copy h3{margin:.8rem 0;color:var(--ink);font-size:1.35rem;line-height:1.25}
.msc-video-copy p{color:var(--muted);font-size:.9rem;line-height:1.65;margin:0}
.msc-source-list{display:grid;grid-template-columns:repeat(3,1fr);gap:2.25rem}
.msc-source-list .msc-item{padding-top:1rem}
.msc-source-list .msc-item:before{content:"";position:absolute;top:0;width:100%;height:1px;background:linear-gradient(90deg,var(--cyan),transparent)}

/* Layered model architecture */
.msc-model-composition{display:grid;grid-template-columns:minmax(22rem,.8fr) minmax(30rem,1.2fr);gap:clamp(3rem,7vw,8rem);align-items:center}
.msc-model .msc-heading{margin:0}
.msc-model-stack{position:relative;min-height:31rem;perspective:900px}
.msc-model-stack .msc-item{position:absolute;width:75%;min-height:9rem;padding:1.3rem 1.6rem 1.5rem;background:linear-gradient(115deg,rgba(9,31,39,.94),rgba(12,49,60,.72));box-shadow:0 1.5rem 4rem rgba(0,0,0,.24);transform:rotateX(55deg) rotateZ(-8deg)}
.msc-model-stack .msc-item:nth-child(1){top:0;left:4%;z-index:4}
.msc-model-stack .msc-item:nth-child(2){top:6.4rem;left:11%;z-index:3}
.msc-model-stack .msc-item:nth-child(3){top:12.8rem;left:18%;z-index:2}
.msc-model-stack .msc-item:nth-child(4){top:19.2rem;left:25%;z-index:1}
.msc-model-stack .msc-item-mark{color:var(--cyan)}

/* Safety steps */
.msc-steps-composition{display:grid;grid-template-columns:minmax(22rem,.85fr) minmax(28rem,1.15fr);gap:clamp(3rem,8vw,9rem);align-items:start}
.msc-steps .msc-heading{position:sticky;top:7rem;margin:0}
.msc-step-list{position:relative;list-style:none;margin:0;padding:0}
.msc-step-list:before{content:"";position:absolute;left:1.5rem;top:1.6rem;bottom:1.6rem;width:1px;background:linear-gradient(var(--cyan),rgba(103,232,249,.06))}
.msc-step-list li{position:relative;padding:0 0 2.2rem 5rem}
.msc-step-list li:last-child{padding-bottom:0}
.msc-step-list .msc-item-mark{position:absolute;left:-4.25rem;top:0;width:3rem;height:3rem;display:grid;place-items:center;border-radius:50%;color:#071015;background:var(--cyan);font-size:.82rem}

/* Training and roadmap timelines */
.msc-timeline-list{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(1.25rem,3vw,3rem);list-style:none;margin:0;padding:5.25rem 0 0}
.msc-timeline-list:before{content:"";position:absolute;left:0;right:0;top:1.55rem;height:1px;background:linear-gradient(90deg,var(--cyan),rgba(103,232,249,.12))}
.msc-timeline-list li{position:relative}
.msc-timeline-list li:before{content:"";position:absolute;left:0;top:-4.05rem;width:.8rem;height:.8rem;border-radius:50%;background:var(--cyan);box-shadow:0 0 0 .5rem rgba(103,232,249,.07)}
.msc-timeline-list li:nth-child(even){padding-top:3rem}
.msc-timeline-list .msc-item-mark{display:none}
.msc-timeline-list .msc-value{font-size:clamp(1.35rem,2vw,2rem)}
.msc-timeline-list h3{font-size:1rem}
#s-roadmap .msc-timeline-list{grid-template-columns:repeat(4,minmax(0,1fr))}

/* Typographic budget ledger */
.msc-budget-composition{display:grid;grid-template-columns:minmax(21rem,.72fr) minmax(34rem,1.28fr);gap:clamp(3rem,6vw,7rem);align-items:start}
.msc-budget .msc-heading{margin:0}
.msc-budget-ledger{display:grid;grid-template-columns:repeat(6,1fr);gap:2rem}
.msc-budget-ledger .msc-item{grid-column:span 2}
.msc-budget-ledger .msc-item:nth-child(n+4){grid-column:span 3;padding-top:1.5rem;border-top:1px solid var(--faint)}
.msc-budget-ledger .msc-item-mark{display:none}
.msc-budget-ledger .msc-value{font-size:clamp(2rem,4vw,4.2rem);white-space:nowrap}

/* Comparison as editorial columns */
.msc-compare-field{display:grid;grid-template-columns:repeat(3,1fr);gap:0;align-items:stretch}
.msc-compare-field .msc-item{padding:1rem clamp(1.5rem,3vw,3.5rem) 2rem}
.msc-compare-field .msc-item+.msc-item{border-left:1px solid var(--faint)}
.msc-compare-field .msc-item:nth-child(3){margin-top:-2rem;padding-top:3rem;background:linear-gradient(155deg,rgba(103,232,249,.14),rgba(8,145,178,.025));clip-path:polygon(8% 0,100% 0,100% 100%,0 100%,0 12%)}
.msc-compare-field .msc-item-mark{font-size:.75rem}
.msc-compare-field .msc-item:nth-child(3) .msc-item-mark{color:var(--cyan);font-size:1rem}
.msc-compare-field h3{font-size:clamp(1.2rem,2vw,1.8rem);margin-top:1rem}

/* Risk ledger with diagonal caution accent */
.msc-risk{background:linear-gradient(122deg,#071015 0 64%,#17170f 64% 100%)}
.msc-risk .msc-slash{background:linear-gradient(90deg,transparent,rgba(251,191,36,.4),transparent)}
.msc-risk-composition{display:grid;grid-template-columns:minmax(22rem,.82fr) minmax(30rem,1.18fr);gap:clamp(3rem,7vw,8rem)}
.msc-risk .msc-heading{margin:0}
.msc-risk-list{display:grid;grid-template-columns:repeat(2,1fr);gap:2.75rem 3.5rem}
.msc-risk-list .msc-item-mark{color:#fcd34d;font-size:1rem}
.msc-risk-list .msc-item:nth-child(even){transform:translateY(2.5rem)}

/* Closing route */
.msc-cta{background:radial-gradient(circle at 76% 34%,rgba(8,145,178,.2),transparent 28rem),#061015}
.msc-cta .msc-stage{width:100%;max-width:none;padding-left:clamp(1.5rem,8vw,9rem);padding-right:clamp(1.5rem,8vw,9rem)}
.msc-cta .msc-heading{max-width:78rem}
.msc-cta .msc-heading h2{font-size:clamp(3rem,7vw,7.5rem)}
.msc-cta-route{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(1.5rem,4vw,5rem);padding-top:4rem}
.msc-cta-route:before{content:"";position:absolute;left:3%;right:3%;top:1.25rem;height:4rem;border-top:1px solid rgba(103,232,249,.45);border-radius:50%}
.msc-cta-route .msc-item:nth-child(even){transform:translateY(2rem)}
.msc-cta-route .msc-item-mark{width:2.8rem;height:2.8rem;display:grid;place-items:center;border-radius:50%;color:#071015;background:var(--cyan);margin-bottom:1rem}

@media(max-width:1024px){
  .msc-stage{padding-left:clamp(1.5rem,5vw,4rem);padding-right:clamp(1.5rem,5vw,4rem)}
  .msc-hero-composition{grid-template-columns:1fr}
  .msc-hero-orbit{opacity:.52;right:-5%;top:-5%}
  .msc-split-composition,.msc-signal-composition,.msc-model-composition,.msc-steps-composition,.msc-budget-composition,.msc-risk-composition{grid-template-columns:1fr;gap:3rem}
  .msc-split .msc-heading,.msc-steps .msc-heading{position:relative;top:auto}
  .msc-signal-field,.msc-model-stack{width:min(100%,43rem);margin:0 auto}
  .msc-source .msc-heading{display:block}
  .msc-source .msc-heading>p{margin-top:0}
  .msc-budget-ledger .msc-item{grid-column:span 3}
  .msc-budget-ledger .msc-item:nth-child(n+4){grid-column:span 3}
}

@media(max-width:768px){
  .msc-stage{justify-content:flex-start;padding-top:6.5rem;padding-bottom:5.5rem}
  .msc-heading{margin-bottom:2.5rem}
  .msc-heading h1{font-size:clamp(3rem,15vw,5.2rem)}
  .msc-heading h2{font-size:clamp(2.45rem,12vw,4.25rem)}
  .msc-section-number{right:-.05em;bottom:2rem;font-size:8rem}
  .msc-hero{background:linear-gradient(155deg,#061015 0 62%,#0a1d24 62%)}
  .msc-hero-composition{display:flex;flex-direction:column;align-items:stretch}
  .msc-hero-orbit{position:relative;inset:auto;width:min(72vw,20rem);margin:-1rem auto 0}
  .msc-hero-notes{grid-template-columns:1fr;gap:2rem;padding-top:0}
  .msc-hero-notes .msc-item:nth-child(n){transform:none}
  .msc-split-list .msc-item{grid-template-columns:3rem 1fr}
  .msc-split-list .msc-item:nth-child(even){margin-left:0}
  .msc-offset .msc-heading{margin-left:0}
  .msc-offset-field{display:flex;flex-direction:column;min-height:0;gap:2.5rem}
  .msc-offset-field .msc-item:nth-child(n){margin:0}
  .msc-offset-path{left:1.25rem;right:auto;top:0;bottom:0;width:1px;height:auto;border:0;background:linear-gradient(var(--cyan),transparent)}
  .msc-offset-field .msc-item{padding-left:3.75rem}
  .msc-offset-field .msc-item-mark{position:absolute;left:0;top:0}
  .msc-flow-track{grid-template-columns:1fr;padding:0 0 0 4.5rem;gap:2.5rem}
  .msc-flow-track:before{left:1.3rem;right:auto;top:1rem;bottom:1rem;width:1px;height:auto;background:linear-gradient(var(--cyan),transparent)}
  .msc-flow-node{padding-top:0}
  .msc-flow-node:nth-child(n){transform:none}
  .msc-flow-node .msc-item-mark{left:-4.5rem}
  .msc-signal-field{min-height:38rem}
  .msc-signal-radar{width:14rem;opacity:.7}
  .msc-signal-field .msc-item{width:45%}
  .msc-signal-field .msc-item:nth-of-type(1){top:0}
  .msc-signal-field .msc-item:nth-of-type(2){top:5rem}
  .msc-signal-field .msc-item:nth-of-type(3){left:0}
  .msc-signal-field .msc-item:nth-of-type(4){right:0;bottom:0}
  .msc-video-layout{grid-template-columns:1fr}
  .msc-video-frame{clip-path:none}
  .msc-source-list{grid-template-columns:1fr;gap:2rem}
  .msc-model-stack{min-height:37rem}
  .msc-model-stack .msc-item{width:88%;transform:rotateX(48deg) rotateZ(-5deg)}
  .msc-model-stack .msc-item:nth-child(1){left:0}
  .msc-model-stack .msc-item:nth-child(2){left:4%;top:8rem}
  .msc-model-stack .msc-item:nth-child(3){left:8%;top:16rem}
  .msc-model-stack .msc-item:nth-child(4){left:12%;top:24rem}
  .msc-step-list li{padding-left:4rem}
  .msc-step-list .msc-item-mark{left:-3.75rem}
  .msc-timeline-list,#s-roadmap .msc-timeline-list{grid-template-columns:1fr;padding:0 0 0 4rem;gap:2.5rem}
  .msc-timeline-list:before{left:1.25rem;right:auto;top:0;bottom:0;width:1px;height:auto;background:linear-gradient(var(--cyan),rgba(103,232,249,.05))}
  .msc-timeline-list li:nth-child(n){padding-top:0}
  .msc-timeline-list li:before{left:-3.15rem;top:.3rem}
  .msc-budget-ledger{grid-template-columns:1fr}
  .msc-budget-ledger .msc-item:nth-child(n){grid-column:auto}
  .msc-budget-ledger .msc-item{padding-top:1.5rem;border-top:1px solid var(--faint)}
  .msc-compare-field{grid-template-columns:1fr;gap:2.5rem}
  .msc-compare-field .msc-item{padding:0}
  .msc-compare-field .msc-item+.msc-item{border:0}
  .msc-compare-field .msc-item:nth-child(3){margin:0;padding:2rem;clip-path:polygon(6% 0,100% 0,100% 100%,0 100%,0 10%)}
  .msc-risk-list{grid-template-columns:1fr}
  .msc-risk-list .msc-item:nth-child(n){transform:none}
  .msc-cta-route{grid-template-columns:1fr;padding:0 0 0 4.5rem}
  .msc-cta-route:before{left:1.35rem;right:auto;top:1rem;bottom:1rem;width:1px;height:auto;border:0;background:linear-gradient(var(--cyan),transparent)}
  .msc-cta-route .msc-item:nth-child(n){transform:none}
  .msc-cta-route .msc-item-mark{position:absolute;left:-4.5rem;top:0}
}

@media(prefers-reduced-motion:reduce){
  .msc-slide[data-state=active],.msc-slide[data-state=exiting]{animation:none}
  .msc-hero-ring{transform:none}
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
