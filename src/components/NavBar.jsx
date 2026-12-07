import { useEffect, useState } from "react";

const navLinks = [
  { key: "about", label: "About", href: "#about" },
  { key: "gallery", label: "Gallery", href: "#gallery" },
  { key: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="relative flex justify-around p-2">
      {/* Hamburger button: mobile only */}
      <button
        type="button"
        className="md:hidden flex flex-col justify-center gap-1.5 bg-black p-3"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
        <span className={`block h-0.5 w-6 bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
        <span className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
      </button>

      {/* Links: dropdown on mobile, inline row on desktop */}
      <ul
        id="main-menu"
        className={`${open ? "flex" : "hidden"} md:flex absolute md:static right-2 top-full z-50
          flex-col md:flex-row gap-2 md:gap-6 list-none m-0 p-2 md:p-0 bg-black md:bg-transparent min-w-40 md:min-w-0`}
      >
        {navLinks.map((link) => (
          <li key={link.key}>
            <a
              className="block md:inline-block bg-black p-3 md:p-2 text-white"
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
