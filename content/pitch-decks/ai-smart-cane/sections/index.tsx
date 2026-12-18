"use client";
import React from "react";
import { useContent } from "../hooks";

type CardData = { icon?: string; title: string; body: string; value?: string; link?: string; linkLabel?: string };
type VideoData = { id: string; title: string; url: string; note: string };
type SectionData = { badge: string; title: string; intro: string; cards?: CardData[]; video?: VideoData; footnote?: string };

const LAYOUTS = ["hero", "split", "offset", "flow", "signal", "source", "model", "steps", "offset", "timeline", "budget", "compare", "split", "risk", "timeline", "cta"];

function Shell({ children, id, layout }: { children: React.ReactNode; id: string; layout: string }) {
  return <section id={id} data-scrollable className={`msc-section msc-${layout} h-full w-full overflow-y-auto overscroll-contain scrollbar-none`}>
    <div className="min-h-full w-full flex items-center justify-center px-6 sm:px-10 lg:px-16 pt-20 pb-20">
      <div className="w-full max-w-6xl mx-auto">{children}</div>
    </div>
  </section>;
}

function Card({ c, index }: { c: CardData; index: number }) {
  return <article className={`msc-card msc-card-${index} group`}>
    <div className="msc-card-mark">{c.icon || String(index + 1).padStart(2, "0")}</div>
    <div className="min-w-0 flex-1">
      {c.value && <div className="msc-value">{c.value}</div>}
      <h3 className="msc-card-title">{c.title}</h3>
      <p className="msc-card-body">{c.body}</p>
      {c.link && <a href={c.link} target="_blank" rel="noopener noreferrer" className="msc-link">{c.linkLabel || c.link} <span>↗</span></a>}
    </div>
  </article>;
}

function VideoBlock({ video }: { video: VideoData }) {
  return <div className="msc-video-layout">
    <div className="msc-video-frame">
      <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1&playsinline=1`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
    </div>
    <div className="msc-video-copy">
      <span className="msc-kicker">WATCH / STUDY</span>
      <h3>{video.title}</h3>
      <p>{video.note}</p>
      <a href={video.url} target="_blank" rel="noopener noreferrer" className="msc-link">Open on YouTube <span>↗</span></a>
    </div>
  </div>;
}

function Section({ index, id }: { index: number; id: string }) {
  const d = (useContent().sections as SectionData[])[index];
  const layout = LAYOUTS[index] || "offset";
  const hero = index === 0;
  return <Shell id={id} layout={layout}>
    <div className="msc-heading">
      <span className="msc-badge">{d.badge}</span>
      {hero ? <h1>{d.title}</h1> : <h2>{d.title}</h2>}
      <p>{d.intro}</p>
    </div>
    {d.video && <VideoBlock video={d.video} />}
    {d.cards && <div className="msc-cards">{d.cards.map((c, i) => <Card key={`${c.title}-${i}`} c={c} index={i} />)}</div>}
    {d.footnote && <p className="msc-footnote">{d.footnote}</p>}
  </Shell>;
}

export const HeroSection = () => <Section index={0} id="s-hero"/>;
export const ProblemSection = () => <Section index={1} id="s-problem"/>;
export const VisionSection = () => <Section index={2} id="s-vision"/>;
export const SystemSection = () => <Section index={3} id="s-system"/>;
export const InteractionSection = () => <Section index={4} id="s-interaction"/>;
export const OpenSourceSection = () => <Section index={5} id="s-open-source"/>;
export const ModelSection = () => <Section index={6} id="s-model"/>;
export const SafetySection = () => <Section index={7} id="s-safety"/>;
export const DataSection = () => <Section index={8} id="s-data"/>;
export const TrainingSection = () => <Section index={9} id="s-training"/>;
export const CostSection = () => <Section index={10} id="s-cost"/>;
export const DifferentiationSection = () => <Section index={11} id="s-differentiation"/>;
export const CommercialSection = () => <Section index={12} id="s-commercial"/>;
export const RisksSection = () => <Section index={13} id="s-risks"/>;
export const RoadmapSection = () => <Section index={14} id="s-roadmap"/>;
export const CtaSection = () => <Section index={15} id="s-cta"/>;
