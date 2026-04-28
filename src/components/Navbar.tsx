import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/drukwerk", label: "Drukwerk" },
  { to: "/pc-shop", label: "PC Shop" },
  { to: "/tweedehands", label: "Tweedehands" },
  { to: "/supplies", label: "Supplies" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-card border-b border-border" style={{ boxShadow: "var(--shadow-soft)" }}>
      <div className="mx-auto max-w-5xl px-4 flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-foreground">
          DTC.
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors [&.active]:text-foreground [&.active]:bg-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href="tel:+3216560984"
          className="hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity"
          style={{ boxShadow: "var(--shadow-glow-blue)" }}
        >
          <Phone size={14} />
          016 56 09 84
        </a>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+3216560984"
            className="mt-2 flex items-center gap-2 justify-center bg-primary text-primary-foreground text-sm font-semibold px-4 py-2.5 rounded-xl"
          >
            <Phone size={14} />
            016 56 09 84
          </a>
        </div>
      )}
    </header>
  );
}
