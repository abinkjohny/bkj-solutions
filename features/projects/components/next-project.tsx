import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types/projects";
import { formatArea } from "@/lib/utils/common/format";

/** The foot of the sheet: the next drawing in the set. */
export function NextProject({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block overflow-hidden border-t border-hairline-ink bg-ink"
    >
      {/* the cover slides in from the leading edge on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 transition-transform duration-[600ms] ease-(--ease-sheet) motion-safe:group-hover:scale-x-100 motion-safe:group-focus-visible:scale-x-100"
      >
        <Image
          src={project.cover.src}
          alt=""
          fill
          sizes="100vw"
          placeholder={project.cover.blurDataURL ? "blur" : undefined}
          blurDataURL={project.cover.blurDataURL}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />
      </div>

      <div className="sheet relative flex flex-col gap-8 py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <div>
          <p className="type-mono-xs text-brass-ink">Next project</p>
          <p className="type-display mt-5 text-d2 text-on-ink">{project.name}</p>
          <p className="type-mono-xs mt-4 text-on-ink-muted">
            {project.typology} · {project.city} · {project.year} ·{" "}
            {formatArea(project.areaSqm)} m²
          </p>
        </div>
        <span className="type-mono-xs flex items-center gap-3 text-on-ink">
          Open sheet
          <ArrowRight
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="transition-transform duration-(--dur-interact) ease-(--ease-sheet) group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
