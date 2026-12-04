import { PhotoDeck, type DeckPhoto } from "@/components/ui/photo-deck";

const photos: DeckPhoto[] = [
  {
    src: "/images/photo-deck/deck-beach.webp",
    alt: "Waves breaking onto a sandy beach",
    title: "From earth and water to machines",
    place: "Era I — Foundation",
    note: "Humanity shaped raw elements into tools, cities, and power that transformed how we survive and grow.",
  },
  {
    src: "/images/photo-deck/deck-smelter.webp",
    alt: "A worker beside a glowing furnace in a smelter",
    title: "Silicon minds at planetary scale",
    place: "Era II — Intelligence",
    note: "From heavy industry and weapons to neural networks, we built systems that learn and reason fast.",
  },
  {
    src: "/images/photo-deck/deck-ai-data.webp",
    alt: "Glowing data streams across a blue analytics graphic",
    title: "Solving problems we never could",
    place: "The Promise — Compute",
    note: "AI takes over repetitive tasks, scales compute, and turns complex bottlenecks into effortless workflows.",
  },
  {
    src: "/images/photo-deck/deck-science-cleanroom.webp",
    alt: "Technicians inspecting equipment in a cleanroom",
    title: "Smarter tools for a complex world",
    place: "The Good — Leverage",
    note: "From writing code to modeling science, intelligent systems help humans build and discover in minutes.",
  },
  {
    src: "/images/photo-deck/deck-data-centre.webp",
    alt: "An aerial view of a data centre and its cooling equipment",
    title: "If AI is this good, what’s the problem?",
    place: "The Catch — Blind Spots",
    note: "Data centers burn megawatts while vital public records stay trapped in scattered portals, stalling real decisions.",
  },
  {
    src: "/images/photo-deck/deck-sadness.webp",
    alt: "Sadness from Inside Out against a blue background",
    title: "Doing the government’s homework, apparently (╥﹏╥)",
    place: "Our small attempt",
    note: "Just a simple setup to make public records easy to find and read without losing your mind.",
  },
];

export function PhotoDeckSection() {
  return (
    <section className="overflow-x-clip bg-white px-[5vw] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <PhotoDeck photos={photos} />
      </div>
    </section>
  );
}
