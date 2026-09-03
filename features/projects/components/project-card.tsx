import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/projects";
import { DimensionLine } from "@/features/common/components/dimension-line";
import { Reveal } from "@/features/common/components/reveal";
import { cn } from "@/lib/utils/common/cn";
import { formatArea } from "@/lib/utils/common/format";

const ASPECT = {
  landscape: "aspect-3/2",
  portrait: "aspect-3/4",
  wide: "aspect-16/9",
} as const;

/**
 * The cover image scales slowly on hover and the dimension line beneath it
 * extends outward, as if the measurement were being taken as you look.
 */
export function ProjectCard({
  project,
  aspect = "landscape",
  sizes,
  className,
  priority = false,
  wipeFrom = "left",
}: {
  project: Project;
  aspect?: keyof typeof ASPECT;
  sizes: string;
  className?: string;
  priority?: boolean;
  wipeFrom?: "left" | "right";
}) {
  return (
    <article className={className}>
      <Link
        href={`/projects/${project.slug}`}
        className="group block focus-visible:outline-offset-8"
      >
        <Reveal from={wipeFrom}>
          <div className={cn("relative overflow-hidden bg-graphite", ASPECT[aspect])}>
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes={sizes}
              priority={priority}
              placeholder={project.cover.blurDataURL ? "blur" : undefined}
              blurDataURL={project.cover.blurDataURL}
              className="object-cover transition-transform duration-[600ms] ease-(--ease-sheet) motion-safe:group-hover:scale-[1.04]"
            />
          </div>
        </Reveal>

        <div className="mt-5 px-6 transition-[padding] duration-(--dur-interact) ease-(--ease-sheet) group-hover:px-0 group-focus-visible:px-0">
          <DimensionLine label={`${formatArea(project.areaSqm)} m²`} decorative />
        </div>

        <h3 className="type-display mt-5 text-d3 text-on-ink">{project.name}</h3>
        <p className="type-mono-xs mt-2 text-on-ink-muted">
          {project.typology} · {project.city} · {project.year}
        </p>
      </Link>
    </article>
  );
}
