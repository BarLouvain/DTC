import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="mb-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground">Contact</div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-foreground">
          Kom langs of bel ons even.
        </h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed">
          We helpen u liever persoonlijk — eerlijk advies krijgt u nu eenmaal
          beter aan de toonbank dan via een formulier.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            {
              label: "Adres",
              content: <p className="text-sm leading-relaxed text-foreground">Herseltsesteenweg 108<br />3200 Aarschot</p>,
            },
            {
              label: "Telefoon",
              content: <a href="tel:+3216560984" className="text-sm font-bold text-primary hover:underline">016 56 09 84</a>,
            },
            {
              label: "E-mail",
              content: <a href="mailto:info@dtcprinting.be" className="text-sm font-bold text-primary hover:underline break-all">info@dtcprinting.be</a>,
            },
            {
              label: "Openingsuren",
              content: (
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>Maandag — Gesloten</li>
                  <li>Di t.e.m. Vr — 09:30–18:00</li>
                  <li>Zaterdag — 09:30–18:00</li>
                  <li>Zondag — Gesloten</li>
                </ul>
              ),
            },
          ].map((card) => (
            <div key={card.label} className="p-6 rounded-2xl bg-card border border-border" style={{ boxShadow: "var(--shadow-soft)" }}>
              <div className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">{card.label}</div>
              {card.content}
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border mb-8" style={{ boxShadow: "var(--shadow-soft)" }}>
          <div className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">Bereikbaarheid</div>
          <p className="text-sm text-muted-foreground">Vlot bereikbaar met de wagen, parking voor de deur.</p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-border h-72" style={{ boxShadow: "var(--shadow-elevated)" }}>
          <iframe
            title="DTC Printing locatie"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Herseltsesteenweg+108,3200+Aarschot&output=embed"
          />
        </div>
      </div>
    </div>
  );
}
