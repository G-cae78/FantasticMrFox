"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

// TODO: replace with the real phone number
const PHONE_DISPLAY = "+234 817 125 9809";
const PHONE_TEL = "+2348171259809";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy text-cream border-b border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-16 sm:h-[4.75rem] items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <Image
              src="/images/FabecLogo.png"
              alt="FABEC Hydraulics and Supply Company Limited"
              width={44}
              height={38}
              className="h-9 w-auto sm:h-10"
              priority
            />
            <span className="hidden sm:flex flex-col leading-none min-w-0">
              <span className="font-display text-lg font-semibold tracking-wide text-cream">
                FABEC
              </span>
              <span className="font-mono text-[9px] tracking-widest2 text-cream/60 uppercase whitespace-nowrap">
                Hydraulics &amp; Supply Company Limited
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-display text-sm uppercase tracking-widest2 text-cream/80 hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${PHONE_TEL}`}
              className="font-mono text-sm text-cream/90 hover:text-gold transition-colors"
            >
              {PHONE_DISPLAY}
            </a>
            <Link
              href="/contact"
              className="bg-gold hover:bg-goldmuted text-navy font-display uppercase tracking-widest2 text-sm px-5 py-2.5 transition-colors"
            >
              Get a Quote
            </Link>
          </div>

          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex flex-col gap-1.5 p-3 -mr-3"
          >
            <span
              className={`block h-0.5 w-6 bg-cream transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`block h-0.5 w-6 bg-cream transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`block h-0.5 w-6 bg-cream transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-navy2">
          <nav className="flex flex-col px-5 py-4 gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display uppercase tracking-widest2 text-cream/80 hover:text-gold py-4 text-base border-b border-white/5"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${PHONE_TEL}`}
              className="font-mono text-sm text-gold py-4"
            >
              Call {PHONE_DISPLAY}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
