const links = [
  { href: "#top", label: "Top" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1 rounded-full border border-white/20 bg-black/80 p-1 text-sm text-white shadow-lg backdrop-blur"
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="rounded-full px-4 py-2 hover:bg-white hover:text-black"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
