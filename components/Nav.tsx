import Link from "next/link";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#websites", label: "Websites" },
  { href: "#experience", label: "Experience" },
];

export default function Nav({ home = true }: { home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <header className="nav">
      <Link href="/" className="logo" aria-label="Akhil Nair, home">
        AKHIL<span>.</span>
      </Link>
      <nav aria-label="Main">
        <ul className="nav-links">
          <li>
            <Link href="/" className="is-home">
              Home
            </Link>
          </li>
          {links.map((l) => (
            <li key={l.href}>
              <a href={`${base}${l.href}`}>{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="btn btn-dark btn-sm" href={`${base}#contact`}>
        Let&apos;s talk
      </a>
    </header>
  );
}
