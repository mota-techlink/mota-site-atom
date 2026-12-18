"use client";

import React from "react";
import {
  Accessibility, AudioLines, Brain, ChartNoAxesCombined, CircleAlert, Compass,
  Database, Eye, GitFork, Handshake, Layers, Lightbulb, Map, ShieldCheck,
  Sparkles, Target,
} from "lucide-react";
import { useDeckLocale } from "@/components/pitch-deck";
import { useContent } from "../hooks";
import {
  BudgetRing, ComboVenn, CrossingScene, DrivingScene, FlowArrow, FlywheelLoop,
  GateCurve, HeroDevice, LateScene, NightGlareScene, ObstacleScene, SceneFrame,
  StairsScene, SyncStrip,
} from "./visuals";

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

type Labels = Record<string, string>;
type SceneData = { id: string; tag: string; title: string; body: string; hint: string };
type LoopNode = { id: string; step: string; title: string; body: string; data: string };
type SystemNode = { id: string; name: string; role: string; body: string; specs: string[] };
type BusLink = { from: string; to: string; transport: string; label: string };
type LadderStep = { level: string; title: string; cue: string; body: string; channels: string[] };
type LinkData = { title: string; body: string; link: string; linkLabel: string };
type PipelineStage = { id: string; tag: string; step: string; title: string; body: string };
type FlowNode = { id: string; step: string; gate: string; title: string; body: string };
type OutcomeData = { tone: string; label: string; title: string; body: string };
type HudScene = { id: string; title: string; body: string; depth: string; priority: string; confidence: string; action: string };
type PyramidTier = { id: string; level: string; title: string; body: string; gate: string };

type SectionData = {
  badge: string;
  title: string;
  intro: string;
  labels?: Labels;
  footnote?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

function Item({ card, className = "" }: { card: CardData; className?: string }) {
  return (
    <article className={`ed-item ed-card ${className}`}>
      {card.value ? <div className="ed-value">{card.value}</div> : null}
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

function Label({ children }: { children?: React.ReactNode }) {
  return <span className="ed-label">{children}</span>;
}

function VideoBlock({ video }: { video: NonNullable<SectionData["video"]> }) {
  const { deckLocale } = useDeckLocale();
  return (
    <div className="ed-video">
      <div className="ed-driving-art" aria-hidden="true">
        <DrivingScene />
      </div>
      <div>
        <Label>{deckLocale === "zh" ? "外部参考视频" : "EXTERNAL REFERENCE VIDEO"}</Label>
        <h3>{video.title}</h3>
        <p>{video.note}</p>
        <a href={video.url} target="_blank" rel="noopener noreferrer" className="msc-link">
          {deckLocale === "zh" ? "点击观看视频" : "Watch the video"} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

/* ---------------- 01 · hero ---------------- */

function HeroStory({ data }: { data: SectionData }) {
  const h = data.hero;
  const sc = h.scene;
  return (
    <>
      <div className="hero-wrap">
        <div className="hero-copy">
          <span className="hero-kicker">{h.kicker}</span>
          <div className="hero-value">
            <span className="ed-label">{h.value.label}</span>
            <p className="hero-value-title">{h.value.title}</p>
            <p className="hero-value-body">{h.value.body}</p>
          </div>
          <div className="hero-chips">
            {h.chips.map((chip: { label: string; value: string }) => (
              <div className="hero-chip" key={chip.label}>
                <span>{chip.label}</span>
                <strong>{chip.value}</strong>
              </div>
            ))}
          </div>
          <div className="hero-markers">
            {h.markers.map((m: { value: string; label: string }) => (
              <div className="hero-marker" key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-vis">
          <span className="hero-scan" aria-hidden="true" />
          <span className="hero-path" aria-hidden="true" />
          <div className="hero-device">
            <HeroDevice />
          </div>
          <span className="hero-tag hero-tag-a">{sc.label}</span>
          <span className="hero-tag hero-tag-b">{sc.path}</span>
          <span className="hero-tag hero-tag-c">{sc.target}</span>
          <span className="hero-tag hero-tag-d">{sc.contact}</span>
          <span className="hero-tag hero-tag-e">{sc.depth}</span>
          <span className="hero-tag hero-tag-f hero-tag-live">{sc.status}</span>
        </div>
      </div>
      <div className="hero-cards">
        {data.cards.map((card: CardData) => (
          <Item key={card.title} card={card} />
        ))}
      </div>
    </>
  );
}

/* ---------------- 02 · problem ---------------- */

const PROBLEM_SCENES: Record<string, React.ComponentType> = {
  late: LateScene,
  stairs: StairsScene,
  glare: NightGlareScene,
};

function ProblemStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  return (
    <>
      <Label>{l.scene}</Label>
      <div className="prob-scenes">
        {data.scenes.map((s: SceneData) => {
          const Scene = PROBLEM_SCENES[s.id] || LateScene;
          return (
            <article className="prob-scene ed-card" key={s.id}>
              <SceneFrame tone={s.id === "glare" ? "amber" : s.id === "late" ? "red" : "teal"} tags={<span className="prob-tag">{s.tag}</span>}>
                <Scene />
              </SceneFrame>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <span className="prob-hint">{s.hint}</span>
            </article>
          );
        })}
      </div>
      <div className="prob-lower">
        <div className="prob-gap">
          <Label>{l.gap}</Label>
          <div className="prob-gap-grid">
            {data.cards.slice(0, 2).map((card: CardData) => (
              <Item key={card.title} card={card} />
            ))}
          </div>
        </div>
        <div className="prob-cost">
          <Label>{l.cost}</Label>
          {data.cards.slice(2).map((card: CardData) => (
            <Item key={card.title} card={card} />
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------------- 03 · vision loop ---------------- */

function VisionStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  const loop = data.loop;
  return (
    <div className="vis-grid">
      <div className="vis-col">
        <Label>{l.inputs}</Label>
        <ul className="vis-list">
          {data.inputs.map((i: { label: string; detail: string }) => (
            <li className="vis-item ed-card" key={i.label}>
              <strong>{i.label}</strong>
              <span>{i.detail}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="vis-ring">
        <svg className="vis-ring-svg" viewBox="0 0 420 420" aria-hidden="true">
          <circle cx="210" cy="210" r="164" className="vis-track" />
          <circle cx="210" cy="210" r="164" className="vis-dash" />
          <circle cx="210" cy="210" r="118" className="vis-inner" />
          <path d="M210 46 A164 164 0 0 1 374 210" className="vis-arc" />
          <path d="M374 210 A164 164 0 0 1 210 374" className="vis-arc vis-arc-dim" />
          <path d="M210 374 A164 164 0 0 1 46 210" className="vis-arc vis-arc-dim" />
          <path d="M46 210 A164 164 0 0 1 210 46" className="vis-arc vis-arc-return" />
          <path d="M358 190l16 20-14 18" className="vis-tip" />
        </svg>
        <div className="vis-core">
          <span>{loop.center.label}</span>
          <strong>{loop.center.title}</strong>
          <p>{loop.center.body}</p>
        </div>
        {loop.nodes.map((n: LoopNode, i: number) => (
          <article className={`vis-node vis-node-${i} ed-card`} key={n.id}>
            <span className="vis-step">{n.step}</span>
            <strong>{n.title}</strong>
            <p>{n.body}</p>
            <code>{n.data}</code>
          </article>
        ))}
        <span className="vis-return">{loop.returnLabel}</span>
      </div>
      <div className="vis-col vis-col-out">
        <Label>{l.outputs}</Label>
        <ul className="vis-list">
          {data.outputs.map((o: { label: string; detail: string }) => (
            <li className="vis-item ed-card" key={o.label}>
              <strong>{o.label}</strong>
              <span>{o.detail}</span>
            </li>
          ))}
        </ul>
        <div className="vis-views">
          {data.views.map((v: { title: string; body: string }) => (
            <div className="vis-view" key={v.title}>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 04 · system ---------------- */

function SystemStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  const bus = data.bus;
  const world = data.world;
  return (
    <>
      <div className="sys-nodes">
        {data.nodes.map((n: SystemNode, i: number) => (
          <article className="sys-node ed-card" key={n.id}>
            <span className="sys-id">0{i + 1}</span>
            <h3>{n.name}</h3>
            <span className="sys-role">{n.role}</span>
            <p>{n.body}</p>
            <div className="sys-specs">
              {n.specs.map((s: string) => (
                <span className="sys-spec" key={s}>{s}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="sys-wire" aria-hidden="true">
        <svg viewBox="0 0 600 46" preserveAspectRatio="none">
          <path d="M100 0V30Q100 42 112 42H488Q500 42 500 30V0" />
          <path d="M300 0V40" />
          <path d="M100 22H500" strokeDasharray="3 6" />
        </svg>
      </div>
      <article className="sys-bus ed-card">
        <Label>{l.bus}</Label>
        <h3>{bus.title}</h3>
        <p>{bus.body}</p>
        <div className="sys-links">
          {bus.links.map((link: BusLink) => (
            <div className="sys-link" key={`${link.from}-${link.to}`}>
              <strong>{link.from}</strong>
              <span aria-hidden="true">→</span>
              <strong>{link.to}</strong>
              <em>{link.transport}</em>
              <code>{link.label}</code>
            </div>
          ))}
        </div>
      </article>
      <div className="sys-bottom">
        <article className="sys-world ed-card">
          <Label>{l.world}</Label>
          <h3>{world.title}</h3>
          <p>{world.body}</p>
          <dl className="sys-fields">
            {world.fields.map((f: { key: string; value: string }) => (
              <div key={f.key}>
                <dt>{f.key}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </article>
        <article className="sys-sync ed-card">
          <Label>{l.sensors}</Label>
          <h3>{data.sync.title}</h3>
          <p>{data.sync.body}</p>
        </article>
      </div>
    </>
  );
}

/* ---------------- 05 · interaction ---------------- */

function InteractionStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  return (
    <div className="int-grid">
      <div className="int-ladder">
        <Label>{l.ladder}</Label>
        <ol className="int-steps">
          {data.ladder.map((step: LadderStep, i: number) => (
            <li className={`int-step ed-card int-step-${i}`} key={step.level}>
              <span className="int-level">{step.level}</span>
              <div className="int-body">
                <h3>{step.title}<span className="int-cue">{step.cue}</span></h3>
                <p>{step.body}</p>
                <div className="int-channels">
                  {step.channels.map((ch: string) => (
                    <span className="int-channel" key={ch}>{ch}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="int-side">
        <Label>{l.wave}</Label>
        <div className="int-wave ed-card">
          <svg viewBox="0 0 340 120" aria-hidden="true">
            <path d="M0 60H340" className="int-axis" />
            <path d="M0 60 30 60 42 30 54 60 90 60 102 16 114 60 150 60 162 40 174 60 210 60 222 8 234 60 270 60 282 46 294 60 340 60" className="int-line" />
            {[42, 102, 222].map((x) => <circle key={x} cx={x} cy={x === 102 ? 16 : x === 222 ? 8 : 30} r="4.5" className="int-dot" />)}
            {["0s", "1s", "2s", "3s"].map((t, i) => <text key={t} x={i * 110 + 4} y="112" className="int-tick">{t}</text>)}
          </svg>
        </div>
        <Label>{l.channels}</Label>
        <div className="int-cards">
          {data.cards.map((card: CardData) => (
            <Item key={card.title} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 06 · open source ---------------- */

function OpenSourceStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  const mapping = data.mapping;
  return (
    <>
      <div className="os-top">
        <div className="os-video">
          <VideoBlock video={data.video} />
        </div>
        <div className="os-links">
          <Label>{l.reference}</Label>
          {data.links.map((link: LinkData) => (
            <article className="os-link ed-card" key={link.title}>
              <h3>{link.title}</h3>
              <p>{link.body}</p>
              <a href={link.link} target="_blank" rel="noopener noreferrer" className="msc-link">
                {link.linkLabel} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
      <div className="os-map">
        <Label>{l.diagram}</Label>
        <div className="os-map-head">
          <span>{mapping.fromLabel}</span>
          <span>{mapping.label}</span>
          <span>{mapping.toLabel}</span>
        </div>
        {mapping.rows.map((row: { from: string; to: string }) => (
          <div className="os-map-row ed-card" key={row.from}>
            <span className="os-from">{row.from}</span>
            <FlowArrow />
            <span className="os-to">{row.to}</span>
          </div>
        ))}
      </div>
      <p className="os-disclaimer">{data.disclaimer}</p>
    </>
  );
}

/* ---------------- 07 · model ---------------- */

function ModelStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  return (
    <>
      <Label>{l.pipeline}</Label>
      <div className="mdl-flow">
        {data.pipeline.map((p: PipelineStage, i: number) => (
          <React.Fragment key={p.id}>
            <article className={`mdl-stage mdl-stage-${p.id} ed-card`}>
              <span className="mdl-tag">{p.tag}</span>
              <span className="mdl-step">{p.step}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
            {i < data.pipeline.length - 1 && <FlowArrow className="mdl-arrow" />}
          </React.Fragment>
        ))}
      </div>
      <div className="mdl-lower">
        <article className="mdl-panel ed-card">
          <Label>{l.fusion}</Label>
          <h3>{data.fusion.title}</h3>
          <p>{data.fusion.body}</p>
          <div className="mdl-inputs">
            {data.fusion.inputs.map((inp: { label: string; detail: string }) => (
              <div className="mdl-input" key={inp.label}>
                <strong>{inp.label}</strong>
                <span>{inp.detail}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="mdl-panel ed-card">
          <Label>{l.compression}</Label>
          <h3>{data.training.title}</h3>
          <p>{data.training.body}</p>
          <ol className="mdl-train">
            {data.training.steps.map((s: { title: string; body: string }) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <span>{s.body}</span>
              </li>
            ))}
          </ol>
        </article>
        <article className="mdl-panel ed-card">
          <Label>{l.heads}</Label>
          <ul className="mdl-heads">
            {data.heads.map((h: { title: string; body: string }) => (
              <li key={h.title}>
                <strong>{h.title}</strong>
                <span>{h.body}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
      <div className="mdl-bottom">
        <div className="mdl-edge">
          <Label>{l.edge}</Label>
          <h3>{data.edge.title}</h3>
          <ol className="mdl-chain">
            {data.edge.steps.map((step: string, i: number) => (
              <li key={step}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="mdl-targets">
          <Label>{l.targets}</Label>
          <div className="mdl-target-grid">
            {data.targets.map((t: { label: string; value: string; note: string }) => (
              <div className="mdl-target ed-card" key={t.label}>
                <span>{t.label}</span>
                <strong>{t.value}</strong>
                <em>{t.note}</em>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- 08 · safety ---------------- */

function SafetyStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  return (
    <>
      <Label>{l.flow}</Label>
      <div className="sft-chain">
        {data.flow.map((f: FlowNode, i: number) => (
          <React.Fragment key={f.id}>
            <article className={`sft-node sft-node-${f.id} ed-card`}>
              <span className="sft-step">{f.step}</span>
              <span className="sft-gate">{f.gate}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
            {i < data.flow.length - 1 && <FlowArrow className="sft-arrow" />}
          </React.Fragment>
        ))}
      </div>
      <div className="sft-lower">
        <div className="sft-checks">
          <Label>{l.checks}</Label>
          <div className="sft-check-grid">
            {data.checks.map((c: { label: string; title: string; body: string }) => (
              <div className="sft-check ed-card" key={c.label}>
                <span>{c.label}</span>
                <strong>{c.title}</strong>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="sft-outcomes">
          <Label>{l.outcomes}</Label>
          <div className="sft-outcome-list">
            {data.outcomes.map((o: OutcomeData) => (
              <div className={`sft-outcome sft-${o.tone} ed-card`} key={o.label}>
                <span className="sft-outcome-label">{o.label}</span>
                <h3>{o.title}</h3>
                <p>{o.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <article className="sft-escalation ed-card">
        <Label>{l.escalation}</Label>
        <h3>{data.escalation.title}</h3>
        <p>{data.escalation.body}</p>
      </article>
    </>
  );
}

/* ---------------- 09 · data / HUD ---------------- */

const HUD_SCENES: Record<string, React.ComponentType> = {
  stairs: StairsScene,
  glare: NightGlareScene,
  obstacle: ObstacleScene,
  junction: CrossingScene,
};

function DataStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  const hud = data.hud;
  const hl = hud.labels;
  return (
    <>
      <Label>{l.hud}</Label>
      <div className="hud-grid">
        {hud.scenes.map((s: HudScene) => {
          const Scene = HUD_SCENES[s.id] || StairsScene;
          return (
            <article className="hud-card ed-card" key={s.id}>
              <div className="hud-frame">
                <SceneFrame tone={s.id === "glare" ? "amber" : "teal"}>
                  <Scene />
                </SceneFrame>
                <span className="hud-bracket hud-bracket-a" aria-hidden="true" />
                <span className="hud-bracket hud-bracket-b" aria-hidden="true" />
                <span className="hud-target" aria-hidden="true" />
                <div className="hud-read" aria-hidden="true">
                  <span>{hl.target} · {s.title}</span>
                  <span>{hl.depth} · {s.depth}</span>
                  <span>{hl.priority} · {s.priority}</span>
                  <span>{hl.confidence} · {s.confidence}</span>
                </div>
                <div className="hud-action" aria-hidden="true">
                  <em>{hl.action}</em>
                  {s.action}
                </div>
              </div>
              <div className="hud-caption">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </article>
          );
        })}
      </div>
      <p className="hud-sample">{hud.sample}</p>
      <div className="hud-lower">
        <div className="hud-collect">
          <Label>{l.collect}</Label>
          <div className="hud-cards">
            {data.cards.map((card: CardData) => (
              <Item key={card.title} card={card} />
            ))}
          </div>
        </div>
        <div className="hud-loop ed-card">
          <span aria-hidden="true">↻</span>
          <em>{l.loop}</em>
        </div>
      </div>
      <div className="hud-sync">
        <Label>{l.sync}</Label>
        <SyncStrip items={data.sync || []} out={data.syncOut} />
      </div>
    </>
  );
}

/* ---------------- 10 · validation ---------------- */

function TrainingStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  return (
    <>
      <div className="eve-top">
        <div className="eve-pyramid">
          <Label>{l.pyramid}</Label>
          <div className="eve-tiers">
            {data.pyramid.map((p: PyramidTier, i: number) => (
              <div className="eve-tier ed-card" key={p.id} style={{ width: `${100 - i * 14}%` }}>
                <span className="eve-level">{p.level}</span>
                <div className="eve-tier-body">
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
                <span className="eve-gate">{p.gate}</span>
              </div>
            ))}
          </div>
        </div>
        <article className="eve-gate-panel ed-card">
          <Label>{l.gate}</Label>
          <h3>{data.gate.title}</h3>
          <p>{data.gate.body}</p>
          <ul>
            {data.gate.criteria.map((c: string) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </article>
      </div>
      <div className="eve-route">
        <Label>{l.route}</Label>
        <div className="eve-route-flow">
          {data.route.map((r: { step: string; title: string; body: string }, i: number) => (
            <React.Fragment key={r.step}>
              <div className="eve-step ed-card">
                <span>{r.step}</span>
                <strong>{r.title}</strong>
                <p>{r.body}</p>
              </div>
              {i < data.route.length - 1 && <FlowArrow className="eve-arrow" />}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="eve-metrics">
        <Label>{l.metrics}</Label>
        <div className="eve-metric-grid">
          {data.metrics.map((m: { label: string; value: string }) => (
            <div className="eve-metric ed-card" key={m.label}>
              <span>{m.label}</span>
              <strong>{m.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------------- 11 · cost ---------------- */

function CostStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  return (
    <>
      <div className="inv-stages">
        <Label>{l.stages}</Label>
        <div className="inv-stage-grid">
          {data.stages.map((s: { value: string; period: string; title: string; body: string }) => (
            <article className="inv-stage ed-card" key={s.title}>
              <span className="inv-period">{s.period}</span>
              <strong>{s.value}</strong>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="inv-alloc">
        <Label>{l.allocation}</Label>
        <div className="inv-alloc-grid">
          {data.allocation.map((a: { value: string; percent: number; title: string; body: string }) => (
            <div className="inv-alloc-card ed-card" key={a.title}>
              <div className="inv-alloc-top">
                <strong>{a.value}</strong>
                <span>{a.title}</span>
              </div>
              <div className="inv-bar" aria-hidden="true">
                <span style={{ width: `${a.percent}%` }} />
              </div>
              <p>{a.body}</p>
            </div>
          ))}
        </div>
        <div className="inv-split ed-card">
          <div className="inv-ring">
            <BudgetRing
              a={data.allocation[0]?.percent ?? 45}
              b={data.allocation[1]?.percent ?? 25}
              center={`${data.allocation[0]?.percent ?? 45}·${data.allocation[1]?.percent ?? 25}`}
            />
          </div>
          <div className="inv-split-copy">
            <em>{l.split}</em>
            <p>{data.allocationNote}</p>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- 12 · difference ---------------- */

function DifferentiationStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  return (
    <>
      <div className="dif-cols">
        {data.columns.map((col: { id: string; tag: string; title: string; body: string }) => (
          <article className={`dif-col dif-col-${col.id} ed-card`} key={col.id}>
            <span className="dif-tag">{col.tag}</span>
            <Label>{col.id === "mota" ? l.approach : l.limitations}</Label>
            <h3>{col.title}</h3>
            <p>{col.body}</p>
          </article>
        ))}
      </div>
      <div className="dif-table-wrap">
        <table className="dif-table">
          <thead>
            <tr>
              <th>{l.dimension}</th>
              {data.columns.map((col: { id: string; title: string }) => (
                <th key={col.id}>{col.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row: { dimension: string; base: string; vision: string; mota: string }) => (
              <tr key={row.dimension}>
                <th>{row.dimension}</th>
                <td>{row.base}</td>
                <td>{row.vision}</td>
                <td className="dif-mota-cell">{row.mota}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="dif-combo">
        <Label>{l.combination}</Label>
        <ComboVenn
          a={data.combo?.a}
          b={data.combo?.b}
          c={data.combo?.c}
          center={data.combo?.center}
        />
      </div>
    </>
  );
}

/* ---------------- 13 · commercial ---------------- */

function CommercialStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  return (
    <>
      <div className="com-layout">
        <div className="com-path">
          <Label>{l.path}</Label>
          <div className="com-phases">
            {data.path.map((p: { phase: string; title: string; body: string }, i: number) => (
              <React.Fragment key={p.title}>
                <article className="com-phase ed-card">
                  <span>{p.phase}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
                {i < data.path.length - 1 && <FlowArrow className="com-arrow" />}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="com-visual" aria-label={String(l.path || "go-to-market system")}>
          <svg viewBox="0 0 220 150" role="img" aria-hidden="true">
            <path d="M26 112C60 30 157 19 194 74" className="com-orbit" />
            <path d="M26 112C77 138 139 130 194 74" className="com-orbit com-orbit-dim" />
            <circle cx="26" cy="112" r="9" className="com-node com-node-dim" />
            <circle cx="108" cy="45" r="13" className="com-node" />
            <circle cx="194" cy="74" r="9" className="com-node com-node-dim" />
            <path d="M102 45h12M108 39v12" className="com-cross" />
            <text x="108" y="27" textAnchor="middle">MVP LOOP</text>
            <text x="26" y="137" textAnchor="middle">USER</text>
            <text x="194" y="96" textAnchor="middle">SCALE</text>
          </svg>
        </div>
      </div>
      <div className="com-partners">
        <Label>{l.partners}</Label>
        <div className="com-grid">
          {data.partners.map((p: { icon: string; title: string; body: string }) => (
            <article className="com-partner ed-card" key={p.title}>
              <span className="com-icon" aria-hidden="true">{p.icon}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="com-loop">
        <Label>{l.loop}</Label>
        <FlywheelLoop nodes={data.flywheel || []} />
      </div>
    </>
  );
}

/* ---------------- 14 · risks ---------------- */

function RisksStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  const radial = data.radial;
  return (
    <>
      <div className="rsk-boundary">
        <Label>{data.boundary.label}</Label>
        <h3>{data.boundary.title}</h3>
        <p>{data.boundary.body}</p>
      </div>
      <div className="rsk-grid">
        <div className="rsk-list">
          <Label>{l.tests}</Label>
          {data.risks.map((r: { icon: string; title: string; body: string; mitigation: string }) => (
            <article className="rsk-item ed-card" key={r.title}>
              <span className="rsk-icon" aria-hidden="true">{r.icon}</span>
              <div>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
                <span className="rsk-mit"><em>{l.mitigation}</em>{r.mitigation}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="rsk-radial ed-card">
          <Label>{l.shape}</Label>
          <div className="rsk-radial-wrap">
            <svg viewBox="0 0 240 240" aria-hidden="true" className="rsk-svg">
              <circle cx="120" cy="120" r="104" className="rsk-ring" />
              <circle cx="120" cy="120" r="74" className="rsk-ring rsk-ring-dim" />
              <circle cx="120" cy="120" r="40" className="rsk-ring rsk-ring-dim" />
              <path d="M120 120V22M120 120L205 168M120 120L35 168" className="rsk-axis" />
              <polygon points="120,52 186,152 62,150" className="rsk-shape" />
              <circle cx="120" cy="120" r="4" className="rsk-core" />
            </svg>
            <div className="rsk-radial-center">
              <strong>{radial.center}</strong>
              <span>{radial.ring}</span>
            </div>
          </div>
          <div className="rsk-axes">
            {radial.axes.map((a: string) => (
              <span key={a}>{a}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- 15 · roadmap ---------------- */

function RoadmapStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  return (
    <div className="rdm-wrap">
      <div className="rdm-horizon">
        <strong>{data.horizon.value}</strong>
        <span>{data.horizon.label}</span>
        <p>{data.horizon.note}</p>
      </div>
      <div className="rdm-track">
        <div className="rdm-track-head">
          <Label>{l.path}</Label>
          <em className="rdm-gate-tag">{l.gate}</em>
        </div>
        <ol className="rdm-list">
          {data.milestones.map((m: { value: string; title: string; body: string; deliverable: string }) => (
            <li className="rdm-item ed-card" key={m.title}>
              <span className="rdm-dot" aria-hidden="true" />
              <span className="rdm-val">{m.value}</span>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
              <span className="rdm-deliv"><em>{l.deliverable}</em>{m.deliverable}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="rdm-curve">
        <Label>{l.curve}</Label>
        <GateCurve points={data.milestones.map((m: { value: string }) => m.value)} gate={data.gateMark} />
      </div>
    </div>
  );
}

/* ---------------- 16 · closing ---------------- */

function CtaStory({ data }: { data: SectionData }) {
  const l = data.labels || {};
  const ref = data.reference;
  return (
    <div className="cta-grid">
      <div className="cta-steps">
        <Label>{l.steps}</Label>
        {data.steps.map((s: { icon: string; title: string; body: string }) => (
          <article className="cta-step ed-card" key={s.title}>
            <span className="cta-num">{s.icon}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="cta-side">
        <article className="cta-closing ed-card">
          <Label>{l.closing}</Label>
          <div className="cta-signal" aria-hidden="true"><span /><span /><span /></div>
          <h3>{data.closing.title}</h3>
          <p>{data.closing.body}</p>
          <a className="cta-action" href="#s-cta">{data.closing.label || "Start the MVP conversation"}<span aria-hidden="true">→</span></a>
        </article>
        <article className="cta-ref ed-card">
          <Label>{l.reference}</Label>
          <h4>{ref.title}</h4>
          <p>{ref.body}</p>
          <a href={ref.link} target="_blank" rel="noopener noreferrer" className="msc-link">
            {ref.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>
    </div>
  );
}

function Story({ index, data }: { index: number; data: SectionData }) {
  switch (index) {
    case 0:
      return <HeroStory data={data} />;
    case 1:
      return <ProblemStory data={data} />;
    case 2:
      return <VisionStory data={data} />;
    case 3:
      return <SystemStory data={data} />;
    case 4:
      return <InteractionStory data={data} />;
    case 5:
      return <OpenSourceStory data={data} />;
    case 6:
      return <ModelStory data={data} />;
    case 7:
      return <SafetyStory data={data} />;
    case 8:
      return <DataStory data={data} />;
    case 9:
      return <TrainingStory data={data} />;
    case 10:
      return <CostStory data={data} />;
    case 11:
      return <DifferentiationStory data={data} />;
    case 12:
      return <CommercialStory data={data} />;
    case 13:
      return <RisksStory data={data} />;
    case 14:
      return <RoadmapStory data={data} />;
    default:
      return <CtaStory data={data} />;
  }
}

function Section({ index, id }: { index: number; id: string }) {
  const data = (useContent().sections as SectionData[])[index];
  const HeadingIcon = HEADING_ICONS[index];
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-scrollable className={`msc-section ed-section ed-section-${index} h-full w-full overflow-y-auto overscroll-contain scrollbar-none`}>
      <div className="ed-folio" aria-hidden="true">{String(index + 1).padStart(2, "0")} / 16</div>
      <div className="msc-stage">
        <header className={`msc-heading ed-heading${index === 0 ? " ed-heading-hero" : ""}`}>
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
