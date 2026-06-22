import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ChevronDown, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import budgetCar from "@/assets/budget-car.png";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dream Toys — Find Quality Pre-Owned Cars" },
      { name: "description", content: "Browse trusted used vehicles at competitive prices." },
      { property: "og:title", content: "Dream Toys" },
      { property: "og:description", content: "Find quality pre-owned cars near you." },
    ],
  }),
  component: Index,
});

const brands = ["Tesla", "BMW", "Audi", "Mercedes", "Porsche", "Toyota", "Honda", "Hyundai"];
const types = ["SUV", "Sedan", "Coupe", "Convertible", "Hatchback", "Wagon"];

const resources = {
  "Helpful links": ["Tools", "Rankings", "Reviews", "Comparisons"],
  "Used cars": ["Used SUVs", "Used Sedans", "Certified Pre-Owned", "Used EVs"],
  "New cars": ["New SUVs", "New Sedans", "New Trucks", "New EVs"],
};

function Index() {
  const [heroTab, setHeroTab] = useState("Used");
  const [resTab, setResTab] = useState<keyof typeof resources>("Helpful links");
  const [openRow, setOpenRow] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero */}
      <section className="relative h-[calc(100vh-64px)] min-h-[560px] w-full overflow-hidden">
        <img src={heroImg} alt="Used cars at a trusted dealership lot" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <div className="relative z-10 flex h-full flex-col items-center px-6 pt-20 text-center text-white">
          <h1 className="max-w-4xl text-5xl font-extrabold leading-tight md:text-6xl">
            Find Quality Pre-Owned Cars Near You
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            Browse trusted used vehicles at competitive prices.
          </p>
          <div className="relative mt-8 w-full max-w-2xl">
            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-black/60" />
            <input
              placeholder="Search by brand, model, or type"
              className="h-14 w-full rounded-full bg-white pl-14 pr-5 text-base text-black placeholder:text-black/50 focus:outline-none"
            />
          </div>
          <div className="mt-auto mb-12 flex gap-10 text-lg">
            {["New", "Used", "Hybrid"].map((t) => (
              <button
                key={t}
                onClick={() => setHeroTab(t)}
                className={`pb-1 ${heroTab === t ? "border-b-2 border-white font-semibold" : "border-b-2 border-transparent"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by brand or type */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <h2 className="text-3xl font-bold">Shop by brand or type</h2>

          <div className="mt-8 flex items-center gap-4">
            <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-white shadow-sm hover:bg-muted">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex flex-1 gap-6 overflow-x-auto scrollbar-hide">
              {brands.map((b) => (
                <div key={b} className="flex shrink-0 flex-col items-center gap-2">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground/70">
                    {b.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium">{b}</span>
                </div>
              ))}
              <Link to="/inventory" className="flex shrink-0 flex-col items-center gap-2">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-border bg-white">
                  <ArrowRight className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">See all</span>
              </Link>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-white shadow-sm hover:bg-muted">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex flex-1 gap-5 overflow-x-auto scrollbar-hide">
              {types.map((t) => (
                <Link
                  to="/inventory"
                  key={t}
                  className="flex h-44 w-64 shrink-0 flex-col justify-between rounded-2xl bg-muted p-5 transition hover:shadow-lg"
                >
                  <span className="text-lg font-semibold">{t}s</span>
                  <div className="h-20 w-full rounded-lg bg-gradient-to-br from-white to-muted-foreground/10" />
                </Link>
              ))}
            </div>
            <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-white shadow-sm hover:bg-muted">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Shop by budget */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-[1400px] px-6">
          <h2 className="text-3xl font-bold">Shop by budget</h2>
          <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
            <img src={budgetCar} alt="Pre-owned sedan" className="w-full" loading="lazy" />
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Down payment" value="$2,500" />
                <Field label="Monthly payment" value="$1,000" />
              </div>
              <div className="mt-4">
                <Field label="Credit score" value="Good (670-739)" dropdown />
              </div>
              <Link
                to="/inventory"
                className="mt-6 flex h-14 w-full items-center justify-center rounded-full bg-black text-base font-semibold text-white hover:bg-black/90"
              >
                See your matches
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1100px] px-6">
          <h2 className="text-center text-4xl font-bold">Resources</h2>
          <div className="mt-10 flex justify-center gap-16 border-b border-border">
            {(Object.keys(resources) as Array<keyof typeof resources>).map((t) => (
              <button
                key={t}
                onClick={() => setResTab(t)}
                className={`pb-3 text-base ${
                  resTab === t ? "border-b-4 border-sky-500 font-bold text-foreground" : "text-muted-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-2">
            {resources[resTab].map((row) => (
              <div key={row} className="border-b border-border">
                <button
                  onClick={() => setOpenRow(openRow === row ? null : row)}
                  className="flex w-full items-center justify-between py-6 text-left text-lg font-bold"
                >
                  {row}
                  <ChevronDown className={`h-5 w-5 transition-transform ${openRow === row ? "rotate-180" : ""}`} />
                </button>
                {openRow === row && (
                  <div className="pb-6 text-muted-foreground">
                    Browse our {row.toLowerCase()} to learn more about your next car.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Field({ label, value, dropdown }: { label: string; value: string; dropdown?: boolean }) {
  return (
    <div className="relative rounded-md border border-border px-3 py-2">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-base font-medium">{value}</div>
      {dropdown && <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />}
    </div>
  );
}
