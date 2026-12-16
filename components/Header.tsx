"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { restaurant } from "@/lib/data";

const links = [
  { href: "/#o-nama", label: "O nama" },
  { href: "/meni", label: "Meni" },
  { href: "/proslave", label: "Proslave" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`header ${scrolled || open ? "header--solid" : ""}`}>
      <div className="header__inner">
        <Link href="/" className="header__logo" aria-label="N-Tren početna">
          <Image src="/logo.png" alt="N-Tren" width={56} height={56} priority />
          <span>N-Tren</span>
        </Link>

        <nav className={`nav ${open ? "nav--open" : ""}`} aria-label="Glavna navigacija">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav__link">
              {l.label}
            </Link>
          ))}
          <a href={restaurant.phoneHref} className="btn btn--outline nav__cta">
            Rezervacije
          </a>
        </nav>

        <button
          className={`burger ${open ? "burger--open" : ""}`}
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
