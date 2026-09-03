"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useFocusTrap, useScrollLock } from "@/hooks/common/use-focus-trap";
import { cn } from "@/lib/utils/common/cn";

const NAV = [
  { href: "/projects", label: "Projects" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#enquiry", label: "Enquiry" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  /* The panel remembers the route it was opened on, so navigating anywhere
     closes it as a matter of derived state rather than an effect that has to
     chase the router. */
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn !== null && openedOn === pathname;
  const setOpen = (next: boolean) => setOpenedOn(next ? pathname : null);

  useFocusTrap(panelRef, open, () => setOpen(false));
  useScrollLock(open);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="sheet flex items-center justify-between py-6">
        <Link
          href="/"
          className="type-mono text-on-ink"
          aria-label="BKJ Solutions, home"
        >
          BKJ<span className="text-brass-ink"> · </span>SOLUTIONS
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="type-mono-xs relative block py-1 text-on-ink-muted transition-colors duration-(--dur-interact) hover:text-on-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="control-radius type-mono-xs flex items-center gap-2 border border-hairline-ink px-3 py-2 text-on-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <Menu size={14} aria-hidden="true" strokeWidth={1.5} />
          Menu
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-ink md:hidden"
        >
          <div className="sheet flex items-center justify-between py-6">
            <span className="type-mono text-on-ink">
              BKJ<span className="text-brass-ink"> · </span>SOLUTIONS
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="control-radius type-mono-xs flex items-center gap-2 border border-hairline-ink px-3 py-2 text-on-ink"
            >
              <X size={14} aria-hidden="true" strokeWidth={1.5} />
              Close
            </button>
          </div>
          <nav aria-label="Primary" className="sheet mt-8">
            <ul>
              {NAV.map((item, i) => (
                <li key={item.href} className="border-t border-hairline-ink">
                  <Link
                    href={item.href}
                    className="flex items-baseline gap-5 py-6"
                    onClick={() => setOpen(false)}
                  >
                    <span className="type-mono-xs text-brass-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "type-display text-d3",
                        pathname === item.href ? "text-brass-ink" : "text-on-ink",
                      )}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
