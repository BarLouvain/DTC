import { createFileRoute, Link } from "@tanstack/react-router";
import printStackImg from "@/assets/print-stack.jpg";

export const Route = createFileRoute("/drukwerk")({
  component: DrukwerkPage,
});

const diensten = [
  { nr: "01", title: "Visitekaartjes", desc: "Klassiek of met speciale afwerking — matte, glanzend of gestructureerd papier." },
  { nr: "02", title: "Flyers & folders", desc: "A6 tot A4, enkelzijdig of dubbelzijdig, in kleine of grote oplages." },
  { nr: "03", title: "Affiches & posters", desc: "Tot A0 formaat. Kleurecht en haarscherp afgedrukt." },
  { nr: "04", title: "Geboortekaartjes", desc: "Persoonlijk ontwerp en zorgvuldig afgewerkt voor uw mooiste momenten." },
  { nr: "05", title: "Eindwerken & cursussen", desc: "Inbinden, plastificeren, ringbinden — alles in eigen huis." },
  { nr: "06", title: "One Way Vision Stickers", desc: "Voor ramen, etalages en voertuigreclame. Lang houdbaar en sterk." },
  { nr: "07", title: "Kopiëren & scannen", desc: "Van enkele pagina tot grote bundels, klaar terwijl u wacht." },
  { nr: "08", title: "Plastificeren", desc: "Documenten, menukaarten, instructies — duurzaam beschermd." },
];

function DrukwerkPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="mb-3 text-xs font-semibold tracking-widest uppercase text-muted-foreground">Drukwerk</div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-foreground">
          Al uw drukwerk,<br />lokaal en op maat.
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
          Van een enkele kopie tot een volledige campagne. Wij bekijken samen
          wat het beste werkt voor uw budget en doel.
        </p>

        <img
          src={printStackImg}
          alt="Drukwerk"
          className="w-full h-72 object-cover rounded-2xl mb-14"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {diensten.map((item) => (
            <div
              key={item.nr}
              className="flex gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/20 transition-colors"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <div className="text-2xl font-extrabold text-muted-foreground/20 leading-none mt-0.5 w-8 shrink-0 font-mono">
                {item.nr}
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl bg-primary p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-primary-foreground"
          style={{ boxShadow: "var(--shadow-glow-blue)" }}
        >
          <div>
            <h2 className="text-xl font-extrabold mb-2">Niet zeker wat u nodig heeft?</h2>
            <p className="text-sm leading-relaxed opacity-80 max-w-lg">
              Geen probleem. Bel of kom langs in de winkel — we denken graag mee
              en geven eerlijk advies over papiersoort, formaat en oplage.
            </p>
            <ul className="mt-3 space-y-1 text-sm opacity-90">
              {["Gratis prijsofferte", "Aanlevering via mail of USB", "Snelle verwerking, vaak dezelfde dag"].map(
                (i) => <li key={i}>✓ {i}</li>
              )}
            </ul>
          </div>
          <Link
            to="/contact"
            className="shrink-0 inline-flex items-center justify-center bg-white text-primary font-bold px-6 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
          >
            Neem contact op
          </Link>
        </div>
      </div>
    </div>
  );
}
