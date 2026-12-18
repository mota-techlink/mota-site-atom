"use client";
import React from "react";
import { useContent } from "../hooks";
type CardData = { icon?: string; title: string; body: string; value?: string; link?: string; linkLabel?: string };
type SectionData = { badge: string; title: string; intro: string; cards?: CardData[]; video?: { id: string; title: string; url: string }; footnote?: string };
function Shell({ children, id }: { children: React.ReactNode; id: string }) { return <section id={id} data-scrollable className="h-full w-full overflow-y-auto overscroll-contain scrollbar-none"><div className="min-h-full w-full flex items-center justify-center px-6 sm:px-10 lg:px-16 pt-20 pb-20"><div className="w-full max-w-6xl mx-auto">{children}</div></div></section>; }
function Card({ c }: { c: CardData }) { return <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 sm:p-6 hover:border-cyan-300/35 transition-colors"><div className="flex gap-3 items-start">{c.icon && <span className="text-2xl shrink-0">{c.icon}</span>}<div className="min-w-0"><div className="text-cyan-200 text-xl font-bold mb-1">{c.value}</div><h3 className="font-semibold text-white mb-2">{c.title}</h3><p className="text-sm sm:text-[.95rem] text-white/60 leading-relaxed">{c.body}</p>{c.link && <a href={c.link} target="_blank" rel="noopener noreferrer" className="inline-flex mt-4 text-xs text-cyan-300 hover:text-cyan-100 underline underline-offset-4">{c.linkLabel || c.link} ↗</a>}</div></div></div>; }
function Section({ index, id }: { index: number; id: string }) { const d = (useContent().sections as SectionData[])[index]; const hero = index === 0; return <Shell id={id}><div className="mb-6"><span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[.18em] bg-cyan-400/10 border border-cyan-300/25 text-cyan-200 mb-5">{d.badge}</span>{hero ? <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-white max-w-5xl mb-6">{d.title}</h1> : <h2 className="text-3xl sm:text-5xl font-bold leading-[1.1] text-white max-w-5xl mb-5">{d.title}</h2>}<p className="text-base sm:text-xl text-white/65 max-w-4xl leading-relaxed">{d.intro}</p></div>{d.video && <div className="grid lg:grid-cols-[1.25fr_.75fr] gap-5 mb-6"><div className="aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black"><iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${d.video.id}`} title={d.video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><Card c={{ icon: "▶️", title: d.video.title, body: "通过一个开源自动驾驶项目的公开演讲，理解视觉模型、端侧推理、消息总线和安全边界等可迁移的工程思想。", link: d.video.url, linkLabel: "在 YouTube 打开视频" }} /></div>}{d.cards && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{d.cards.map((c, i) => <Card key={`${c.title}-${i}`} c={c}/>)}</div>}{d.footnote && <p className="mt-8 text-xs text-white/40 border-l-2 border-white/15 pl-4 leading-relaxed">{d.footnote}</p>}</Shell>; }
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
