"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import "./faq-drawer.css";

export type FaqDrawerOptions = {
  /** Small caps line above the title. */
  label?: string;
  title?: string;
  lead?: string;
  /** The text on the drawer's label holder. */
  drawer?: string;
  /** How many cards, 3 to 7. */
  count?: number;
  /** Which card starts open: "1" to "7", or "none". */
  open?: "none" | "1" | "2" | "3" | "4" | "5" | "6" | "7";
  /** Opening one card closes the others. */
  single?: boolean;
  askNote?: string;
  askLabel?: string;
  /** http(s), mailto, tel or a path. Anything else falls back to the default. */
  askHref?: string;
  /** "auto" follows the page: prefers-color-scheme, a .dark ancestor, or a [data-finish] ancestor. */
  finish?: "auto" | "aluminium" | "graphite";
};

/** Dark when a .dark / [data-theme=dark] ancestor says so, light when .light says so, else the system's setting. */
const isDark = (host: Element, mq: MediaQueryList | null): boolean => {
  if (host.closest(".dark, [data-theme='dark']")) return true;
  if (host.closest(".light, [data-theme='light']")) return false;
  return !!mq?.matches;
};


/**
 * FAQ Index - TACTILE UI block, cut 4 (00.4).
 *
 * Questions about an agent-infrastructure product ("Lode") as a card-index
 * drawer: a slim recessed tray of warm-white index cards standing one behind
 * another, each question typed along a card's top edge with its subject on a
 * staggered tab. Open one and it is lifted out of the drawer and opens to
 * show the answer typed on the card's ruled face. The drawer's front plate
 * carries a label holder and a cup pull; after it, the "Ask us" key.
 *
 * Mechanism: native <details>/<summary> - one card is one disclosure, and
 * the cards share a `name` so only one opens at a time (optional). The card
 * lifts with a transform and a deeper shadow; its face opens by the
 * platform's own details-content transition (interpolate-size), so nothing
 * is measured and nothing runs at rest. Cards further back sit a shade darker
 * and a hair narrower, as they would a finger's depth into the drawer.
 *
 * Paper is paper in either finish; the drawer is aluminium or graphite. The
 * typing is Geist Mono (the card's own type, like a display's glyphs);
 * everything else is Instrument Sans.
 *
 * Accessibility: a section named by its h2; each question a summary (a
 * disclosure button with its expanded state), the answer its content;
 * keyboard: Tab to a card, Enter or Space to open or close. Reduced motion:
 * the card opens at once, lifted, with nothing in flight.
 */

const CARDS = [
  {
    tab: "Requirements",
    q: "What is the primary objective of this system?",
    a: ["To build a research-focused Retrieval-Augmented Generation (RAG) system that allows users to explore hundreds of curated documents, ask complex questions, compare findings, and receive answers supported by verifiable source citations."],
  },
  {
    tab: "Architecture",
    q: "What are the core components of the RAG system?",
    a: ["The system consists of nine core components: document ingestion, parsing, data preprocessing, chunking, embedding, storage and indexing, hybrid retrieval, reranking, and answer generation with citations."],
  },
  {
    tab: "Methodology",
    q: "How are research documents processed and prepared?",
    a: ["Documents are parsed to extract text, tables, images, and structural information. The extracted content is cleaned, normalized, divided into meaningful chunks, and converted into vector embeddings while preserving source metadata and page references."],
  },
  {
    tab: "Technology",
    q: "What technologies power the system?",
    a: ["The system uses RAGFlow for orchestration, DeepDOC for document parsing, Google Gemini for embeddings and language generation, Elasticsearch for retrieval, Cohere for reranking, MySQL for metadata, and Silo for object storage. Additional parsing engines, including Docling, are currently being evaluated."],
  },
  {
    tab: "Design Decisions",
    q: "Why do we use hybrid retrieval and reranking?",
    a: ["Hybrid retrieval combines keyword-based and semantic vector search to understand both exact terms and contextual meaning. Reranking helps prioritize the most relevant evidence before generating an answer."],
  },
  {
    tab: "Reliability",
    q: "How do we address accuracy and reliability?",
    a: ["The system is designed to generate answers using retrieved source material rather than relying solely on the language model's existing knowledge. Citations, page references, and evidence validation help reduce hallucinations. However, extraction and retrieval accuracy are still being tested and improved."],
  },
  {
    tab: "Development Status",
    q: "Is the project complete yet?",
    a: [
      "Not quite. The scope and diversity of this project turned out to be much larger than we initially anticipated. Limited access to reliable data, technical expertise, and the complexities of building a dependable research system have been some of our biggest challenges.",
      "We acknowledge our shortcomings and apologise for the incomplete experience. There is still a lot to learn, build, test, and improve.",
      "The project remains under active development, and we would rather take our time building something meaningful and reliable than rush into delivering something that isn't ready.",
      "After all, good things take time.",
    ],
  },
];

const FINISHES: readonly string[] = Object.freeze(['auto', 'aluminium', 'graphite']);
const OPEN_AT = Object.freeze(['none', '1', '2', '3', '4', '5', '6', '7']);

const DEFAULTS: Required<FaqDrawerOptions> = Object.freeze({
  label: 'Questions',
  title: 'Asked before you sign.',
  lead: 'The questions every platform team asks in its first week, filed where you can find them. Pull a card to read it.',
  drawer: 'Lode · Q–Z',
  count: 7,
  open: '1',
  single: true,
  askNote: 'Not in the drawer? A person answers, usually within the hour.',
  askLabel: 'Ask us',
  askHref: 'mailto:hello@lode.example',
  finish: 'auto',
});

/** Tabs sit at three stations along the top edge, as a filing clerk staggers them. */
const TAB_STATIONS = Object.freeze([0.04, 0.37, 0.7]);
const tabStation = (i: number) => TAB_STATIONS[i % TAB_STATIONS.length];

/** How far into the drawer a card stands: 0 at the front, 1 at the back. */
const depthOf = (i: number, n: number) => (n <= 1 ? 0 : (n - 1 - i) / (n - 1));

/** The index printed on a card: Q.01, Q.02… */
const cardNumber = (i: number) => `Q.${String(i + 1).padStart(2, '0')}`;

/** A link the Ask key may carry: a page, a path, mail or a phone - never a script. */
const safeHref = (h: unknown, fallback = DEFAULTS.askHref) => {
  const s = String(h ?? '').trim();
  return /^(https?:\/\/|mailto:|tel:|\/|#|\.\/|\.\.\/)/i.test(s) ? s : fallback;
};

function normalise(opts: FaqDrawerOptions = {}, prev: Required<FaqDrawerOptions> = DEFAULTS): Required<FaqDrawerOptions> {
  const o = { ...prev, ...opts };
  for (const k of ['label', 'title', 'lead', 'drawer', 'askNote', 'askLabel'] as const) o[k] = String(o[k] ?? '');
  o.askHref = safeHref(o.askHref);
  o.count = Math.min(CARDS.length, Math.max(3, Math.round(Number(o.count)) || DEFAULTS.count));
  o.open = OPEN_AT.includes(o.open) ? o.open : DEFAULTS.open;
  if (o.open !== 'none' && Number(o.open) > o.count) o.open = 'none';
  o.single = o.single !== false && String(o.single) !== 'false';
  if (!FINISHES.includes(o.finish)) o.finish = 'auto';
  return o;
}

function resolveFinish(own: string, around: string | undefined, prefersDark: boolean, tone: string | undefined) {
  if (own === 'aluminium' || own === 'graphite') return own;
  if (around === 'aluminium' || around === 'graphite') return around;
  // Any other finish around it (another family's: porcelain, black) by its tone.
  if (tone === 'light' || tone === 'dark') return tone === 'dark' ? 'graphite' : 'aluminium';
  return prefersDark ? 'graphite' : 'aluminium';
}

const esc = (s: unknown) => String(s).replace(/[&<>"']/g, (c) => (({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }) as Record<string, string>)[c] as string);

let seq = 0;

/**
 * @param {HTMLElement} host
 * @param {object} opts see DEFAULTS
 * @returns {{ root: HTMLElement, update(opts: object): void, destroy(): void, open(i: number): void }}
 */
function mount(host: HTMLElement, opts: FaqDrawerOptions = {}) {
  let o = normalise(opts);
  const uid = `fq${(seq += 1)}`;
  const root = document.createElement('section');
  root.className = 'fq';
  root.dataset.block = 'faq-drawer';
  root.setAttribute('aria-labelledby', `${uid}-title`);
  host.append(root);

  const render = () => {
    const n = o.count;
    const cards = CARDS.slice(0, n).map((c, i) => `<details class="fq-card"${o.single ? ` name="${uid}"` : ''}${o.open === String(i + 1) ? ' open' : ''} style="--k: ${i}; --depth: ${depthOf(i, n).toFixed(3)}; --tab-at: ${tabStation(i)}">
      <summary class="fq-edge">
        <span class="fq-tab" aria-hidden="true">${esc(c.tab)}</span>
        <span class="fq-no" aria-hidden="true">${cardNumber(i)}</span>
        <span class="fq-q">${esc(c.q)}</span>
        <span class="fq-mark" aria-hidden="true"></span>
      </summary>
      <div class="fq-face">${c.a.map((paragraph) => `<p class="fq-a">${esc(paragraph)}</p>`).join('')}<p class="fq-filed" aria-hidden="true">Filed under ${esc(c.tab)} · ${cardNumber(i)}</p></div>
    </details>`).join('');
    root.innerHTML = `<div class="fq-wrap">
  <header class="fq-head">
    <p class="fq-label"></p>
    <h2 class="fq-title" id="${uid}-title"></h2>
    <p class="fq-lead"></p>
  </header>
  <div class="fq-cabinet">
    <div class="fq-drawer">
      <div class="fq-tray">${cards}</div>
      <div class="fq-front" aria-hidden="true">
        <span class="fq-holder"><span class="fq-holder-card"></span></span>
        <span class="fq-pull"></span>
      </div>
    </div>
    <div class="fq-ask">
      <p class="fq-note"></p>
      <a class="fq-key" href="${esc(o.askHref)}"></a>
    </div>
  </div>
</div>`;
    root.querySelector('.fq-label')!.textContent = o.label;
    root.querySelector('.fq-title')!.textContent = o.title;
    root.querySelector('.fq-lead')!.textContent = o.lead;
    root.querySelector('.fq-holder-card')!.textContent = o.drawer;
    root.querySelector('.fq-note')!.textContent = o.askNote;
    root.querySelector('.fq-key')!.textContent = o.askLabel;
  };

  const dark = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
  const applyFinish = () => {
    const f = resolveFinish(o.finish, (host.closest('[data-finish]') as HTMLElement | null)?.dataset.finish, isDark(host, dark), (host.closest('[data-tone="light"], [data-tone="dark"]') as HTMLElement | null)?.dataset.tone);
    if (root.dataset.finish !== f) root.dataset.finish = f;
  };
  const finishObs = new MutationObserver(applyFinish);
  finishObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-finish', 'class', 'data-theme'], subtree: true });
  dark?.addEventListener('change', applyFinish);

  render();
  applyFinish();

  return {
    root,
    /** Open card i (0-based), as a click would. */
    open(i: number) {
      const d = root.querySelectorAll('.fq-card')[i] as HTMLDetailsElement | undefined;
      if (d) d.open = true;
    },
    update(next = {}) {
      o = normalise(next, o);
      render();
      applyFinish();
    },
    destroy() {
      finishObs.disconnect();
      dark?.removeEventListener('change', applyFinish);
      root.remove();
    },
  };
}

export type FaqDrawerProps = FaqDrawerOptions & { className?: string; style?: CSSProperties };

/** An FAQ as a card-index drawer: each question typed along a card edge on a staggered tab, pull one to read it. */
export function FaqDrawer({ className, style, ...options }: FaqDrawerProps) {
  const host = useRef<HTMLDivElement>(null);
  const key = JSON.stringify(options);

  useEffect(() => {
    if (!host.current) return;
    const block = mount(host.current, JSON.parse(key) as FaqDrawerOptions);
    return () => block.destroy();
  }, [key]);

  return (
    <>
      <div ref={host} className={className} style={{ width: "100%", ...style }} />
    </>
  );
}

export default FaqDrawer;
