"use client";

import { Github, Linkedin, Mail, Moon, Phone, QrCode, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type NavItem = {
  label: string;
  href: string;
};

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function NavThemeToggle(): ReactNode {
  const mounted = useIsMounted();
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const next = isDark ? "light" : "dark";

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const supportsViewTransitions =
      typeof document !== "undefined" &&
      typeof document.startViewTransition === "function";

    if (!supportsViewTransitions || prefersReducedMotion) {
      setTheme(next);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    const root = document.documentElement;
    root.style.setProperty("--theme-cx", `${cx}px`);
    root.style.setProperty("--theme-cy", `${cy}px`);
    root.style.setProperty("--theme-r", `${radius}px`);
    root.dataset.themeAnim = "1";

    const transition = document.startViewTransition(() => {
      setTheme(next);
    });

    transition.finished.finally(() => {
      delete root.dataset.themeAnim;
    });
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Toggle theme"
      }
      title={mounted ? (isDark ? "Light theme" : "Dark theme") : "Toggle theme"}
      aria-pressed={mounted ? isDark : undefined}
      className="focus-ring relative inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-background ring-1 ring-foreground/8 transition-colors hover:bg-foreground/5"
    >
      <span aria-hidden="true" className="relative h-4 w-4">
        <Sun
          className={`absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
            mounted && isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          }`}
        />
        <Moon
          className={`absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
            mounted && !isDark
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}

export function Nav(): ReactNode {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [pillRect, setPillRect] = useState<{
    x: number;
    width: number;
  } | null>(null);
  const [hasMeasured, setHasMeasured] = useState(false);

  const activeIndex = NAV_ITEMS.findIndex((item) =>
    item.href === "/"
      ? pathname === "/"
      : pathname === item.href || pathname.startsWith(`${item.href}/`)
  );

  useLayoutEffect(() => {
    const list = listRef.current;
    const activeEl =
      activeIndex >= 0 ? itemRefs.current[activeIndex] : null;
    if (!list || !activeEl) {
      setPillRect(null);
      return;
    }
    const listRect = list.getBoundingClientRect();
    const itemRect = activeEl.getBoundingClientRect();
    setPillRect({
      x: itemRect.left - listRect.left,
      width: itemRect.width,
    });
  }, [activeIndex, pathname]);

  useEffect(() => {
    if (!pillRect) return;
    const id = requestAnimationFrame(() => setHasMeasured(true));
    return () => cancelAnimationFrame(id);
  }, [pillRect]);

  return (
    <>
      <header className="fixed inset-x-0 top-3 sm:top-6 z-50 flex justify-center pointer-events-none px-4">
        {/* Floating Pill Container */}
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 rounded-full border border-foreground/10 bg-background/90 p-1.5 shadow-md backdrop-blur-md">
          {/* Navigation Links */}
          <nav aria-label="Main Navigation">
            <ul ref={listRef} className="relative flex items-center gap-0.5 sm:gap-1">
              {pillRect && (
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ x: pillRect.x, width: pillRect.width }}
                  transition={
                    hasMeasured
                      ? { type: "spring", stiffness: 380, damping: 32 }
                      : { duration: 0 }
                  }
                  style={{ left: 0, top: 0, bottom: 0 }}
                  className="absolute rounded-full bg-foreground/7 ring-1 ring-foreground/10"
                />
              )}
              {NAV_ITEMS.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <li
                    key={item.href}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    className="relative"
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className="focus-ring relative inline-flex cursor-pointer items-center justify-center rounded-full px-3.5 py-1.5 text-xs sm:px-4 sm:text-sm font-medium transition-colors duration-200"
                    >
                      <span
                        className={
                          isActive
                            ? "relative z-10 font-semibold text-foreground"
                            : "relative z-10 text-foreground/65 hover:text-foreground"
                        }
                      >
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Divider */}
          <div className="h-4 w-px bg-foreground/15 mx-0.5" aria-hidden="true" />

          {/* Theme Toggle */}
          <NavThemeToggle />
        </div>
      </header>

      {/* Desktop Top-Right Floating Social Bar */}
      <aside
        aria-label="Social and Quick Links"
        className="hidden md:flex fixed right-6 top-6 z-50 items-center"
      >
        <div className="flex items-center gap-1.5 rounded-full border border-foreground/10 bg-background/90 p-1.5 shadow-md backdrop-blur-md">
          {/* LinkedIn Profile */}
          <a
            href="https://www.linkedin.com/in/bahreab-feleke-b6a97529b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bahreab's LinkedIn Profile"
            title="LinkedIn Profile"
            className="focus-ring group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#0A66C2]/10 text-[#0A66C2] transition-all duration-200 hover:bg-[#0A66C2] hover:text-white hover:scale-105"
          >
            <Linkedin className="h-4 w-4 fill-current" />
          </a>

          {/* GitHub Profile */}
          <a
            href="https://github.com/Jolly-Junior-main"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bahreab's GitHub Profile"
            title="GitHub Profile"
            className="focus-ring group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-foreground/8 text-foreground transition-all duration-200 hover:bg-foreground hover:text-background hover:scale-105"
          >
            <Github className="h-4 w-4" />
          </a>

          {/* Direct Email */}
          <a
            href="mailto:Bahreabfeleke@gmail.com"
            aria-label="Send Email"
            title="Email Bahreab Feleke"
            className="focus-ring group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 transition-all duration-200 hover:bg-amber-500 hover:text-white hover:scale-105"
          >
            <Mail className="h-4 w-4" />
          </a>

          {/* Direct Phone */}
          <a
            href="tel:+251919477040"
            aria-label="Call +251 919 477 040"
            title="Call / WhatsApp: +251 919 477 040"
            className="focus-ring group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 transition-all duration-200 hover:bg-emerald-500 hover:text-white hover:scale-105"
          >
            <Phone className="h-4 w-4" />
          </a>

          {/* QR Code Link */}
          <Link
            href="/qr"
            aria-label="Portfolio QR Code"
            title="Scan / Share Portfolio QR Code"
            className="focus-ring group relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 transition-all duration-200 hover:bg-sky-500 hover:text-white hover:scale-105"
          >
            <QrCode className="h-4 w-4" />
          </Link>
        </div>
      </aside>
    </>
  );
}

