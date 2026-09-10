import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Home as HomeIcon,
  Users,
  HeartPulse,
  Sparkles,
  ArrowRight,
  Check,
  ShieldAlert,
  Clock,
  MapPin,
  Footprints,
  DoorOpen,
  Church,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DailyVerse from "@/components/DailyVerse";
import { useLanguage } from "@/context/LanguageContext";

export const Programs: React.FC = () => {
  const { t, language } = useLanguage();

  const getIcon = (name: string) => {
    switch (name) {
      case "Footprints":
        return <Footprints className="w-6 h-6 text-emerald-accent dark:text-gold-warm" />;
      case "DoorOpen":
        return <DoorOpen className="w-6 h-6 text-emerald-accent dark:text-gold-warm" />;
      case "Church":
        return <Church className="w-6 h-6 text-emerald-accent dark:text-gold-warm" />;
      case "GraduationCap":
        return <GraduationCap className="w-6 h-6 text-emerald-accent dark:text-gold-warm" />;
      case "Home":
        return <HomeIcon className="w-6 h-6 text-emerald-accent dark:text-gold-warm" />;
      case "Users":
        return <Users className="w-6 h-6 text-emerald-accent dark:text-gold-warm" />;
      case "HeartPulse":
        return <HeartPulse className="w-6 h-6 text-emerald-accent dark:text-gold-warm" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-emerald-accent dark:text-gold-warm" />;
      default:
        return <Users className="w-6 h-6 text-emerald-accent dark:text-gold-warm" />;
    }
  };

  return (
    <>
      <Header />
      <main className="bg-cream dark:bg-obsidian transition-colors duration-400">
        {/* Page Hero */}
        <section className="bg-obsidian text-ivory px-6 py-24 sm:py-28 relative overflow-hidden border-b border-ivory/10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] text-gold-warm font-semibold block">
              {t.programs.badge}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory leading-tight tracking-tight">
              {t.programs.title}
            </h1>
            <p className="text-ivory/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {t.programs.subtitle}
            </p>
          </div>
        </section>

        {/* Programs & Outreach Showcase */}
        <section className="max-w-6xl mx-auto px-6 py-24 sm:py-28 space-y-16">
          {t.programs.items.map((program, idx) => (
            <div
              key={program.id}
              id={program.id}
              className={`rounded-3xl bg-champagne-light dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-8 sm:p-12 shadow-xs hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}
            >
              {/* Left Column: Number, Title, Tagline, Description */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-champagne dark:bg-obsidian-surface border border-sand dark:border-ivory/20 flex items-center justify-center">
                    {getIcon(program.iconName)}
                  </div>
                  <div>
                    <span className="text-xs font-serif font-semibold text-emerald-accent dark:text-gold-warm tracking-wider">
                      {String(idx + 1).padStart(2, "0")} / {String(t.programs.items.length).padStart(2, "0")}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-headings dark:text-ivory leading-snug">
                      {program.title}
                    </h2>
                  </div>
                </div>

                <p className="font-serif italic text-base text-emerald-headings/80 dark:text-ivory-dim border-l-2 border-emerald-accent pl-3">
                  "{program.tagline}"
                </p>

                <p className="text-sm sm:text-base text-emerald-deep/80 dark:text-ivory/80 leading-relaxed">
                  {program.description}
                </p>

                {/* Target Audience & Impact Pills */}
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  <span className="px-3.5 py-1 rounded-full bg-champagne dark:bg-obsidian-surface border border-sand dark:border-ivory/15 text-emerald-headings dark:text-ivory-dim font-medium">
                    🎯 {program.targetAudience}
                  </span>
                  <span className="px-3.5 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-surface border border-emerald-accent/20 dark:border-ivory/15 text-emerald-headings dark:text-emerald-soft font-semibold">
                    ✓ {program.impactMetric}
                  </span>
                </div>
              </div>

              {/* Right Column: Key Activities Checklist */}
              <div className="lg:col-span-5 bg-cream dark:bg-obsidian rounded-2xl p-6 sm:p-7 border border-sand dark:border-ivory/10 space-y-4 shadow-xs">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-headings dark:text-ivory">
                  {language === "rw" ? "Ibikorwa by'ingenzi" : language === "fr" ? "Actions Clés" : "Key Activities"}
                </h4>
                <ul className="space-y-3">
                  {program.keyActivities.map((act, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-deep/80 dark:text-ivory/80 leading-snug">
                      <span className="w-5 h-5 rounded-full bg-emerald-soft dark:bg-obsidian-card text-emerald-accent dark:text-gold-warm flex items-center justify-center shrink-0 mt-0.5 border border-emerald-accent/20 dark:border-ivory/15">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-sand dark:border-ivory/10">
                  <Link
                    to={`/contact?topic=${program.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-accent dark:text-gold-warm hover:underline"
                  >
                    <span>
                      {language === "rw" ? "Saba iyi gahunda" : language === "fr" ? "Demander ce programme" : "Request this program"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Hospital Bridge Notice */}
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="rounded-3xl bg-champagne dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-accent dark:text-gold-warm">
                <ShieldAlert className="w-4 h-4" />
                <span>{language === "rw" ? "Ubufasha bw'Inzobere mu Rwanda" : language === "fr" ? "Assistance Spécialisée au Rwanda" : "Clinical Hospital Bridge"}</span>
              </span>
              <h3 className="font-serif text-2xl font-bold text-emerald-headings dark:text-ivory">
                {language === "rw"
                  ? "Duhuza umurwayi n'ibitaro bya Caraes Ndera & CHUK"
                  : language === "fr"
                  ? "Passerelle directe vers Caraes Ndera & le CHUK"
                  : "Immediate Bridge to Caraes Ndera & CHUK"}
              </h3>
              <p className="text-sm text-emerald-deep/80 dark:text-ivory/70 max-w-2xl leading-relaxed">
                {t.contact.emergencyBannerText}
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase shrink-0 hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-sm"
            >
              <span>{t.programs.contactCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <DailyVerse />
      </main>
      <Footer />
    </>
  );
};

export default Programs;
