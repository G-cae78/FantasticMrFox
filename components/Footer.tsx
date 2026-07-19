import Link from "next/link";
import Image from "next/image";

const PHONE_DISPLAY = "+234 817 125 9809";
const PHONE_TEL = "+2348171259809";
const EMAIL = "fabechydraulics@gmail.com";

export default function Footer() {
  return (
    <footer className="bg-navy text-cream/70 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 grid gap-10 sm:grid-cols-3">
        <div>
          <Image
            src="/images/FabecLogo.png"
            alt="FABEC Hydraulics and Supply Company Limited"
            width={44}
            height={38}
            className="h-10 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed max-w-xs">
            Manufacture and supply of hydraulic hoses, fittings, and certified
            pressure testing for oilfield service operations in the
            Niger Delta and beyond.
          </p>
        </div>

        <div>
          <h3 className="font-display uppercase tracking-widest2 text-xs text-gold mb-4">
            Navigate
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-gold transition-colors">About</Link></li>
            <li><Link href="/services" className="hover:text-gold transition-colors">Services</Link></li>
            <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display uppercase tracking-widest2 text-xs text-gold mb-4">
            Reach Us
          </h3>
          <ul className="space-y-2 text-sm font-mono">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="hover:text-gold transition-colors">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="hover:text-gold transition-colors">
                {EMAIL}
              </a>
            </li>
            <li className="text-cream/60">Port Harcourt, Rivers State, Nigeria</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-cream/50">
          <span>&copy; {new Date().getFullYear()} FABEC Hydraulics and Supply Company Limited.</span>
          <span>All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
