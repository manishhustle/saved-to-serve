import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Flame, Sun, Moon, Globe, Menu, X, ArrowRight, ShieldAlert, Lock, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { useTestimonies } from "../context/TestimonyContext";
import { Language } from "../types";
import PageAnnouncementsBanner from "./PageAnnouncementsBanner";

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { isAdmin, adminUser } = useTestimonies();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const navLinks = [
    { to: "/", label: t.nav.home },
    { to: "/about", label: t.nav.about },
    { to: "/programs", label: t.nav.programs },
    { to: "/testimonies", label: t.nav.testimonies },
    { to: "/humura-hub", label: "HUMURA Hub" },
    { to: "/contact", label: t.nav.contact },
    {
      to: isAdmin ? "/admin-dashboard" : "/admin-login",
      label: isAdmin ? "Admin Dashboard" : "Admin Login",
      isSpecial: true,
    },
  ];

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

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-cream/95 dark:bg-obsidian/95 border-b border-[#1B4332]/10 dark:border-ivory/10 transition-colors duration-400">
      {/* Top micro banner for crisis bridge & Co-Founder Portal access */}
      <div className="bg-emerald-deep dark:bg-obsidian text-ivory text-xs py-2 px-4 border-b border-emerald-headings/20 dark:border-ivory/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium tracking-wide text-ivory/95 truncate">
              {language === "rw"
                ? "Kigali: Ubutabazi bwihuse no guhuza n'ibitaro bya Caraes Ndera & CHUK"
                : language === "fr"
                ? "Kigali : Permanence d'écoute & passerelle hospitalière vers Caraes Ndera & CHUK"
                : "Kigali: 24/7 Crisis Listening & Hospital Detox Bridge to Caraes Ndera & CHUK"}
            </span>
          </div>
          <div className="flex items-center gap-3.5 shrink-0">
            {/* Superadmin / Co-Founder Login Link right in top banner */}
            <Link
              to={isAdmin ? "/admin-dashboard" : "/admin-login"}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-gold-warm hover:text-white transition-colors bg-white/10 dark:bg-obsidian-surface px-2.5 py-0.5 rounded-full border border-gold-warm/30"
              title="Co-Founders & Superadmin Portal"
            >
              {isAdmin ? (
                <ShieldCheck className="w-3 h-3 text-gold-warm" />
              ) : (
                <Lock className="w-3 h-3 text-gold-warm" />
              )}
              <span>{isAdmin ? `Admin: ${adminUser?.name?.split(" ")[0] || "Active"}` : "Admin Login"}</span>
            </Link>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300 hover:text-white transition-colors"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>{t.nav.emergency}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3.5 group" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-11 h-11 rounded-full bg-emerald-headings dark:bg-obsidian-surface flex items-center justify-center border border-emerald-accent/40 dark:border-ivory/20 shadow-sm transition-transform group-hover:scale-105">
            <Flame className="w-6 h-6 text-gold-warm" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif font-bold text-xl sm:text-2xl tracking-tight text-emerald-headings dark:text-ivory">
                SAVED TO SERVE
              </span>
              <span className="text-[11px] font-sans font-semibold px-2 py-0.5 rounded-md bg-emerald-soft dark:bg-obsidian-card text-emerald-headings dark:text-emerald-300 border border-emerald-accent/30 dark:border-ivory/15">
                STS
              </span>
            </div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-emerald-headings/70 dark:text-ivory-dim font-medium">
              Kigali · Rwanda
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links - Compact & Sleek */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-1.5 rounded-full text-[13px] font-medium tracking-normal transition-all duration-200 flex items-center gap-1.5 ${
                  active
                    ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                    : link.isSpecial
                    ? "text-gold-warm dark:text-gold-warm hover:bg-gold-warm/15 font-semibold"
                    : "text-emerald-headings dark:text-ivory/85 hover:text-emerald-deep dark:hover:text-ivory hover:bg-champagne dark:hover:bg-obsidian-card"
                }`}
              >
                {link.isSpecial && <Lock className="w-3 h-3 shrink-0" />}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Action Controls: Language, Theme Toggle, CTA */}
        <div className="hidden md:flex items-center gap-2">
          {/* Language Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium tracking-wider uppercase border border-emerald-headings/25 dark:border-ivory/20 text-emerald-headings dark:text-ivory hover:bg-champagne dark:hover:bg-obsidian-card transition-colors cursor-pointer"
              aria-label="Change Language"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-headings/80 dark:text-ivory/70" />
              <span className="font-semibold">{language.toUpperCase()}</span>
            </button>

            {langDropdownOpen && (
              <div
                className="absolute right-0 mt-2 w-48 rounded-2xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 shadow-xl py-2 z-50 animate-in fade-in zoom-in-95"
                onMouseLeave={() => setLangDropdownOpen(false)}
              >
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2 text-xs text-left transition-colors cursor-pointer ${
                      language === l.code
                        ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian font-semibold"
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

          {/* Theme Toggle Switch */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-emerald-headings/25 dark:border-ivory/20 text-emerald-headings dark:text-ivory hover:bg-champagne dark:hover:bg-obsidian-card transition-all cursor-pointer shadow-xs"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="w-3.5 h-3.5 text-gold-warm transition-transform rotate-0 hover:rotate-45" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-emerald-headings transition-transform -rotate-12 hover:rotate-0" />
            )}
          </button>

          {/* Humura AI Header Trigger */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-humura-ai"))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider text-[#2b5278] dark:text-[#64b5f6] hover:bg-[#2b5278]/10 border border-[#2b5278]/25 transition-all cursor-pointer"
            title="Chat with Humura AI 24/7"
          >
            <Flame className="w-3.5 h-3.5 text-[#f6be3c]" />
            <span>Humura AI</span>
          </button>

          {/* Prominent Round "Get Help Now" Button - Compact */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian hover:bg-emerald-deep dark:hover:bg-sand px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase shadow-xs hover:shadow-sm transition-all"
          >
            <span>{t.nav.getHelp}</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex md:hidden items-center gap-2">
          {/* Quick Humura AI Trigger on mobile header */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-humura-ai"))}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2b5278] hover:bg-[#234363] text-white text-xs font-semibold shadow-xs cursor-pointer border border-white/20 ring-1 ring-[#4fae5c]/40"
            aria-label="Open Humura AI"
            title="Humura AI 24/7"
          >
            <Flame className="w-3.5 h-3.5 text-[#f6be3c]" />
            <span>Humura AI</span>
          </button>

          {/* Quick theme toggle on mobile */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-emerald-headings/25 dark:border-ivory/20 text-emerald-headings dark:text-ivory"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="w-3.5 h-3.5 text-gold-warm" /> : <Moon className="w-3.5 h-3.5 text-emerald-headings" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-8.5 h-8.5 rounded-full flex items-center justify-center border border-emerald-headings/25 dark:border-ivory/20 text-emerald-headings dark:text-ivory"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cream dark:bg-obsidian border-b border-sand dark:border-ivory/10 px-6 py-6 space-y-4 shadow-xl">
          {/* Humura AI Quick Launch Card inside Mobile Drawer */}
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
                  {language === "rw" ? "Ubufasha bwa 24/7 mu ibanga" : language === "fr" ? "Soutien confidentiel 24/7" : "24/7 Confidential Listening"}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-semibold bg-white/20 px-2.5 py-0.5 rounded-full">
              Chat →
            </span>
          </button>
          <nav className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                  isActive(link.to)
                    ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian font-semibold"
                    : link.isSpecial
                    ? "text-gold-warm font-semibold bg-gold-warm/10 dark:bg-obsidian-card border border-gold-warm/30"
                    : "text-emerald-headings dark:text-ivory/85 hover:bg-champagne dark:hover:bg-obsidian-card"
                }`}
              >
                <span>{link.label}</span>
                {link.isSpecial && <Lock className="w-4 h-4 text-gold-warm" />}
              </Link>
            ))}
          </nav>

          {/* Mobile Language Switcher */}
          <div className="pt-2.5 border-t border-sand dark:border-ivory/10">
            <p className="text-[11px] uppercase tracking-widest text-emerald-headings/70 dark:text-ivory-dim mb-2 font-semibold">
              Select Language
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    setLanguage(l.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border transition-colors ${
                    language === l.code
                      ? "bg-emerald-headings text-cream border-emerald-headings dark:bg-ivory dark:text-obsidian dark:border-ivory font-semibold"
                      : "border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory/80 hover:bg-champagne dark:hover:bg-obsidian-card"
                  }`}
                >
                  <span>{l.flag}</span>
                  <span>{l.code.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile CTA */}
          <div className="pt-1.5">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase shadow-xs"
            >
              <span>{t.nav.getHelp}</span>
              <ArrowRight className="w-3.5 h-3.5" />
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
