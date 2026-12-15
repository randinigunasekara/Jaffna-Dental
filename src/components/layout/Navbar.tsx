"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  Handshake,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { CLINIC_INFO, NAV_ITEMS } from "@/data/clinic";
import { ClinicLogo } from "@/components/ui/ClinicLogo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const updateOnScroll = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 60;

      if (nearBottom) {
        setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].sectionId);
        return;
      }

      const triggerLine = Math.max(150, window.innerHeight * 0.3);
      let currentId = NAV_ITEMS[0].sectionId;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          currentId = item.sectionId;
        }
      }

      setActiveSection(currentId);
    };

    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Information Bar */}
      <div className="bg-brown text-white">
        <div className="mx-auto flex w-full max-w-[1920px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-xs sm:px-6 lg:px-[0.5in]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cream/90 transition-colors hover:text-yellow"
            >
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-yellow"
                aria-hidden="true"
              />
              <span>{CLINIC_INFO.addressShort}</span>
            </a>

            <span className="hidden items-center gap-1.5 text-cream/80 md:inline-flex">
              <Handshake
                className="h-3.5 w-3.5 shrink-0 text-teal"
                aria-hidden="true"
              />
              <span>{CLINIC_INFO.partnerLine}</span>
            </span>
          </div>

          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold text-cream transition-colors hover:text-yellow"
          >
            <Phone
              className="h-3.5 w-3.5 shrink-0 text-yellow"
              aria-hidden="true"
            />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation (Transparent-to-White Transition) */}
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "border-b transition-all duration-300",
          isScrolled || mobileMenuOpen
            ? "border-border-warm bg-white/95 shadow-[0_12px_32px_-18px_rgba(53,35,21,0.22)] backdrop-blur-md"
            : "border-transparent bg-cream/80 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-[0.5in]">
          <a
            href="#home"
            className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
            aria-label={`${CLINIC_INFO.name} – Home`}
          >
            <ClinicLogo variant="light" />
          </a>

          {/* Desktop Links & Primary CTA */}
          <div className="hidden items-center gap-1 lg:flex">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setActiveSection(item.sectionId)}
                      className={cn(
                        "group relative inline-flex flex-col items-center px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal",
                        isActive
                          ? "text-teal"
                          : "text-brown/85 hover:text-teal"
                      )}
                    >
                      <span>{item.label}</span>

                      {/* Hover animated underline */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 h-[2px] w-full origin-left rounded-full bg-teal/50 transition-transform duration-300 ease-out",
                          isActive
                            ? "scale-x-0"
                            : "scale-x-0 group-hover:scale-x-100"
                        )}
                      />

                      {/* Active section sliding underline */}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute right-3.5 bottom-1.5 left-3.5 h-[2px] rounded-full bg-teal"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href="#contact"
              className="ml-4 inline-flex items-center gap-2 rounded-full bg-yellow px-5 py-2.5 text-sm font-semibold text-brown shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-hover hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Book an Appointment</span>
            </a>
          </div>

          {/* Mobile Controls: Direct Call + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-teal/25 bg-white px-3.5 text-xs font-semibold text-teal shadow-2xs transition-colors hover:bg-teal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              aria-label={`Call ${CLINIC_INFO.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Call</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border-warm bg-white text-brown transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-border-warm bg-white lg:hidden"
            >
              <div className="mx-auto w-full max-w-[1920px] space-y-4 px-4 py-5 sm:px-6">
                <ul className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.sectionId;
                    return (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => {
                            setActiveSection(item.sectionId);
                            setMobileMenuOpen(false);
                          }}
                          className={cn(
                            "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                            isActive
                              ? "bg-cream font-semibold text-teal"
                              : "text-brown hover:bg-cream hover:text-teal"
                          )}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="space-y-2.5 border-t border-border-warm pt-4">
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-yellow px-5 py-3.5 text-sm font-semibold text-brown shadow-xs transition-colors hover:bg-yellow-hover"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Book an Appointment</span>
                  </a>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-border-warm bg-cream px-5 py-3 text-sm font-semibold text-brown transition-colors hover:border-teal/40 hover:text-teal"
                  >
                    <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                    <span className="whitespace-nowrap">
                      Call {CLINIC_INFO.phoneDisplay}
                    </span>
                  </a>

                  <p className="pt-1 text-center text-xs text-muted">
                    {CLINIC_INFO.partnerLine}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
