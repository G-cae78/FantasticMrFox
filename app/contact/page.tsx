import ImageCarousel from "@/components/ImageCarousel";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | FABEC Hydraulics and Supply Company Limited",
  description:
    "Get in touch with Fabec Hydraulics and Supply Company Limited in Port Harcourt, Rivers State, for hose, fittings, and pressure testing.",
};

const PHONE_DISPLAY = "+234 817 125 9809";
const PHONE_TEL = "+2348171259809";
const EMAIL = "fabechydraulics@gmail.com";

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-cream min-h-[320px] sm:min-h-[380px] flex items-end">
        <ImageCarousel
          images={[
            { src: "/images/FabecWork6.jpeg", alt: "Fabec technicians handling hose and fittings in the yard" },
            { src: "/images/FabecWork4.jpeg", alt: "Fabec technicians working with hose equipment in the yard" },
          ]}
          interval={5000}
          className="absolute inset-0"
          imageClassName="brightness-90 saturate-110 scale-105"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/20" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-navy/85 via-transparent to-navy/25" />

        <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 w-full">
          <p className="font-mono text-xs tracking-widest2 uppercase text-gold mb-4">
            Contact
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold max-w-2xl leading-tight">
            Tell us what you need, we'll get back to you fast.
          </h1>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-display uppercase tracking-widest2 text-xs text-goldmuted mb-3">
                Call or Email
              </h2>
              <a href={`tel:${PHONE_TEL}`} className="block font-mono text-lg text-ink hover:text-goldmuted transition-colors">
                {PHONE_DISPLAY}
              </a>
              <a href={`mailto:${EMAIL}`} className="block font-mono text-lg text-ink hover:text-goldmuted transition-colors mt-1">
                {EMAIL}
              </a>
            </div>

            <div>
              <h2 className="font-display uppercase tracking-widest2 text-xs text-goldmuted mb-3">
                Location
              </h2>
              <p className="text-ink/80 leading-relaxed">
                Port Harcourt, Rivers State, Nigeria
                {/* TODO: add the full street address here */}
              </p>
            </div>

            <div>
              <h2 className="font-display uppercase tracking-widest2 text-xs text-goldmuted mb-3">
                Hours
              </h2>
              <p className="text-ink/80 leading-relaxed">
                Monday – Friday, 8:00 AM – 5:00 PM
                {/* TODO: confirm real hours */}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
