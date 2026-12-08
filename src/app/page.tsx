import type { Metadata } from "next";

import { CompanyIntro } from "@/components/sections/CompanyIntro";
import { ExpertiseGrid } from "@/components/sections/ExpertiseGrid";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { HomeHero } from "@/components/sections/HomeHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SolutionCategories } from "@/components/sections/SolutionCategories";
import { TailoredOfferings } from "@/components/sections/TailoredOfferings";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { DarkCtaBand } from "@/components/ui/DarkCtaBand";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} | ${site.seoTitle}`,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="flex w-full flex-col">
      <HomeHero />
      <CompanyIntro />
      <SolutionCategories />
      <ExpertiseGrid />
      <WhyChoose />
      <TailoredOfferings />
      <FeaturedProducts />
      <ProcessSteps />
      <DarkCtaBand />
    </div>
  );
}
