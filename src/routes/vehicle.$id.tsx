import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Fuel, Gauge, Settings2, Calendar, Check, Phone, CalendarDays, MapPin, Star } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { vehicles, formatMiles, formatPrice } from "@/lib/vehicles";
import { VehicleCard } from "./inventory";

export const Route = createFileRoute("/vehicle/$id")({
  loader: ({ params }) => {
    const v = vehicles.find((x) => x.id === params.id);
    if (!v) throw notFound();
    return { vehicle: v };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.vehicle.year} ${loaderData?.vehicle.name} — Dream Toys` },
      { name: "description", content: `Pre-owned ${loaderData?.vehicle.name} for sale at Dream Toys.` },
      { property: "og:title", content: `${loaderData?.vehicle.year} ${loaderData?.vehicle.name}` },
      { property: "og:image", content: loaderData?.vehicle.image },
    ],
  }),
  component: VehicleDetails,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center">Vehicle not found.</div>
  ),
});

const features = [
  "Bluetooth", "Backup Camera", "Apple CarPlay", "Android Auto",
  "Heated Seats", "Sunroof", "Lane Assist", "Adaptive Cruise",
  "Blind Spot Monitor", "Keyless Entry", "Premium Sound", "Navigation",
];

function VehicleDetails() {
  const { vehicle: v } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const gallery = [v.image, v.image, v.image, v.image];
  const similar = vehicles.filter((x) => x.body === v.body && x.id !== v.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <div className="mx-auto max-w-[1400px] px-6 py-8">
        <nav className="text-sm text-muted-foreground">
          <Link to="/" className="hover:underline">Home</Link>
          {" / "}
          <Link to="/inventory" className="hover:underline">Inventory</Link>
          {" / "}
          <span className="text-foreground">{v.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Gallery */}
          <div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img src={gallery[active]} alt={v.name} className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`aspect-[4/3] overflow-hidden rounded-lg border-2 transition ${
                    i === active ? "border-black" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground">{v.year} · {v.body}</p>
              <h1 className="mt-1 text-3xl font-bold md:text-4xl">{v.name}</h1>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-4xl font-extrabold">{formatPrice(v.price)}</span>
                <span className="text-sm text-muted-foreground">or ${Math.round(v.price / 60)}/mo</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Spec icon={<Gauge className="h-4 w-4" />} label="Mileage" value={formatMiles(v.mileage)} />
              <Spec icon={<Fuel className="h-4 w-4" />} label="Fuel" value={v.fuel} />
              <Spec icon={<Settings2 className="h-4 w-4" />} label="Transmission" value={v.transmission} />
              <Spec icon={<Calendar className="h-4 w-4" />} label="Year" value={String(v.year)} />
            </div>

            <div className="flex flex-col gap-3">
              <button className="h-12 rounded-full bg-black text-sm font-semibold text-white hover:bg-black/90">
                <Phone className="mr-2 inline h-4 w-4" /> Contact Seller
              </button>
              <button className="h-12 rounded-full border border-black bg-white text-sm font-semibold text-black hover:bg-muted">
                <CalendarDays className="mr-2 inline h-4 w-4" /> Schedule Test Drive
              </button>
            </div>

            {/* Seller card */}
            <div className="rounded-2xl border border-border bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 font-bold text-white">
                  DT
                </div>
                <div>
                  <p className="font-semibold">Dream Toys Certified Dealer</p>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> 4.9 · 1,284 sales
                  </p>
                </div>
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" /> 1200 Market St, San Francisco, CA
              </p>
            </div>
          </div>
        </div>

        {/* Description + Features + Specs */}
        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <Section title="Description">
              <p className="text-muted-foreground leading-relaxed">
                This {v.year} {v.name} has been thoroughly inspected and certified by our team.
                With {formatMiles(v.mileage)} on the odometer and a clean history, it's ready for
                its next chapter. Equipped with a {v.transmission.toLowerCase()} transmission and
                {" "}{v.fuel.toLowerCase()} powertrain, it delivers reliable everyday performance and comfort.
              </p>
            </Section>

            <Section title="Specifications">
              <dl className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {[
                  ["Make", v.brand],
                  ["Model", v.name.replace(v.brand, "").trim()],
                  ["Year", v.year],
                  ["Body Type", v.body],
                  ["Fuel Type", v.fuel],
                  ["Transmission", v.transmission],
                  ["Mileage", formatMiles(v.mileage)],
                  ["VIN", `1HG${v.id.toUpperCase()}${v.year}`],
                ].map(([k, val]) => (
                  <div key={k} className="flex justify-between border-b border-border py-2 text-sm">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-medium">{val}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="Features">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    {f}
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </div>

        {/* Similar */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold">Similar vehicles</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => (
              <VehicleCard key={s.id} v={s} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function Spec({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white p-4">
      <div className="flex items-center gap-1 text-xs text-muted-foreground">{icon}{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}
