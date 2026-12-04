import GlassFolder from "@/components/ui/glass-folder-cards"

/**
 * Three folders on a dotted desk: milk glass over a long-exposure print with a
 * key that adds files, a plain archive with a menu, and smoked glass over red
 * ink. Hover one to lean its glass toward you, click it to open it.
 */
export function GlassFolderSection() {
  return (
    <section
      aria-label="Glass folders"
      className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-x-clip bg-white px-4 py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-neutral-900 opacity-[0.13]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.1px, transparent 1.4px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative grid max-w-[1180px] grid-cols-1 items-end justify-items-center gap-x-14 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        <GlassFolder
          width={280}
          label="Utilities & Energy"
          art="aurora"
          seed={3}
          appearDelay={0}
          files={[
            { name: "Grid_Map.png", meta: "PNG", art: "ember" },
            { name: "Water_Logs", art: "dusk" },
            { name: "Power_Grid.pdf", meta: "PDF" },
          ]}
        />
        <GlassFolder
          width={280}
          label="Environment & Climate"
          art="none"
          action="more"
          labelPlacement="top-left"
          appearDelay={140}
          files={[
            { name: "AQI_Heatmap", art: "dusk" },
            { name: "Emissions_Log" },
            { name: "Green_Cover", art: "ember" },
            { name: "Climate_Data.pdf", meta: "PDF" },
          ]}
        />
        <GlassFolder
          width={280}
          label="Corporate & Policy"
          tone="dark"
          art="ember"
          seed={11}
          action="none"
          labelPlacement="top-right"
          appearDelay={280}
          files={[
            { name: "Site_Maps", art: "verdant" },
            { name: "ESG_Notes.txt", meta: "TXT" },
            { name: "Civic_Policy.pdf", meta: "PDF", art: "aurora" },
          ]}
        />
      </div>
      <p className="relative mt-14 font-mono text-[11px] tracking-[0.18em] text-neutral-600 uppercase">
        Hover to lean · Click to open · + to add
      </p>
    </section>
  )
}
