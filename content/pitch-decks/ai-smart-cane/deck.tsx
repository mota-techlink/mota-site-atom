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

.ed-section{background:#0b1417}
.ed-section:nth-child(even){background:#0d191b}
.ed-section-0,.ed-section-15{background:#071314}
.ed-section-13{background:#181b17}
.ed-section .msc-stage{width:min(100%,90rem);padding-top:clamp(6.5rem,10vh,8rem);padding-bottom:clamp(5rem,8vh,6rem)}
.ed-folio{position:absolute;right:4vw;bottom:3rem;color:rgba(232,246,249,.4);font-size:.7rem;letter-spacing:.14em}
.ed-heading{max-width:75rem;margin-bottom:clamp(2.5rem,5vh,4rem)}
.ed-heading h2{max-width:72rem;font-size:clamp(2.5rem,5vw,5rem);line-height:1.04}
.ed-heading>p{max-width:56rem;font-size:clamp(1rem,1.35vw,1.2rem)}
.ed-section-0 .ed-heading,.ed-section-15 .ed-heading{max-width:82rem}
.ed-section-0 .ed-heading h1{max-width:70rem}
.ed-section-0 .ed-heading>p,.ed-section-15 .ed-heading>p{max-width:52rem}
.ed-item{min-width:0}
.ed-item h3,.ed-video h3{margin:0 0 .55rem;color:var(--ink);font-size:clamp(1rem,1.4vw,1.25rem);font-weight:680;line-height:1.25}
.ed-item p,.ed-video p{margin:0;color:var(--muted);font-size:.9rem;line-height:1.65}
.ed-label{display:block;margin-bottom:1.35rem;color:var(--cyan-soft);font-size:.68rem;font-weight:750;letter-spacing:.16em;text-transform:uppercase}
.ed-value{margin-bottom:.55rem;color:var(--cyan);font-size:clamp(1.35rem,2.2vw,2.3rem);font-weight:700;letter-spacing:-.04em;line-height:1}
.ed-index{display:block;margin-bottom:1rem;color:var(--cyan);font-size:.75rem;letter-spacing:.12em}
.ed-cover-line{display:grid;grid-template-columns:auto 1fr 1fr 1.3fr;gap:clamp(1.5rem,4vw,4rem);align-items:start;padding-top:1.5rem;border-top:1px solid rgba(165,243,252,.4)}
.ed-cover-line span{color:var(--cyan);font-size:clamp(2.5rem,5vw,5rem);font-weight:700;line-height:1;letter-spacing:-.05em;white-space:nowrap}
.ed-cover-line p{margin:0;color:var(--muted);font-size:.95rem;line-height:1.6}
.ed-cover-line p:first-of-type{color:var(--ink);font-size:1.2rem}
.ed-problem,.ed-interaction,.ed-data,.ed-investment,.ed-comparison,.ed-risks,.ed-roadmap,.ed-training,.ed-close{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(3rem,8vw,9rem)}
.ed-problem-lead{display:grid;grid-template-columns:1fr 1fr;gap:2.5rem}
.ed-problem-lead .ed-label{grid-column:1/-1;margin-bottom:0}
.ed-problem-lead h3{font-size:clamp(1.5rem,2.5vw,2.5rem)}
.ed-aside,.ed-risk-list{border-top:1px solid var(--faint);padding-top:1.25rem}
.ed-aside .ed-item+.ed-item,.ed-risk-list .ed-item+.ed-item{margin-top:1.8rem}
.ed-loop{display:grid;grid-template-columns:1.1fr auto 1fr auto 1fr;gap:clamp(1rem,2.5vw,3rem);align-items:center}
.ed-loop-inputs,.ed-loop-center,.ed-loop-output{border-top:1px solid rgba(165,243,252,.35);padding-top:1.25rem;align-self:stretch}
.ed-loop-inputs .ed-item+.ed-item{margin-top:1.5rem}
.ed-loop-center h3,.ed-loop-output h3{font-size:clamp(1.35rem,2vw,2rem)}
.ed-loop-arrow,.ed-market-arrow{color:var(--cyan);font-size:2rem;font-weight:300}
.ed-system-nodes,.ed-safety-path{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(2rem,4vw,4rem)}
.ed-system-nodes>div,.ed-safety-path>div{border-top:1px solid rgba(165,243,252,.4);padding-top:1.2rem}
.ed-system-nodes h3,.ed-safety-path h3{font-size:clamp(1.2rem,2vw,1.8rem)}
.ed-system-connection,.ed-safety-boundary{display:flex;gap:1.5rem;align-items:baseline;margin-top:3rem;padding:1.5rem 0 0;border-top:1px solid var(--faint)}
.ed-system-connection>span{color:var(--cyan);font-size:1.5rem}
.ed-system-connection .ed-item,.ed-safety-boundary .ed-item{max-width:52rem}
.ed-safety-boundary .ed-label{min-width:9rem}
.ed-interaction-main{display:grid;grid-template-columns:1fr 1fr;gap:2rem}
.ed-direction{grid-column:1/-1;color:var(--cyan);font-size:clamp(4rem,9vw,8rem);line-height:.9;letter-spacing:.1em}
.ed-video{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(15rem,.7fr);gap:3rem;align-items:end}
.ed-video-frame{aspect-ratio:16/9;background:#000}
.ed-source-bottom{display:grid;grid-template-columns:1fr 1fr;gap:clamp(2rem,5vw,5rem);margin-top:2.5rem}
.ed-source-bottom>div{border-top:1px solid var(--faint);padding-top:1.2rem}
.ed-source-bottom>div:last-child{display:grid;grid-template-columns:1fr 1fr;gap:1rem 2rem}
.ed-source-bottom>div:last-child .ed-label{grid-column:1/-1;margin-bottom:0}
.ed-model{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(3rem,8vw,9rem)}
.ed-model-number strong,.ed-roadmap-milestone strong{display:block;color:var(--cyan);font-size:clamp(6rem,13vw,12rem);font-weight:700;letter-spacing:-.08em;line-height:.85}
.ed-model-number>span,.ed-roadmap-milestone>span{display:block;margin:1.3rem 0;color:var(--ink);font-size:1.2rem}
.ed-model-number p,.ed-roadmap-milestone p{max-width:25rem;color:var(--muted);font-size:.95rem;line-height:1.7}
.ed-model-chain .ed-item{position:relative;padding:1.1rem 0 1.1rem 2rem;border-top:1px solid var(--faint)}
.ed-model-chain .ed-item:before{content:"↓";position:absolute;left:0;color:var(--cyan)}
.ed-data-evidence .ed-item{display:grid;grid-template-columns:minmax(9rem,.6fr) 1fr;gap:1.5rem;padding:1.1rem 0;border-top:1px solid var(--faint)}
.ed-data-loop{align-self:center}
.ed-data-loop>span:first-child{display:block;color:var(--cyan);font-size:6rem;line-height:1;margin-bottom:1rem}
.ed-training ol,.ed-close ol{list-style:none;padding:0;margin:0}
.ed-training li{padding:.9rem 0;border-top:1px solid var(--faint)}
.ed-training li .ed-item{display:grid;grid-template-columns:3rem minmax(9rem,.7fr) 1fr;gap:1rem;align-items:baseline}
.ed-training li h3{margin:0}
.ed-training li .ed-value{margin:0}
.ed-training-measure,.ed-close-note{align-self:end;padding:1.5rem 0;border-top:1px solid var(--cyan)}
.ed-training-measure h3{font-size:clamp(1.5rem,2.8vw,2.5rem)}
.ed-investment-stages .ed-item{display:grid;grid-template-columns:minmax(10rem,.8fr) 1fr;gap:.3rem 1.5rem;padding:1.1rem 0;border-top:1px solid var(--faint)}
.ed-investment-stages .ed-value{grid-row:span 2}
.ed-investment-stages h3{margin:0}
.ed-investment-allocation{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem}
.ed-investment-allocation .ed-label{grid-column:1/-1;margin-bottom:0}
.ed-investment-allocation .ed-value{font-size:clamp(3rem,5vw,5rem)}
.ed-comparison-alternatives .ed-item{padding:1.25rem 0;border-top:1px solid var(--faint)}
.ed-comparison-mota{align-self:stretch;padding:2rem;border-left:2px solid var(--cyan);background:rgba(103,232,249,.06)}
.ed-comparison-mota h3{font-size:clamp(1.8rem,3vw,3rem)}
.ed-comparison-mota p{font-size:1.05rem}
.ed-market{display:grid;grid-template-columns:1fr auto 1fr;gap:clamp(2rem,5vw,6rem);align-items:start}
.ed-market>div:not(.ed-market-arrow){border-top:1px solid rgba(165,243,252,.35);padding-top:1.25rem}
.ed-market .ed-item+.ed-item{margin-top:2rem}
.ed-market-arrow{padding-top:3rem}
.ed-risk-boundary{padding:1.5rem 0;border-top:2px solid #e8c776}
.ed-risk-boundary h3{font-size:clamp(1.7rem,3vw,3rem)}
.ed-section-13 .ed-label{color:#e8c776}
.ed-roadmap-path .ed-item{display:grid;grid-template-columns:6rem 1fr;gap:.25rem 1.5rem;padding:1rem 0;border-top:1px solid var(--faint)}
.ed-roadmap-path .ed-value{grid-row:span 2;font-size:1.1rem;white-space:nowrap}
.ed-roadmap-path h3{margin:0}
.ed-close li{display:grid;grid-template-columns:3rem 1fr;gap:1rem;padding:1rem 0;border-top:1px solid var(--faint)}
.ed-close li .ed-index{margin:.25rem 0 0}
.ed-heading h1 svg,.ed-heading h2 svg{display:inline-block;width:.78em;height:.78em;margin-right:.24em;vertical-align:-.02em;color:var(--cyan);stroke-width:1.5}
.ed-item-icon{display:inline-block;margin-right:.5em;color:var(--cyan);font-size:.8em;vertical-align:.04em}
.ed-driving-art{position:relative;display:flex;align-items:center;justify-content:center;gap:1.2rem;min-height:clamp(7rem,15vh,11rem);overflow:hidden;border:1px solid rgba(103,232,249,.2);border-radius:1rem;background:radial-gradient(circle at 30% 50%,rgba(103,232,249,.14),transparent 45%),linear-gradient(120deg,#10292e,#0b171b)}
.ed-driving-radar{color:var(--cyan);font-size:clamp(3rem,6vh,5rem);line-height:1;text-shadow:0 0 2rem rgba(103,232,249,.4)}
.ed-driving-car{font-size:clamp(2.5rem,5vh,4rem)}
.ed-driving-route{color:var(--cyan);font-size:clamp(1.5rem,3vh,2.5rem);letter-spacing:.1em}
.pitch-deck-page a,.pitch-deck-page button{transition:transform .2s ease,box-shadow .2s ease,color .2s ease,background-color .2s ease}
@media(hover:hover){
  .pitch-deck-page a:hover,.pitch-deck-page button:hover{transform:translateY(-2px);filter:drop-shadow(0 4px 8px rgba(103,232,249,.25))}
}
@media(min-width:769px){
  .ed-section .msc-stage{width:min(100%,90rem);padding:clamp(4rem,8vh,6rem) clamp(2.5rem,6vw,6rem) clamp(3rem,6vh,4.5rem)}
  .ed-heading{max-width:100%;margin-bottom:clamp(1rem,2.5vh,2.5rem)}
  .ed-heading h1,.ed-heading h2{max-width:100%;font-size:clamp(2.25rem,min(4vw,5.6vh),4.5rem);line-height:1.05;margin-bottom:clamp(.65rem,1.5vh,1.1rem)}
  .ed-section-0 .ed-heading h1{max-width:100%;font-size:clamp(2.8rem,min(5vw,7vh),5.5rem)}
  .ed-heading>p{font-size:clamp(.9rem,1.8vh,1.15rem);line-height:1.45}
  .msc-badge{margin-bottom:clamp(.6rem,1.5vh,1rem)}
  .ed-item h3,.ed-video h3{margin-bottom:.35rem;font-size:clamp(.95rem,2vh,1.2rem)}
  .ed-item p,.ed-video p{font-size:clamp(.8rem,1.65vh,.95rem);line-height:1.45}
  .ed-label{margin-bottom:clamp(.6rem,1.4vh,1rem)}
  .ed-index{margin-bottom:.5rem}
  .ed-aside .ed-item+.ed-item,.ed-risk-list .ed-item+.ed-item,.ed-loop-inputs .ed-item+.ed-item,.ed-market .ed-item+.ed-item{margin-top:clamp(.8rem,2vh,1.5rem)}
  .ed-system-connection,.ed-safety-boundary{margin-top:clamp(1rem,2.5vh,2rem);padding-top:1rem}
  .ed-model-number strong,.ed-roadmap-milestone strong{font-size:clamp(5rem,13vh,9rem)}
  .ed-model-number>span,.ed-roadmap-milestone>span{margin:.7rem 0}
  .ed-model-number p,.ed-roadmap-milestone p{font-size:clamp(.8rem,1.65vh,.95rem);line-height:1.45}
  .ed-model-chain .ed-item,.ed-data-evidence .ed-item,.ed-training li,.ed-investment-stages .ed-item,.ed-comparison-alternatives .ed-item,.ed-roadmap-path .ed-item,.ed-close li{padding-top:clamp(.45rem,1vh,.8rem);padding-bottom:clamp(.45rem,1vh,.8rem)}
  .ed-source-bottom{margin-top:clamp(1rem,2vh,2rem)}
  .ed-video{align-items:center}
  .ed-investment-allocation{gap:.8rem}
  .msc-footnote{margin-top:clamp(.8rem,2vh,1.5rem);font-size:.72rem;line-height:1.4}
}
@media(max-width:768px){
  .ed-section .msc-stage{justify-content:flex-start;padding:6.5rem 1.5rem 6rem}
  .ed-folio{bottom:2rem}
  .ed-heading h1{font-size:clamp(3rem,12vw,5rem)}
  .ed-heading h2{font-size:clamp(2.4rem,9vw,4rem)}
  .ed-cover-line{grid-template-columns:1fr 1fr;gap:1.5rem}
  .ed-cover-line span{grid-column:1/-1}
  .ed-problem,.ed-interaction,.ed-data,.ed-investment,.ed-comparison,.ed-risks,.ed-roadmap,.ed-training,.ed-close,.ed-model{grid-template-columns:1fr;gap:2.5rem}
  .ed-loop{grid-template-columns:1fr;gap:1rem}
  .ed-loop-arrow,.ed-market-arrow{transform:rotate(90deg);justify-self:start;padding:0}
  .ed-system-nodes,.ed-safety-path{grid-template-columns:1fr;gap:1.5rem}
  .ed-system-connection,.ed-safety-boundary{display:block;margin-top:2rem}
  .ed-video,.ed-source-bottom{grid-template-columns:1fr;gap:1.5rem}
  .ed-source-bottom>div:last-child{grid-template-columns:1fr}
  .ed-source-bottom>div:last-child .ed-label{grid-column:auto}
  .ed-data-evidence .ed-item{grid-template-columns:1fr;gap:.25rem}
  .ed-training li .ed-item{grid-template-columns:2rem 1fr;gap:.3rem 1rem}
  .ed-training li p{grid-column:2}
  .ed-investment-stages .ed-item{grid-template-columns:1fr}
  .ed-investment-stages .ed-value{grid-row:auto}
  .ed-market{grid-template-columns:1fr;gap:1rem}
  .ed-roadmap-path .ed-item{grid-template-columns:5rem 1fr}
}

@media(prefers-reduced-motion:reduce){
  .msc-slide[data-state=active],.msc-slide[data-state=exiting]{animation:none}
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
