"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#top", id: "top", label: "Top" },
  { href: "#about", id: "about", label: "About" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#contact", id: "contact", label: "Contact" },
];

/** Which nav item each section belongs to */
const group: Record<string, string> = {
  top: "top",
  about: "about",
  services: "about",
  tools: "about",
  experience: "about",
  work: "work",
  social: "work",
  reels: "work",
  ads: "work",
  web: "work",
  ai: "work",
  contact: "contact",
};

export function Nav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const mapped = entry.isIntersecting ? group[entry.target.id] : undefined;
          if (mapped) setActive(mapped);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 gap-1 rounded-full border border-white/20 bg-black/80 p-1 text-sm text-white shadow-xl backdrop-blur"
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          aria-current={active === link.id ? "true" : undefined}
          className={`rounded-full px-4 py-2 transition-colors ${
            active === link.id ? "bg-white text-black" : "hover:bg-white/15"
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
