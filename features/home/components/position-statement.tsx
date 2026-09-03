import { firm } from "@/content/projects";
import { HatchTile } from "@/components/illustrations";
import { Reveal } from "@/features/common/components/reveal";

/**
 * What the firm does and who for, said once and plainly. No heading above it —
 * the sheet index on the divider is enough.
 */
export function PositionStatement() {
  return (
    <div className="relative overflow-hidden pt-12 pb-(--section-y) md:pt-16">
      <HatchTile className="pointer-events-none absolute -top-16 -right-24 h-[420px] w-[420px] text-eucalyptus" />

      <div className="sheet sheet-grid relative gap-y-12">
        <Reveal className="col-span-12 md:col-span-9 lg:col-start-3 lg:col-end-9">
          <p className="type-display text-d3 text-on-plaster">
            BKJ Solutions is an interiors studio in Wollongong that designs and
            builds interiors for homeowners and for businesses that have to keep
            trading while the work happens. We measure the site before we quote,
            we hand over a fixed bill of quantities, and we run our own site
            team rather than sub-letting the work to whoever is free that month.
          </p>
        </Reveal>

        <dl className="col-span-12 self-end sm:col-span-8 md:col-span-3 lg:col-start-10 lg:col-end-13">
          <div className="border-t border-hairline-plaster pt-4">
            <dt className="type-mono-xs text-on-plaster-muted">
              Projects handed over
            </dt>
            <dd className="type-display mt-2 text-d3 tabular-nums text-on-plaster">
              {firm.handedOver}
            </dd>
          </div>
          {/* A young firm has no tenure to quote, so the second figure is the
              thing that actually separates it from a builder who sub-lets. */}
          <div className="mt-8 border-t border-hairline-plaster pt-4">
            <dt className="type-mono-xs text-on-plaster-muted">Site team</dt>
            <dd className="type-display mt-2 text-d3 text-on-plaster">
              In-house
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
