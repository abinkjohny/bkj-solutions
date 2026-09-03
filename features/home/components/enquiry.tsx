import { firm } from "@/content/projects";
import { ChairElevation } from "@/components/illustrations";
import { EnquiryForm } from "./enquiry-form";

export function Enquiry() {
  return (
    <div className="relative overflow-hidden pt-12 pb-(--section-y) md:pt-16">
      <ChairElevation className="pointer-events-none absolute right-[4%] bottom-[12%] hidden w-[220px] text-brass-ink opacity-[0.14] lg:block" />

      <div className="sheet sheet-grid relative gap-y-14">
        <div className="col-span-12 md:col-span-4">
          <p className="type-display text-d3 text-on-ink">
            Tell us the rooms and the date you need them by. We will come and
            measure before we quote anything.
          </p>

          <dl className="mt-12 space-y-6">
            <div className="border-t border-hairline-ink pt-4">
              <dt className="type-mono-xs text-on-ink-muted">Phone</dt>
              <dd className="mt-1">
                <a
                  href={firm.phoneHref}
                  className="type-mono text-on-ink transition-colors duration-(--dur-interact) hover:text-brass-ink"
                >
                  {firm.phone}
                </a>
              </dd>
            </div>
            <div className="border-t border-hairline-ink pt-4">
              <dt className="type-mono-xs text-on-ink-muted">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${firm.email}`}
                  className="type-mono text-on-ink transition-colors duration-(--dur-interact) hover:text-brass-ink"
                >
                  {firm.email}
                </a>
              </dd>
            </div>
            <div className="border-t border-hairline-ink pt-4">
              <dt className="type-mono-xs text-on-ink-muted">Office</dt>
              <dd className="type-mono-xs mt-1 max-w-[26ch] text-on-ink">
                {firm.address.locality}, {firm.address.region}
              </dd>
            </div>
            <div className="border-t border-hairline-ink pt-4">
              <dt className="type-mono-xs text-on-ink-muted">Working hours</dt>
              <dd className="type-mono-xs mt-1 text-on-ink">{firm.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
