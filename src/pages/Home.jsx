import React, { useState, useEffect, useRef } from "react";
import { Phone, Mail, MapPin, Check, Menu, X, ChevronRight } from "lucide-react";
import { sendToEmail } from "@/lib/formsubmit";

const LOGO_URL = "https://media.base44.com/images/public/69ea2ab869ddd86355d30c85/44a2e42ac_image.png";
const HERO_BG = "https://media.base44.com/images/public/69ea2ab869ddd86355d30c85/a530f7c5f_image.png";

const navLinks = [
  { label: "Sākums", href: "#sakums" },
  { label: "Par mums", href: "#par-mums" },
  { label: "Pakalpojumi", href: "#pakalpojumi" },
  { label: "Cenas", href: "#cenas" },
  { label: "Kontakti", href: "#kontakti" },
];

function scrollTo(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-sm">
      <div className="max-w-5xl mx-auto px-5 h-20 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => scrollTo("#sakums")} className="flex items-center">
          <img src="https://media.base44.com/images/public/69ea2ab869ddd86355d30c85/28860bbc9_Screenshot2026-04-24at145714.png" alt="SIA Bona Ratio logotips" className="h-12 w-auto" fetchpriority="high" />
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#kontakti")}
            className="ml-2 text-sm font-semibold px-5 py-2 bg-white text-primary rounded hover:bg-white/90 transition-colors"
          >
            Sazināties
          </button>
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 text-white/80" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-primary border-t border-white/20 px-5 py-4 flex flex-col gap-3">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => { scrollTo(l.href); setOpen(false); }}
              className="text-left text-base font-medium text-white/80 hover:text-white py-1"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => { scrollTo("#kontakti"); setOpen(false); }}
            className="mt-1 text-base font-semibold px-5 py-3 bg-white text-primary rounded text-center hover:bg-white/90"
          >
            Sazināties
          </button>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="sakums"
      className="relative pt-16 min-h-[88vh] flex items-center overflow-hidden"
    >
      {/* Background with red gradient overlay */}
      <div className="absolute inset-0">
        <img src={HERO_BG} alt="Grāmatvedības birojs – SIA Bona Ratio fons" className="w-full h-full object-cover" fetchpriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>

      <div className="relative max-w-5xl mx-auto px-5 py-20">
        <div className="max-w-xl">
          {/* Logo mark on hero for mobile context */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/15 border border-white/30 rounded text-xs font-medium text-white mb-7 tracking-wide">
            VID licences nr. AGL 0000106
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-snug mb-5">
            Grāmatvedības pakalpojumi{" "}
            <span className="text-white/90">Jūsu biznesam</span>
          </h1>

          <p className="text-lg text-white/80 leading-relaxed mb-9">
            Droša un profesionāla grāmatvedība ar individuālu pieeju.
          </p>

          <button
            onClick={() => scrollTo("#kontakti")}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary rounded font-semibold text-base hover:bg-white/90 transition-colors"
          >
            Sazināties
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────
function Divider() {
  return <div className="max-w-5xl mx-auto px-5"><div className="h-px bg-border" /></div>;
}

// ─── Par uzņēmumu ─────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="par-mums" className="py-20 bg-[#e0e0e0]">
      <div className="max-w-5xl mx-auto px-5">
        <SectionLabel>Par uzņēmumu</SectionLabel>
        <h2 className="text-4xl font-bold text-foreground mt-2 mb-8">SIA Bona Ratio</h2>

        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/75">
          <p>
            Labdien,<br />
            esmu <strong className="text-foreground">Gunta Kalniņa</strong>.
          </p>
          <p>
            2011. gadā, izmantojot savas zināšanas un pieredzi, sekojot līdzi laikam un
            nepārtraukti pilnveidojoties, izveidoju grāmatvedības ārpakalpojumu uzņēmumu{" "}
            <strong className="text-foreground">SIA Bona Ratio</strong>.
          </p>
          <p>
            Uzņēmuma nosaukums latīņu valodā nozīmē{" "}
            <em className="text-foreground">"vislabākā uzskaite"</em>.
          </p>
          <p>
            Mēs nodrošinām grāmatvedības pakalpojumus biznesam, izmantojot augstas klases
            biznesa vadības un resursu programmu <strong className="text-foreground">Visma Horizon</strong>.
          </p>
          <p>Mūsu profesionālā darbība ir civiltiesiski apdrošināta.</p>
          <p>
            Mūsu klients ir progresīvs un uz attīstību vērsts uzņēmējs, kurš domā ne tikai
            par izdzīvošanu, bet arī par izaugsmi.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Pakalpojumi ──────────────────────────────────────────────────────────────
function Services() {
  const items = [
    "Pilna cikla grāmatvedība",
    "Nodokļu aprēķini un atskaites",
    "Gada pārskatu sagatavošana",
    "Konsultācijas finanšu jautājumos",
  ];

  return (
    <section id="pakalpojumi" className="py-20 bg-[#f0f0f0]">
      <div className="max-w-5xl mx-auto px-5">
        <SectionLabel>Pakalpojumi</SectionLabel>
        <h2 className="text-4xl font-bold text-foreground mt-2 mb-10">Ko mēs piedāvājam</h2>

        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
          {items.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 bg-white rounded-lg px-5 py-4 border border-border/50"
            >
              <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-primary" />
              </div>
              <span className="text-base font-medium text-foreground leading-snug">{item}</span>
            </div>
          ))}
        </div>

        <p className="mt-7 text-base text-muted-foreground italic">
          Individuāla pieeja katram klientam.
        </p>
      </div>
    </section>
  );
}

// ─── Cenas ────────────────────────────────────────────────────────────────────
function Pricing() {
  const pricingFactors = ["darbības nozari", "darījumu apjomu un sarežģītību"];
  const pricingTypes = ["fiksētas", "mainīgas (katru mēnesi aprēķinātas pēc dokumentu apjoma)"];

  return (
    <section id="cenas" className="py-20 bg-[#e0e0e0]">
      <div className="max-w-5xl mx-auto px-5">
        <SectionLabel>Cenas</SectionLabel>
        <h2 className="text-4xl font-bold text-foreground mt-2 mb-6">
          Individuāla cena katram klientam
        </h2>

        <div className="max-w-lg space-y-6">
          <div>
            <p className="text-lg text-foreground/70 mb-3 leading-relaxed">
              Cenas tiek aprēķinātas individuāli, izvērtējot:
            </p>
            <ul className="space-y-2">
              {pricingFactors.map((f) => (
                <li key={f} className="flex items-center gap-3 text-base text-foreground/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-lg text-foreground/70 mb-3 leading-relaxed">
              Cenas var būt:
            </p>
            <ul className="space-y-2">
              {pricingTypes.map((f) => (
                <li key={f} className="flex items-center gap-3 text-base text-foreground/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-1">
            <p className="text-base text-foreground/80">
              <strong className="text-foreground">Minimālā cena:</strong> 60 EUR mēnesī
            </p>
            <p className="text-base text-foreground/80">
              <strong className="text-foreground">Saimnieciskās darbības veicējiem (pašnodarbinātajiem):</strong> 25 EUR mēnesī
            </p>
          </div>
        </div>

        <button
          onClick={() => scrollTo("#kontakti")}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          Sazinieties, lai saņemtu piedāvājumu
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

// ─── Kontakti ─────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    try {
      await sendToEmail("bona.ratio@gmail.com", {
        _subject: `Jauns pieteikums no mājaslapas – ${form.name}`,
        _replyto: form.email,
        Vārds: form.name,
        "E-pasts": form.email,
        Ziņojums: form.message,
      });
      setSent(true);
    } catch {
      setError(true);
    }
    setSending(false);
  };

  return (
    <section id="kontakti" className="py-20 bg-[#f0f0f0]">
      <div className="max-w-5xl mx-auto px-5">
        <SectionLabel>Kontakti</SectionLabel>
        <h2 className="text-4xl font-bold text-foreground mt-2 mb-10">Sazinieties ar mums</h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
          {/* Company & phone */}
          <div className="bg-white rounded-xl border border-border/50 p-7 space-y-6">
            <div>
              <p className="font-semibold text-foreground text-lg">SIA Bona Ratio</p>
              <p className="text-base text-muted-foreground mt-0.5">Reģ. nr.: 40103426622</p>
            </div>

            <div className="space-y-4">
              <ContactRow icon={<Phone className="w-4 h-4 text-primary" />} label="Tālrunis">
                <a href="tel:+37128352380" className="block text-base font-medium hover:text-primary transition-colors">
                  Gunta: +371 28352380
                </a>
              </ContactRow>

              <ContactRow icon={<Mail className="w-4 h-4 text-primary" />} label="E-pasts">
                <a
                  href="mailto:bona.ratio@gmail.com"
                  className="text-base font-medium hover:text-primary transition-colors"
                >
                  bona.ratio@gmail.com
                </a>
              </ContactRow>
            </div>
          </div>

          {/* Address */}
          <div className="bg-white rounded-xl border border-border/50 overflow-hidden">
            <div className="p-7 pb-4">
              <ContactRow icon={<MapPin className="w-4 h-4 text-primary" />} label="Biroja adrese">
                <p className="text-base font-medium">Pils iela 5, Tukums, LV-3101</p>
              </ContactRow>
            </div>
            <iframe
              title="Bona Ratio karte"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2173.0!2d23.1527!3d56.9676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46eee4b0b0b0b0b1%3A0x0!2sPils+iela+5%2C+Tukums%2C+LV-3101!5e0!3m2!1slv!2slv!4v1700000000000!5m2!1slv!2slv"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Contact form */}
        <div className="mt-10 max-w-3xl bg-white rounded-xl border border-border/50 p-7">
          <h3 className="text-lg font-semibold text-foreground mb-5">Rakstiet mums</h3>
          {sent ? (
            <p className="text-base text-primary font-medium">Paldies! Ziņa nosūtīta. Atbildēsim pēc iespējas ātrāk.</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Vārds</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-border rounded-md px-3 py-2 text-base focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Jūsu vārds"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">E-pasts</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-border rounded-md px-3 py-2 text-base focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="jusu@epasts.lv"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Ziņojums</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-border rounded-md px-3 py-2 text-base focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  placeholder="Jūsu ziņojums..."
                />
              </div>
              {error && (
                <p role="alert" className="text-sm text-red-700">
                  Neizdevās nosūtīt ziņu. Lūdzu, rakstiet uz bona.ratio@gmail.com vai zvaniet.
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                {sending ? "Sūta…" : "Nosūtīt"}
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-6 bg-primary">
      <div className="max-w-5xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-sm text-white/80">
          © {new Date().getFullYear()} SIA Bona Ratio
        </span>
        <span className="text-sm text-white/60">VID licences nr. AGL 0000106</span>
      </div>
    </footer>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-4 h-0.5 bg-primary rounded-full" />
      <span className="text-xs font-semibold text-primary uppercase tracking-widest">
        {children}
      </span>
    </div>
  );
}

function ContactRow({ icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center shrink-0 mt-0.5">
        {icon}
      </div>
      <div>
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        {children}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Services />
      <Divider />
      <Pricing />
      <Divider />
      <Contact />
      <Footer />
    </div>
  );
}