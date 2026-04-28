import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground mt-20">
      <div className="mx-auto max-w-5xl px-4 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="text-xl font-extrabold mb-3">DTC.</div>
          <p className="text-sm leading-relaxed opacity-60">
            Al meer dan 20 jaar uw vertrouwde adres in Aarschot voor drukwerk,
            voordelige inkt & toners, nieuwe en tweedehands computers, en
            eerlijke herstellingen.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-4 text-sm uppercase tracking-widest opacity-50">Bezoek ons</div>
          <ul className="space-y-2 text-sm opacity-70">
            <li>Herseltsesteenweg 108<br />3200 Aarschot</li>
            <li><a href="tel:+3216560984" className="hover:opacity-100 transition-opacity">016 56 09 84</a></li>
            <li>Di–Za 09:30 – 18:00</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-4 text-sm uppercase tracking-widest opacity-50">Diensten</div>
          <ul className="space-y-2 text-sm opacity-70">
            {[
              { to: "/drukwerk", label: "Drukwerk" },
              { to: "/supplies", label: "Inkt & Toners" },
              { to: "/pc-shop", label: "PC Shop" },
              { to: "/tweedehands", label: "Tweedehands PC's" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:opacity-100 transition-opacity">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-5xl px-4 py-4 flex flex-col md:flex-row justify-between items-center text-xs opacity-40 gap-2">
          <span>© 2026 DTC Printing — Aarschot</span>
          <a href="mailto:info@dtcprinting.be" className="hover:opacity-80">info@dtcprinting.be</a>
        </div>
      </div>
    </footer>
  );
}
