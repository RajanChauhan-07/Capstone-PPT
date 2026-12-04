import "@fontsource-variable/inter-tight";
import Team from "@/components/ui/team-01";
import MorphOrb from "@/components/ui/ai-thinking-orb";
import { FaqDrawer } from "@/components/ui/faq-drawer";
import { IrisScroll } from "@/components/ui/iris-scroll";
import { ArcGallerySection } from "./arc-gallery-section";
import { CardDealSection } from "./card-deal-section";
import { GlassFolderSection } from "./glass-folder-section";
import { PhotoDeckSection } from "./photo-deck-section";
import { ProfileSelectorSection } from "./profile-selector-section";

const photo = {
  src: "/images/1st.webp",
  alt: "A lake bordered by evergreen forest and mountains beneath a blue sky",
};

export default function Home() {
  return (
    <main className="min-h-svh bg-white font-['Inter_Tight_Variable',sans-serif] text-[#151515]">
      <IrisScroll
        text="Every big picture starts as one small point."
        at={6}
        image={photo}
        ground="#fff"
        weight={500}
      >
        <div className="flex h-full flex-col justify-end bg-[linear-gradient(0deg,rgba(0,0,0,0.6),transparent_60%)] p-[5vw] pb-[7vh] text-white">
          <h2 className="max-w-[12ch] text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.92] font-medium tracking-[-0.045em]">
            Prakriti
          </h2>
        </div>
      </IrisScroll>
      <section className="flex min-h-[70svh] items-center px-[5vw]">
        <div className="space-y-4">
          <h2 className="text-[clamp(2rem,5vw,4rem)] leading-[1.05] font-medium tracking-[-0.04em]">
            Environmental Intelligence Platform
          </h2>
          <p className="text-lg sm:text-xl">Group ID:</p>
          <p className="text-lg sm:text-xl">
            SDG: Sustainable Cities and Communities | Climate Action
          </p>
        </div>
      </section>
      <PhotoDeckSection />
      <GlassFolderSection />
      <ProfileSelectorSection />
      <section aria-label="AI thinking orb">
        <MorphOrb />
      </section>
      <CardDealSection />
      <div className="flex min-h-svh w-full items-center justify-center">
        <FaqDrawer
          className="flex-1"
          title="Your Questions Answered."
          label=""
          lead=""
          askNote=""
        />
      </div>
      <ArcGallerySection />
      <Team />
    </main>
  );
}
