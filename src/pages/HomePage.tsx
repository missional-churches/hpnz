import type { ComponentType } from "react";
import wireframe from "../data/wireframe.json";
import { Navbar } from "../components/sections/Navbar";
import { HeroSection } from "../components/sections/HeroSection";
import { EventsSection } from "../components/sections/EventsSection";
import { VisionSection } from "../components/sections/VisionSection";
import { LiveStreamSection } from "../components/sections/LiveStreamSection";
import { GallerySection } from "../components/sections/GallerySection";
import { PlanVisitSection } from "../components/sections/PlanVisitSection";
import { Footer } from "../components/sections/Footer";

const SECTION_MAP: Record<string, ComponentType> = {
  Navbar,
  HeroSection,
  EventsSection,
  VisionSection,
  LiveStreamSection,
  GallerySection,
  PlanVisitSection,
  Footer,
};

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {wireframe.sections.map((section) => {
        const Component = SECTION_MAP[section.component];
        return Component ? <Component key={section.id} /> : null;
      })}
    </div>
  );
}
