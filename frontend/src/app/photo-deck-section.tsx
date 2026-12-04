import { PhotoDeck, type DeckPhoto } from "@/components/ui/photo-deck";

const photos: DeckPhoto[] = [
  {
    src: "/images/photo-deck/deck-kyoto.webp",
    alt: "A lantern-lit lane in Kyoto after rain",
    title: "From earth and water to machines",
    place: "Era I — Foundation",
    note: "Humanity shaped raw elements into tools, cities, and power that transformed how we survive and grow.",
  },
  {
    src: "/images/photo-deck/deck-lisbon.webp",
    alt: "A yellow tram on a cobbled street in Lisbon",
    title: "Silicon minds at planetary scale",
    place: "Era II — Intelligence",
    note: "From heavy industry and weapons to neural networks, we built systems that learn and reason fast.",
  },
  {
    src: "/images/photo-deck/deck-lofoten.webp",
    alt: "Red cabins beneath dark mountains in Lofoten",
    title: "Solving problems we never could",
    place: "The Promise — Compute",
    note: "AI takes over repetitive tasks, scales compute, and turns complex bottlenecks into effortless workflows.",
  },
  {
    src: "/images/photo-deck/deck-cappadocia.webp",
    alt: "Hot-air balloons over Cappadocia at sunrise",
    title: "Smarter tools for a complex world",
    place: "The Good — Leverage",
    note: "From writing code to modeling science, intelligent systems help humans build and discover in minutes.",
  },
  {
    src: "/images/photo-deck/deck-atlas.webp",
    alt: "A village on a hillside in the High Atlas",
    title: "If AI is this good, what’s the problem?",
    place: "The Catch — Blind Spots",
    note: "Data centers burn megawatts while vital public records stay trapped in scattered portals, stalling real decisions.",
  },
  {
    src: "/images/photo-deck/deck-patagonia.webp",
    alt: "Granite peaks above milky water in Patagonia",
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
