import Link from "next/link";
import { cn } from "@/lib/utils/common/cn";

/**
 * The site's only call to action: a text link whose brass underline wipes in
 * from the leading edge. No filled buttons anywhere outside the enquiry form.
 */
export function LinkUnderline({
  href,
  children,
  className,
  tone = "ink",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "ink" | "plaster";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-block pb-2 text-d4 font-display",
        tone === "plaster" ? "text-on-plaster" : "text-on-ink",
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 block h-px bg-brass/30"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 block h-px origin-left scale-x-0 bg-brass transition-transform duration-(--dur-interact) ease-(--ease-sheet) group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
    </Link>
  );
}
