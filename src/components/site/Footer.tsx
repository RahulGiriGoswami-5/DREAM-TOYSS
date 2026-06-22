export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-16 md:grid-cols-4">
        <Col title="Products" links={["Used", "New", "Sell Your Car", "EV", "Family"]} />
        <Col title="Resources" links={["Blog", "FAQ", "Contact Us"]} />
        <Col title="Work With Us" links={["Dealers", "OEM", "Partners"]} />
        <Col title="About" links={["Dream Toys, Inc.", "Team", "Careers", "Press", "Developers"]} />
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Dream Toys. All rights reserved.
      </div>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="text-xl font-bold">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="underline-offset-4 hover:underline">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
