import type { Metadata } from "next";

import { AboutHero } from "@/components/sections/AboutHero";
import { AboutStory } from "@/components/sections/AboutStory";
import { AboutWhyChoose } from "@/components/sections/AboutWhyChoose";
import { ExpertiseList } from "@/components/sections/ExpertiseList";
import { MissionVision } from "@/components/sections/MissionVision";
import { DarkCtaBand } from "@/components/ui/DarkCtaBand";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Hi-Tech SMT Systems brings over 20 years of electronics manufacturing experience and a project coordination association with JUKI Corporation, Japan.",
  alternates: {
    canonical: "/about-us",
  },
};

export default function AboutPage() {
  return (
    <div className="flex w-full flex-col">
      <AboutHero />
      <AboutStory />
      <MissionVision />
      <ExpertiseList />
      <AboutWhyChoose />
      <DarkCtaBand
        title="Let's Build Your Next SMT Production Line"
        description={`Talk to ${site.shortName} about your product mix, capacity targets and facility plans, and we'll help you specify the right SMT, through-hole and storage solution.`}
        secondaryLabel="Contact Us"
        secondaryHref="/contact-us"
      />
    </div>
  );
}
