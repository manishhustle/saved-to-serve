import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Flame,
  Search,
  Filter,
  Heart,
  Quote,
  Sparkles,
  ShieldCheck,
  Calendar,
  MapPin,
  Clock,
  BookOpen,
  ArrowRight,
  Share2,
  X,
  PlusCircle,
  CheckCircle2,
  Lock,
  Trash2,
  ExternalLink,
  MessageCircle,
  FileCheck,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import DailyVerse from "../components/DailyVerse";
import { useLanguage } from "../context/LanguageContext";
import { useTestimonies } from "../context/TestimonyContext";
import { TestimonyCategory, TestimonyItem } from "../types";
import { ShareStoryForm } from "../components/ShareStoryForm";

const ALL_CATEGORIES: { label: string; value: string }[] = [
  { label: "All Stories", value: "all" },
  { label: "Street Outreach", value: "Street Outreach" },
  { label: "Door-to-Door Outreach", value: "Door-to-Door Outreach" },
  { label: "Addiction Recovery", value: "Addiction Recovery" },
  { label: "Family Reconciliation", value: "Family Reconciliation" },
  { label: "Youth Mentorship", value: "Youth Mentorship" },
  { label: "Medical Detox & Faith", value: "Medical Detox & Faith" },
  { label: "Life Rebuilding", value: "Life Rebuilding" },
];

export const Testimonies: React.FC = () => {
  const { language } = useLanguage();
  const { testimonies, isAdmin, deleteTestimony, refreshTestimonies } = useTestimonies();

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeStory, setActiveStory] = useState<TestimonyItem | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Dynamic Data Architecture: refresh live collection on mount
  useEffect(() => {
    refreshTestimonies();
  }, [refreshTestimonies]);

  // Verified Co-Founders Baseline (IDs sts-testimony-001 and sts-testimony-002)
  const coFounders = useMemo(() => {
    return testimonies.filter(
      (t) => (t.id === "sts-testimony-001" || t.id === "sts-testimony-002") && t.status === "published"
    );
  }, [testimonies]);

  // Dynamic live collection of additional community testimonies (excluding mock/dummy data)
  const additionalTestimonies = useMemo(() => {
    return testimonies.filter((t) => {
      if (t.id === "sts-testimony-001" || t.id === "sts-testimony-002") return false;
      // If not admin, only show verified published stories
      if (!isAdmin && t.status !== "published") return false;

      const matchesCat = selectedCategory === "all" || t.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.quote.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q) ||
        t.fullStory.toLowerCase().includes(q) ||
        (t.scriptureOrAnchor && t.scriptureOrAnchor.toLowerCase().includes(q));

      return matchesCat && matchesSearch;
    });
  }, [testimonies, selectedCategory, searchQuery, isAdmin]);

  const handleShare = (testimony: TestimonyItem) => {
    const textToShare = `"${testimony.quote}" — ${testimony.name} (${testimony.recoveryDuration}) | SAVED TO SERVE Kigali: ${window.location.origin}/testimonies`;
    if (navigator.share) {
      navigator
        .share({
          title: testimony.title,
          text: textToShare,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(textToShare);
      setCopiedId(testimony.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  return (
    <>
      <Header />

      <main className="flex-grow bg-cream dark:bg-obsidian text-emerald-headings dark:text-ivory transition-colors duration-400">
        {/* Editorial Hero Header */}
        <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-sand dark:border-ivory/10">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-soft/50 dark:bg-emerald-950/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-champagne dark:bg-obsidian-surface/40 rounded-full blur-2xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-soft dark:bg-obsidian-card text-emerald-headings dark:text-gold-warm text-xs font-semibold tracking-wider uppercase border border-emerald-accent/25 dark:border-ivory/15">
                  <Flame className="w-3.5 h-3.5 text-gold-warm" />
                  <span>
                    {language === "rw"
                      ? "UBUHAMYA BW'UKURI · STORIES OF RESTORATION"
                      : language === "fr"
                      ? "TÉMOIGNAGES AUTHENTIQUES · RESTAURATION"
                      : "TRUE STORIES OF FREEDOM & SECOND CHANCES"}
                  </span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-emerald-headings dark:text-ivory leading-tight">
                  {language === "rw" ? (
                    <>
                      Ahahise h’umuntu <br />
                      <span className="italic font-normal text-emerald-accent dark:text-gold-warm">
                        ntihakwiye kugena kazoza ke.
                      </span>
                    </>
                  ) : language === "fr" ? (
                    <>
                      Le passé d'une personne <br />
                      <span className="italic font-normal text-emerald-accent dark:text-gold-warm">
                        ne doit pas décider de son avenir.
                      </span>
                    </>
                  ) : (
                    <>
                      A person's past does not <br />
                      <span className="italic font-normal text-emerald-accent dark:text-gold-warm">
                        have to decide their future.
                      </span>
                    </>
                  )}
                </h1>

                <p className="text-base sm:text-lg text-emerald-headings/80 dark:text-ivory/80 max-w-2xl leading-relaxed">
                  {language === "rw"
                    ? "Ubuhamya nyakuri bw'abari baraheze mu biyobyabwenge i Kigali n'ahandi mu Rwanda, babohowe no kwizera, ubufasha bw'abaganga, n'umuryango wa SAVED TO SERVE."
                    : language === "fr"
                    ? "Récits authentiques de jeunes et de familles au Rwanda ayant triomphé de la dépendance grâce à l'honnêteté, à la foi et à l'accompagnement de SAVED TO SERVE."
                    : "Real, unmanufactured testimonies of Rwandan youth and founders who broke free from addiction, restored fractured families, and discovered lasting purpose through SAVED TO SERVE."}
                </p>
              </div>

              {/* Action Buttons & Co-Founder Portal Shortcut */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-xs cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>
                    {language === "rw"
                      ? "Tanga Ubuhamya Bwawe"
                      : language === "fr"
                      ? "Partager votre témoignage"
                      : "Share Your Story"}
                  </span>
                </button>

                <a
                  href="#share-your-story"
                  className="hidden lg:inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory text-xs font-medium tracking-wider uppercase hover:bg-champagne dark:hover:bg-obsidian-card transition-all"
                >
                  <span>Verification Protocol</span>
                </a>

                <Link
                  to={isAdmin ? "/admin-dashboard" : "/co-founder-portal"}
                  className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-full border text-xs font-medium tracking-wider uppercase transition-all ${
                    isAdmin
                      ? "bg-gold-warm/20 text-emerald-headings dark:text-gold-warm border-gold-warm/60 font-semibold shadow-xs"
                      : "border-sand dark:border-ivory/20 text-emerald-headings/80 dark:text-ivory/70 hover:bg-champagne dark:hover:bg-obsidian-card"
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{isAdmin ? "Co-Founder Dashboard" : "Co-Founder Portal"}</span>
                </Link>
              </div>
            </div>

            {/* Authentic Ground Outreach Guarantee Banner */}
            <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-champagne dark:bg-obsidian-card border border-emerald-accent/20 dark:border-ivory/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-accent dark:text-gold-warm shrink-0 mt-0.5 sm:mt-0" />
                <p className="text-xs sm:text-sm text-emerald-headings/90 dark:text-ivory/90 leading-relaxed">
                  <strong className="font-semibold text-emerald-headings dark:text-ivory">
                    {language === "rw"
                      ? "Ubukangurambaga Bwo ku Muhanda no ku Nzu n'Inzu: "
                      : language === "fr"
                      ? "Maraudes de Rue & Porte-à-Porte : "
                      : "Street Outreach & Door-to-Door Missions: "}
                  </strong>
                  {language === "rw"
                    ? "Nta nkuru z'amahimbano. Ubuhamya bwose buva mu bikorwa byacu byo ku muhanda no gusura imiryango ku nzu n'inzu i Kigali. Twongeramo ubuhamya bwacu bw'abantu bafashijwe n'umuryango."
                    : language === "fr"
                    ? "Aucun profil fictif. Tous les témoignages proviennent directement de nos maraudes dans les rues de Kigali et de nos visites familiales porte-à-porte. Nous publions nos propres récits de transformation."
                    : "Zero fake profiles, stock pictures, or template stories. Our foundation rests strictly on the verified testimonies of our Co-Founders and authenticated recovery journeys reviewed by leadership."}
                </p>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-accent dark:text-gold-warm shrink-0 self-end sm:self-auto">
                Absolute Truth Standard · STS
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 1: VERIFIED CO-FOUNDERS FOUNDATION */}
        <section className="py-14 border-b border-sand dark:border-ivory/10 bg-ivory/40 dark:bg-obsidian-surface/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-accent dark:text-gold-warm">
                  <Sparkles className="w-4 h-4" />
                  <span>Founding Leaders · Verified Baseline</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-headings dark:text-ivory">
                  The Co-Founders' Living Testimonies
                </h2>
                <p className="text-xs sm:text-sm text-emerald-headings/75 dark:text-ivory/70 max-w-2xl leading-relaxed">
                  The mission of SAVED TO SERVE was born from personal redemption. These real, unaltered journeys represent the standard of absolute authenticity for our community.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {coFounders.map((founder) => (
                <div
                  key={founder.id}
                  className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-7 sm:p-9 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-all hover:border-emerald-accent/40"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-accent/20">
                          {founder.name === "Bugingo Innocent" ? "Founder of SAVED TO SERVE" : "Co-Founder"}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-champagne dark:bg-obsidian-surface text-emerald-headings/80 dark:text-ivory/80 text-xs font-medium">
                          {founder.location}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-warm">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{founder.recoveryDuration}</span>
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-emerald-headings dark:text-ivory leading-snug">
                      {founder.title}
                    </h3>

                    {/* Pull Quote */}
                    <blockquote className="relative pl-4 border-l-2 border-gold-warm text-emerald-headings/90 dark:text-ivory/90 italic font-serif text-base leading-relaxed bg-champagne/40 dark:bg-obsidian-surface/40 p-3 rounded-r-xl">
                      <Quote className="w-4 h-4 text-gold-warm mb-1 inline-block mr-1 opacity-70" />
                      "{founder.quote}"
                    </blockquote>

                    {/* Excerpt */}
                    <p className="text-xs sm:text-sm text-emerald-headings/80 dark:text-ivory/80 leading-relaxed line-clamp-4">
                      {founder.fullStory}
                    </p>

                    {founder.scriptureOrAnchor && (
                      <div className="p-3 rounded-xl bg-champagne dark:bg-obsidian-surface/60 border border-sand dark:border-ivory/10 text-xs text-emerald-headings/80 dark:text-ivory/80 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-emerald-accent dark:text-gold-warm shrink-0" />
                        <span className="font-medium italic">{founder.scriptureOrAnchor}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-5 border-t border-sand dark:border-ivory/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian flex items-center justify-center font-bold text-xs shadow-xs">
                        {founder.name === "Manishimwe Emmanuel" ? "ME" : "BI"}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-emerald-headings dark:text-ivory">
                          {founder.name}
                        </p>
                        <p className="text-[11px] text-emerald-headings/60 dark:text-ivory-dim font-medium">
                          {founder.name === "Bugingo Innocent" ? "Founder of SAVED TO SERVE" : "Co-Founder · SAVED TO SERVE"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleShare(founder)}
                        className="p-2 rounded-full border border-sand dark:border-ivory/20 text-xs text-emerald-headings dark:text-ivory hover:bg-champagne dark:hover:bg-obsidian-surface transition-colors cursor-pointer"
                        title="Share story"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setActiveStory(founder)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-colors cursor-pointer shadow-xs"
                      >
                        <span>Read Full Journey</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: DYNAMIC COMMUNITY RECOVERY COLLECTION */}
        <section className="py-14 lg:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-accent dark:text-gold-warm">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Community Voices · Responsible Review</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-headings dark:text-ivory mt-1">
                  Verified Community Healing Journeys
                </h2>
                <p className="text-xs sm:text-sm text-emerald-headings/70 dark:text-ivory/70 max-w-xl">
                  Stories submitted by recovered youth and restored families, each verified through responsible co-founder review.
                </p>
              </div>

              <button
                onClick={() => setShowSubmitModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep transition-all shadow-xs cursor-pointer self-start sm:self-auto"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Share Your Recovery Journey</span>
              </button>
            </div>

            {/* Search & Category Filter Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                {ALL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      selectedCategory === cat.value
                        ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian font-semibold shadow-xs"
                        : "bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne dark:hover:bg-obsidian-surface"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-emerald-headings/50 dark:text-ivory-dim absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    language === "rw"
                      ? "Shakisha mu buhamya..."
                      : language === "fr"
                      ? "Rechercher un témoignage..."
                      : "Search by keyword or name..."
                  }
                  className="w-full pl-9 pr-4 py-2 rounded-full text-xs bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory placeholder:text-emerald-headings/40 dark:placeholder:text-ivory/30 focus:outline-none focus:border-emerald-accent dark:focus:border-gold-warm transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-emerald-headings/50 hover:text-emerald-headings cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* CONDITIONAL CHECK: If no other verified data is present, render exact clean message */}
            {additionalTestimonies.length === 0 ? (
              <div className="p-12 sm:p-16 text-center rounded-3xl bg-champagne/60 dark:bg-obsidian-card border border-dashed border-sand dark:border-ivory/20 space-y-4 max-w-3xl mx-auto shadow-xs">
                <div className="w-12 h-12 rounded-full bg-emerald-soft dark:bg-obsidian-surface border border-emerald-accent/25 flex items-center justify-center mx-auto text-emerald-accent dark:text-gold-warm">
                  <ShieldCheck className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-emerald-headings dark:text-ivory">
                    Community Verification Standard
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-headings/80 dark:text-ivory/80 max-w-lg mx-auto leading-relaxed">
                    Verified resources will be added here through responsible review and with appropriate consent.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setShowSubmitModal(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep transition-all shadow-xs cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Submit Your Story For Review</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Dynamically mapped collection of approved community testimonies */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {additionalTestimonies.map((item) => (
                  <article
                    key={item.id}
                    className="group rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 flex flex-col justify-between hover:border-emerald-accent/40 dark:hover:border-gold-warm/40 hover:shadow-md transition-all duration-300"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-emerald-300 text-[11px] font-semibold uppercase tracking-wider border border-emerald-accent/20 dark:border-ivory/10">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gold-warm">
                          <Clock className="w-3 h-3" />
                          <span>{item.recoveryDuration}</span>
                        </span>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory leading-snug group-hover:text-emerald-accent dark:group-hover:text-gold-warm transition-colors">
                        {item.title}
                      </h3>

                      <blockquote className="italic font-serif text-xs text-emerald-headings/80 dark:text-ivory/80 pl-3 border-l-2 border-emerald-accent/30 dark:border-gold-warm/40 line-clamp-3">
                        "{item.quote}"
                      </blockquote>

                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center gap-1.5 text-[11px] text-emerald-headings/60 dark:text-ivory-dim">
                          <MapPin className="w-3 h-3" />
                          <span>{item.location}</span>
                        </div>
                        {item.scriptureOrAnchor && (
                          <div className="flex items-center gap-1.5 text-[11px] text-emerald-headings/70 dark:text-ivory/70 italic truncate">
                            <BookOpen className="w-3 h-3 text-gold-warm shrink-0" />
                            <span className="truncate">{item.scriptureOrAnchor}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-sand dark:border-ivory/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-emerald-headings dark:bg-ivory text-cream dark:text-obsidian flex items-center justify-center font-bold text-xs">
                          {item.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-xs text-emerald-headings dark:text-ivory">
                            {item.name}
                          </p>
                          <p className="text-[10px] text-emerald-headings/60 dark:text-ivory-dim">
                            {item.createdAt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleShare(item)}
                          className="p-1.5 rounded-full hover:bg-champagne dark:hover:bg-obsidian-surface text-emerald-headings/70 dark:text-ivory/70 transition-colors cursor-pointer"
                          title="Share"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setActiveStory(item)}
                          className="px-3 py-1.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-[11px] font-semibold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all cursor-pointer"
                        >
                          Read
                        </button>

                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (
                                window.confirm(
                                  `Are you sure you want to permanently delete the testimony of "${item.name}"?`
                                )
                              ) {
                                deleteTestimony(item.id);
                              }
                            }}
                            className="p-1.5 rounded-full text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                            title="Delete Testimony (Admin)"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Daily Verse Anchor */}
        <section className="py-8 bg-ivory/50 dark:bg-obsidian-surface/40 border-t border-sand dark:border-ivory/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <DailyVerse />
          </div>
        </section>

        {/* Dedicated "Share Your Story" Section with Optional Verification Upload */}
        <section
          id="share-your-story"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-champagne-light dark:bg-obsidian-surface border-t border-sand dark:border-ivory/10 scroll-mt-20"
        >
          <div className="max-w-4xl mx-auto">
            <ShareStoryForm />
          </div>
        </section>

        {/* Call To Action: Need Help or Reach Out Privately */}
        <section className="py-16 bg-cream dark:bg-obsidian border-t border-sand dark:border-ivory/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-soft dark:bg-obsidian-card text-emerald-headings dark:text-gold-warm text-xs font-semibold uppercase tracking-wider">
              <Flame className="w-4 h-4 text-gold-warm" />
              <span>YOUR STORY MATTERS IN KIGALI</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-headings dark:text-ivory">
              {language === "rw"
                ? "Waba ukeneye gutangira urugendo rwo gukira uyu munsi?"
                : "Are you fighting your own battle with addiction today?"}
            </h2>

            <p className="text-sm sm:text-base text-emerald-headings/80 dark:text-ivory/80 max-w-2xl mx-auto leading-relaxed">
              {language === "rw"
                ? "Nta pfunwe, nta gushinjwa. Uzuza ifishi yacu y'ibanga, cyangwa uganire na Humura AI ako kanya ngo ubone icyerekezo n'ubuvuzi bwa muganga."
                : "No judgment, no shame. Reach out anonymously through our safe intake, or call our 24/7 Kigali crisis lines to begin your path to freedom."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-xs"
              >
                <span>{language === "rw" ? "Bona Ubufasha Nonaha" : "Reach Out Privately"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+250734300113"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory text-xs font-semibold uppercase tracking-wider hover:bg-champagne dark:hover:bg-obsidian-card transition-all"
              >
                <span>Call Hotline +250 734 300 113</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Full Story Reader Modal */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/70 backdrop-blur-xs animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-cream dark:bg-obsidian rounded-3xl border border-sand dark:border-ivory/20 p-6 sm:p-8 shadow-2xl space-y-6">
            <button
              onClick={() => setActiveStory(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-champagne dark:hover:bg-obsidian-card text-emerald-headings dark:text-ivory transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-card text-emerald-headings dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
                  {activeStory.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gold-warm">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{activeStory.recoveryDuration}</span>
                </span>
                <span className="text-xs text-emerald-headings/60 dark:text-ivory-dim">
                  · {activeStory.location}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-headings dark:text-ivory leading-snug">
                {activeStory.title}
              </h2>

              <p className="font-bold text-sm text-emerald-headings/90 dark:text-ivory/90">
                Shared by {activeStory.name}
              </p>
            </div>

            <blockquote className="p-4 rounded-2xl bg-champagne dark:bg-obsidian-card border-l-4 border-gold-warm italic font-serif text-sm sm:text-base text-emerald-headings dark:text-ivory leading-relaxed">
              "{activeStory.quote}"
            </blockquote>

            <div className="space-y-4 text-sm sm:text-base text-emerald-headings/85 dark:text-ivory/85 leading-relaxed whitespace-pre-line font-sans">
              {activeStory.fullStory}
            </div>

            {activeStory.scriptureOrAnchor && (
              <div className="p-4 rounded-2xl bg-emerald-soft/60 dark:bg-obsidian-surface border border-emerald-accent/20 dark:border-ivory/10 text-xs text-emerald-headings dark:text-ivory flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-gold-warm shrink-0" />
                <div>
                  <span className="font-semibold block text-[11px] uppercase tracking-wider text-emerald-accent dark:text-gold-warm">
                    Spiritual Anchor
                  </span>
                  <span className="italic">{activeStory.scriptureOrAnchor}</span>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-sand dark:border-ivory/10 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => handleShare(activeStory)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-sand dark:border-ivory/20 text-xs text-emerald-headings dark:text-ivory hover:bg-champagne dark:hover:bg-obsidian-surface transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedId === activeStory.id ? "Copied Link!" : "Share Testimony"}</span>
              </button>

              <button
                onClick={() => setActiveStory(null)}
                className="px-5 py-2 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Community Submit Testimony Modal */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/75 backdrop-blur-xs animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-cream dark:bg-obsidian rounded-3xl border border-sand dark:border-ivory/20 p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setShowSubmitModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-champagne dark:hover:bg-obsidian-card text-emerald-headings dark:text-ivory transition-colors cursor-pointer z-10"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <ShareStoryForm onSuccess={() => setShowSubmitModal(false)} isModal={true} />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Testimonies;
