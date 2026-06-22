import { Link } from "@tanstack/react-router";
import { ChevronDown, Search, UserCircle2 } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black text-white">
      <div className="mx-auto flex max-w-[1400px] items-center gap-6 px-6 py-3">
        <Link to="/" className="text-2xl font-bold tracking-tight">
          Dream
          <span className="bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
            Toys
          </span>
        </Link>
        <nav className="ml-8 hidden items-center gap-6 text-sm font-medium md:flex">
          {["New", "Used", "Electric", "Research"].map((l) => (
            <button key={l} className="flex items-center gap-1 hover:text-white/80">
              {l} <ChevronDown className="h-3 w-3" />
            </button>
          ))}
          <Link
            to="/inventory"
            className="hover:text-white/80"
            activeProps={{ className: "text-white underline underline-offset-4" }}
          >
            Inventory
          </Link>
          <button className="hover:text-white/80">Sell Your Car</button>
        </nav>
        <div className="relative ml-auto hidden max-w-xl flex-1 lg:block">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-black/60" />
          <input
            placeholder="Search"
            className="h-11 w-full rounded-full bg-white pl-11 pr-4 text-sm text-black placeholder:text-black/50 focus:outline-none"
          />
        </div>
        <div className="h-6 w-px bg-white/30" />
        <button className="flex items-center gap-2 text-sm font-medium">
          Sign up <UserCircle2 className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
