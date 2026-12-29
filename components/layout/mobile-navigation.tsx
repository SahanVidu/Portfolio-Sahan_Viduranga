"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

type NavigationItem = {
  label: string;
  href: string;
};

type MobileNavigationProps = {
  navigation: readonly NavigationItem[];
};

export function MobileNavigation({ navigation }: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="focus-ring grid size-9 place-items-center rounded-lg border border-border bg-surface text-foreground"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute inset-x-4 top-[72px] rounded-xl border border-border bg-surface p-2 shadow-2xl shadow-black/10"
            aria-label="Mobile navigation"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="focus-ring block rounded-lg px-4 py-3 text-sm text-muted transition-colors hover:bg-card hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-1 flex items-center justify-between border-t border-border px-2 pt-2">
              <span className="text-sm text-muted">Theme</span>
              <ThemeToggle />
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
