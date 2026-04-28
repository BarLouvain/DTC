import { createFileRoute, Link } from "@tanstack/react-router";
import laptopImg from "@/assets/laptop.jpg";

export const Route = createFileRoute("/tweedehands")({
  component: TweedehandsPage,
});

function TweedehandsPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="mb-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground">Tweedehands</div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-foreground">
          Refurbished computers<br />met garantie.
        </h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed">
          Wij selecteren ex-lease toestellen, testen ze grondig en stellen ze volledig opnieuw in. Klaar om mee te starten.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[
            { color: "bg-brand-blue/10 text-brand-blue", title: "Tot 60% goedkoper", desc: "Krijg meer prestatie voor uw budget — ideaal voor school, thuis of een tweede toestel." },
            { color: "bg-brand-cyan/10 text-brand-cyan", title: "Eigen garantie", desc: "Elk toestel is volledig getest, schoongemaakt en komt met onze hersteldienst." },
            { color: "bg-brand-yellow/10 text-foreground", title: "Duurzame keuze", desc: "Hergebruik in plaats van weggooien. Goed voor uw portemonnee én voor de planeet." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl bg-card border border-border" style={{ boxShadow: "var(--shadow-soft)" }}>
              <div className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-3 ${item.color}`}>{item.title}</div>
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-card border border-border overflow-hidden flex flex-col md:flex-row mb-12" style={{ boxShadow: "var(--shadow-elevated)" }}>
          <img src={laptopImg} alt="Refurbished laptop" className="w-full md:w-72 h-60 object-cover" />
          <div className="p-8 flex flex-col justify-center gap-3">
            <h2 className="text-xl font-extrabold text-foreground">Wat u kan verwachten</h2>
            <ul className="space-y-2.5">
              {[
                "Volledig geherinstalleerd Windows met laatste updates",
                "Antivirus en basisprogramma's voorzien",
                "Batterij en hardware getest (laptops)",
                "Schoongemaakt en cosmetisch nagekeken",
                "Garantie via ons eigen herstelatelier",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl bg-primary p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-primary-foreground" style={{ boxShadow: "var(--shadow-glow-blue)" }}>
          <div>
            <h2 className="text-xl font-extrabold mb-1">Actuele voorraad</h2>
            <p className="text-sm opacity-80">Voorraad wisselt regelmatig — bel of kom langs voor de actuele beschikbaarheid en prijzen.</p>
          </div>
          <Link to="/contact" className="shrink-0 bg-white text-primary font-bold px-6 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity">
            Vraag huidige voorraad op
          </Link>
        </div>
      </div>
    </div>
  );
}
