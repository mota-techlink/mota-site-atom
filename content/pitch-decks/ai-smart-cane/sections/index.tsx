"use client";

import React from "react";
import { useDeckLocale } from "@/components/pitch-deck";
import { useContent } from "../hooks";

type CardData = {
  icon?: string;
  title: string;
  body: string;
  value?: string;
  link?: string;
  linkLabel?: string;
};

type VideoData = {
  id: string;
  title: string;
  url: string;
  note: string;
};

type SectionData = {
  badge: string;
  title: string;
  intro: string;
  cards?: CardData[];
  video?: VideoData;
  footnote?: string;
};

type Layout =
  | "hero"
  | "split"
  | "offset"
  | "flow"
  | "signal"
  | "source"
  | "model"
  | "steps"
  | "timeline"
  | "budget"
  | "compare"
  | "risk"
  | "cta";

const LAYOUTS: Layout[] = [
  "hero",
  "split",
  "offset",
  "flow",
  "signal",
  "source",
  "model",
  "steps",
  "offset",
  "timeline",
  "budget",
  "compare",
  "split",
  "risk",
  "timeline",
  "cta",
];

function Shell({
  children,
  id,
  layout,
  index,
}: {
  children: React.ReactNode;
  id: string;
  layout: Layout;
  index: number;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-scrollable
      className={`msc-section msc-${layout} h-full w-full overflow-y-auto overscroll-contain scrollbar-none`}
    >
      <div className="msc-scene" aria-hidden="true">
        <span className="msc-orb msc-orb-a" />
        <span className="msc-orb msc-orb-b" />
        <span className="msc-curve" />
        <span className="msc-slash" />
        <span className="msc-section-number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="msc-stage">{children}</div>
    </section>
  );
}

function Heading({
  data,
  id,
  hero = false,
}: {
  data: SectionData;
  id: string;
  hero?: boolean;
}) {
  return (
    <header className="msc-heading">
      <span className="msc-badge">{data.badge}</span>
      {hero ? <h1 id={`${id}-title`}>{data.title}</h1> : <h2 id={`${id}-title`}>{data.title}</h2>}
      <p>{data.intro}</p>
    </header>
  );
}

function Item({ card, index, className = "" }: { card: CardData; index: number; className?: string }) {
  return (
    <article className={`msc-item msc-item-${index} ${className}`}>
      <div className="msc-item-mark" aria-hidden="true">
        {card.icon || String(index + 1).padStart(2, "0")}
      </div>
      <div className="msc-item-copy">
        {card.value && <div className="msc-value">{card.value}</div>}
        <h3>{card.title}</h3>
        <p>{card.body}</p>
        {card.link && (
          <a href={card.link} target="_blank" rel="noopener noreferrer" className="msc-link">
            {card.linkLabel || card.link}
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

function VideoBlock({ video }: { video: VideoData }) {
  const { deckLocale } = useDeckLocale();
  const isZh = deckLocale === "zh";

  return (
    <div className="msc-video-layout">
      <div className="msc-video-frame">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1&playsinline=1`}
          title={video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="msc-video-copy">
        <span className="msc-kicker">{isZh ? "观看 / 研究" : "WATCH / STUDY"}</span>
        <h3>{video.title}</h3>
        <p>{video.note}</p>
        <a href={video.url} target="_blank" rel="noopener noreferrer" className="msc-link">
          {isZh ? "在 YouTube 打开" : "Open on YouTube"}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

function HeroLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <div className="msc-hero-composition">
      <Heading data={data} id={id} hero />
      <div className="msc-hero-orbit" aria-hidden="true">
        <span className="msc-hero-core">M</span>
        <span className="msc-hero-ring msc-hero-ring-a" />
        <span className="msc-hero-ring msc-hero-ring-b" />
      </div>
      <div className="msc-hero-notes">
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </div>
  );
}

function SplitLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <div className="msc-split-composition">
      <Heading data={data} id={id} />
      <div className="msc-split-list">
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </div>
  );
}

function OffsetLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <>
      <Heading data={data} id={id} />
      <div className="msc-offset-field">
        <span className="msc-offset-path" aria-hidden="true" />
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </>
  );
}

function FlowLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <>
      <Heading data={data} id={id} />
      <div className="msc-flow-track">
        {data.cards?.map((card, index) => (
          <Item key={`${card.title}-${index}`} card={card} index={index} className="msc-flow-node" />
        ))}
      </div>
    </>
  );
}

function SignalLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <div className="msc-signal-composition">
      <Heading data={data} id={id} />
      <div className="msc-signal-field">
        <div className="msc-signal-radar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </div>
  );
}

function SourceLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <>
      <Heading data={data} id={id} />
      {data.video && <VideoBlock video={data.video} />}
      <div className="msc-source-list">
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </>
  );
}

function ModelLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <div className="msc-model-composition">
      <Heading data={data} id={id} />
      <div className="msc-model-stack">
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </div>
  );
}

function StepsLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <div className="msc-steps-composition">
      <Heading data={data} id={id} />
      <ol className="msc-step-list">
        {data.cards?.map((card, index) => (
          <li key={`${card.title}-${index}`}>
            <Item card={card} index={index} />
          </li>
        ))}
      </ol>
    </div>
  );
}

function TimelineLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <>
      <Heading data={data} id={id} />
      <ol className="msc-timeline-list">
        {data.cards?.map((card, index) => (
          <li key={`${card.title}-${index}`}>
            <Item card={card} index={index} />
          </li>
        ))}
      </ol>
    </>
  );
}

function BudgetLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <div className="msc-budget-composition">
      <Heading data={data} id={id} />
      <div className="msc-budget-ledger">
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </div>
  );
}

function CompareLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <>
      <Heading data={data} id={id} />
      <div className="msc-compare-field">
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </>
  );
}

function RiskLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <div className="msc-risk-composition">
      <Heading data={data} id={id} />
      <div className="msc-risk-list">
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </div>
  );
}

function CtaLayout({ data, id }: { data: SectionData; id: string }) {
  return (
    <div className="msc-cta-composition">
      <Heading data={data} id={id} />
      <div className="msc-cta-route">
        {data.cards?.map((card, index) => <Item key={`${card.title}-${index}`} card={card} index={index} />)}
      </div>
    </div>
  );
}

function Section({ index, id }: { index: number; id: string }) {
  const data = (useContent().sections as SectionData[])[index];
  const layout = LAYOUTS[index] || "offset";

  const content = {
    hero: <HeroLayout data={data} id={id} />,
    split: <SplitLayout data={data} id={id} />,
    offset: <OffsetLayout data={data} id={id} />,
    flow: <FlowLayout data={data} id={id} />,
    signal: <SignalLayout data={data} id={id} />,
    source: <SourceLayout data={data} id={id} />,
    model: <ModelLayout data={data} id={id} />,
    steps: <StepsLayout data={data} id={id} />,
    timeline: <TimelineLayout data={data} id={id} />,
    budget: <BudgetLayout data={data} id={id} />,
    compare: <CompareLayout data={data} id={id} />,
    risk: <RiskLayout data={data} id={id} />,
    cta: <CtaLayout data={data} id={id} />,
  }[layout];

  return (
    <Shell id={id} layout={layout} index={index}>
      {content}
      {data.footnote && <p className="msc-footnote">{data.footnote}</p>}
    </Shell>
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
