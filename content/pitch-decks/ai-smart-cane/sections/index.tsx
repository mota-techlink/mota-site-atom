"use client";

import React from "react";
import {
  Accessibility, AudioLines, Brain, ChartNoAxesCombined, CircleAlert, Compass,
  Database, Eye, GitFork, Handshake, Layers, Lightbulb, Map, ShieldCheck,
  Sparkles, Target,
} from "lucide-react";
import { useDeckLocale } from "@/components/pitch-deck";
import { useContent } from "../hooks";

const HEADING_ICONS = [
  Accessibility, Eye, Compass, Layers, AudioLines, GitFork, Brain, ShieldCheck,
  Database, Target, ChartNoAxesCombined, Sparkles, Handshake, CircleAlert, Map, Lightbulb,
] as const;

type CardData = {
  icon?: string;
  title: string;
  body: string;
  value?: string;
  link?: string;
  linkLabel?: string;
};

type SectionData = {
  badge: string;
  title: string;
  intro: string;
  cards: CardData[];
  labels?: string[];
  video?: { id: string; title: string; url: string; note: string };
  footnote?: string;
};

function Item({ card, className = "" }: { card: CardData; className?: string }) {
  return (
    <article className={`ed-item ${className}`}>
      {card.value && <div className="ed-value">{card.value}</div>}
      <h3>{card.icon && <span className="ed-item-icon" aria-hidden="true">{card.icon}</span>}{card.title}</h3>
      <p>{card.body}</p>
      {card.link && (
        <a href={card.link} target="_blank" rel="noopener noreferrer" className="msc-link">
          {card.linkLabel || card.link} <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  );
}

function Items({ cards }: { cards: CardData[] }) {
  return <>{cards.map((card) => <Item key={card.title} card={card} />)}</>;
}

function Label({ children }: { children?: React.ReactNode }) {
  return <span className="ed-label">{children}</span>;
}

function VideoBlock({ video }: { video: NonNullable<SectionData["video"]> }) {
  const { deckLocale } = useDeckLocale();
  return (
    <div className="ed-video">
      <div className="ed-driving-art" aria-hidden="true">
        <span className="ed-driving-radar">◉</span>
        <span className="ed-driving-car">🚘</span>
        <span className="ed-driving-route">┄┄➜</span>
      </div>
      <div>
        <Label>{deckLocale === "zh" ? "观看 / 研究" : "WATCH / STUDY"}</Label>
        <h3>{video.title}</h3>
        <p>{video.note}</p>
        <a href={video.url} target="_blank" rel="noopener noreferrer" className="msc-link">
          {deckLocale === "zh" ? "点击观看视频" : "Watch the video"} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

function Story({ index, data }: { index: number; data: SectionData }) {
  const c = data.cards;
  const l = data.labels || [];
  switch (index) {
    case 0:
      return <div className="ed-cover-line"><span>{c[0].value}</span><p>{c[0].title}</p><p>{c[1].title}</p><p>{c[2].body}</p></div>;
    case 1:
      return (
        <div className="ed-problem">
          <div className="ed-problem-lead"><Label>{l[0]}</Label><Item card={c[0]} /><Item card={c[1]} /></div>
          <div className="ed-aside"><Label>{l[1]}</Label><Items cards={c.slice(2)} /></div>
        </div>
      );
    case 2:
      return (
        <div className="ed-loop">
          <div className="ed-loop-inputs"><Label>{l[0]}</Label><Items cards={c.slice(0, 2)} /></div>
          <div className="ed-loop-arrow" aria-hidden="true">→</div>
          <div className="ed-loop-center"><Label>{l[1]}</Label><Item card={c[2]} /></div>
          <div className="ed-loop-arrow" aria-hidden="true">→</div>
          <div className="ed-loop-output"><Label>{l[2]}</Label><Item card={c[3]} /></div>
        </div>
      );
    case 3:
      return (
        <div className="ed-system">
          <div className="ed-system-nodes">{c.slice(0, 3).map((card, i) => <div key={card.title}><span className="ed-index">0{i + 1}</span><Item card={card} /></div>)}</div>
          <div className="ed-system-connection"><span aria-hidden="true">↔</span><Item card={c[3]} /></div>
        </div>
      );
    case 4:
      return (
        <div className="ed-interaction">
          <div className="ed-interaction-main"><span className="ed-direction" aria-hidden="true">← · →</span><Item card={c[0]} /><Item card={c[2]} /></div>
          <div className="ed-aside"><Label>{l[0]}</Label><Item card={c[1]} /><Item card={c[3]} /></div>
        </div>
      );
    case 5:
      return (
        <div className="ed-source">
          {data.video && <VideoBlock video={data.video} />}
          <div className="ed-source-bottom"><div><Label>{l[0]}</Label><Item card={c[2]} /></div><div><Label>{l[1]}</Label><Items cards={c.slice(0, 2)} /></div></div>
        </div>
      );
    case 6:
      return (
        <div className="ed-model">
          <div className="ed-model-number"><strong>4–8</strong><span>{l[0]}</span><p>{c[1].body}</p></div>
          <div className="ed-model-chain"><Label>{l[1]}</Label><Items cards={[c[0], c[2], c[3]]} /></div>
        </div>
      );
    case 7:
      return (
        <div className="ed-safety">
          <div className="ed-safety-path">{c.slice(0, 3).map((card, i) => <div key={card.title}><span className="ed-index">0{i + 1}</span><Item card={card} /></div>)}</div>
          <div className="ed-safety-boundary"><Label>{l[0]}</Label><Item card={c[3]} /></div>
        </div>
      );
    case 8:
      return (
        <div className="ed-data">
          <div className="ed-data-evidence"><Label>{l[0]}</Label><Items cards={c.slice(0, 3)} /></div>
          <div className="ed-data-loop"><span aria-hidden="true">↻</span><Label>{l[1]}</Label><Item card={c[3]} /></div>
        </div>
      );
    case 9:
      return (
        <div className="ed-training">
          <ol>{c.slice(0, 4).map((card) => <li key={card.title}><Item card={card} /></li>)}</ol>
          <div className="ed-training-measure"><Label>{l[0]}</Label><Item card={c[4]} /></div>
        </div>
      );
    case 10:
      return (
        <div className="ed-investment">
          <div><Label>{l[0]}</Label><div className="ed-investment-stages"><Items cards={c.slice(0, 3)} /></div></div>
          <div className="ed-investment-allocation"><Label>{l[1]}</Label><Items cards={c.slice(3)} /></div>
        </div>
      );
    case 11:
      return (
        <div className="ed-comparison">
          <div className="ed-comparison-alternatives"><Label>{l[0]}</Label><Items cards={c.slice(0, 2)} /></div>
          <div className="ed-comparison-mota"><Label>{l[1]}</Label><Item card={c[2]} /></div>
        </div>
      );
    case 12:
      return (
        <div className="ed-market">
          <div><Label>{l[0]}</Label><Items cards={c.slice(0, 2)} /></div>
          <div className="ed-market-arrow" aria-hidden="true">→</div>
          <div><Label>{l[1]}</Label><Items cards={c.slice(2)} /></div>
        </div>
      );
    case 13:
      return (
        <div className="ed-risks">
          <div className="ed-risk-boundary"><Label>{l[0]}</Label><Item card={c[3]} /></div>
          <div className="ed-risk-list"><Label>{l[1]}</Label><Items cards={c.slice(0, 3)} /></div>
        </div>
      );
    case 14:
      return (
        <div className="ed-roadmap">
          <div className="ed-roadmap-milestone"><strong>4–6</strong><span>{l[0]}</span><p>{c[2].body}</p></div>
          <div className="ed-roadmap-path"><Label>{l[1]}</Label><Items cards={c} /></div>
        </div>
      );
    default:
      return (
        <div className="ed-close">
          <ol>{c.slice(0, 3).map((card, i) => <li key={card.title}><span className="ed-index">0{i + 1}</span><Item card={card} /></li>)}</ol>
          <div className="ed-close-note"><Label>{l[0]}</Label><Item card={c[3]} /></div>
        </div>
      );
  }
}

function Section({ index, id }: { index: number; id: string }) {
  const data = (useContent().sections as SectionData[])[index];
  const HeadingIcon = HEADING_ICONS[index];
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-scrollable className={`msc-section ed-section ed-section-${index} h-full w-full overflow-y-auto overscroll-contain scrollbar-none`}>
      <div className="ed-folio" aria-hidden="true">{String(index + 1).padStart(2, "0")} / 16</div>
      <div className="msc-stage">
        <header className="msc-heading ed-heading">
          <span className="msc-badge">{data.badge}</span>
          {index === 0 ? <h1 id={`${id}-title`}><HeadingIcon aria-hidden="true" />{data.title}</h1> : <h2 id={`${id}-title`}><HeadingIcon aria-hidden="true" />{data.title}</h2>}
          <p>{data.intro}</p>
        </header>
        <Story index={index} data={data} />
        {data.footnote && <p className="msc-footnote">{data.footnote}</p>}
      </div>
    </section>
  );
}

export const HeroSection = () => <Section index={0} id="s-hero" />;
export const ProblemSection = () => <Section index={1} id="s-problem" />;
export const VisionSection = () => <Section index={2} id="s-vision" />;
export const SystemSection = () => <Section index={3} id="s-system" />;
export const InteractionSection = () => <Section index={4} id="s-interaction" />;
export const OpenSourceSection = () => <Section index={5} id="s-open-source" />;
export const ModelSection = () => <Section index={6} id="s-model" />;
export const SafetySection = () => <Section index={7} id="s-safety" />;
export const DataSection = () => <Section index={8} id="s-data" />;
export const TrainingSection = () => <Section index={9} id="s-training" />;
export const CostSection = () => <Section index={10} id="s-cost" />;
export const DifferentiationSection = () => <Section index={11} id="s-differentiation" />;
export const CommercialSection = () => <Section index={12} id="s-commercial" />;
export const RisksSection = () => <Section index={13} id="s-risks" />;
export const RoadmapSection = () => <Section index={14} id="s-roadmap" />;
export const CtaSection = () => <Section index={15} id="s-cta" />;
