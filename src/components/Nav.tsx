"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#top", id: "top", label: "Top" },
  { href: "#about", id: "about", label: "About" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#contact", id: "contact", label: "Contact" },
];

const sectionGroupMap: Record<string, string> = {
  top: "top",
  about: "about",
  services: "about",
  tools: "about",
  experience: "about",
  impact: "about",
  work: "work",
  "social-media": "work",
  "ad-creatives": "work",
  "website-banners": "work",
  "ai-visuals": "work",
  reels: "work",
  contact: "contact",
};

export function Nav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const mapped = sectionGroupMap[entry.target.id];
            if (mapped) setActive(mapped);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    for (const sec of sections) observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections and theme"
      style={{
        backgroundColor: "var(--nav-bg)",
        borderColor: "var(--nav-border)",
      }}
      className="fixed bottom-3 left-1/2 z-30 flex max-w-[calc(100vw-1.25rem)] -translate-x-1/2 items-center gap-0.5 rounded-full border p-1.5 text-xs text-ink shadow-xl backdrop-blur-xl sm:bottom-5 sm:gap-1 sm:text-sm"
    >
      {links.map((link) => {
        const isActive = active === link.id;
        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={isActive ? "true" : undefined}
            className={`rounded-full px-3 py-2 font-medium transition-colors sm:px-4 ${
              isActive
                ? "bg-accent-bg text-accent-ink"
                : "text-ink/80 hover:bg-surface hover:text-ink"
            }`}
          >
            {link.label}
          </a>
        );
      })}
      <span aria-hidden="true" className="mx-1 h-5 w-px bg-line-strong" />
      <ThemeToggle compact />
    </nav>
  );
}
