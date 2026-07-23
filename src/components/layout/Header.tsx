"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { StaggeredMenu } from "@/components/layout/StaggeredMenu";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

const MENU_ITEMS = NAV_LINKS.map((link) => ({
  label: link.label,
  ariaLabel: `Go to ${link.label}`,
  link: link.href,
}));

const SOCIAL_ITEMS = [
  { label: "LinkedIn", link: SITE_CONFIG.social.linkedin },
  { label: "Instagram", link: SITE_CONFIG.social.instagram },
];

export function Header() {
  const pathname = usePathname();
  const { lenis } = useLenis();
  const [onDarkSurface, setOnDarkSurface] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const onDarkRef = useRef(false);

  useEffect(() => {
    const headerEnterDark = 112;
    const headerExitDark = 88;
    let rafId = 0;

    const check = () => {
      const darkSurfaces = document.querySelectorAll(
        "[data-hero-section], [data-page-hero], [data-dark-nav-surface]"
      );

      if (!darkSurfaces.length) {
        if (onDarkRef.current) {
          onDarkRef.current = false;
          setOnDarkSurface(false);
        }
        return;
      }

      const threshold = onDarkRef.current ? headerExitDark : headerEnterDark;
      const isOverDark = Array.from(darkSurfaces).some((surface) => {
        const rect = surface.getBoundingClientRect();
        return rect.top < threshold && rect.bottom > 0;
      });

      if (isOverDark !== onDarkRef.current) {
        onDarkRef.current = isOverDark;
        setOnDarkSurface(isOverDark);
      }
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        check();
      });
    };

    check();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck);
    const resizeObserver = new ResizeObserver(scheduleCheck);
    resizeObserver.observe(document.documentElement);

    return () => {
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      resizeObserver.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [lenis, menuOpen]);

  const handleMenuOpen = useCallback(() => setMenuOpen(true), []);
  const handleMenuClose = useCallback(() => setMenuOpen(false), []);

  const useDarkHeader = onDarkSurface && !menuOpen;

  return (
    <div
      className={cn(
        "site-staggered-nav pointer-events-none fixed inset-0 z-50",
        useDarkHeader && "site-staggered-nav--on-dark",
        menuOpen && "site-staggered-nav--menu-open"
      )}
    >
      <StaggeredMenu
        isFixed
        position="right"
        items={MENU_ITEMS}
        socialItems={SOCIAL_ITEMS}
        displaySocials
        displayItemNumbering
        logoUrl="/logos/juffali.png"
        logoHref="/"
        logoAlt={SITE_CONFIG.logoTagline}
        colors={["#070d24", "#0b3bca", "#0032c8"]}
        accentColor="#0032c8"
        closeOnClickAway
        onMenuOpen={handleMenuOpen}
        onMenuClose={handleMenuClose}
        onNavigate={handleMenuClose}
      />
    </div>
  );
}
