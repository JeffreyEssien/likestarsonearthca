"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChevronDown,
  HeartHandshake,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  NAV_DROPDOWNS,
  SITE_INFO,
  type NavSubItem,
} from "@/data/navigation";
import { cn } from "@/lib/cn";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { NavAuthControl } from "./NavAuthControl";
import { SignInModal } from "./SignInModal";
import { StarburstIcon } from "./StarburstIcon";

function SubIcon({ icon }: { icon?: NavSubItem["icon"] }) {
  if (icon === "sparkles") return <Sparkles className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />;
  if (icon === "book") return <BookOpen className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />;
  if (icon === "heart") return <HeartHandshake className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />;
  return null;
}

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [authRefresh, setAuthRefresh] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setSignInOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <>
      <header ref={headerRef} className="bg-surface sticky top-0 z-30 border-b border-outline/80 shadow-xs">
        <div className="px-4 sm:px-10 py-4 sm:py-5 flex items-center justify-between gap-4 sm:gap-8">
          <Link href="/" onClick={closeAll} className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="flex items-center gap-2">
              <StarburstIcon className="w-9 h-9 text-primary shrink-0" />
              <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-primary lowercase">
                {SITE_INFO.brand}
              </span>
            </div>
            <span className="hidden sm:inline-block h-7 w-px bg-outline" aria-hidden="true" />
            <span className="hidden sm:inline-block font-body text-xs font-semibold text-primary uppercase tracking-widest">
              {SITE_INFO.locationShort}
            </span>
          </Link>

          {/* Desktop Navigation matching Thompson hover underline + rounded floating dropdowns */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={cn(
                "lsoe-nav-link font-label text-sm font-bold transition-colors",
                pathname === "/" ? "text-secondary" : "text-primary hover:text-secondary"
              )}
            >
              Home
            </Link>

            {NAV_DROPDOWNS.map((group) => {
              const isOpen = openMenu === group.label;
              return (
                <div key={group.label} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenMenu(isOpen ? null : group.label)}
                    className="lsoe-nav-link inline-flex items-center gap-1 font-label text-sm font-bold text-primary hover:text-secondary transition-colors cursor-pointer"
                  >
                    <span>{group.label}</span>
                    <ChevronDown className={cn("w-4 h-4 transition-transform duration-150", isOpen && "rotate-180")} aria-hidden="true" />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className={cn(
                          "absolute left-0 top-full mt-2 bg-surface border border-outline/70 rounded-[14px] p-3 flex flex-col gap-1 z-40 shadow-lg origin-top-left",
                          group.widthClass
                        )}
                      >
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeAll}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-alt font-body text-sm font-semibold text-primary transition-colors"
                          >
                            <SubIcon icon={item.icon} />
                            <span>{item.label}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <Link
              href="/careers"
              className={cn("lsoe-nav-link font-label text-sm font-bold", pathname === "/careers" ? "text-secondary" : "text-primary hover:text-secondary")}
            >
              Careers
            </Link>

            <Link
              href="/book"
              className={cn("lsoe-nav-link font-label text-sm font-bold", pathname === "/book" ? "text-secondary" : "text-primary hover:text-secondary")}
            >
              Book Today
            </Link>

            <div className="flex items-center gap-3 pl-2 border-l border-outline">
              <NavAuthControl onOpenSignIn={() => setSignInOpen(true)} refreshKey={authRefresh} />
            </div>
          </nav>

          {/* Mobile Controls — Thompson deep-primary 44x44 circular menu button */}
          <div className="flex lg:hidden items-center gap-3">
            <Link href="/book" onClick={closeAll} className="px-4 py-2 rounded-none bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-wider">
              Book
            </Link>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary cursor-pointer lsoe-press"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <MobileNavDrawer
          open={mobileOpen}
          pathname={pathname}
          onClose={closeAll}
          onOpenSignIn={() => setSignInOpen(true)}
        />
      </header>

      <SignInModal
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        onSuccess={() => setAuthRefresh((k) => k + 1)}
      />
    </>
  );
}
