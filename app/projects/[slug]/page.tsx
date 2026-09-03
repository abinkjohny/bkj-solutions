import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { firm, getProject, nextProject, projects } from "@/content/projects";
import { SheetTracker } from "@/features/common/components/title-block";
import { DimensionLine } from "@/features/common/components/dimension-line";
import { MaskedLines } from "@/features/common/components/reveal";
import { Gallery } from "@/features/projects/components/gallery";
import { BeforeAfter } from "@/features/projects/components/before-after";
import { RatingBlock } from "@/features/projects/components/rating-block";
import { ScheduleTable } from "@/features/projects/components/schedule-table";
import { NextProject } from "@/features/projects/components/next-project";
import { formatArea } from "@/lib/utils/common/format";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.name} — ${project.typology.toLowerCase()} in ${project.city}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.name}, ${project.city}`,
      description: project.summary,
      images: [
        {
          url: project.cover.src,
          width: project.cover.w,
          height: project.cover.h,
          alt: project.cover.alt,
        },
      ],
    },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = nextProject(project.slug);

  const sections = [
    { id: "cover", label: "Cover" },
    { id: "schedule", label: "Schedule" },
    { id: "gallery", label: "Gallery" },
    ...(project.beforeAfter
      ? [{ id: "before-after", label: "Before / after" }]
      : []),
    { id: "rating", label: "Client rating" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    about: `${project.typology} interiors in ${project.city}`,
    dateCreated: String(project.year),
    creator: { "@type": "LocalBusiness", name: firm.name, url: firm.siteUrl },
    locationCreated: { "@type": "Place", name: project.city },
    description: project.summary,
    image: project.cover.src,
    ...(project.rating.quote
      ? {
          review: {
            "@type": "Review",
            reviewRating: {
              "@type": "Rating",
              ratingValue: project.rating.overall,
              bestRating: 5,
            },
            author: { "@type": "Person", name: project.rating.client },
            reviewBody: project.rating.quote,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SheetTracker
        sections={sections}
        title={project.code}
        revision={`REV C · ${project.year}`}
      />

      {/* Cover */}
      <section
        id="cover"
        aria-labelledby="project-heading"
        className="relative flex h-[78svh] min-h-[480px] flex-col justify-end overflow-hidden bg-ink"
      >
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          priority
          sizes="100vw"
          placeholder={project.cover.blurDataURL ? "blur" : undefined}
          blurDataURL={project.cover.blurDataURL}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/55" />
        {/* legibility scrim: the flat 55% ink keeps the photograph readable as a
            room, this carries the type where the image goes bright */}
        <div
          className="absolute inset-x-0 bottom-0 h-2/3"
          style={{
            background:
              "linear-gradient(to top, var(--ink) 0%, rgb(from var(--ink) r g b / 0.72) 30%, transparent 100%)",
          }}
        />
        {/* and again at the top, where the kicker and nav sit */}
        <div
          className="absolute inset-x-0 top-0 h-2/5"
          style={{
            background:
              "linear-gradient(to bottom, rgb(from var(--ink) r g b / 0.55) 0%, transparent 100%)",
          }}
        />

        <div className="sheet relative pb-14 md:pb-20">
          <p className="type-mono-xs text-on-ink">{project.code}</p>
          <MaskedLines
            as="h1"
            id="project-heading"
            className="type-display mt-6 max-w-[18ch] text-d1 text-on-ink"
            lines={[project.name]}
          />
          <p className="type-mono-xs mt-6 text-on-ink">
            {project.typology} · {project.city} · {project.year} ·{" "}
            {formatArea(project.areaSqm)} m²
          </p>
        </div>
      </section>

      {/* Schedule */}
      <section
        id="schedule"
        aria-labelledby="schedule-heading"
        className="bg-ink"
      >
        <div className="sheet sheet-grid gap-y-14 py-(--section-y)">
          <div className="col-span-12 md:col-span-5">
            <h2 id="schedule-heading" className="type-mono-xs text-on-ink-muted">
              Schedule
            </h2>
            <div className="mt-8">
              <ScheduleTable project={project} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <p className="type-display text-d3 text-on-ink">{project.summary}</p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" aria-labelledby="gallery-heading" className="bg-ink">
        <div className="sheet">
          <div className="flex items-center gap-5 sm:gap-8">
            <h2 id="gallery-heading" className="type-mono-xs shrink-0 text-on-ink-muted">
              Gallery
            </h2>
            <DimensionLine
              className="min-w-0 flex-1"
              label={`${project.gallery.length} sheets`}
              decorative
            />
          </div>
          <div className="pt-16 pb-(--section-y)">
            <Gallery images={project.gallery} />
          </div>
        </div>
      </section>

      {/* Before / after */}
      {project.beforeAfter ? (
        <section
          id="before-after"
          aria-labelledby="before-after-heading"
          className="bg-ink"
        >
          <div className="sheet">
            <div className="flex items-center gap-5 sm:gap-8">
              <h2
                id="before-after-heading"
                className="type-mono-xs shrink-0 text-on-ink-muted"
              >
                Before / after
              </h2>
              <DimensionLine className="min-w-0 flex-1" label="Same room" decorative />
            </div>
            <div className="sheet-grid pt-16 pb-(--section-y)">
              <div className="col-span-12 lg:col-span-9">
                <BeforeAfter
                  before={project.beforeAfter.before}
                  after={project.beforeAfter.after}
                />
              </div>
              <p className="type-mono-xs col-span-12 mt-6 max-w-[30ch] self-end text-on-ink-muted lg:col-span-2 lg:col-start-11 lg:mt-0">
                Drag the handle, or focus it and use the arrow keys.
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {/* Client rating */}
      <section id="rating" aria-labelledby="rating-heading" className="bg-ink">
        <div className="sheet">
          <div className="flex items-center gap-5 sm:gap-8">
            <h2 id="rating-heading" className="type-mono-xs shrink-0 text-on-ink-muted">
              Client rating
            </h2>
            <DimensionLine className="min-w-0 flex-1" label="Verbatim" decorative />
          </div>
        </div>
        <RatingBlock project={project} />
      </section>

      <NextProject project={next} />
    </>
  );
}
