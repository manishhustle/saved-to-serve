import React from "react";
import { Link } from "react-router-dom";
import {
  Flame,
  ShieldCheck,
  HeartHandshake,
  PhoneCall,
  Hospital,
  ArrowUpRight,
  Phone,
  Mail,
  MessageCircle,
  Share2,
  Lock,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import SavedToServeLogo from "./SavedToServeLogo";

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  const socialLinks = [
    {
      name: "WhatsApp Crisis Line",
      href: "https://wa.me/250724359185",
      icon: MessageCircle,
    },
    {
      name: "Emergency Voice Call",
      href: "tel:+250724359185",
      icon: Phone,
    },
    {
      name: "Founder Direct Email",
      href: "mailto:buginnocent12@gmail.com",
      icon: Mail,
    },
  ];

  return (
    <footer className="bg-obsidian text-ivory border-t border-ivory/10 transition-colors duration-400">
      {/* Top Banner: Emergency & Hospital Bridge Notice */}
      <div className="bg-obsidian-surface border-b border-ivory/10 py-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-sts-brown/25 border border-sts-brown/40 flex items-center justify-center shrink-0">
              <Hospital className="w-6 h-6 text-sts-brown-light" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-ivory mb-1">
                {t.footer.hospitalBridgeTitle}
              </h4>
              <p className="text-sm text-ivory/70 leading-relaxed">
                {t.footer.hospitalBridgeText}
              </p>
            </div>
          </div>

          <div className="flex items-center md:justify-end gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-sts-green hover:bg-sts-green-dark text-white px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-md shadow-sts-green/20"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t.nav.emergency}</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-ivory/30 hover:bg-ivory/10 text-ivory/90 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-all"
            >
              <span>{t.contact.form.anonymousOption}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Mission Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <SavedToServeLogo className="w-11 h-11 shrink-0" />
              <span className="font-serif font-bold text-2xl tracking-tight text-ivory">
                SAVED TO SERVE
              </span>
            </div>

            <p className="font-serif italic text-ivory text-base leading-snug border-l-2 border-sts-green pl-4 py-0.5">
              "{t.motto}"
            </p>

            <p className="text-sm text-ivory/70 leading-relaxed max-w-md">
              {t.footer.aboutText}
            </p>

            {/* Promise of Absolute Truth Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-obsidian-card border border-sts-green/40 text-sts-green-light text-xs font-medium">
              <ShieldCheck className="w-4 h-4 text-sts-green" />
              <span>{t.footer.truthBadge}</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-ivory/50">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link to="/" className="hover:text-ivory transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-ivory transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-ivory transition-colors">
                  {t.nav.programs}
                </Link>
              </li>
              <li>
                <Link to="/testimonies" className="hover:text-ivory transition-colors flex items-center gap-1.5">
                  <span>{t.nav.testimonies}</span>
                  <span className="text-[10px] bg-gold-warm/20 text-gold-warm px-1.5 py-0.5 rounded">Stories</span>
                </Link>
              </li>
              <li>
                <Link to="/humura-hub" className="hover:text-ivory transition-colors flex items-center gap-1.5">
                  <span>HUMURA Hub</span>
                  <span className="text-[10px] bg-emerald-500/30 text-emerald-300 px-1.5 py-0.5 rounded">Books & Skills</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-ivory transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  to="/admin-login"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gold-warm/15 hover:bg-gold-warm/25 text-gold-warm transition-colors text-xs font-semibold border border-gold-warm/30"
                >
                  <Lock className="w-3 h-3 text-gold-warm" />
                  <span>Superadmin Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Values / Kigali Presence Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-ivory/50">
              {language === "rw" ? "Indangagaciro Zacu" : language === "fr" ? "Nos 7 Valeurs" : "Our 7 Values"}
            </h4>
            <div className="flex flex-wrap gap-2">
              {t.home.values.map((v) => (
                <span
                  key={v.title}
                  className="text-xs px-3 py-1 rounded-full bg-obsidian-card border border-ivory/15 text-ivory/85"
                >
                  {v.title}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-ivory/10 space-y-2">
              <p className="text-xs text-ivory/50 font-medium uppercase tracking-wider">
                {language === "rw" ? "Icyicaro i Kigali" : language === "fr" ? "Siège à Kigali" : "Kigali Headquarters"}
              </p>
              <p className="text-xs text-ivory/80 leading-relaxed font-medium">
                Gasabo District, Kigali, Rwanda
              </p>
              <p className="text-[11px] text-ivory/60 italic">
                Safe meeting spaces arranged confidentially upon request.
              </p>
              <p className="text-xs text-ivory/70 pt-1">
                <span className="text-gold-warm font-semibold">Hotlines: </span>
                +250 724 359 185 · +250 781 993 342
              </p>
              <p className="text-xs text-ivory/70">
                <span className="text-gold-warm font-semibold">Email: </span>
                buginnocent12@gmail.com
              </p>
            </div>

            {/* Array of Small, Uniform, Elegant Social Media Logos */}
            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-wider text-ivory/40 font-semibold mb-2">
                {language === "rw" ? "Uburyo bwo Kudukurikira" : language === "fr" ? "Canaux Directs" : "Official Channels"}
              </p>
              <div className="flex items-center gap-2">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={s.name}
                      aria-label={s.name}
                      className="w-8 h-8 rounded-full bg-obsidian-card hover:bg-emerald-deep text-ivory/70 hover:text-gold-warm border border-ivory/15 hover:border-gold-warm/40 flex items-center justify-center transition-all shadow-xs hover:scale-110"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-14 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/40">
          <p>{t.footer.allRights}</p>
          <p className="flex items-center gap-1.5">
            <span>Founded by Bugingo Innocent (Founder of SAVED TO SERVE)</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
