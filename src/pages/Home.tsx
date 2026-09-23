import React from "react";
import { Link } from "react-router-dom";
import { Flame, ArrowRight, ShieldAlert, HeartHandshake, Compass, Quote, Sparkles, Clock, MapPin, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DailyVerse from "@/components/DailyVerse";
import bgHills from "@/assets/bg-hills.jpg";
import SavedToServeLogo from "@/components/SavedToServeLogo";
import { useLanguage } from "@/context/LanguageContext";
import { useTestimonies } from "@/context/TestimonyContext";

export const Home: React.FC = () => {
  const { t } = useLanguage();

  const HeroSection = () => (
    <section className="relative min-h-[90vh] sm:min-h-screen flex items-center overflow-hidden bg-olive-950">
      <img
        src={bgHills}
        alt="Kigali Hills"
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-olive-950/95 via-olive-950/85 to-olive-950" />
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-24 sm:py-32 text-center">
        <div className="flex justify-center mb-6">
          <SavedToServeLogo className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-2xl" animated />
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sts-green/20 border border-sts-green/40 text-sts-green-light text-[11px] font-bold tracking-widest uppercase mb-6">
          <span className="w-2 h-2 rounded-full bg-sts-green animate-pulse" />
          <span>{t.subLocation}</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl leading-[1.08] text-cream tracking-tight mb-8 max-w-4xl mx-auto">
          {t.motto}
        </h1>
        <p className="text-cream/80 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-12">
          {t.home.heroSubtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-sts-green hover:bg-sts-green-dark text-white px-10 py-4 text-xs sm:text-sm tracking-widest uppercase font-bold transition-all transform hover:-translate-y-0.5 rounded-full shadow-xl shadow-sts-green/25"
          >
            <span>{t.home.getHelpBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/programs"
            className="inline-block border border-sts-brown-light/40 text-cream/90 hover:bg-sts-brown/20 px-10 py-4 text-xs sm:text-sm tracking-widest uppercase transition-colors rounded-full font-medium"
          >
            {t.home.ourProgramsBtn}
          </Link>
        </div>
      </div>
    </section>
  );

  const MarqueeSection = () => {
    const text = t.home.marqueeText;
    return (
      <section className="w-full bg-olive-950 border-y border-olive-800/40 overflow-hidden py-4.5 select-none">
        <div className="animate-marquee whitespace-nowrap flex">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="text-xs sm:text-sm tracking-widest text-cream/60 mx-8 uppercase font-medium flex items-center gap-6"
            >
              <span>{text}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/60" />
            </span>
          ))}
        </div>
      </section>
    );
  };

  const FoundersIntro = () => (
    <section className="bg-champagne dark:bg-obsidian-surface px-6 py-28 transition-colors duration-400">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-headings/75 dark:text-ivory-dim mb-4 font-semibold">
          {t.home.foundersIntroPre}
        </p>
        <h2 className="font-serif text-3xl md:text-5xl text-emerald-headings dark:text-ivory leading-tight mb-6">
          {t.home.foundersIntroTitle}
        </h2>
        <p className="text-emerald-deep/85 dark:text-ivory/80 leading-relaxed mb-6 text-base sm:text-lg">
          {t.home.foundersIntroP1}
        </p>
        <p className="text-emerald-deep/90 dark:text-ivory/90 leading-relaxed mb-10 text-base sm:text-lg font-medium">
          {t.home.foundersIntroP2}
        </p>
        <Link
          to="/about"
          className="inline-flex items-center gap-2 border-2 border-emerald-headings dark:border-ivory/60 text-emerald-headings dark:text-ivory hover:bg-emerald-headings hover:text-cream dark:hover:bg-ivory dark:hover:text-obsidian px-9 py-3.5 text-xs sm:text-sm tracking-widest uppercase transition-all rounded-full font-semibold"
        >
          <span>{t.home.foundersIntroBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );

  const ValuesGrid = () => (
    <section className="bg-cream dark:bg-obsidian px-6 py-28 transition-colors duration-400">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-3xl md:text-5xl text-emerald-headings dark:text-ivory mb-4 text-center">
          {t.home.valuesTitle}
        </h2>
        <p className="text-emerald-headings/75 dark:text-ivory/70 text-center max-w-xl mx-auto mb-16 text-sm sm:text-base">
          {t.home.valuesSubtitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {t.home.values.map((v, i) => (
            <div
              key={v.title}
              className="border border-sand dark:border-ivory/10 rounded-2xl p-8 bg-champagne-light dark:bg-obsidian-card hover:border-emerald-accent/40 dark:hover:border-ivory/25 transition-all group shadow-xs hover:shadow-md"
            >
              <span className="text-xs font-serif text-emerald-accent dark:text-gold-warm font-semibold block mb-3">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-2xl text-emerald-headings dark:text-ivory mb-3 group-hover:text-emerald-deep dark:group-hover:text-gold-light transition-colors">
                {v.title}
              </h3>
              <p className="text-sm text-emerald-deep/75 dark:text-ivory/75 leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-accent/30 dark:border-ivory/20 p-8 bg-champagne/60 dark:bg-obsidian-surface/60 text-center">
            <SavedToServeLogo className="w-12 h-12 mb-3 drop-shadow-sm" />
            <p className="text-xs sm:text-sm font-serif text-emerald-headings dark:text-ivory max-w-xs italic">
              "A person's past does not have to decide their future."
            </p>
          </div>
        </div>
      </div>
    </section>
  );

  const TestimoniesTeaser = () => {
    const { testimonies } = useTestimonies();
    const published = testimonies.filter((t) => t.status === "published").slice(0, 3);

    return (
      <section className="bg-ivory/50 dark:bg-obsidian-surface/60 px-6 py-24 border-y border-sand dark:border-ivory/10 transition-colors duration-400">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-card text-emerald-headings dark:text-gold-warm text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-gold-warm" />
                <span>Transformation Stories · Kigali Verified</span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl text-emerald-headings dark:text-ivory leading-tight">
                Living Proof of Grace & Freedom
              </h2>
              <p className="text-sm sm:text-base text-emerald-headings/75 dark:text-ivory/70 leading-relaxed">
                Every story represents a real soul, an arduous journey, and a family restored. We share these unmanufactured testimonies to remind Kigali that no one is beyond hope.
              </p>
            </div>

            <Link
              to="/testimonies"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sts-green hover:bg-sts-green-dark text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xs hover:shadow-md hover:shadow-sts-green/20 self-start md:self-end shrink-0"
            >
              <span>Explore All Testimonies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {published.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 flex flex-col justify-between hover:border-emerald-accent/40 dark:hover:border-gold-warm/40 transition-all shadow-xs hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-emerald-300 font-semibold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-gold-warm font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.recoveryDuration}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory leading-snug">
                    {item.title}
                  </h3>

                  <blockquote className="italic font-serif text-xs text-emerald-headings/80 dark:text-ivory/80 pl-3 border-l-2 border-emerald-accent/40 dark:border-gold-warm/40 line-clamp-3">
                    "{item.quote}"
                  </blockquote>
                </div>

                <div className="pt-4 mt-4 border-t border-sand dark:border-ivory/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-headings text-cream flex items-center justify-center font-bold text-xs">
                      {item.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-xs text-emerald-headings dark:text-ivory">{item.name}</p>
                      <p className="text-[10px] text-emerald-headings/60 dark:text-ivory-dim">
                        Founder of SAVED TO SERVE · {item.location}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/testimonies"
                    className="text-xs font-semibold text-emerald-accent dark:text-gold-warm hover:underline"
                  >
                    Read Story →
                  </Link>
                </div>
              </div>
            ))}

            {/* Conditional Check for Additional Stories Frame */}
            {published.length > 2 ? (
              published.slice(2).map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 flex flex-col justify-between hover:border-emerald-accent/40 dark:hover:border-gold-warm/40 transition-all shadow-xs hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-emerald-300 font-semibold uppercase tracking-wider">
                        {item.category}
                      </span>
                      <span className="text-gold-warm font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.recoveryDuration}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory leading-snug">
                      {item.title}
                    </h3>

                    <blockquote className="italic font-serif text-xs text-emerald-headings/80 dark:text-ivory/80 pl-3 border-l-2 border-emerald-accent/40 dark:border-gold-warm/40 line-clamp-3">
                      "{item.quote}"
                    </blockquote>
                  </div>

                  <div className="pt-4 mt-4 border-t border-sand dark:border-ivory/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-emerald-headings text-cream flex items-center justify-center font-bold text-xs">
                        {item.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-xs text-emerald-headings dark:text-ivory">{item.name}</p>
                        <p className="text-[10px] text-emerald-headings/60 dark:text-ivory-dim">{item.location}</p>
                      </div>
                    </div>

                    <Link
                      to="/testimonies"
                      className="text-xs font-semibold text-emerald-accent dark:text-gold-warm hover:underline"
                    >
                      Read Story →
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl bg-champagne/70 dark:bg-obsidian-card border border-dashed border-sand dark:border-ivory/20 p-6 flex flex-col justify-between shadow-xs">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-accent dark:text-gold-warm" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-headings dark:text-gold-warm">
                      Verification Standard
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
                    Absolute Authenticity
                  </h3>
                  <p className="text-xs text-emerald-headings/80 dark:text-ivory/70 leading-relaxed font-sans">
                    Verified resources will be added here through responsible review and with appropriate consent.
                  </p>
                </div>
                <div className="pt-4 border-t border-sand dark:border-ivory/10">
                  <Link
                    to="/testimonies#share-your-story"
                    className="text-xs font-semibold text-emerald-accent dark:text-gold-warm hover:underline flex items-center gap-1"
                  >
                    <span>Submit your journey for review</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  };

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MarqueeSection />
        <FoundersIntro />
        <TestimoniesTeaser />
        <ValuesGrid />
        <DailyVerse />
        <section className="bg-emerald-deep dark:bg-obsidian-surface px-6 py-28 text-center border-t border-emerald-headings/20 dark:border-ivory/10">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="font-serif text-3xl md:text-5xl text-cream dark:text-ivory leading-tight">
              {t.home.ctaTitle}
            </h2>
            <p className="text-cream/80 dark:text-ivory/80 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              {t.home.ctaSubtitle}
            </p>
            <div className="pt-4">
              <Link
                to="/contact"
                className="inline-block bg-cream text-emerald-deep hover:bg-sand dark:bg-ivory dark:text-obsidian dark:hover:bg-sand px-10 py-4 text-xs sm:text-sm tracking-widest uppercase transition-all rounded-full font-semibold shadow-md transform hover:-translate-y-0.5"
              >
                {t.home.ctaBtn}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Home;
