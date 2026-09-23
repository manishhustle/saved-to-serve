import React from "react";
import { Link } from "react-router-dom";
import { Flame, ArrowRight, ShieldCheck, Heart, Users, FileCheck, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DailyVerse from "@/components/DailyVerse";
import SavedToServeLogo from "@/components/SavedToServeLogo";
import { useLanguage } from "@/context/LanguageContext";

export const About: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <>
      <Header />
      <main className="bg-cream dark:bg-obsidian transition-colors duration-400">
        {/* Page Hero Header */}
        <section className="bg-obsidian text-ivory px-6 py-24 sm:py-28 relative overflow-hidden border-b border-ivory/10">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d8f3dc_1px,transparent_1px)] [background-size:20px_20px]" />
          <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
            <div className="flex justify-center mb-2">
              <SavedToServeLogo className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-2xl" animated />
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold-warm font-semibold block">
              {t.about.badge}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory leading-tight tracking-tight">
              {t.about.title}
            </h1>
            <p className="text-ivory/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {t.about.subtitle}
            </p>
          </div>
        </section>

        {/* The Founder's Testimony */}
        <section className="max-w-6xl mx-auto px-6 py-24 sm:py-28">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-emerald-accent dark:text-gold-warm font-semibold block mb-3">
              {t.about.foundersTitle}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-emerald-headings dark:text-ivory leading-snug">
              {t.about.foundersSubtitle}
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {t.about.founders.map((founder) => (
              <div
                key={founder.name}
                className="rounded-3xl bg-champagne-light dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-8 sm:p-10 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Badge & Avatar Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-headings dark:bg-obsidian-surface border border-emerald-accent/40 dark:border-ivory/20 flex items-center justify-center text-gold-warm font-serif font-bold text-xl shrink-0">
                      {founder.name.split(" ")[0][0]}
                      {founder.name.split(" ")[1] ? founder.name.split(" ")[1][0] : ""}
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-emerald-headings dark:text-ivory font-bold">
                        {founder.name}
                      </h3>
                      <div className="inline-flex items-center gap-1.5 px-3 py-0.5 mt-1.5 rounded-full bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-gold-warm text-xs font-semibold uppercase tracking-wider border border-emerald-accent/20 dark:border-ivory/10">
                        <span>{founder.role}</span>
                      </div>
                    </div>
                  </div>

                  {/* Years in addiction tag */}
                  <div className="inline-block px-3.5 py-1.5 rounded-full bg-champagne dark:bg-obsidian-surface text-emerald-deep dark:text-gold-light border border-sand dark:border-ivory/15 text-xs font-semibold mb-6">
                    {founder.yearsInAddiction}
                  </div>

                  {/* Core Quote */}
                  <blockquote className="font-serif italic text-lg sm:text-xl text-emerald-headings dark:text-ivory/90 leading-snug border-l-2 border-emerald-accent pl-4 mb-6">
                    "{founder.quote}"
                  </blockquote>

                  {/* Detailed Journey Paragraphs */}
                  <div className="space-y-4 text-sm sm:text-base text-emerald-deep/80 dark:text-ivory/80 leading-relaxed">
                    {founder.storyParagraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </div>

                {/* Unified Ground Mission Footer */}
                <div className="mt-8 pt-5 border-t border-sand dark:border-ivory/10 flex items-center justify-between text-xs text-emerald-headings/70 dark:text-ivory-dim">
                  <span className="font-medium">Street & Door-to-Door Outreach · Kigali</span>
                  <span className="font-semibold text-emerald-headings dark:text-gold-warm">{founder.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* The Promise of Absolute Truth */}
        <section className="bg-emerald-deep dark:bg-obsidian-surface text-ivory px-6 py-24 border-y border-emerald-headings/30 dark:border-ivory/10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-headings/60 dark:bg-obsidian-card text-emerald-soft border border-emerald-accent/40 dark:border-ivory/15 text-xs font-semibold tracking-widest uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>STS Principle</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ivory">
                {t.about.promiseTitle}
              </h2>
              <p className="text-ivory/80 text-base sm:text-lg leading-relaxed">
                {t.about.promiseP1}
              </p>
              <p className="text-ivory/60 text-sm italic">
                {t.about.promiseP2}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.about.promiseItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-emerald-headings/70 dark:bg-obsidian-card border border-emerald-accent/30 dark:border-ivory/15 p-7 space-y-2.5 shadow-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-gold-warm shrink-0" />
                    <h3 className="font-serif font-bold text-lg text-ivory">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-ivory/70 leading-relaxed pl-7">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Required Specific Placeholder Tag */}
            <div className="mt-14 p-6 rounded-2xl bg-emerald-headings/90 dark:bg-obsidian-card border border-dashed border-emerald-bright/40 dark:border-ivory/20 text-center max-w-3xl mx-auto">
              <p className="text-xs sm:text-sm font-mono tracking-wide text-emerald-soft">
                “{t.about.verifiedTag}”
              </p>
            </div>
          </div>
        </section>

        <DailyVerse />

        {/* Call to Connect */}
        <section className="px-6 py-24 text-center bg-champagne dark:bg-obsidian">
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="font-serif text-2xl sm:text-4xl text-emerald-headings dark:text-ivory">
              {language === "rw"
                ? "Ufite uwo wifuza ko twafasha cyangwa wifuza gutera intambwe?"
                : language === "fr"
                ? "Vous souhaitez nous parler ou accompagner un proche ?"
                : "Ready to take an honest step towards freedom?"}
            </h3>
            <p className="text-emerald-deep/80 dark:text-ivory/70 text-base">
              {language === "rw"
                ? "Ikipe yacu n'abajyanama b'inararibonye bahora biteguye kwakira buri wese nta kwishisha."
                : language === "fr"
                ? "Notre équipe de terrain et nos mentors dévoués se tiennent toujours prêts à vous écouter avec bienveillance."
                : "Our frontline team and peer counselors remain on the ground in Kigali, ready to walk with you."}
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian hover:bg-emerald-deep dark:hover:bg-sand px-9 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-sm"
              >
                <span>{t.home.getHelpBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default About;
