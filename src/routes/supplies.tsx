import { createFileRoute, Link } from "@tanstack/react-router";
import repairImg from "@/assets/repair.jpg";

export const Route = createFileRoute("/supplies")({
  component: SuppliesPage,
});

const merken = ["HP", "Brother", "Canon", "Epson", "Samsung", "Lexmark", "Xerox", "Kyocera"];

function SuppliesPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="mb-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground">Print Supplies</div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-foreground">
          Tot 50% goedkoper.<br />200% meer gevuld.
        </h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed">
          Onze alternatieve inktcartridges en toners zijn gegarandeerd compatibel
          met uw printer — en aanzienlijk voordeliger dan de originelen.
        </p>

        <div className="flex flex-col md:flex-row gap-10 mb-14">
          <div className="flex-1 relative">
            <img src={repairImg} alt="Inkt cartridges" className="w-full h-64 object-cover rounded-2xl" style={{ boxShadow: "var(--shadow-elevated)" }} />
            <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-2xl font-extrabold px-4 py-2 rounded-xl" style={{ boxShadow: "var(--shadow-glow-blue)" }}>
              -50%
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-5">
            <h2 className="text-2xl font-extrabold text-foreground tracking-tight">Waarom onze huismerk inkt?</h2>
            <ul className="space-y-3">
              {[
                "Tot 50% goedkoper dan originele cartridges",
                "Tot 200% meer inkt per cartridge",
                "Werkt met alle gangbare merken en modellen",
                "100% omruilgarantie — geld terug bij problemen",
                "Op voorraad of binnen 24u beschikbaar",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">✓</span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="self-start inline-flex items-center bg-primary text-primary-foreground font-bold px-6 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
              style={{ boxShadow: "var(--shadow-glow-blue)" }}
            >
              Vraag uw cartridge aan
            </Link>
          </div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-8" style={{ boxShadow: "var(--shadow-soft)" }}>
          <h2 className="font-extrabold text-foreground mb-5">Geschikt voor onder andere</h2>
          <div className="flex flex-wrap gap-2.5">
            {merken.map((merk) => (
              <span key={merk} className="px-4 py-1.5 rounded-full bg-muted border border-border text-sm font-semibold text-foreground">
                {merk}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Uw merk niet gevonden? Bel ons even — we werken met meer dan 50 merken.
          </p>
        </div>
      </div>
    </div>
  );
}
