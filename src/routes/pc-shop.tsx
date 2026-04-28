import { createFileRoute, Link } from "@tanstack/react-router";
import laptopImg from "@/assets/laptop.jpg";

export const Route = createFileRoute("/pc-shop")({
  component: PcShopPage,
});

const producten = [
  { nr: "01", title: "Desktop PC's", desc: "Vast samengesteld of op maat van uw gebruik." },
  { nr: "02", title: "Laptops", desc: "Voor school, thuis of werk — alle budgetten." },
  { nr: "03", title: "Printers", desc: "Inkjet en laser, voor thuis of kantoor." },
  { nr: "04", title: "SSD's & Geheugen", desc: "Geef uw PC nieuw leven met een upgrade." },
  { nr: "05", title: "Muizen & Webcams", desc: "Bedraad of draadloos, voor elk gebruik." },
  { nr: "06", title: "Toetsenborden", desc: "Standaard, ergonomisch of mechanisch." },
];

function PcShopPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="mb-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground">PC Shop</div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-foreground">
          Computers, laptops<br />en randapparatuur.
        </h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed">
          Van budgetvriendelijk tot high-end. Bij ons krijgt u eerlijk advies, geen verkooppraatje.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {producten.map((item) => (
            <div
              key={item.nr}
              className="flex gap-4 p-6 rounded-2xl bg-card border border-border"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <div className="text-2xl font-extrabold text-muted-foreground/20 w-8 shrink-0 font-mono">{item.nr}</div>
              <div>
                <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl bg-card border border-border overflow-hidden flex flex-col md:flex-row"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          <img src={laptopImg} alt="Laptop" className="w-full md:w-72 h-60 object-cover" />
          <div className="p-8 flex flex-col justify-center gap-4">
            <div className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">Op maat samengesteld</div>
            <h2 className="text-xl font-extrabold text-foreground leading-tight">
              Een PC die bij u past — niet andersom.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Vertel ons wat u ermee wilt doen (bureauwerk, gaming, fotobewerking, school) en wij
              stellen het juiste systeem voor. Volledig geïnstalleerd en startklaar bij afhaling.
            </p>
            <Link
              to="/contact"
              className="self-start inline-flex items-center bg-primary text-primary-foreground font-bold px-6 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
              style={{ boxShadow: "var(--shadow-glow-blue)" }}
            >
              Vraag een offerte
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
