import Link from "next/link";
import { firm } from "@/content/projects";
import { CeilingSection } from "@/components/illustrations";

const SITEMAP: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Work",
    links: [
      { href: "/projects", label: "All projects" },
      { href: "/projects?typology=Residential", label: "Residential" },
      { href: "/projects?typology=Commercial", label: "Commercial" },
      { href: "/projects?typology=Renovation", label: "Renovation" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { href: "/#services", label: "Services" },
      { href: "/#process", label: "How we work" },
      { href: "/#enquiry", label: "Send an enquiry" },
    ],
  },
];

const SOCIAL = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://www.linkedin.com", label: "LinkedIn" },
  { href: "https://in.pinterest.com", label: "Pinterest" },
];

/** The sheet's own title block, opened out to full width. */
export function SiteFooter() {
  const stamp = new Date(Date.UTC(2026, 1, 14));
  const issued = stamp.toISOString().slice(0, 10);

  return (
    <footer className="relative overflow-hidden border-t border-hairline-ink bg-ink text-on-ink">
      <CeilingSection
        className="pointer-events-none absolute -right-8 bottom-6 w-[320px] text-brass-ink opacity-[0.18]"
      />

      <div className="sheet relative py-16 md:py-20">
        <div className="grid grid-cols-12 gap-x-(--gutter) gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <p className="type-display text-d3">BKJ Solutions</p>
            <p className="type-mono-xs mt-4 max-w-[24ch] text-on-ink-muted">
              Interiors · Renovation · Turnkey fit-out — Sydney &amp; regional NSW
            </p>
            <address className="mt-8 not-italic">
              <a
                href={firm.phoneHref}
                className="type-mono-xs block text-on-ink transition-colors duration-(--dur-interact) hover:text-brass-ink"
              >
                {firm.phone}
              </a>
              <a
                href={`mailto:${firm.email}`}
                className="type-mono-xs mt-2 block text-on-ink transition-colors duration-(--dur-interact) hover:text-brass-ink"
              >
                {firm.email}
              </a>
              <p className="type-mono-xs mt-4 max-w-[26ch] text-on-ink-muted">
                {firm.address.locality}, {firm.address.region}
              </p>
            </address>
          </div>

          {SITEMAP.map((group) => (
            <nav
              key={group.heading}
              aria-label={group.heading}
              className="col-span-6 md:col-span-2"
            >
              <h2 className="type-mono-xs text-brass-ink">{group.heading}</h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="type-mono-xs text-on-ink-muted transition-colors duration-(--dur-interact) hover:text-on-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-12 md:col-span-3">
            <h2 className="type-mono-xs text-brass-ink">Elsewhere</h2>
            <ul className="mt-5 space-y-3">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="type-mono-xs text-on-ink-muted transition-colors duration-(--dur-interact) hover:text-on-ink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* the stamp along the bottom of the sheet */}
        <dl className="mt-16 grid grid-cols-2 gap-px border-t border-hairline-ink pt-6 md:grid-cols-4">
          <div>
            <dt className="type-mono-xs text-on-ink-muted">ABN</dt>
            <dd className="type-mono-xs mt-1 text-on-ink">{firm.abn}</dd>
          </div>
          <div>
            <dt className="type-mono-xs text-on-ink-muted">Office hours</dt>
            <dd className="type-mono-xs mt-1 text-on-ink">{firm.hours}</dd>
          </div>
          <div>
            <dt className="type-mono-xs text-on-ink-muted">Sheet issued</dt>
            <dd className="type-mono-xs mt-1 tabular-nums text-on-ink">
              <time dateTime={issued}>{issued}</time> · REV C
            </dd>
          </div>
          <div>
            <dt className="type-mono-xs text-on-ink-muted">Drawn by</dt>
            <dd className="type-mono-xs mt-1 text-on-ink">
              BKJ in-house · ©{" "}
              {firm.founded === 2026 ? 2026 : `${firm.founded}–2026`}
            </dd>
          </div>
        </dl>
      </div>
    </footer>
  );
}
