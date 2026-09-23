import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Flame,
  Sun,
  Moon,
  Globe,
  Menu,
  X,
  ArrowRight,
  Lock,
  ShieldCheck,
  ChevronDown,
  BookOpen,
  HeartHandshake,
  MessageSquare,
  Sparkles,
  PhoneCall,
  Home as HomeIcon,
  Info,
  HelpCircle,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { useTestimonies } from "../context/TestimonyContext";
import { Language } from "../types";
import PageAnnouncementsBanner from "./PageAnnouncementsBanner";
import SavedToServeLogo from "./SavedToServeLogo";

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { isAdmin, adminUser } = useTestimonies();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside or escape key
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangDropdownOpen(false);
        setMoreDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  }, [location.pathname]);

  // ALL pages preserved exactly as required
  const allPages = [
    {
      to: "/",
      label: t.nav.home,
      icon: HomeIcon,
      desc: "Frontline recovery & community hope",
    },
    {
      to: "/about",
      label: t.nav.about,
      icon: Info,
      desc: "Our mission, faith anchors & leadership",
    },
    {
      to: "/programs",
      label: t.nav.programs,
      icon: HeartHandshake,
      desc: "Street sweeps, detox bridge & home visits",
    },
    {
      to: "/testimonies",
      label: t.nav.testimonies,
      icon: MessageSquare,
      desc: "Real stories, video & photo transformations",
    },
    {
      to: "/humura-hub",
      label: "HUMURA Hub",
      icon: BookOpen,
      desc: "Youth resource center & recovery guides",
    },
    {
      to: "/contact",
      label: t.nav.contact,
      icon: PhoneCall,
      desc: "Confidential hotline & office location",
    },
    {
      to: isAdmin ? "/admin-dashboard" : "/admin-login",
      label: isAdmin ? "Admin Dashboard" : "Admin Login",
      icon: isAdmin ? ShieldCheck : Lock,
      isSpecial: true,
      desc: isAdmin ? "Manage testimonies & outreach data" : "Superadmin & founder portal",
    },
  ];

  // Secondary group for compact desktop screens (avoids navbar overcrowding)
  const secondaryPages = allPages.slice(4); // HUMURA Hub, Contact, Admin

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "rw", label: "Kinyarwanda", flag: "🇷🇼" },
    { code: "fr", label: "Français", flag: "🇫🇷" },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const isMoreActive = secondaryPages.some((p) => isActive(p.to));

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-cream/95 dark:bg-obsidian/95 border-b border-[#1B4332]/10 dark:border-ivory/10 transition-colors duration-300">
        {/* Main Navbar: Clean, Spacious, Never Overcrowded */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Brand Identity */}
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="shrink-0 transition-transform group-hover:scale-105">
              <SavedToServeLogo className="w-10 h-10 sm:w-11 sm:h-11" animated />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-emerald-headings dark:text-ivory">
                  SAVED TO SERVE
                </span>
                <span className="hidden sm:inline-block text-[10px] font-sans font-bold px-1.5 py-0.5 rounded bg-sts-green-soft dark:bg-sts-green/20 text-sts-green-dark dark:text-sts-green-light border border-sts-green/30">
                  STS
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-headings/70 dark:text-ivory-dim font-medium">
                Kigali · Rwanda
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Container: Breathable, Pill-Framed Design */}
          <nav className="hidden lg:flex items-center bg-champagne/40 dark:bg-obsidian-surface/60 rounded-full p-1 border border-sand/70 dark:border-ivory/10 shadow-xs backdrop-blur-xs">
            {/* 1. Home */}
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-normal transition-all duration-200 ${
                isActive("/")
                  ? "bg-sts-green text-white shadow-xs"
                  : "text-emerald-headings dark:text-ivory/85 hover:text-sts-green-dark dark:hover:text-sts-green-light hover:bg-champagne dark:hover:bg-obsidian-card"
              }`}
            >
              {t.nav.home}
            </Link>

            {/* 2. About */}
            <Link
              to="/about"
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-normal transition-all duration-200 ${
                isActive("/about")
                  ? "bg-sts-green text-white shadow-xs"
                  : "text-emerald-headings dark:text-ivory/85 hover:text-sts-green-dark dark:hover:text-sts-green-light hover:bg-champagne dark:hover:bg-obsidian-card"
              }`}
            >
              {t.nav.about}
            </Link>

            {/* 3. Programs */}
            <Link
              to="/programs"
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-normal transition-all duration-200 ${
                isActive("/programs")
                  ? "bg-sts-green text-white shadow-xs"
                  : "text-emerald-headings dark:text-ivory/85 hover:text-sts-green-dark dark:hover:text-sts-green-light hover:bg-champagne dark:hover:bg-obsidian-card"
              }`}
            >
              {t.nav.programs}
            </Link>

            {/* 4. Testimonies */}
            <Link
              to="/testimonies"
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-normal transition-all duration-200 ${
                isActive("/testimonies")
                  ? "bg-sts-green text-white shadow-xs"
                  : "text-emerald-headings dark:text-ivory/85 hover:text-sts-green-dark dark:hover:text-sts-green-light hover:bg-champagne dark:hover:bg-obsidian-card"
              }`}
            >
              {t.nav.testimonies}
            </Link>

            {/* 5. HUMURA Hub (Visible inline on wide screens, also available in More on smaller screens) */}
            <Link
              to="/humura-hub"
              className={`hidden xl:inline-flex px-3 py-1.5 rounded-full text-xs font-semibold tracking-normal transition-all duration-200 ${
                isActive("/humura-hub")
                  ? "bg-sts-green text-white shadow-xs"
                  : "text-emerald-headings dark:text-ivory/85 hover:text-sts-green-dark dark:hover:text-sts-green-light hover:bg-champagne dark:hover:bg-obsidian-card"
              }`}
            >
              HUMURA Hub
            </Link>

            {/* 6. Contact (Visible inline on wide screens, also available in More on smaller screens) */}
            <Link
              to="/contact"
              className={`hidden 2xl:inline-flex px-3 py-1.5 rounded-full text-xs font-semibold tracking-normal transition-all duration-200 ${
                isActive("/contact")
                  ? "bg-sts-green text-white shadow-xs"
                  : "text-emerald-headings dark:text-ivory/85 hover:text-sts-green-dark dark:hover:text-sts-green-light hover:bg-champagne dark:hover:bg-obsidian-card"
              }`}
            >
              {t.nav.contact}
            </Link>

            {/* 7. Smart "More Pages" Dropdown (Ensures NO page is left out, and navbar never crowds on any laptop width) */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-normal transition-all duration-200 inline-flex items-center gap-1 cursor-pointer ${
                  isMoreActive
                    ? "bg-sts-green/15 text-sts-green-dark dark:bg-sts-green/20 dark:text-sts-green-light font-bold"
                    : "text-emerald-headings/90 dark:text-ivory/85 hover:bg-champagne dark:hover:bg-obsidian-card"
                }`}
                aria-expanded={moreDropdownOpen}
                aria-label="More navigation pages"
              >
                <span>More</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    moreDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {moreDropdownOpen && (
                <div
                  className="absolute left-0 mt-2 w-72 rounded-2xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95"
                  onMouseLeave={() => setMoreDropdownOpen(false)}
                >
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-headings/60 dark:text-ivory-dim">
                    All STS Destinations
                  </div>
                  <div className="space-y-1">
                    {allPages.map((page) => {
                      const IconComp = page.icon;
                      const active = isActive(page.to);
                      return (
                        <Link
                          key={page.to}
                          to={page.to}
                          onClick={() => setMoreDropdownOpen(false)}
                          className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition-colors ${
                            active
                              ? "bg-sts-green text-white shadow-xs"
                              : page.isSpecial
                              ? "bg-sts-brown/10 dark:bg-obsidian-surface hover:bg-sts-brown/20 text-sts-brown-dark dark:text-sts-brown-light border border-sts-brown/20"
                              : "text-emerald-headings dark:text-ivory/85 hover:bg-champagne dark:hover:bg-obsidian-surface"
                          }`}
                        >
                          <div
                            className={`p-1.5 rounded-lg shrink-0 ${
                              active
                                ? "bg-white/20 text-white"
                                : page.isSpecial
                                ? "bg-sts-brown/20 text-sts-brown"
                                : "bg-sand/40 dark:bg-obsidian-card text-emerald-headings dark:text-ivory"
                            }`}
                          >
                            <IconComp className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold leading-none">{page.label}</span>
                              {page.isSpecial && (
                                <span className="text-[9px] uppercase px-1 py-0.2 rounded bg-sts-brown/20 text-sts-brown-dark dark:text-sts-brown-light font-semibold">
                                  Portal
                                </span>
                              )}
                            </div>
                            <p
                              className={`text-[10px] truncate mt-0.5 ${
                                active
                                  ? "text-white/80"
                                  : "text-emerald-headings/60 dark:text-ivory-dim"
                              }`}
                            >
                              {page.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Action Utilities Cluster: Streamlined & Balanced */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            {/* Unified Control Dock for Language and Theme */}
            <div className="flex items-center bg-champagne/50 dark:bg-obsidian-surface/60 rounded-full p-1 border border-sand/70 dark:border-ivory/10 shadow-xs">
              {/* Language Dropdown */}
              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-emerald-headings dark:text-ivory hover:bg-champagne dark:hover:bg-obsidian-card transition-colors cursor-pointer"
                  aria-label="Change Language"
                >
                  <Globe className="w-3.5 h-3.5 text-emerald-headings/80 dark:text-ivory/70" />
                  <span>{language.toUpperCase()}</span>
                  <ChevronDown className="w-3 h-3 opacity-60" />
                </button>

                {langDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-44 rounded-2xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95"
                    onMouseLeave={() => setLangDropdownOpen(false)}
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          setLanguage(l.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-1.5 text-xs text-left transition-colors cursor-pointer ${
                          language === l.code
                            ? "bg-sts-green text-white font-semibold"
                            : "text-emerald-headings dark:text-ivory/85 hover:bg-champagne dark:hover:bg-obsidian-surface"
                        }`}
                      >
                        <span className="text-base">{l.flag}</span>
                        <span className="font-medium">{l.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                className="w-7 h-7 rounded-full flex items-center justify-center text-emerald-headings dark:text-ivory hover:bg-champagne dark:hover:bg-obsidian-card transition-colors cursor-pointer"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? (
                  <Sun className="w-3.5 h-3.5 text-sts-brown-light" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-emerald-headings" />
                )}
              </button>
            </div>

            {/* Humura AI Assistant Trigger: Compact Pill with Beacon */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-humura-ai"))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide text-[#2b5278] dark:text-[#64b5f6] hover:bg-[#2b5278]/10 bg-white/60 dark:bg-obsidian-surface border border-[#2b5278]/20 transition-all cursor-pointer shadow-xs"
              title="Open 24/7 Confidential Listening AI"
            >
              <Flame className="w-3.5 h-3.5 text-[#f6be3c]" />
              <span className="hidden xl:inline">Humura AI</span>
              <span className="w-1.5 h-1.5 rounded-full bg-sts-green animate-pulse" />
            </button>

            {/* Primary CTA: "Get Help Now" - Small & refined */}
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 bg-sts-green hover:bg-sts-green-dark text-white px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase shadow-xs hover:shadow-sts-green/20 transition-all"
            >
              <span>{t.nav.getHelp}</span>
              <ArrowRight className="w-2.5 h-2.5" />
            </Link>
          </div>

          {/* Mobile Header Controls: Clean & Uncluttered */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            {/* Mobile Humura AI Quick Trigger */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-humura-ai"))}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2b5278] text-white text-xs font-semibold shadow-xs cursor-pointer border border-white/20"
              aria-label="Open Humura AI"
              title="Humura AI 24/7"
            >
              <Flame className="w-3.5 h-3.5 text-[#f6be3c]" />
              <span className="text-[11px]">AI</span>
            </button>

            {/* Quick Mobile Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full flex items-center justify-center border border-emerald-headings/25 dark:border-ivory/20 text-emerald-headings dark:text-ivory"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5 text-gold-warm" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-emerald-headings" />
              )}
            </button>

            {/* Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-8.5 h-8.5 rounded-full flex items-center justify-center border border-emerald-headings/25 dark:border-ivory/20 text-emerald-headings dark:text-ivory"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer: Organized, Spacious, All Pages Included */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-cream dark:bg-obsidian border-b border-sand dark:border-ivory/10 px-5 py-5 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
            {/* Humura AI Banner inside Mobile Drawer */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent("open-humura-ai"));
              }}
              className="w-full flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-[#2b5278] to-[#1e3c5a] text-white shadow-md border border-white/15 text-left cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Flame className="w-4 h-4 text-[#f6be3c]" />
                </div>
                <div>
                  <p className="text-xs font-bold flex items-center gap-1.5">
                    <span>Humura AI Support</span>
                    <span className="w-2 h-2 rounded-full bg-[#4fae5c] animate-pulse" />
                  </p>
                  <p className="text-[10px] text-white/80">
                    {language === "rw"
                      ? "Ubufasha bwa 24/7 mu ibanga"
                      : language === "fr"
                      ? "Soutien confidentiel 24/7"
                      : "24/7 Confidential Listening"}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold bg-white/20 px-2.5 py-0.5 rounded-full">
                Chat →
              </span>
            </button>

            {/* All Pages Listed with Visual Hierarchy */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-headings/60 dark:text-ivory-dim mb-1.5 px-1">
                Pages & Directory
              </p>
              <nav className="flex flex-col gap-1">
                {allPages.map((page) => {
                  const IconComp = page.icon;
                  const active = isActive(page.to);
                  return (
                    <Link
                      key={page.to}
                      to={page.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                        active
                          ? "bg-sts-green text-white shadow-xs"
                          : page.isSpecial
                          ? "text-sts-brown-dark dark:text-sts-brown-light bg-sts-brown/10 dark:bg-obsidian-card border border-sts-brown/30"
                          : "text-emerald-headings dark:text-ivory/85 hover:bg-champagne dark:hover:bg-obsidian-card"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <IconComp className="w-4 h-4 text-emerald-headings/70 dark:text-ivory/70" />
                        <span>{page.label}</span>
                      </div>
                      {page.isSpecial ? (
                        <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-sts-brown/20 text-sts-brown-dark dark:text-sts-brown-light font-bold">
                          Admin
                        </span>
                      ) : (
                        <ArrowRight className="w-3 h-3 opacity-40" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Mobile Language Switcher */}
            <div className="pt-2 border-t border-sand dark:border-ivory/10">
              <p className="text-[10px] uppercase tracking-widest text-emerald-headings/70 dark:text-ivory-dim mb-2 font-bold px-1">
                Select Language
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      setLanguage(l.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                      language === l.code
                        ? "bg-sts-green text-white border-sts-green"
                        : "border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory/80 hover:bg-champagne dark:hover:bg-obsidian-card"
                    }`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.code.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Primary Action */}
            <div className="pt-1">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-1.5 bg-sts-green hover:bg-sts-green-dark text-white py-2 rounded-full text-xs font-semibold tracking-wider uppercase shadow-xs transition-colors"
              >
                <span>{t.nav.getHelp}</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        )}
      </header>
      <PageAnnouncementsBanner />
    </>
  );
};

export default Header;
