import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Fuel, Gauge, Settings2, Calendar } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import {
  vehicles,
  brands,
  bodyTypes,
  fuelTypes,
  transmissions,
  formatMiles,
  formatPrice,
  type Vehicle,
} from "@/lib/vehicles";

export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "Inventory — Dream Toys" },
      { name: "description", content: "Browse our full inventory of quality pre-owned vehicles." },
      { property: "og:title", content: "Inventory — Dream Toys" },
      { property: "og:description", content: "Filter by brand, price, year, fuel, and more." },
    ],
  }),
  component: Inventory,
});

const PAGE_SIZE = 12;

function Inventory() {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState<string>("All");
  const [body, setBody] = useState<string>("All");
  const [fuel, setFuel] = useState<string>("All");
  const [tx, setTx] = useState<string>("All");
  const [year, setYear] = useState<string>("All");
  const [price, setPrice] = useState<number>(60000);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      if (query && !v.name.toLowerCase().includes(query.toLowerCase())) return false;
      if (brand !== "All" && v.brand !== brand) return false;
      if (body !== "All" && v.body !== body) return false;
      if (fuel !== "All" && v.fuel !== fuel) return false;
      if (tx !== "All" && v.transmission !== tx) return false;
      if (year !== "All" && String(v.year) !== year) return false;
      if (v.price > price) return false;
      return true;
    });
  }, [query, brand, body, fuel, tx, year, price]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const slice = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const years = Array.from(new Set(vehicles.map((v) => v.year))).sort((a, b) => b - a);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <section className="bg-muted py-10">
        <div className="mx-auto max-w-[1400px] px-6">
          <h1 className="text-3xl font-bold md:text-4xl">Inventory</h1>
          <p className="mt-2 text-muted-foreground">{filtered.length} vehicles available</p>
          <div className="relative mt-6 max-w-2xl">
            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name…"
              className="h-12 w-full rounded-full border border-border bg-white pl-14 pr-5 text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-8 px-6 py-10 lg:grid-cols-[280px_1fr]">
        {/* Filters */}
        <aside className="space-y-6 rounded-2xl border border-border bg-white p-6 lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-lg font-bold">Filters</h2>
          <Select label="Brand" value={brand} options={["All", ...brands]} onChange={(v) => { setBrand(v); setPage(1); }} />
          <Select label="Body Type" value={body} options={["All", ...bodyTypes]} onChange={(v) => { setBody(v); setPage(1); }} />
          <Select label="Year" value={year} options={["All", ...years.map(String)]} onChange={(v) => { setYear(v); setPage(1); }} />
          <Select label="Fuel Type" value={fuel} options={["All", ...fuelTypes]} onChange={(v) => { setFuel(v); setPage(1); }} />
          <Select label="Transmission" value={tx} options={["All", ...transmissions]} onChange={(v) => { setTx(v); setPage(1); }} />
          <div>
            <label className="text-xs font-medium text-muted-foreground">Max Price</label>
            <input
              type="range"
              min={10000}
              max={60000}
              step={1000}
              value={price}
              onChange={(e) => { setPrice(Number(e.target.value)); setPage(1); }}
              className="mt-2 w-full accent-black"
            />
            <div className="mt-1 text-sm font-semibold">{formatPrice(price)}</div>
          </div>
        </aside>

        {/* Grid */}
        <div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {slice.map((v) => (
              <VehicleCard key={v.id} v={v} />
            ))}
            {slice.length === 0 && (
              <div className="col-span-full rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
                No vehicles match your filters.
              </div>
            )}
          </div>

          {/* Pagination */}
          {pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage(Math.max(1, current - 1))}
                disabled={current === 1}
                className="rounded-full border border-border px-4 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`h-10 w-10 rounded-full text-sm font-medium ${
                    p === current ? "bg-black text-white" : "border border-border hover:bg-muted"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage(Math.min(pages, current + 1))}
                disabled={current === pages}
                className="rounded-full border border-border px-4 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 h-10 w-full rounded-lg border border-border bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function VehicleCard({ v }: { v: Vehicle }) {
  return (
    <Link
      to="/vehicle/$id"
      params={{ id: v.id }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={v.image}
          alt={v.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold leading-tight">{v.name}</h3>
            <p className="text-xs text-muted-foreground">{v.year} · {v.body}</p>
          </div>
          <div className="text-lg font-extrabold">{formatPrice(v.price)}</div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Gauge className="h-3 w-3" />{formatMiles(v.mileage)}</span>
          <span className="flex items-center gap-1"><Fuel className="h-3 w-3" />{v.fuel}</span>
          <span className="flex items-center gap-1"><Settings2 className="h-3 w-3" />{v.transmission}</span>
          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{v.year}</span>
        </div>
        <div className="mt-5 flex h-10 items-center justify-center rounded-full bg-black text-sm font-semibold text-white transition group-hover:bg-black/90">
          View Details
        </div>
      </div>
    </Link>
  );
}
