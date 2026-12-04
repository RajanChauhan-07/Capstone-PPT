import "@fontsource-variable/host-grotesk";

import type { ReactNode } from "react";

import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";

const settings = {
  curve: 1,
  split: 1,
  parallax: 1
};

/** A gentle entrance: rises and fades in, a beat after `delay` seconds. */
function Rise({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={className} style={{ animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both` }}>
      <style>{`@keyframes rh-rise { from { opacity: 0; transform: translateY(28px); } } @media (prefers-reduced-motion: reduce) { @keyframes rh-rise { from { opacity: 0; } } }`}</style>
      {children}
    </div>
  );
}

const WORK = [
  { name: "RAGFlow Engine", line: "Where we dump the messy PDFs so our AI actually knows what it’s talking about.", photo: "ragflow-engine" },
  { name: "Document Chunking", line: "RAGFlow splits the Mumbai district report into text and table chunks for retrieval.", photo: "document-chunking" },
  { name: "Checking Extracted Text", line: "Compare the original topography page with the extracted text to check reading order.", photo: "extracted-text" },
  { name: "Hybrid Retrieval Test", line: "Test how keyword and vector search rank passages for a question about Mumbai’s area.", photo: "hybrid-retrieval" },
  { name: "Cited Analytical Answer", line: "The answer cites the report and flags a 0.08 km² difference between the calculated and reported areas.", photo: "cited-answer" },
  { name: "RAGFlow Architecture", line: "See how the web interface connects to the services for ingestion, search, and storage.", photo: "ragflow-architecture" },
  { name: "Analytical Test Results", line: "The cited answer passed all five numerical checks and took 3.4 seconds.", photo: "analytical-results" },
  { name: "Naive vs. Agentic RAG", line: "In this comparison, agentic RAG cut response time by 41.3% and token use by 35.7%, with both scoring 4/4.", photo: "rag-comparison" },
  { name: "Mumbai Ward Map", line: "The map groups Mumbai’s 24 wards into three regions and shows when verified population records are unavailable.", photo: "mumbai-ward-map" },
  { name: "Island City Ward Detail", line: "Zoom into nine wards to see their names, boundaries, and postal codes.", photo: "island-city-wards" },
];

const ITEMS: ArcItem[] = WORK.map((w) => ({ image: `/images/arc-gallery/${w.photo}.webp`, title: w.name, caption: w.line, href: "#selected-work" }));

function DemoContent(props: Partial<typeof settings> = {}) {
  const v = { ...settings, ...props };

  return (
    <div id="selected-work" className="h-svh overflow-hidden bg-[#111111] text-[#f2f2f2]" style={{ fontFamily: "'Host Grotesk Variable', sans-serif" }}>
      <ArcGallery
        items={ITEMS}
        curve={Number(v.curve)}
        split={Number(v.split)}
        parallax={Number(v.parallax)}
        accent="#f2f2f2"
        ink="rgba(242,242,242,0.66)"
        titleWeight={400}
        captionWeight={300}
        cursor={<span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f2f2] text-[12px] font-semibold text-[#111111] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]">View</span>}
      >
        <div className="absolute inset-x-0 top-0 mx-auto max-w-[1448px] px-5 pt-[9svh] md:px-8">
          <Rise>
            <h2 className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.09] font-medium tracking-[-0.025em]">
              Screenshots <span className="text-[#8e8e93]">| Tests Results and Validations.</span>
            </h2>
          </Rise>
        </div>
      </ArcGallery>
    </div>
  );
}

/** The demo in its own colours, filling the frame. */
export function ArcGallerySection(props: Partial<typeof settings> = {}) {
  return (
    <div className="min-h-svh w-full" style={{ background: "#111111" }}>
      <DemoContent {...props} />
    </div>
  );
}
