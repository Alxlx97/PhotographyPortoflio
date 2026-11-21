const navLinks = [
  { key: "about", label: "About", href: "#about" },
  { key: "gallery", label: "Gallery", href: "#gallery" },
  { key: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav className="flex justify-around p-2">
      <ul className="flex gap-6 list-none m-0">
        {navLinks.map((link) => (
          <li key={link.key}>
            <a className="text-white no-underline hover:underline" href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}