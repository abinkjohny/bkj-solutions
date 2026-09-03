import { LinkUnderline } from "@/features/common/components/link-underline";
import { DimensionLine } from "@/features/common/components/dimension-line";
import { FloorPlanFragment } from "@/components/illustrations";

export const metadata = { title: "Sheet not found" };

export default function NotFound() {
  return (
    <div className="sheet flex min-h-[70svh] flex-col justify-center py-40">
      <FloorPlanFragment className="w-[300px] text-brass-ink opacity-[0.22]" />
      <p className="type-mono-xs mt-12 text-brass-ink">404 · sheet not issued</p>
      <h1 className="type-display mt-6 max-w-[18ch] text-d2 text-on-ink">
        There is no drawing at this reference.
      </h1>
      <div className="mt-10 max-w-md">
        <DimensionLine label="Go back" decorative />
      </div>
      <div className="mt-10">
        <LinkUnderline href="/projects">See the projects</LinkUnderline>
      </div>
    </div>
  );
}
