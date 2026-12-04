"use client";

import { useState } from "react";
import { ProfileSelector, type Profile } from "@/components/ui/profile-selector";

const profiles: Profile[] = [
  { id: "ravi", label: "Citizens", icon: "/images/profiles/group.png" },
  { id: "vaib", label: "Researchers & Students", icon: "/images/profiles/student.jpeg" },
  { id: "kids", label: "Journalists & Environmentalists", icon: "/images/profiles/journalist.png" },
];

export function ProfileSelectorSection() {
  const [selectedId, setSelectedId] = useState<string>();
  const selected = profiles.find((profile) => profile.id === selectedId);

  return (
    <ProfileSelector profiles={profiles} selectedId={selectedId} onProfileSelect={setSelectedId}>
      <p className="mt-5 min-h-6 text-neutral-600" role="status">
        {selected ? `Selected profile: ${selected.label}` : ""}
      </p>
    </ProfileSelector>
  );
}
