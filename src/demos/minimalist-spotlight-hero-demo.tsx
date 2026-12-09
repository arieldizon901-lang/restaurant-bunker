"use client";

import { Component, type AvatarItem } from "@/components/ui/minimalist-spotlight-hero-with-kinetic-typography";

const DEMO_AVATARS: AvatarItem[] = [
  { name: "Alex Rivera", initials: "AR" },
  { name: "Sarah Chen", initials: "SC" },
  { name: "Marcus Vance", initials: "MV" },
  { name: "Elena Rostova", initials: "ER" },
  { name: "David Kim", initials: "DK" },
];

export default function DemoOne() {
  return (
    <Component
      eyebrow="Version 3.0 is now live"
      headline="Design interfaces at the speed of thought"
      subheadline="A minimalist foundation engineered for clarity, precision, and effortless motion. Built for teams who care deeply about every pixel."
      primaryCtaLabel="Get Started"
      secondaryCtaLabel="Explore Docs"
      onPrimaryClick={() => {}}
      onSecondaryClick={() => {}}
      avatars={DEMO_AVATARS}
      trustedByText="Loved by 14,000+ product designers & engineers"
      rating={5}
    />
  );
}
