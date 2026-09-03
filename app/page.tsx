import type { Metadata } from "next";
import { Section } from "@/features/common/components/section";
import { SheetTracker } from "@/features/common/components/title-block";
import { Hero } from "@/features/home/components/hero";
import { PositionStatement } from "@/features/home/components/position-statement";
import { Services } from "@/features/home/components/services";
import { SelectedProjects } from "@/features/home/components/selected-projects";
import { Process } from "@/features/home/components/process";
import { Ratings } from "@/features/home/components/ratings";
import { Enquiry } from "@/features/home/components/enquiry";

export const metadata: Metadata = {
  title: "BKJ Solutions — interiors, renovation and turnkey fit-out",
  description:
    "A nine-person interiors studio in Wollongong working across Sydney and regional NSW. We measure the site before we quote, hand over a fixed bill of quantities and run our own site team.",
  alternates: { canonical: "/" },
};

/** Drives the title block's sheet index as the page scrolls. */
const SECTIONS = [
  { id: "hero", label: "Cover" },
  { id: "position", label: "What we do" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Selected projects" },
  { id: "process", label: "How we work" },
  { id: "ratings", label: "Client ratings" },
  { id: "enquiry", label: "Enquiry" },
];

export default function HomePage() {
  const total = SECTIONS.length;

  return (
    <>
      <SheetTracker sections={SECTIONS} />
      <Hero />

      <Section
        id="position"
        label="What we do"
        index={2}
        total={total}
        tone="plaster"
        hideLabel
      >
        <PositionStatement />
      </Section>

      <Section id="services" label="Services" index={3} total={total}>
        <Services />
      </Section>

      <Section id="projects" label="Selected projects" index={4} total={total}>
        <SelectedProjects />
      </Section>

      <Section id="process" label="How we work" index={5} total={total}>
        <Process />
      </Section>

      <Section id="ratings" label="What clients rated us on" index={6} total={total}>
        <Ratings />
      </Section>

      <Section id="enquiry" label="Enquiry" index={7} total={total}>
        <Enquiry />
      </Section>
    </>
  );
}
