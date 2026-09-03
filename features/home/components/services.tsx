"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { ImageRef } from "@/types/projects";
import {
  serviceCivil,
  serviceCommercial,
  serviceKitchens,
  serviceRenovation,
  serviceResidential,
  serviceTurnkey,
} from "@/lib/images";
import { cn } from "@/lib/utils/common/cn";
import { pad2 } from "@/lib/utils/common/format";

const SERVICES: { name: string; description: string; image: ImageRef }[] = [
  {
    name: "Residential interiors",
    description:
      "Whole-home interiors for apartments and independent houses, from the measured drawing to the day the furniture goes in.",
    image: serviceResidential,
  },
  {
    name: "Commercial and retail fit-out",
    description:
      "Shops, cafés, clinics and offices, phased so you keep trading through the work.",
    image: serviceCommercial,
  },
  {
    name: "Renovation and remodelling",
    description:
      "Older buildings opened up, made sound, and rewired and replumbed before anything decorative is ordered.",
    image: serviceRenovation,
  },
  {
    name: "Modular kitchens and joinery",
    description:
      "Kitchens, wardrobes and fitted furniture built in our Alexandria workshop, so most of the noise never reaches your site.",
    image: serviceKitchens,
  },
  {
    name: "Civil works and structural alteration",
    description:
      "Walls moved, openings formed and slabs repaired — always against a structural engineer's drawing, never against a photograph.",
    image: serviceCivil,
  },
  {
    name: "Turnkey project management",
    description:
      "One contract, one site engineer and one bill of quantities for the whole job, including the trades we do not carry in-house.",
    image: serviceTurnkey,
  },
];

export function Services() {
  const [active, setActive] = useState(0);
  const [openOnTouch, setOpenOnTouch] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return (
    <div className="sheet sheet-grid gap-y-10 pt-12 md:pt-16">
      <ul className="col-span-12 lg:col-span-7">
        {SERVICES.map((service, i) => {
          const isActive = active === i;
          const isOpen = openOnTouch === i;
          const panelId = `service-panel-${i}`;
          return (
            <li
              key={service.name}
              className="group border-t border-hairline-ink last:border-b"
              onMouseEnter={() => setActive(i)}
            >
              {/* The button carries only the row's name, so its accessible name
                  stays "01 Residential interiors" rather than swallowing the
                  whole description. The panel it controls is its sibling. */}
              <h3>
                <button
                  type="button"
                  className="w-full cursor-pointer py-7 text-left"
                  onFocus={() => setActive(i)}
                  onClick={() => {
                    setActive(i);
                    setOpenOnTouch((prev) => (prev === i ? null : i));
                  }}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="flex items-baseline gap-5 sm:gap-8">
                    <span
                      className={cn(
                        "type-mono-xs shrink-0 tabular-nums transition-colors duration-(--dur-interact)",
                        isActive ? "text-brass-ink" : "text-on-ink-muted",
                      )}
                    >
                      {pad2(i + 1)}
                    </span>
                    <span
                      className={cn(
                        "type-display text-d3 transition-colors duration-(--dur-interact)",
                        isActive ? "text-on-ink" : "text-on-ink-muted",
                      )}
                    >
                      {service.name}
                    </span>
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                className={cn(
                  "grid transition-[grid-template-rows] duration-(--dur-interact) ease-(--ease-sheet)",
                  "grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]",
                  isOpen && "grid-rows-[1fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[52ch] pb-7 pl-[calc(1.5rem+1ch)] text-on-ink-muted sm:pl-[calc(2rem+2ch)]">
                    {service.description}
                  </p>

                  {/* on touch the row shows its own photograph inline */}
                  <div className={cn("pb-8 lg:hidden", !isOpen && "hidden")}>
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      width={service.image.w}
                      height={service.image.h}
                      sizes="(max-width: 1024px) 90vw, 1px"
                      placeholder={service.image.blurDataURL ? "blur" : undefined}
                      blurDataURL={service.image.blurDataURL}
                      className="h-auto w-full"
                    />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* pinned photograph, cross-fading as the pointer moves down the list */}
      <div
        className="relative hidden lg:col-span-4 lg:col-start-9 lg:block"
        aria-hidden="true"
      >
        <div className="sticky top-24 aspect-4/5 w-full overflow-hidden bg-graphite">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.name}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: active === i ? 1 : 0 }}
              transition={{
                duration: reduced ? 0 : 0.24,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Image
                src={service.image.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 1px"
                placeholder={service.image.blurDataURL ? "blur" : undefined}
                blurDataURL={service.image.blurDataURL}
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
