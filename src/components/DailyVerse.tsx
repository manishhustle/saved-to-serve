import React, { useState } from "react";
import { BookOpen, Sparkles, RefreshCw } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export const DailyVerse: React.FC = () => {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);

  const verses = t.dailyVerse.verses;
  const currentVerse = verses[index % verses.length];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % verses.length);
  };

  return (
    <section className="bg-champagne/70 dark:bg-obsidian-surface border-y border-sand dark:border-ivory/10 px-6 py-24 transition-colors duration-400">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings dark:text-ivory text-xs font-semibold tracking-wider uppercase mb-8 shadow-xs">
          <BookOpen className="w-3.5 h-3.5 text-emerald-accent dark:text-gold-warm" />
          <span>{t.dailyVerse.title}</span>
        </div>

        {/* The Scripture Box */}
        <div className="relative p-8 sm:p-14 rounded-3xl bg-cream dark:bg-obsidian border border-sand dark:border-ivory/10 shadow-sm space-y-6">
          <div className="inline-block px-3.5 py-1 rounded-full text-xs font-medium tracking-widest uppercase bg-emerald-soft dark:bg-obsidian-card text-emerald-headings dark:text-emerald-soft border border-emerald-accent/20 dark:border-ivory/15">
            {currentVerse.theme}
          </div>

          <blockquote className="font-serif italic text-xl sm:text-2xl md:text-3xl text-emerald-headings dark:text-ivory leading-relaxed font-normal max-w-2xl mx-auto">
            "{currentVerse.text}"
          </blockquote>

          <cite className="block text-sm font-sans font-semibold tracking-widest uppercase text-emerald-headings/70 dark:text-ivory-dim not-italic">
            — {currentVerse.reference}
          </cite>

          <p className="text-xs text-emerald-headings/60 dark:text-ivory/50 max-w-lg mx-auto pt-2">
            {t.dailyVerse.subtitle}
          </p>

          <div className="pt-4">
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-headings dark:text-ivory hover:text-emerald-accent dark:hover:text-gold-warm transition-colors px-5 py-2.5 rounded-full hover:bg-champagne dark:hover:bg-obsidian-card cursor-pointer border border-sand/60 dark:border-ivory/10"
            >
              <RefreshCw className="w-3.5 h-3.5 transition-transform active:rotate-180" />
              <span>{t.dailyVerse.nextVerseBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyVerse;
