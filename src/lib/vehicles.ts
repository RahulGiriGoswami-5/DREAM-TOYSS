import suv from "@/assets/car-suv.jpg";
import sedan from "@/assets/car-sedan.jpg";
import hatch from "@/assets/car-hatch.jpg";
import truck from "@/assets/car-truck.jpg";
import budget from "@/assets/budget-car.png";

export type Vehicle = {
  id: string;
  name: string;
  year: number;
  mileage: number;
  fuel: "Gasoline" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Automatic" | "Manual";
  price: number;
  body: "SUV" | "Sedan" | "Hatchback" | "Truck" | "Coupe" | "Wagon";
  brand: string;
  image: string;
};

const pool = [
  { body: "SUV", image: suv, brands: ["Toyota Highlander", "Honda Pilot", "Hyundai Santa Fe", "Mazda CX-5"] },
  { body: "Sedan", image: sedan, brands: ["Toyota Camry", "Honda Accord", "Hyundai Elantra", "Nissan Altima"] },
  { body: "Hatchback", image: hatch, brands: ["Volkswagen Golf", "Mazda 3", "Kia Rio", "Honda Fit"] },
  { body: "Truck", image: truck, brands: ["Ford F-150", "Chevrolet Silverado", "Ram 1500", "Toyota Tacoma"] },
  { body: "Coupe", image: budget, brands: ["BMW 4 Series", "Audi A5", "Lexus RC", "Infiniti Q60"] },
  { body: "Wagon", image: suv, brands: ["Subaru Outback", "Audi A4 Allroad", "Volvo V60", "Mercedes E-Class"] },
] as const;

const fuels = ["Gasoline", "Hybrid", "Diesel", "Electric"] as const;
const trans = ["Automatic", "Manual"] as const;

export const vehicles: Vehicle[] = Array.from({ length: 30 }, (_, i) => {
  const cat = pool[i % pool.length];
  const name = cat.brands[i % cat.brands.length];
  const year = 2018 + (i % 7);
  return {
    id: `v-${i + 1}`,
    name,
    year,
    mileage: 12000 + ((i * 4137) % 90000),
    fuel: fuels[i % fuels.length],
    transmission: trans[i % 2],
    price: 12000 + ((i * 1873) % 38000),
    body: cat.body,
    brand: name.split(" ")[0],
    image: cat.image,
  };
});

export const brands = Array.from(new Set(vehicles.map((v) => v.brand))).sort();
export const bodyTypes: Vehicle["body"][] = ["SUV", "Sedan", "Hatchback", "Truck", "Coupe", "Wagon"];
export const fuelTypes = [...fuels];
export const transmissions = [...trans];

export const formatPrice = (n: number) => `$${n.toLocaleString()}`;
export const formatMiles = (n: number) => `${n.toLocaleString()} mi`;
