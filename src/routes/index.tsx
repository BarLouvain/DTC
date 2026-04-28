import { createFileRoute, Link } from "@tanstack/react-router";
import laptopImg from "@/assets/laptop.jpg";
import printStackImg from "@/assets/print-stack.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-4 pt-20 pb-16 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-7">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full">
              Online · Aarschot · Sinds 2003
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-foreground">
              Bespaar op inkt.<br />
              <span className="text-primary">Niet op kwaliteit.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              Premium alternatieve inkt & toners{" "}
              <strong className="text-foreground font-semibold">tot 50% goedkoper</strong>,
              vakkundig drukwerk en eerlijk computerherstel — gewoon hier, om de hoek.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
                style={{ boxShadow: "var(--shadow-glow-blue)" }}
              >
                Start een project
              </Link>
              <a
                href="tel:+3216560984"
                className="inline-flex items-center justify-center border border-border bg-card text-foreground font-semibold px-6 py-3 rounded-xl text-sm hover:bg-muted transition-colors"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                Bel 016 56 09 84
              </a>
            </div>
            <div className="text-sm text-muted-foreground flex items-center gap-1.5">
              <span className="text-brand-yellow text-base">★★★★</span>
              <span><strong className="text-foreground">3,9</strong> · 22 Google reviews</span>
            </div>
          </div>
          <div className="flex-1 flex gap-4 justify-center items-end">
            <div className="relative">
              <img
                src={laptopImg}
                alt="Laptop"
                className="w-60 h-72 object-cover rounded-2xl"
                style={{ boxShadow: "var(--shadow-elevated)" }}
              />
              <div className="absolute -top-3 -right-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full"
                style={{ boxShadow: "var(--shadow-glow-blue)" }}>
                -50%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diensten */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">
                Onze diensten
              </div>
              <h2 className="text-3xl font-extrabold text-foreground tracking-tight">Onze kernexpertises.</h2>
            </div>
            <Link to="/contact" className="hidden md:inline-flex items-center text-sm font-semibold text-primary hover:underline">
              Vraag info →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { badge: "Tot -50%", badgeColor: "bg-brand-blue/10 text-brand-blue", title: "Inkt & Toners", desc: "Huismerk cartridges van premium kwaliteit, met 100% omruilgarantie.", to: "/supplies" },
              { badge: "Snel klaar", badgeColor: "bg-brand-cyan/10 text-brand-cyan", title: "Drukwerk", desc: "Van een enkele kopie tot affiches, flyers en eindwerken — lokaal.", to: "/drukwerk" },
              { badge: "Eerlijke prijs", badgeColor: "bg-brand-magenta/10 text-brand-magenta", title: "PC Herstel", desc: "Diagnose en herstellingen in eigen atelier. Geen wachttijden.", to: "/contact" },
              { badge: "Met garantie", badgeColor: "bg-brand-yellow/10 text-foreground", title: "Computers", desc: "Nieuwe en refurbished laptops & desktops, met advies op maat.", to: "/pc-shop" },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group flex flex-col bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full mb-4 ${item.badgeColor}`}>
                  {item.badge}
                </span>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{item.desc}</p>
                <div className="mt-4 text-sm font-semibold text-primary group-hover:underline">Meer info →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "20+", label: "Jaar in Aarschot" },
              { value: "50%", label: "Goedkoper op inkt" },
              { value: "15K+", label: "Tevreden klanten" },
              { value: "100%", label: "Eigen hersteldienst" },
            ].map((stat) => (
              <div key={stat.label} className="bg-card rounded-2xl p-6 text-center border border-border" style={{ boxShadow: "var(--shadow-soft)" }}>
                <div className="text-4xl font-extrabold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Over de winkel */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-5xl px-4 flex flex-col md:flex-row gap-12 items-center">
          <img
            src={printStackImg}
            alt="Drukwerk"
            className="w-full md:w-96 h-64 object-cover rounded-2xl"
            style={{ boxShadow: "var(--shadow-elevated)" }}
          />
          <div className="flex-1 space-y-5">
            <div className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">De winkel</div>
            <h2 className="text-3xl font-extrabold text-foreground tracking-tight leading-tight">
              Eén lokaal adres voor al uw print- en computervragen.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              DTC Printing combineert vakmanschap met persoonlijk advies. Geen
              call centers, geen wachtrijen — gewoon iemand die luistert,
              meedenkt en oplost.
            </p>
            <ul className="space-y-2.5">
              {[
                "Alle drukwerk klaar terwijl u wacht",
                "Eigen herstelatelier in de winkel",
                "Eerlijk advies, ook voor twijfelgevallen",
                "Vlot bereikbaar met parking voor de deur",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
              style={{ boxShadow: "var(--shadow-glow-blue)" }}
            >
              Plan een bezoek
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
