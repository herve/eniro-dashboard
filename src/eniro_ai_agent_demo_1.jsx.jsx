import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  Car,
  ChevronRight,
  Clock,
  Dog,
  Home,
  Menu,
  MoveRight,
  Scissors,
  ShieldCheck,
  Stethoscope,
  Smile,
  Wrench,
} from "lucide-react";

const recurring = [
  {
    id: "hair",
    icon: Scissors,
    title: "Frisör",
    provider: "Barbershop Söder",
    timing: "Var 6:e vecka",
    next: "Bokad: onsdag 16:30",
    status: "Bokad",
    action: "Visa bokning",
    explanation:
      "Thomas har redan en bokning hos Barbershop Söder. Agenten kan visa tiden, hjälpa till att boka om och påminna igen om 6 veckor.",
  },
  {
    id: "tires",
    icon: Car,
    title: "Däckbyte",
    provider: "Verkstad nära Liljeholmen",
    timing: "2 gånger per år",
    next: "Innan 1 december",
    status: "Viktigt",
    action: "Hitta lediga tider",
    explanation:
      "Agenten kan agera före säsongsrusningen, fråga om däckhotell behövs och boka en verkstad med snabb tillgänglighet nära Liljeholmen.",
  },
  {
    id: "pet",
    icon: Dog,
    title: "Pet sitter",
    provider: "Tidigare hundvakt",
    timing: "Inför resor och lov",
    next: "Sportlovet närmar sig",
    status: "Planera",
    action: "Kontakta hundvakt",
    explanation:
      "När familjen har lov eller resa kan agenten föreslå tidigare pet sitter, säkra datum tidigt och visa alternativ om personen inte är ledig.",
  },
  {
    id: "vet",
    icon: Stethoscope,
    title: "Veterinär",
    provider: "Lokal veterinärklinik",
    timing: "Årlig kontroll",
    next: "Vaccination om 3 veckor",
    status: "Kommande",
    action: "Boka veterinär",
    explanation:
      "Agenten kan hålla koll på vaccinationer, årlig kontroll och hitta närliggande kliniker med lediga tider.",
  },
  {
    id: "dentist",
    icon: Smile,
    title: "Tandläkare",
    provider: "Tandläkare Södermalm",
    timing: "1–2 gånger per år",
    next: "Kontroll bör bokas",
    status: "Dags",
    action: "Boka kontroll",
    explanation:
      "Eniro kan påminna när det gått nästan ett år och hjälpa till att boka kontroll eller tandhygienist på en tid som passar familjen.",
  },
  {
    id: "car",
    icon: Wrench,
    title: "Bilservice",
    provider: "Lokal verkstad",
    timing: "Årligen",
    next: "Service + besiktning",
    status: "Planera",
    action: "Jämför verkstäder",
    explanation:
      "Agenten kan kombinera service, besiktningsförberedelse och däckbyte hos samma verkstad för att minska familjens administration.",
  },
];

const projects = [
  {
    id: "sell-home",
    icon: Home,
    title: "Förbereda hus inför försäljning",
    type: "Engångsprojekt",
    timeline: "8 veckor kvar",
    budget: "25 000–60 000 kr",
    why:
      "Ett större projekt med många lokala leverantörer: målare, handyman, städning, styling, fotograf och flytthjälp.",
    steps: ["Fixa synliga småfel", "Boka målare och handyman", "Boka styling och flyttstäd"],
    action: "Skapa projektplan",
  },
  {
    id: "bathroom",
    icon: ShieldCheck,
    title: "Renovera badrum",
    type: "Engångsprojekt",
    timeline: "Offert behövs",
    budget: "120 000–250 000 kr",
    why:
      "Agenten förenklar ett komplext projekt med VVS, elektriker, plattsättare och våtrumscertifierade aktörer.",
    steps: ["Definiera scope", "Hitta certifierade aktörer", "Samla 3 offerter"],
    action: "Starta offertflöde",
  },
  {
    id: "move",
    icon: MoveRight,
    title: "Flytt till nytt hem",
    type: "Engångsprojekt",
    timeline: "Datum ej bokat",
    budget: "12 000–35 000 kr",
    why:
      "Agenten samordnar flyttfirma, flyttstädning, magasinering, bredband och andra praktiska lokala tjänster.",
    steps: ["Boka flyttfirma", "Boka flyttstäd", "Ordna magasinering"],
    action: "Planera flytt",
  },
];

export default function MyEniroLocalAgentDashboard() {
  const [selectedRecurring, setSelectedRecurring] = useState(recurring[1]);
  const [selectedProject, setSelectedProject] = useState(projects[0]);

  return (
    <div className="min-h-screen bg-[#f6f6f1] text-[#062f38]">
      <Header />

      <main className="mx-auto max-w-7xl px-5 py-8">
        <section className="grid gap-6 lg:grid-cols-[320px_1fr] items-start">
          <Sidebar />

          <section className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] bg-white p-6 shadow-xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-[#557078]">My Eniro</p>
                  <h1 className="mt-1 text-4xl font-bold">My Eniro – My Local Agent</h1>
                  <p className="mt-3 max-w-3xl text-lg text-[#557078]">
                    En personlig dashboard för familjens lokala bokningar, påminnelser och projekt som gör livet enklare.
                  </p>
                </div>
                <button className="rounded-full bg-[#fff52b] px-5 py-3 font-bold">Visa prioriteringar</button>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {[
                  "Byt till vinterdäck före deadline",
                  "Frisör är bokad hos Barbershop Söder",
                  "Planera tandläkarkontroll",
                ].map((item) => (
                  <div key={item} className="rounded-2xl bg-[#dff1f4] p-4 font-semibold">
                    <Clock className="mb-2 h-5 w-5" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </section>
        </section>

        <section className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px] items-stretch">
          <div>
            <SectionTitle
              kicker="Återkommande"
              title="Familjens lokala rutiner"
              text="Detta är det mest intressanta LTV-flödet: agenten påminner, minns preferenser och bokar igen över tid."
            />
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {recurring.map((item) => (
                <RecurringCard
                  key={item.id}
                  item={item}
                  active={selectedRecurring.id === item.id}
                  onClick={() => setSelectedRecurring(item)}
                />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.aside
              key={selectedRecurring.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              className="flex h-full flex-col rounded-[2rem] bg-white p-6 shadow-xl"
            >
              <DetailHeader item={selectedRecurring} label="Vald rutin" />
              <p className="mt-5 text-[#557078]">{selectedRecurring.explanation}</p>

              <div className="mt-6 rounded-2xl bg-[#f6f6f1] p-4">
                <p className="font-bold">Varför agenten hjälper</p>
                <div className="mt-3 space-y-3 text-sm">
                  <InfoRow label="Trigger" value={selectedRecurring.next} />
                  <InfoRow label="Preferens" value="Nära hemmet, snabba tider" />
                  <InfoRow label="Återkomst" value={selectedRecurring.timing} />
                </div>
              </div>

              <button className="mt-auto flex w-full items-center justify-center gap-2 rounded-full bg-[#fff52b] px-5 py-3 font-bold">
                {selectedRecurring.action} <ChevronRight className="h-5 w-5" />
              </button>
            </motion.aside>
          </AnimatePresence>
        </section>

        <section className="mt-12">
          <SectionTitle
            kicker="Engångsprojekt"
            title="Stora projekt som Eniro kan strukturera"
            text="Engångsprojekt är inte återkommande, men de är dyra, komplexa och kräver ofta flera lokala aktörer. Agenten gör projektet bokningsbart steg för steg."
          />

          <div className="mt-5 grid gap-6 lg:grid-cols-[380px_1fr] items-start">
            <div className="space-y-3">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`w-full rounded-3xl p-5 text-left shadow-lg transition hover:-translate-y-1 ${
                    selectedProject.id === project.id ? "bg-[#062f38] text-white" : "bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <project.icon className="h-6 w-6" />
                    <div>
                      <h3 className="font-bold">{project.title}</h3>
                      <p className={selectedProject.id === project.id ? "text-white/70" : "text-[#557078]"}>{project.timeline}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                className="rounded-[2rem] bg-white p-7 shadow-xl"
              >
                <DetailHeader item={selectedProject} label="Valt projekt" />
                <p className="mt-5 text-[#557078]">{selectedProject.why}</p>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <Metric label="Typ" value={selectedProject.type} />
                  <Metric label="Tidslinje" value={selectedProject.timeline} />
                  <Metric label="Budget" value={selectedProject.budget} />
                </div>

                <div className="mt-6 rounded-2xl bg-[#f6f6f1] p-5">
                  <p className="font-bold">Så förenklar agenten projektet</p>
                  <div className="mt-4 space-y-3">
                    {selectedProject.steps.map((step, index) => (
                      <div key={step} className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fff52b] text-sm font-bold">{index + 1}</span>
                        <span className="font-semibold">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="mt-6 rounded-full bg-[#062f38] px-6 py-3 font-bold text-white">
                  {selectedProject.action}
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="rounded-b-[3rem] bg-[#062f38] text-white shadow-xl">
      <div className="mx-auto max-w-7xl px-5 py-5">
        <nav className="flex items-center justify-between text-sm">
          <EniroLogo />
          <div className="hidden gap-8 md:flex">
            <span>⌾ Karta</span>
            <span>◇ Vägbeskrivning</span>
            <span>☎ Vem Ringde</span>
            <span>⚡ Marknadsföring</span>
            <span>✓ Verifiera ditt företag</span>
          </div>
          <Menu className="h-6 w-6" />
        </nav>
      </div>
    </header>
  );
}

function Sidebar() {
  return (
    <aside className="rounded-[2rem] bg-white p-5 shadow-xl">
      <div className="rounded-[1.5rem] bg-[#dff1f4] p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#557078]">My Eniro</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight">My Local Agent</h1>
        <p className="mt-3 text-sm text-[#557078]">
          En personlig dashboard för familjens lokala bokningar, påminnelser och projekt.
        </p>
      </div>

      <nav className="mt-5 space-y-2 text-sm font-semibold">
        {["Översikt", "Återkommande", "Projekt", "Preferenser"].map((item, index) => (
          <button
            key={item}
            className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left ${
              index === 0 ? "bg-[#062f38] text-white" : "hover:bg-[#f6f6f1]"
            }`}
          >
            {item}
            <ChevronRight className="h-4 w-4" />
          </button>
        ))}
      </nav>
    </aside>
  );
}

function SectionTitle({ kicker, title, text }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-[#557078]">{kicker}</p>
      <h2 className="mt-1 text-3xl font-bold">{title}</h2>
      <p className="mt-2 text-[#557078]">{text}</p>
    </div>
  );
}

function RecurringCard({ item, active, onClick }) {
  const Icon = item.icon;
  return (
    <motion.button
      layout
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`rounded-3xl p-5 text-left shadow-lg transition ${active ? "bg-[#062f38] text-white" : "bg-white"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className={`rounded-2xl p-3 ${active ? "bg-white/10" : "bg-[#dff1f4]"}`}>
          <Icon className="h-6 w-6" />
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            item.status === "Bokad"
              ? "bg-[#d8f3dc] text-[#1b4332]"
              : active
              ? "bg-[#fff52b] text-[#062f38]"
              : "bg-[#dff1f4]"
          }`}
        >
          {item.status}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
      <p className={active ? "mt-1 text-white/70" : "mt-1 text-[#557078]"}>{item.provider}</p>
      <div className="mt-4 flex items-center gap-2 text-sm font-semibold">
        <CalendarDays className="h-4 w-4" /> {item.next}
      </div>
    </motion.button>
  );
}

function DetailHeader({ item, label }) {
  const Icon = item.icon;
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-2xl bg-[#dff1f4] p-3">
        <Icon className="h-7 w-7" />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#557078]">{label}</p>
        <h3 className="text-2xl font-bold">{item.title}</h3>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="font-semibold text-[#557078]">{label}</span>
      <span className="max-w-[220px] text-right font-bold">{value}</span>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#dff1f4] p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-[#557078]">{label}</p>
      <p className="mt-1 font-bold">{value}</p>
    </div>
  );
}

function EniroLogo() {
  return (
    <svg className="h-[34px] w-[136px] text-white" viewBox="0 0 284 71" xmlns="http://www.w3.org/2000/svg" aria-label="Eniro" role="img">
      <path
        fill="currentColor"
        d="M283.5 35.4c0 19.6-15.9 35.4-35.4 35.4V58.1c12.5 0 22.7-10.2 22.7-22.7s-10.2-22.7-22.7-22.7-22.7 10.2-22.7 22.7h-12.8C212.6 15.9 228.5 0 248 0s35.5 15.9 35.5 35.4zM180 29.1v39.7h12.8V29.1c0-9 7.3-16.3 16.3-16.3V0C193 0 180 13 180 29.1zm-14.9-27h-12.8v66.6h12.8V2.1zM108.4 0c-16 0-29.1 13-29.1 29.1v39.7h12.8V29.1c0-9 7.3-16.3 16.3-16.3s16.3 7.3 16.3 16.3v39.7h12.8V29.1c0-16.1-13-29.1-29.1-29.1zm-73 0C15.9 0 0 15.9 0 35.4 0 55 15.9 70.9 35.4 70.9V58.1c-12.5 0-22.7-10.2-22.7-22.7s10.2-22.7 22.7-22.7c10.3 0 19 6.9 21.8 16.3H29.1v12.8h41.2c.4-2.1.6-4.2.6-6.4C70.9 15.9 55 0 35.4 0z"
      />
    </svg>
  );
}
