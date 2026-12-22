'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionLabel from '@/components/ui/SectionLabel';
import VideoEmbed from '@/components/ui/VideoEmbed';
import { useProjectNav } from '@/hooks/useProjectNav';

const IMG = '/images/projects/diner-app';
const CURRENT_ID = 'diner-app';
const XMAS_3D_URL = 'https://msdj.com.tw/areas/zhongyuan/xmas/3d';
const WRAP = 'mx-auto max-w-[var(--cs-wide-max-width)] px-6 md:px-12';
const EASE = [0.16, 1, 0.3, 1] as const;

type Metric = { value: string; label: string; note?: string };
type Card = { tag?: string; value?: string; title: string; body: string };
type Step = { title: string; body: string };
type ShotImg = { id: string; title: string; sub: string };
type Option = { name: string; body: string; chosen?: boolean };
type BACase = {
  date: string;
  title: string;
  beforeTag: string;
  beforeBody: string;
  beforeImg: string;
  afterTag: string;
  afterBody: string;
  afterImg: string;
  why: string;
  whyLabel?: string;
};

/* ───────── Shared pieces ───────── */

function SectionHeader({ label, heading, body }: { label: string; heading: string; body?: string }) {
  return (
    <ScrollReveal className={`${WRAP} mb-8`}>
      <SectionLabel label={label} />
      <h2 className="font-[var(--font-display)] text-2xl md:text-[32px] font-semibold text-text-primary mb-8 leading-snug">
        {heading}
      </h2>
      {body && <p className="text-[17px] md:text-[18px] leading-[1.7] text-text-secondary max-w-[860px] whitespace-pre-line">{body}</p>}
    </ScrollReveal>
  );
}

function Gap() {
  return <div className="mb-[var(--cs-section-gap)]" />;
}

/** 手機截圖：上緣對齊、下緣裁切，讓重點內容在卡片裡夠大。 */
function PhoneShot({ src, id, title, sub }: { src: string; id: string; title: string; sub?: string }) {
  return (
    <figure>
      <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-bg-tertiary" style={{ aspectRatio: '4/5' }}>
        <div className="absolute left-1/2 top-[7%] w-[68%] -translate-x-1/2 overflow-hidden rounded-t-[28px] border border-b-0 border-white/15 md:rounded-t-[40px]">
          <Image
            src={`${IMG}/${src}.webp`}
            alt={title}
            width={900}
            height={1955}
            className="h-auto w-full"
            sizes="(min-width: 768px) 380px, 68vw"
          />
        </div>
      </div>
      <ShotCaption id={id} title={title} sub={sub} />
    </figure>
  );
}

/** 完整手機畫面（不裁切），用於並排展示。 */
function ScreenFigure({ src, caption }: { src: string; caption: string }) {
  return (
    <figure className="mx-auto w-full max-w-[320px]">
      <div className="overflow-hidden rounded-2xl border border-border bg-bg-secondary" style={{ aspectRatio: '392/854' }}>
        <Image
          src={`${IMG}/${src}.webp`}
          alt={caption}
          width={900}
          height={1957}
          className="h-full w-full object-cover object-top"
          sizes="(min-width: 768px) 320px, 62vw"
        />
      </div>
      <figcaption className="mt-3 text-balance text-center text-[14px] text-text-muted">{caption}</figcaption>
    </figure>
  );
}

function ShotCaption({ id, title, sub }: { id: string; title: string; sub?: string }) {
  return (
    <figcaption className="mt-3 text-center text-[13px] leading-[1.7] text-text-muted">
      <span className="mr-2 font-[var(--font-mono)] text-[11px]">{id}</span>
      <span className="text-text-secondary">{title}</span>
      {sub && <span className="block">{sub}</span>}
    </figcaption>
  );
}

function Badge({ kind, children }: { kind: 'before' | 'after'; children: ReactNode }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-[var(--font-mono)] ${
        kind === 'before' ? 'bg-red-500/10 text-red-400' : 'bg-accent/10 text-accent'
      }`}
    >
      {children}
    </span>
  );
}

function BAColumn({
  kind,
  tag,
  body,
  children,
}: {
  kind: 'before' | 'after';
  tag: string;
  body?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`glass-medium rounded-2xl p-6 md:p-7 flex flex-col ${
        kind === 'after' ? 'border border-accent/25' : ''
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <Badge kind={kind}>{kind === 'before' ? 'Before' : 'After'}</Badge>
        <span className="text-[13px] text-text-muted">{tag}</span>
      </div>
      {body && <p className="mb-5 text-[15px] leading-[1.7] text-text-secondary">{body}</p>}
      <div className="mt-auto">{children}</div>
    </div>
  );
}

function Callout({ title, children, tone = 'accent' }: { title?: string; children: ReactNode; tone?: 'accent' | 'amber' }) {
  return (
    <div
      className={`glass-medium rounded-2xl p-6 md:p-8 border-l-[3px] ${
        tone === 'accent' ? 'border-l-accent' : 'border-l-amber-400'
      }`}
    >
      {title && <p className="mb-2 font-semibold text-text-primary">{title}</p>}
      <div className="text-[15px] leading-[1.7] text-text-secondary">{children}</div>
    </div>
  );
}

function DataTable({ title, cols, rows, note }: { title: string; cols: string[]; rows: string[][]; note?: string }) {
  return (
    <div className="glass-medium rounded-2xl overflow-hidden border border-white/[0.08]">
      <div className="px-6 md:px-8 py-5 border-b border-white/[0.08]">
        <h3 className="font-[var(--font-display)] text-lg md:text-xl font-semibold text-text-primary">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-[14px] md:text-[15px]">
          <thead>
            <tr className="border-b border-white/[0.08]">
              {cols.map((c, i) => (
                <th
                  key={c}
                  className={`text-left px-4 md:px-6 py-4 font-medium ${i === 1 ? 'text-accent' : 'text-text-muted'}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-white/[0.05] last:border-b-0">
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className={`px-4 md:px-6 py-5 align-top ${
                      i === 0 ? 'text-text-primary font-medium whitespace-nowrap' : 'text-text-secondary'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && (
        <div className="px-6 md:px-8 py-5 border-t border-white/[0.08] bg-white/[0.02]">
          <p className="text-[14px] leading-[1.7] text-text-secondary">{note}</p>
        </div>
      )}
    </div>
  );
}

function ChartHead({ title, note, ratio, ratioSub }: { title: string; note: string; ratio: string; ratioSub: string }) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
      <div>
        <h3 className="font-[var(--font-display)] text-lg md:text-xl font-semibold text-text-primary mb-2">{title}</h3>
        <p className="text-[14px] leading-[1.7] text-text-muted">{note}</p>
      </div>
      <div className="shrink-0 md:text-right">
        <span className="block font-[var(--font-mono)] text-[28px] md:text-[32px] font-bold text-accent leading-none">
          {ratio}
        </span>
        <span className="mt-2 block text-[12px] text-text-muted">{ratioSub}</span>
      </div>
    </div>
  );
}

function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {steps.map((s, i) => (
        <li key={s.title} className="relative glass-medium rounded-2xl p-6">
          <span className="block font-[var(--font-mono)] text-[40px] font-bold leading-none text-accent/25 mb-4">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="font-[var(--font-display)] text-lg font-semibold text-text-primary mb-2">{s.title}</h3>
          <p className="text-[14px] leading-[1.7] text-text-secondary">{s.body}</p>
          {i < steps.length - 1 && (
            <i
              className="ri-arrow-right-line absolute -right-3 top-8 z-10 hidden text-accent md:block"
              aria-hidden
            />
          )}
        </li>
      ))}
    </ol>
  );
}

function TagCards({ cards }: { cards: Card[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((c) => (
        <div key={c.title} className="glass-medium rounded-2xl p-6 md:p-8 hover:border-white/[0.15] transition-colors duration-300">
          {c.tag && (
            <span className="block font-[var(--font-mono)] text-[11px] uppercase tracking-[2px] text-accent mb-4">
              {c.tag}
            </span>
          )}
          <h3 className="font-[var(--font-display)] text-lg font-semibold text-text-primary mb-2">{c.title}</h3>
          <p className="text-[15px] leading-[1.7] text-text-secondary">{c.body}</p>
        </div>
      ))}
    </div>
  );
}

/* ───────── Flow diagrams (Section 01 Before / After) ───────── */

const NODE_RECT = 'fill-[#151515] stroke-[#3d3d3d]';
const NODE_TEXT = 'fill-[#dddddd] text-[13px] font-medium';

function FlowBefore({ nodes, couponPath, sharePath, notLinked, aria }: {
  nodes: string[];
  couponPath: string;
  sharePath: string;
  notLinked: string;
  aria: string;
}) {
  const row = (y: number, items: { x: number; w?: number; label: string; dead?: boolean }[]) =>
    items.map(({ x, w = 78, label, dead }) => (
      <g key={`${y}-${label}`}>
        <rect
          x={x}
          y={y}
          width={w}
          height={32}
          rx={8}
          className={dead ? 'fill-none stroke-[#555]' : NODE_RECT}
          strokeDasharray={dead ? '4 4' : undefined}
          strokeWidth={1.2}
        />
        <text
          x={x + w / 2}
          y={y + 16}
          textAnchor="middle"
          dominantBaseline="central"
          className={dead ? 'fill-[#888] text-[13px]' : NODE_TEXT}
        >
          {label}
        </text>
      </g>
    ));

  return (
    <svg viewBox="0 0 400 236" role="img" aria-label={aria} className="block h-auto w-full overflow-visible">
      <defs>
        <marker id="diner-ah-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#666" />
        </marker>
      </defs>
      <text x="10" y="30" className="fill-[#888] font-[var(--font-mono)] text-[11px]">{couponPath}</text>
      {row(44, [
        { x: 10, label: nodes[0] },
        { x: 108, label: nodes[1] },
        { x: 206, label: nodes[2] },
        { x: 304, label: nodes[3], dead: true },
      ])}
      {['M90,60 H104', 'M188,60 H202', 'M286,60 H300'].map((d) => (
        <path key={d} d={d} fill="none" stroke="#555" strokeWidth={1.5} markerEnd="url(#diner-ah-g)" />
      ))}
      <text x="10" y="140" className="fill-[#888] font-[var(--font-mono)] text-[11px]">{sharePath}</text>
      {row(154, [
        { x: 10, label: nodes[4] },
        { x: 108, label: nodes[5] },
        { x: 206, w: 96, label: nodes[6], dead: true },
      ])}
      {['M90,170 H104', 'M188,170 H202'].map((d) => (
        <path key={d} d={d} fill="none" stroke="#555" strokeWidth={1.5} markerEnd="url(#diner-ah-g)" />
      ))}
      <path d="M245,78 L245,104 M245,128 L150,152" fill="none" stroke="#555" strokeWidth={1.5} strokeDasharray="3 5" />
      <text x="245" y="117" textAnchor="middle" dominantBaseline="central" className="fill-[#888] text-[14px]">✕</text>
      <text x="262" y="121" className="fill-[#888] font-[var(--font-mono)] text-[11px]">{notLinked}</text>
    </svg>
  );
}

const LOOP_NODES = [
  { x: 158, y: 24, cx: 200, cy: 40 },
  { x: 301, y: 85, cx: 343, cy: 101 },
  { x: 246, y: 183, cx: 288, cy: 199 },
  { x: 70, y: 183, cx: 112, cy: 199 },
  { x: 15, y: 85, cx: 57, cy: 101 },
];
const LOOP_ARCS = [
  'M256.2,46.4 A150,88 0 0 1 311.5,69.1',
  'M349.6,134.1 A150,88 0 0 1 329.9,172.0',
  'M236.3,213.4 A150,88 0 0 1 168.8,214.1',
  'M72.8,174.6 A150,88 0 0 1 50.8,137.2',
  'M85.1,71.4 A150,88 0 0 1 139.0,47.6',
];

function FlowAfter({ nodes, core, coreSub, aria }: { nodes: string[]; core: string; coreSub: string; aria: string }) {
  return (
    <svg viewBox="0 0 400 236" role="img" aria-label={aria} className="block h-auto w-full overflow-visible">
      <defs>
        <marker id="diner-ah-t" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#00E5D0" />
        </marker>
      </defs>
      {LOOP_ARCS.map((d) => (
        <path key={d} d={d} fill="none" stroke="rgba(0,229,208,0.7)" strokeWidth={1.5} markerEnd="url(#diner-ah-t)" />
      ))}
      {LOOP_NODES.map((n, i) => (
        <g key={nodes[i]}>
          <rect x={n.x} y={n.y} width={84} height={32} rx={8} fill="#0f1f1d" stroke="rgba(0,229,208,0.5)" strokeWidth={1.2} />
          <text x={n.cx} y={n.cy} textAnchor="middle" dominantBaseline="central" className="fill-white text-[13px] font-medium">
            {nodes[i]}
          </text>
        </g>
      ))}
      <text x="200" y="120" textAnchor="middle" dominantBaseline="central" className="fill-[#00E5D0] font-[var(--font-display)] text-[26px] font-semibold">
        {core}
      </text>
      <text x="200" y="144" textAnchor="middle" className="fill-[#888] font-[var(--font-mono)] text-[11px]">
        {coreSub}
      </text>
    </svg>
  );
}

/* ───────── Core loop diagrams (Section 03) ───────── */

const JOURNEY_ICONS = ['ri-quill-pen-line', 'ri-copper-coin-line', 'ri-gift-line', 'ri-restaurant-line'];
const PARTY_ICONS = ['ri-user-smile-line', 'ri-store-2-line', 'ri-smartphone-line'];
const DIAGRAM_PANEL = 'glass-medium rounded-2xl border border-white/[0.08] p-6 md:p-10';
const DIAGRAM_TITLE = 'mb-8 font-[var(--font-display)] text-lg md:text-xl font-semibold text-text-primary lg:mb-12';
const LINE = 'border-accent/50';

/** 圖一：用戶的四步循環。桌機橫向＋底部回程線，窄螢幕改為直向。 */
function JourneyDiagram({ title, steps, links, back }: { title: string; steps: Step[]; links: string[]; back: string }) {
  return (
    <figure className={DIAGRAM_PANEL}>
      <figcaption className={DIAGRAM_TITLE}>{title}</figcaption>
      <ol className="lg:grid lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-5 pb-14 last:pb-8 lg:block lg:px-4 lg:pb-0 lg:text-center lg:last:pb-0">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-[#0f1f1d] lg:mx-auto lg:h-24 lg:w-24">
              <i className={`${JOURNEY_ICONS[i]} text-[26px] text-accent lg:text-[40px]`} aria-hidden />
            </div>
            <div className="lg:mt-5">
              <h3 className="mb-1 font-[var(--font-display)] text-lg font-semibold text-text-primary lg:mb-2">
                <span className="mr-2 font-[var(--font-mono)] text-accent">{i + 1}</span>
                {s.title}
              </h3>
              <p className="text-balance text-[14px] leading-[1.7] text-text-secondary">
                {s.body.split(/(?<=，)/).map((clause) => (
                  <span key={clause} className="inline-block">{clause}</span>
                ))}
              </p>
            </div>
            {links[i] && (
              <>
                <div className="absolute left-[calc(50%+60px)] top-12 hidden w-[calc(100%-120px)] lg:block">
                  <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px] text-accent">{links[i]}</span>
                  <div className={`border-t-[1.5px] ${LINE}`} />
                  <i className="ri-arrow-right-s-fill absolute -right-2.5 top-1/2 -translate-y-1/2 text-[20px] leading-none text-accent" aria-hidden />
                </div>
                <div className="absolute bottom-2 left-7 top-16 lg:hidden">
                  <div className={`h-full border-l-[1.5px] ${LINE}`} />
                  <i className="ri-arrow-down-s-fill absolute -bottom-2.5 left-0 -translate-x-[calc(50%-1px)] text-[20px] leading-none text-accent" aria-hidden />
                  <span className="absolute bottom-1 left-12 whitespace-nowrap text-[13px] text-accent">{links[i]}</span>
                </div>
              </>
            )}
          </li>
        ))}
      </ol>
      <div className={`relative mx-[12.5%] mt-6 hidden h-16 rounded-b-2xl border-x-[1.5px] border-b-[1.5px] border-dashed ${LINE} lg:block`}>
        <i className="ri-arrow-up-s-fill absolute -left-[11px] -top-3 text-[20px] leading-none text-accent" aria-hidden />
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 whitespace-nowrap rounded-full border border-accent/40 bg-[#0f1f1d] px-5 py-2 text-[14px] text-accent">
          {back}
        </span>
      </div>
      <BackChip label={back} />
    </figure>
  );
}

function BackChip({ label }: { label: string }) {
  return (
    <p className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-accent/50 px-4 py-3 text-[14px] text-accent lg:hidden">
      <i className="ri-corner-left-up-line" aria-hidden />
      {label}
    </p>
  );
}

function PartyNode({ card, icon }: { card: Card; icon: string }) {
  const [name, gain] = (card.tag ?? '').split(' · ');
  return (
    <div className="h-full rounded-2xl border border-accent/30 bg-[#0f1f1d] p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10">
          <i className={`${icon} text-[22px] text-accent`} aria-hidden />
        </span>
        <span className="font-[var(--font-display)] text-xl font-semibold text-text-primary">{name}</span>
        <span className="ml-auto rounded-full bg-accent/10 px-3 py-1 text-[12px] text-accent">{gain}</span>
      </div>
      <h3 className="mb-1 text-[16px] font-semibold text-text-primary">{card.title}</h3>
      <p className="text-[14px] leading-[1.7] text-text-secondary">{card.body}</p>
    </div>
  );
}

function LinkLabel({ link, className = '' }: { link: Card; className?: string }) {
  return (
    <div className={className}>
      <span className="block text-[15px] font-semibold text-accent">{link.title}</span>
      <span className="block text-[13px] leading-[1.6] text-text-muted">{link.body}</span>
    </div>
  );
}

/** 圖二：用戶 → 店家 → 平台 → 用戶 的價值交換。cards 與 links 都依這個順序。 */
function ExchangeDiagram({ title, cards, links, back }: { title: string; cards: Card[]; links: Card[]; back: string }) {
  const [user, store, platform] = cards;
  return (
    <figure className={DIAGRAM_PANEL}>
      <figcaption className={DIAGRAM_TITLE}>{title}</figcaption>
      <div className="hidden grid-cols-[1fr_1.05fr_1fr] lg:grid">
        <div className="relative">
          <div className={`absolute -bottom-9 left-1/2 right-4 top-1/2 rounded-tl-2xl border-l-[1.5px] border-t-[1.5px] ${LINE}`}>
            <i className="ri-arrow-right-s-fill absolute -right-2.5 -top-[11px] text-[20px] leading-none text-accent" aria-hidden />
          </div>
          <LinkLabel link={links[2]} className="absolute bottom-[calc(50%+12px)] right-6 text-right" />
        </div>
        <PartyNode card={user} icon={PARTY_ICONS[0]} />
        <div className="relative">
          <div className={`absolute -bottom-9 left-3 right-1/2 top-1/2 rounded-tr-2xl border-r-[1.5px] border-t-[1.5px] ${LINE}`}>
            <i className="ri-arrow-down-s-fill absolute -bottom-2.5 -right-[11px] text-[20px] leading-none text-accent" aria-hidden />
          </div>
          <LinkLabel link={links[0]} className="absolute bottom-[calc(50%+12px)] left-6" />
        </div>
        <div className="col-span-3 h-12" />
        <PartyNode card={platform} icon={PARTY_ICONS[2]} />
        <div className="relative">
          <div className={`absolute left-4 right-3 top-1/2 border-t-[1.5px] ${LINE}`}>
            <i className="ri-arrow-left-s-fill absolute -left-2.5 -top-[11px] text-[20px] leading-none text-accent" aria-hidden />
          </div>
          <LinkLabel link={links[1]} className="absolute inset-x-0 bottom-[calc(50%+12px)] text-center" />
        </div>
        <PartyNode card={store} icon={PARTY_ICONS[1]} />
      </div>
      <div className="lg:hidden">
        {cards.map((c, i) => (
          <div key={c.title}>
            <PartyNode card={c} icon={PARTY_ICONS[i]} />
            <div className="relative flex min-h-20 items-center py-4 pl-14">
              <div className={`absolute bottom-3 left-7 top-2 border-l-[1.5px] ${LINE}`}>
                <i className="ri-arrow-down-s-fill absolute -bottom-2.5 left-0 -translate-x-[calc(50%+1px)] text-[20px] leading-none text-accent" aria-hidden />
              </div>
              <LinkLabel link={links[i]} />
            </div>
          </div>
        ))}
        <BackChip label={back} />
      </div>
    </figure>
  );
}

/* ───────── Page ───────── */

export default function DinerAppClient() {
  const { prev: prevProject, next: nextProject } = useProjectNav(CURRENT_ID);
  const t = useTranslations('caseStudy.dinerApp');
  const tp = useTranslations('projectsPage');

  const highlights = t.raw('highlights') as Metric[];
  const summaryMeta = t.raw('summary.meta') as Metric[];
  const summaryTags = t.raw('summary.tags') as string[];
  const months = t.raw('ugc.months') as { label: string; value: number; note: string }[];
  const weeks = t.raw('ugc.weeks') as [string, number][];
  const maxMonth = Math.max(...months.map((m) => m.value));
  const maxWeek = Math.max(...weeks.map((w) => w[1]));
  const xmasCases = t.raw('xmasCraft.cases') as BACase[];

  const renderCase = (c: BACase, idx: number) => {
    const letter = String.fromCharCode(65 + idx);
    const file = `xmas-${letter.toLowerCase()}`;
    return (
    <ScrollReveal key={c.title} className={`${WRAP} mb-16`}>
      <div className="mb-6 flex flex-col gap-2 border-t border-white/[0.08] pt-8 md:flex-row md:items-baseline md:gap-5">
        <span className="font-[var(--font-mono)] text-[13px] text-accent">
          {letter} · {c.date}
        </span>
        <h3 className="font-[var(--font-display)] text-xl md:text-2xl font-semibold text-text-primary">{c.title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BAColumn kind="before" tag={c.beforeTag} body={c.beforeBody}>
          <PhoneShot src={`${file}-before`} id={`圖 ${letter} · Before`} title={c.beforeImg} />
        </BAColumn>
        <BAColumn kind="after" tag={c.afterTag} body={c.afterBody}>
          <PhoneShot src={`${file}-after`} id={`圖 ${letter} · After`} title={c.afterImg} />
        </BAColumn>
      </div>
      {c.why && (
        <div className="mt-6">
          <Callout title={c.whyLabel}>{c.why}</Callout>
        </div>
      )}
    </ScrollReveal>
    );
  };

  return (
    <>
      {/* Back Navigation */}
      <motion.div
        className="sticky top-0 z-50 glass-light"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className={`${WRAP} py-4`}>
          <Link href="/work" className="text-sm text-text-muted hover:text-text-primary transition-colors duration-300">
            <i className="ri-arrow-left-line text-accent mr-1" /> {t('backToProjects')}
          </Link>
        </div>
      </motion.div>

      {/* Hero Banner */}
      <section className="relative mx-auto w-full max-w-[1920px] overflow-hidden bg-bg-primary lg:bg-[#10090a] lg:flex lg:aspect-[12/5] lg:items-center">
        <motion.div
          className="relative aspect-[1.52] w-full overflow-hidden lg:absolute lg:bottom-0 lg:right-0 lg:w-[90%] lg:aspect-[12/5] lg:[mask-image:linear-gradient(to_bottom,transparent,black_4%)]"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Image
            src={`${IMG}/hero-cover-v2.png`}
            alt={t('hero.title')}
            fill
            className="object-cover object-[96%_center] lg:object-center"
            priority
            sizes="(min-width: 1920px) 1728px, (min-width: 1024px) 90vw, 158vw"
          />
        </motion.div>
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,#10090a_12%,rgba(16,9,10,0.48)_47%,transparent_57%)] lg:block" />
        <div className="relative z-10 px-6 py-10 md:px-12 lg:w-[56%] lg:pl-[7%] lg:pr-[1%] lg:py-6">
          <div className="mx-auto max-w-[var(--cs-wide-max-width)]">
            <motion.span
              className="block font-[var(--font-mono)] text-[13px] text-accent uppercase tracking-[3px] mb-4 lg:tracking-[0.12em]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            >
              {t('hero.label')}
            </motion.span>
            <motion.h1
              className="font-[var(--font-display)] text-[min(32px,6.9vw)] md:text-[44px] lg:text-[min(3.47vw,67px)] lg:[text-shadow:0_2px_16px_#10090a] font-bold leading-[1.25] text-text-primary mb-5 whitespace-pre-line"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
            >
              {t('hero.title')}
            </motion.h1>
            <motion.p
              className="max-w-2xl lg:max-w-[86%] text-base md:text-[18px] lg:text-[clamp(16px,1.3vw,18px)] leading-[1.7] text-text-secondary"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
            >
              {t('hero.subtitle')}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <ScrollReveal className={`${WRAP} mt-20 mb-10`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {highlights.map((m) => (
            <div
              key={m.value}
              className="relative rounded-2xl p-8 text-center overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 229, 208, 0.08) 0%, rgba(0, 229, 208, 0.02) 100%)',
                border: '1px solid rgba(0, 229, 208, 0.15)',
                boxShadow: '0 4px 24px rgba(0, 229, 208, 0.06)',
              }}
            >
              <span className="block font-[var(--font-mono)] text-4xl md:text-[44px] font-bold text-accent mb-3 leading-none">
                {m.value}
              </span>
              <p className="text-[15px] font-medium leading-[1.6] text-text-primary mb-1">{m.label}</p>
              <p className="text-[13px] leading-[1.6] text-text-muted">{m.note}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Video */}
      <div className={`${WRAP} mb-10`}>
        <VideoEmbed videoId="TyDoowibU_E" caption={t('video.caption')} width="wide" padded={false} />
        <p className="mt-1 text-center text-[14px] leading-[1.7] text-text-muted">
          {t('video.linkLabel')}：
          <a
            href={XMAS_3D_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-accent underline underline-offset-4 transition-colors duration-300 hover:text-accent-light"
          >
            {XMAS_3D_URL}
          </a>
        </p>
      </div>

      {/* Project Summary */}
      <ScrollReveal className={`${WRAP} mb-[var(--cs-section-gap)]`}>
        <div className="glass-medium rounded-2xl p-8 md:p-10 border-l-[3px] border-l-accent">
          <p className="font-[var(--font-mono)] text-xs text-accent uppercase tracking-[2px] mb-6">{t('summary.label')}</p>
          <p className="font-[var(--font-display)] text-xl md:text-2xl font-semibold text-text-primary leading-snug mb-5">
            {t('summary.headline')}
          </p>
          <p className="text-[15px] md:text-[16px] leading-[1.7] text-text-secondary mb-8">{t('summary.body')}</p>
          <div className="border-t border-white/[0.08] mb-6" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            {summaryMeta.map((m) => (
              <div key={m.label}>
                <p className="font-[var(--font-mono)] text-[11px] text-text-muted uppercase tracking-[2px] mb-1">{m.label}</p>
                <p className="text-[15px] font-medium text-text-secondary">{m.value}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {summaryTags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-[var(--font-mono)] text-accent bg-accent/10 border border-accent/20 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 01 — PROBLEM */}
      <SectionHeader label={t('problem.label')} heading={t('problem.heading')} body={t('problem.body')} />
      <ScrollReveal className={`${WRAP} mb-10`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BAColumn kind="before" tag={t('problem.beforeTitle')} body={t('problem.beforeBody')}>
            <figure className="rounded-xl border border-white/[0.08] bg-bg-tertiary px-4 pb-4 pt-5">
              <FlowBefore
                nodes={t.raw('flow.before') as string[]}
                couponPath={t('flow.couponPath')}
                sharePath={t('flow.sharePath')}
                notLinked={t('flow.notLinked')}
                aria={t('flow.beforeAria')}
              />
              <figcaption className="mt-3 text-[13px] text-text-muted text-center">{t('problem.beforeCaption')}</figcaption>
            </figure>
          </BAColumn>
          <BAColumn kind="after" tag={t('problem.afterTitle')} body={t('problem.afterBody')}>
            <figure className="rounded-xl border border-accent/15 bg-bg-tertiary px-4 pb-4 pt-5">
              <FlowAfter
                nodes={t.raw('flow.after') as string[]}
                core={t('flow.core')}
                coreSub={t('flow.coreSub')}
                aria={t('flow.afterAria')}
              />
              <figcaption className="mt-3 text-[13px] text-text-muted text-center">{t('problem.afterCaption')}</figcaption>
            </figure>
          </BAColumn>
        </div>
      </ScrollReveal>
      <ScrollReveal className={WRAP}>
        <div className="flex items-stretch gap-5 md:gap-6 max-w-[860px]">
          <div className="w-[3px] flex-shrink-0 rounded-full bg-accent/60" />
          <p className="font-[var(--font-display)] text-xl md:text-[26px] font-semibold text-text-primary leading-snug">
            {t('problem.quote')}
          </p>
        </div>
      </ScrollReveal>
      <ScrollReveal className={`${WRAP} mt-20`}>
        <h3 className="mb-3 font-[var(--font-display)] text-xl font-semibold leading-snug text-text-primary md:text-2xl">
          {t('choice.heading')}
        </h3>
        <p className="mb-4 text-[15px] leading-[1.7] text-text-secondary md:text-[17px]">{t('choice.body')}</p>
        <dl>
          {(t.raw('choice.options') as Option[]).map((o) => (
            <div
              key={o.name}
              className="grid grid-cols-1 gap-2 border-b border-white/[0.12] py-7 last:border-b-0 md:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] md:gap-6"
            >
              <dt className={`text-[17px] font-semibold md:text-[18px] ${o.chosen ? 'text-accent' : 'text-text-primary'}`}>{o.name}</dt>
              <dd className={`text-[16px] leading-[1.7] md:text-[17px] ${o.chosen ? 'text-accent' : 'text-text-secondary'}`}>{o.body}</dd>
            </div>
          ))}
        </dl>
      </ScrollReveal>
      <div className={`${WRAP} mt-10`}>
        <div className="mx-auto grid max-w-[1040px] grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <VideoEmbed videoId="TaUhyfZtFpA" caption={t('choice.videoCaption')} width="phone" aspectRatio="392/854" padded={false} />
          </div>
          {(t.raw('choice.shots') as string[]).map((caption, i) => (
            <ScrollReveal key={caption} delay={0.1 * (i + 1)}>
              <ScreenFigure src={['gacha-prizes', 'gacha-coupons'][i]} caption={caption} />
            </ScrollReveal>
          ))}
        </div>
      </div>
      <Gap />

      {/* 02 — COIN SYSTEM */}
      <SectionHeader label={t('coin.label')} heading={t('coin.heading')} body={t('coin.body')} />
      <ScrollReveal className={`${WRAP} mb-6`}>
        <DataTable title={t('coin.tableTitle')} cols={t.raw('coin.cols') as string[]} rows={t.raw('coin.rows') as string[][]} />
      </ScrollReveal>
      <ScrollReveal className={`${WRAP} mb-8`}>
        <Callout title={t('coin.calloutTitle')}>{t('coin.calloutBody')}</Callout>
      </ScrollReveal>
      <ScrollReveal className={WRAP}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(t.raw('coin.images') as ShotImg[]).map((img, i) => (
            <PhoneShot key={img.id} src={['coin-daily', 'coin-ledger'][i]} id={img.id} title={img.title} sub={img.sub} />
          ))}
        </div>
      </ScrollReveal>
      <Gap />

      {/* 03 — CORE LOOP */}
      <SectionHeader label={t('loop.label')} heading={t('loop.heading')} body={t('loop.body')} />
      <ScrollReveal className={`${WRAP} mb-6`}>
        <JourneyDiagram
          title={t('loop.journey.title')}
          steps={t.raw('loop.steps') as Step[]}
          links={t.raw('loop.journey.links') as string[]}
          back={t('loop.journey.back')}
        />
      </ScrollReveal>
      <ScrollReveal className={`${WRAP} my-14`}>
        {/* 窄螢幕維持三個並排，改為左右滑動 */}
        <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:mx-auto md:grid md:max-w-[1040px] md:grid-cols-3 md:gap-10 md:overflow-visible md:px-0 md:pb-0">
          {(t.raw('loop.shots') as string[]).map((caption, i) => (
            <div key={caption} className="w-[62vw] shrink-0 snap-center md:w-auto">
              <ScreenFigure src={['ugc-feed', 'ugc-store', 'ugc-reviews'][i]} caption={caption} />
            </div>
          ))}
        </div>
      </ScrollReveal>
      <ScrollReveal className={WRAP}>
        <ExchangeDiagram
          title={t('loop.exchange.title')}
          cards={t.raw('loop.cards') as Card[]}
          links={t.raw('loop.exchange.links') as Card[]}
          back={t('loop.exchange.back')}
        />
      </ScrollReveal>
      <Gap />

      {/* 04 — UGC GROWTH */}
      <SectionHeader label={t('ugc.label')} heading={t('ugc.heading')} body={t('ugc.body')} />
      <ScrollReveal className={`${WRAP} mb-6`}>
        <div className="glass-medium rounded-2xl p-6 md:p-10">
          <ChartHead
            title={t('ugc.monthlyTitle')}
            note={t('ugc.monthlyNote')}
            ratio={t('ugc.monthlyRatio')}
            ratioSub={t('ugc.monthlyRatioSub')}
          />
          <div className="grid grid-cols-5 gap-3 md:gap-6">
            {months.map((m, i) => {
              const peak = i === months.length - 1;
              return (
                <div key={m.label} className="min-w-0">
                  <span className={`block font-[var(--font-mono)] text-[15px] md:text-[26px] font-bold ${peak ? 'text-accent' : 'text-text-primary'}`}>
                    {m.value.toLocaleString()}
                    <small className="ml-1 hidden text-[12px] font-normal text-text-muted md:inline">{t('ugc.unit')}</small>
                  </span>
                  <div className="my-4 flex h-[120px] md:h-[150px] items-end border-b border-white/15">
                    <span
                      className={`block w-full rounded-t-md ${peak ? 'bg-accent' : i === 0 ? 'bg-[#44645f]' : 'bg-[#438e83]'}`}
                      style={{ height: `${Math.max(6, (m.value / maxMonth) * 100)}%` }}
                    />
                  </div>
                  <p className="text-[12px] md:text-[14px] font-medium text-text-primary">{m.label}</p>
                  <p className="hidden text-[12px] leading-[1.6] text-text-muted md:block">{m.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
      <ScrollReveal className={`${WRAP} mb-6`}>
        <div className="glass-medium rounded-2xl p-6 md:p-10">
          <ChartHead
            title={t('ugc.weeklyTitle')}
            note={t('ugc.weeklyNote')}
            ratio={t('ugc.weeklyRatio')}
            ratioSub={t('ugc.weeklyRatioSub')}
          />
          <div
            className="grid h-[200px] md:h-[240px] gap-[3px] md:gap-2 border-b border-white/15 pt-6"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
            role="img"
            aria-label={t('ugc.weeklyTitle')}
          >
            {weeks.map(([label, value], i) => {
              const peak = i >= weeks.length - 3;
              const h = (value / maxWeek) * 100;
              return (
                <div key={label} className="relative h-full min-w-0">
                  <span
                    className={`absolute bottom-0 left-0 right-0 rounded-t ${peak ? 'bg-accent' : 'bg-[#438e83]'}`}
                    style={{ height: `${h}%` }}
                  />
                  <span
                    className="absolute left-0 right-0 text-center font-[var(--font-mono)] text-[8px] md:text-[11px] text-text-primary"
                    style={{ bottom: `calc(${h}% + 6px)` }}
                  >
                    {value}
                  </span>
                </div>
              );
            })}
          </div>
          <div
            className="mt-2 grid gap-[3px] md:gap-2"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
            aria-hidden
          >
            {weeks.map(([label], i) => (
              <span key={label} className={`text-center font-[var(--font-mono)] text-[8px] md:text-[10px] text-text-muted ${i % 2 ? 'invisible md:visible' : ''}`}>
                {label}
              </span>
            ))}
          </div>
          <p className="mt-6 text-[13px] leading-[1.7] text-text-muted">{t('ugc.weeklyFootnote')}</p>
        </div>
      </ScrollReveal>
      <ScrollReveal className={WRAP}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(t.raw('ugc.proof') as Card[]).map((p) => (
            <div key={p.value} className="glass-medium rounded-2xl p-6 md:p-8">
              <span className="block font-[var(--font-mono)] text-xl md:text-2xl font-bold text-accent mb-3">{p.value}</span>
              <p className="text-[15px] leading-[1.7] text-text-secondary">{p.body}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
      <Gap />

      {/* 05 — UGC VALUE */}
      <SectionHeader label={t('value.label')} heading={t('value.heading')} body={t('value.body')} />
      <ScrollReveal className={`${WRAP} mb-6`}>
        <TagCards cards={t.raw('value.cards') as Card[]} />
      </ScrollReveal>
      <ScrollReveal className={WRAP}>
        <DataTable
          title={t('value.tableTitle')}
          cols={t.raw('value.cols') as string[]}
          rows={t.raw('value.rows') as string[][]}
          note={t('value.tableNote')}
        />
      </ScrollReveal>
      <Gap />

      {/* 06 — CAMPAIGN */}
      <SectionHeader label={t('xmas.label')} heading={t('xmas.heading')} body={t('xmas.body')} />
      <ScrollReveal className={`${WRAP} mb-6`}>
        <StepList steps={t.raw('xmas.steps') as Step[]} />
      </ScrollReveal>
      <ScrollReveal className={`${WRAP} mb-6`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(t.raw('xmas.images') as ShotImg[]).map((img, i) => (
            <PhoneShot key={img.id} src={['xmas-card', 'xmas-map-222', 'xmas-ranking', 'xmas-prizes'][i]} id={img.id} title={img.title} sub={img.sub} />
          ))}
        </div>
      </ScrollReveal>
      <ScrollReveal className={WRAP}>
        <Callout title={t('xmas.calloutTitle')}>{t('xmas.calloutBody')}</Callout>
      </ScrollReveal>
      <Gap />

      {/* 07 — SYSTEM REUSE */}
      <SectionHeader label={t('reuse.label')} heading={t('reuse.heading')} body={t('reuse.body')} />
      <ScrollReveal className={`${WRAP} mb-6`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BAColumn kind="before" tag={t('reuse.beforeTag')} body={t('reuse.beforeBody')}>
            <PhoneShot src="reuse-before" id="圖 08A · Before" title={t('reuse.beforeImg')} />
          </BAColumn>
          <BAColumn kind="after" tag={t('reuse.afterTag')} body={t('reuse.afterBody')}>
            <PhoneShot src="reuse-after" id="圖 08B · After" title={t('reuse.afterImg')} />
          </BAColumn>
        </div>
      </ScrollReveal>
      <ScrollReveal className={WRAP}>
        <div className="glass-medium rounded-2xl p-8 md:p-10 border border-accent/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative">
            <p className="font-[var(--font-mono)] text-[11px] text-accent uppercase tracking-[3px] mb-4">{t('reuse.insightLabel')}</p>
            <p className="font-[var(--font-display)] text-xl md:text-2xl font-semibold text-text-primary mb-3">{t('reuse.insightTitle')}</p>
            <p className="text-[15px] leading-[1.7] text-text-secondary max-w-3xl">{t('reuse.insightBody')}</p>
          </div>
        </div>
      </ScrollReveal>
      <Gap />

      {/* 08 — BEFORE / AFTER · campaign */}
      <SectionHeader label={t('xmasCraft.label')} heading={t('xmasCraft.heading')} />
      {xmasCases.map((c, i) => renderCase(c, i))}
      <div className="mb-[calc(var(--cs-section-gap)-64px)]" />

      {/* 09 — CAMPAIGN IMPACT */}
      <SectionHeader label={t('impact.label')} heading={t('impact.heading')} body={t('impact.body')} />
      <ScrollReveal className={`${WRAP} mb-6`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {(t.raw('impact.metrics') as Metric[]).map((m) => (
            <div key={m.label} className="glass-medium rounded-2xl p-6 text-center">
              <span className="block font-[var(--font-mono)] text-[28px] md:text-[40px] font-bold text-accent mb-2 leading-tight">
                {m.value}
              </span>
              <p className="text-[13px] leading-[1.5] text-text-muted">{m.label}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
      <ScrollReveal className={`${WRAP} mb-6`}>
        <div className="glass-medium rounded-2xl p-6 md:p-10">
          <ChartHead
            title={t('impact.chartTitle')}
            note={t('impact.chartNote')}
            ratio={t('impact.chartRatio')}
            ratioSub={t('impact.chartRatioSub')}
          />
          <div className="grid grid-cols-2 gap-6 md:gap-10">
            {(t.raw('impact.bars') as { label: string; value: string; total: string; note: string; pct: number }[]).map((b, i) => (
              <div key={b.label}>
                <span className={`block font-[var(--font-mono)] text-[20px] md:text-[28px] font-bold ${i === 1 ? 'text-accent' : 'text-text-primary'}`}>
                  {b.value}
                  <small className="ml-1 text-[11px] md:text-[13px] font-normal text-text-muted">{b.total}</small>
                </span>
                <div className="my-4 flex h-[120px] md:h-[150px] items-end border-b border-white/15">
                  <span className={`block w-full rounded-t-md ${i === 1 ? 'bg-accent' : 'bg-[#44645f]'}`} style={{ height: `${b.pct}%` }} />
                </div>
                <p className="text-[14px] font-medium text-text-primary">{b.label}</p>
                <p className="text-[12px] md:text-[13px] leading-[1.6] text-text-muted">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
      <ScrollReveal className={WRAP}>
        <DataTable
          title={t('impact.tableTitle')}
          cols={t.raw('impact.cols') as string[]}
          rows={t.raw('impact.rows') as string[][]}
          note={t('impact.tableNote')}
        />
      </ScrollReveal>
      <Gap />

      {/* 10 — GROWTH & DELIVERY */}
      <SectionHeader label={t('growth.label')} heading={t('growth.heading')} />
      <ScrollReveal className={WRAP}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(t.raw('growth.cards') as Card[]).map((c) => (
            <div key={c.title} className="glass-medium rounded-2xl p-6 md:p-8">
              <span className="block font-[var(--font-mono)] text-[32px] md:text-[40px] font-bold text-accent mb-3 leading-none">{c.value}</span>
              <h3 className="font-[var(--font-display)] text-lg font-semibold text-text-primary mb-2">{c.title}</h3>
              <p className="text-[15px] leading-[1.7] text-text-secondary">{c.body}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
      <Gap />

      {/* 11 — REFLECTION */}
      <SectionHeader label={t('reflection.label')} heading={t('reflection.heading')} />
      <ScrollReveal className={WRAP}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_72px_1.7fr]">
          <div className="flex flex-col justify-between gap-10 rounded-2xl border border-white/[0.08] p-6 md:p-8">
            <span className="font-[var(--font-mono)] text-[13px] text-text-muted">{t('reflection.then.time')}</span>
            <div>
              <p className="mb-2 text-[15px] text-text-muted">{t('reflection.then.lead')}</p>
              <p className="font-[var(--font-display)] text-xl font-semibold leading-snug text-text-secondary md:text-2xl">
                {t('reflection.then.text')}
              </p>
            </div>
          </div>
          <div className="flex h-14 items-center justify-center text-[24px] text-accent lg:h-auto" aria-hidden>
            <i className="ri-arrow-down-line lg:hidden" />
            <i className="ri-arrow-right-line hidden lg:block" />
          </div>
          <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/[0.12] to-accent/[0.02] p-6 md:p-8">
            <span className="mb-10 block font-[var(--font-mono)] text-[13px] text-accent">{t('reflection.now.time')}</span>
            <p className="mb-2 text-[15px] text-text-secondary">{t('reflection.now.lead')}</p>
            <p className="mb-8 text-balance font-[var(--font-display)] text-xl font-semibold leading-snug text-text-primary md:text-[28px]">
              {t('reflection.now.text')}
            </p>
            <ul className="grid gap-3 border-t border-accent/20 pt-6 sm:grid-cols-3 sm:gap-5">
              {(t.raw('reflection.now.proofs') as string[]).map((p) => (
                <li key={p} className="flex gap-2 text-[14px] leading-[1.6] text-text-secondary">
                  <i className="ri-check-line mt-px text-accent" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ScrollReveal>
      <ScrollReveal className={`${WRAP} py-12 md:py-16`}>
        <div className="flex items-stretch gap-5 md:gap-6">
          <div className="w-[3px] flex-shrink-0 rounded-full bg-accent/60" />
          <div>
            <p className="mb-2 text-[14px] text-text-muted">{t('reflection.lessonLead')}</p>
            <p className="font-[var(--font-display)] text-xl font-semibold leading-snug text-text-primary md:text-[26px]">
              {(t.raw('reflection.lesson') as string[]).map((line) => (
                <span key={line} className="inline-block">{line}</span>
              ))}
            </p>
          </div>
        </div>
      </ScrollReveal>
      <ScrollReveal className={WRAP}>
        <h3 className="mb-6 font-[var(--font-display)] text-xl font-semibold text-text-primary md:text-2xl">{t('reflection.nextTitle')}</h3>
        <ol className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {(t.raw('reflection.next') as string[]).map((n, i) => (
            <li key={n} className="border-t border-white/[0.15] py-6">
              <span className="mb-3 block font-[var(--font-mono)] text-[13px] text-accent">{String(i + 1).padStart(2, '0')}</span>
              <p className="text-pretty text-[15px] leading-[1.7] text-text-secondary">{n}</p>
            </li>
          ))}
        </ol>
      </ScrollReveal>
      <Gap />

      {/* Prev / Next Project Nav */}
      <ScrollReveal className={`${WRAP} mb-12`}>
        <div className="glass-medium rounded-2xl grid grid-cols-2 border border-white/[0.08]">
          <Link href={prevProject.link} className="group py-10 md:py-12 px-6 md:px-10 border-r border-white/[0.08]">
            <span className="flex items-center gap-1.5 font-[var(--font-mono)] text-[12px] text-text-muted uppercase tracking-[2px] mb-3 group-hover:text-accent transition-colors duration-300">
              <i className="ri-arrow-left-s-line text-sm" />
              {t('projectNav.prev')}
            </span>
            <p className="text-lg md:text-xl font-semibold text-text-primary group-hover:text-accent transition-colors duration-300">
              {tp(`cards.${prevProject.id}.title`)}
            </p>
          </Link>
          <Link href={nextProject.link} className="group py-10 md:py-12 px-6 md:px-10 text-right">
            <span className="flex items-center justify-end gap-1.5 font-[var(--font-mono)] text-[12px] text-text-muted uppercase tracking-[2px] mb-3 group-hover:text-accent transition-colors duration-300">
              {t('projectNav.next')}
              <i className="ri-arrow-right-s-line text-sm" />
            </span>
            <p className="text-lg md:text-xl font-semibold text-text-primary group-hover:text-accent transition-colors duration-300">
              {tp(`cards.${nextProject.id}.title`)}
            </p>
          </Link>
        </div>
      </ScrollReveal>
    </>
  );
}
