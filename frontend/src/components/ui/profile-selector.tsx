"use client";

import { useId, type ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface Profile {
  id: string;
  label: string;
  icon: string | ReactNode;
}

interface ProfileSelectorProps {
  title?: string;
  profiles: Profile[];
  selectedId?: string;
  onProfileSelect: (id: string) => void;
  className?: string;
  children?: ReactNode;
}

export function ProfileSelector({
  title = "Who's watching?",
  profiles,
  selectedId,
  onProfileSelect,
  className,
  children,
}: ProfileSelectorProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={cn("flex min-h-svh flex-col items-center justify-center bg-white px-4 py-20", className)}
    >
      <h2 id={titleId} className="mb-14 text-center text-3xl font-medium tracking-tight md:mb-20 md:text-5xl">
        {title}
      </h2>
      <div className="flex w-full flex-wrap justify-between gap-3 md:justify-around">
        {profiles.map((profile) => {
          const selected = profile.id === selectedId;
          return (
            <button
              key={profile.id}
              type="button"
              onClick={() => onProfileSelect(profile.id)}
              aria-label={`Select profile: ${profile.label}`}
              aria-pressed={selected}
              className="group flex w-[clamp(5rem,27vw,10.5rem)] flex-col items-center gap-3 rounded-xl pb-2 outline-none focus-visible:ring-2 focus-visible:ring-neutral-800 focus-visible:ring-offset-4"
            >
              <span className={cn(
                "relative grid aspect-square w-full place-items-center overflow-hidden rounded-full bg-neutral-100 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1",
                selected && "ring-2 ring-neutral-800 ring-offset-4",
              )}>
                {typeof profile.icon === "string" ? (
                  <Image src={profile.icon} alt="" fill sizes="(min-width: 623px) 168px, 27vw" className="object-cover" />
                ) : profile.icon}
              </span>
              <span className="w-full break-words px-1 text-lg text-neutral-600 group-hover:text-neutral-950">
                {profile.label}
              </span>
            </button>
          );
        })}
      </div>
      {children}
    </section>
  );
}
