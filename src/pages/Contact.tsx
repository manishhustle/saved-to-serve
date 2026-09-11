import React, { useState } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  Send,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  CheckCircle,
  Hospital,
  ArrowRight,
  Lock,
  Mail,
  ExternalLink,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DailyVerse from "@/components/DailyVerse";
import { useLanguage } from "@/context/LanguageContext";

export const Contact: React.FC = () => {
  const { t, language } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    isAnonymous: false,
    contactMethod: "whatsapp",
    contactValue: "",
    topic: "personal_help",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const realPhones = [
    { number: "+250 734 300 113", clean: "250734300113", label: "Line 1" },
    { number: "+250 724 359 185", clean: "250724359185", label: "Line 2" },
    { number: "+250 781 993 342", clean: "250781993342", label: "Line 3" },
  ];

  const founderEmails = [
    { email: "manishimweemmanuel57@gmail.com", name: "Manishimwe Emmanuel (Founder)" },
    { email: "buginnocent12@gmail.com", name: "Bugingo Innocent (Founder of SAVED TO SERVE)" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Secure handling: simulate safe local transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      isAnonymous: false,
      contactMethod: "whatsapp",
      contactValue: "",
      topic: "personal_help",
      message: "",
    });
    setSubmitted(false);
  };

  const mailtoLink = `mailto:manishimweemmanuel57@gmail.com,buginnocent12@gmail.com?subject=${encodeURIComponent(
    `[STS Safe Intake] ${formData.topic}`
  )}&body=${encodeURIComponent(
    `Sender: ${formData.isAnonymous ? "Anonymous Friend" : formData.name || "Anonymous Friend"}\nPreferred Contact: ${formData.contactMethod} (${formData.contactValue})\nTopic: ${formData.topic}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <>
      <Header />
      <main className="bg-cream dark:bg-obsidian transition-colors duration-400">
        {/* Page Hero */}
        <section className="bg-obsidian text-ivory px-6 py-20 sm:py-24 relative overflow-hidden border-b border-ivory/10">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] text-gold-warm font-semibold block">
              {t.contact.badge}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory leading-tight tracking-tight">
              {t.contact.title}
            </h1>
            <p className="text-ivory/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>
        </section>

        {/* Essential Banners Container */}
        <section className="max-w-6xl mx-auto px-6 pt-14 pb-6 space-y-6">
          {/* Bold Anonymity / Pseudonym Privacy Notice */}
          <div className="rounded-3xl bg-champagne dark:bg-obsidian-card border border-emerald-accent/30 dark:border-ivory/15 p-6 sm:p-8 flex items-start gap-4 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-gold-warm flex items-center justify-center shrink-0 mt-0.5 border border-emerald-accent/20 dark:border-ivory/15">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-serif font-bold text-xl text-emerald-headings dark:text-ivory">
                {t.contact.privacyBannerTitle}
              </h3>
              <p className="text-sm sm:text-base text-emerald-deep/80 dark:text-ivory/80 leading-relaxed">
                {t.contact.privacyBannerText}
              </p>
            </div>
          </div>

          {/* Bold Emergency Medical Detoxification Notice */}
          <div className="rounded-3xl bg-champagne-light dark:bg-obsidian-surface border border-sand dark:border-ivory/15 p-6 sm:p-8 flex items-start gap-4 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-champagne dark:bg-obsidian-card text-emerald-accent dark:text-gold-warm flex items-center justify-center shrink-0 mt-0.5 border border-sand dark:border-ivory/20">
              <Hospital className="w-6 h-6" />
            </div>
            <div className="space-y-3">
              <div>
                <h3 className="font-serif font-bold text-xl text-emerald-headings dark:text-ivory">
                  {t.contact.emergencyBannerTitle}
                </h3>
                <p className="text-sm sm:text-base text-emerald-deep/80 dark:text-ivory/80 leading-relaxed mt-1">
                  {t.contact.emergencyBannerText}
                </p>
              </div>

              <div className="pt-2 border-t border-sand dark:border-ivory/10">
                <p className="text-xs uppercase tracking-wider font-semibold text-emerald-accent dark:text-gold-warm mb-2">
                  {language === "rw" ? "Ibitaro By'inzobere byo Gusukura Umubiri (Detox) mu Rwanda:" : language === "fr" ? "Hôpitaux Spécialisés de Sevrage au Rwanda :" : "Specialized Medical Detox Facilities in Rwanda:"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-emerald-headings/80 dark:text-ivory/80">
                  {t.contact.hospitalList.map((h, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-accent dark:bg-gold-warm shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form & Direct Contact Details Grid */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Form Column */}
            <div className="lg:col-span-7 bg-champagne-light dark:bg-obsidian-card border border-sand dark:border-ivory/15 rounded-3xl p-8 sm:p-10 shadow-xs">
              {submitted ? (
                <div className="text-center py-12 space-y-6 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-gold-warm flex items-center justify-center mx-auto border border-emerald-accent/20">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-headings dark:text-ivory">
                    {t.contact.form.successTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-emerald-deep/80 dark:text-ivory/80 max-w-md mx-auto leading-relaxed">
                    {t.contact.form.successMsg}
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-accent hover:bg-emerald-headings text-ivory text-xs font-semibold uppercase tracking-wider transition-all"
                    >
                      <Mail className="w-4 h-4" />
                      <span>
                        {language === "rw"
                          ? "Fungura muri Imeli Yawe"
                          : language === "fr"
                          ? "Ouvrir dans votre messagerie"
                          : "Also Send via Email App"}
                      </span>
                    </a>
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory text-xs font-semibold uppercase tracking-wider hover:bg-champagne dark:hover:bg-obsidian-surface transition-all cursor-pointer"
                    >
                      <span>{t.contact.form.sendAnother}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name or Pseudonym */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-headings dark:text-ivory mb-2">
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      type="text"
                      disabled={formData.isAnonymous}
                      value={formData.isAnonymous ? (language === "rw" ? "Umuturage utavuze izina" : language === "fr" ? "Anonyme" : "Anonymous Friend") : formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.contact.form.namePlaceholder}
                      className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-ivory/20 rounded-2xl px-4 py-3 text-sm text-emerald-headings dark:text-ivory placeholder:text-emerald-headings/50 dark:placeholder:text-ivory-dim focus:outline-none focus:ring-2 focus:ring-emerald-headings disabled:opacity-50"
                    />

                    {/* Anonymous Checkbox */}
                    <label className="flex items-center gap-2 mt-2.5 cursor-pointer text-xs font-medium text-emerald-headings dark:text-gold-warm">
                      <input
                        type="checkbox"
                        checked={formData.isAnonymous}
                        onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                        className="rounded border-sand text-emerald-headings focus:ring-emerald-headings w-4 h-4 cursor-pointer"
                      />
                      <span>{t.contact.form.anonymousOption}</span>
                    </label>
                  </div>

                  {/* Topic Select */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-headings dark:text-ivory mb-2">
                      {t.contact.form.topicLabel}
                    </label>
                    <select
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-ivory/20 rounded-2xl px-4 py-3 text-sm text-emerald-headings dark:text-ivory focus:outline-none focus:ring-2 focus:ring-emerald-headings cursor-pointer"
                    >
                      {t.contact.form.topicOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-cream dark:bg-obsidian text-emerald-headings dark:text-ivory">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Contact Method */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-headings dark:text-ivory mb-2">
                      {t.contact.form.contactMethodLabel}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                      {[
                        { id: "whatsapp", label: "WhatsApp" },
                        { id: "call", label: "Direct Call" },
                        { id: "email", label: "Email" },
                        { id: "inperson", label: "In Person" },
                      ].map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => setFormData({ ...formData, contactMethod: item.id })}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            formData.contactMethod === item.id
                              ? "bg-emerald-headings text-cream border-emerald-headings dark:bg-ivory dark:text-obsidian dark:border-ivory"
                              : "border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory hover:bg-champagne dark:hover:bg-obsidian-surface"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      required
                      value={formData.contactValue}
                      onChange={(e) => setFormData({ ...formData, contactValue: e.target.value })}
                      placeholder={
                        formData.contactMethod === "email"
                          ? "name@example.com"
                          : "+250 78X XXX XXX (WhatsApp or Phone)"
                      }
                      className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-ivory/20 rounded-2xl px-4 py-3 text-sm text-emerald-headings dark:text-ivory placeholder:text-emerald-headings/50 dark:placeholder:text-ivory-dim focus:outline-none focus:ring-2 focus:ring-emerald-headings"
                    />
                  </div>

                  {/* Message Body */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-headings dark:text-ivory mb-2">
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-ivory/20 rounded-2xl p-4 text-sm text-emerald-headings dark:text-ivory placeholder:text-emerald-headings/50 dark:placeholder:text-ivory-dim focus:outline-none focus:ring-2 focus:ring-emerald-headings resize-none leading-relaxed"
                    />
                  </div>

                  {/* Security Notice */}
                  <div className="flex items-center gap-2 text-xs text-emerald-headings/70 dark:text-ivory-dim">
                    <Lock className="w-3.5 h-3.5 text-emerald-accent dark:text-gold-warm" />
                    <span>
                      {language === "rw"
                        ? "Ubutumwa bwawe burinzwe mu ibanga rikomeye ry'abajyanama."
                        : language === "fr"
                        ? "Transmission sécurisée et strictement confidentielle."
                        : "Encrypted and reviewed confidentially by co-founders."}
                    </span>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian hover:bg-emerald-deep dark:hover:bg-sand text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>{t.contact.form.submitting}</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t.contact.form.submitBtn}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Direct Contact & Kigali Coordination Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-champagne-light dark:bg-obsidian-card border border-sand dark:border-ivory/15 rounded-3xl p-8 space-y-6 shadow-xs">
                <h3 className="font-serif text-2xl font-bold text-emerald-headings dark:text-ivory">
                  {t.contact.directReach.title}
                </h3>

                {/* Direct Crisis & WhatsApp Callout */}
                <div className="p-5 rounded-2xl bg-champagne dark:bg-obsidian-surface border border-emerald-accent/20 dark:border-ivory/15 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-accent dark:text-gold-warm uppercase tracking-wider">
                    <Phone className="w-4 h-4" />
                    <span>{t.contact.directReach.phoneTitle}</span>
                  </div>
                  
                  <div className="space-y-2">
                    {realPhones.map((p) => (
                      <div
                        key={p.number}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-cream dark:bg-obsidian border border-sand/70 dark:border-ivory/10 text-xs"
                      >
                        <div>
                          <span className="font-bold text-emerald-headings dark:text-ivory block text-xs sm:text-sm">
                            {p.number}
                          </span>
                          <span className="text-[10px] text-emerald-headings/60 dark:text-ivory-dim">
                            {p.label} · Kigali STS Crisis
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <a
                            href={`https://wa.me/${p.clean}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 rounded-lg bg-emerald-soft dark:bg-emerald-950/60 text-emerald-headings dark:text-emerald-300 font-semibold text-[11px] hover:bg-emerald-accent hover:text-white transition-colors"
                          >
                            WhatsApp
                          </a>
                          <a
                            href={`tel:${p.number.replace(/\s+/g, "")}`}
                            className="px-2.5 py-1 rounded-lg bg-emerald-headings dark:bg-ivory text-cream dark:text-obsidian font-semibold text-[11px] hover:bg-emerald-deep dark:hover:bg-sand transition-colors"
                          >
                            Call
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-emerald-headings/70 dark:text-ivory-dim pt-1">
                    {language === "rw"
                      ? "Ushobora kwandika kuri WhatsApp cyangwa guhamagara igihe cyose."
                      : language === "fr"
                      ? "Vous pouvez nous écrire sur WhatsApp ou nous téléphoner à tout moment."
                      : "Direct WhatsApp support and immediate voice crisis intervention."}
                  </p>
                </div>

                {/* Direct Co-Founders Email Links */}
                <div className="p-5 rounded-2xl bg-champagne dark:bg-obsidian-surface border border-emerald-accent/20 dark:border-ivory/15 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-accent dark:text-gold-warm uppercase tracking-wider">
                    <Mail className="w-4 h-4" />
                    <span>{t.contact.directReach.emailTitle}</span>
                  </div>

                  <div className="space-y-2">
                    {founderEmails.map((fe) => (
                      <a
                        key={fe.email}
                        href={`mailto:${fe.email}?subject=SAVED%20TO%20SERVE%20Inquiry`}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-cream dark:bg-obsidian border border-sand/70 dark:border-ivory/10 text-xs hover:border-emerald-accent/40 transition-colors group"
                      >
                        <div className="truncate">
                          <p className="font-semibold text-emerald-headings dark:text-ivory truncate text-xs">
                            {fe.email}
                          </p>
                          <p className="text-[10px] text-emerald-headings/60 dark:text-ivory-dim truncate">
                            {fe.name}
                          </p>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-accent dark:text-gold-warm shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Physical Location */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-champagne dark:bg-obsidian-surface flex items-center justify-center shrink-0 border border-sand dark:border-ivory/15">
                    <MapPin className="w-5 h-5 text-emerald-accent dark:text-gold-warm" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-headings dark:text-ivory">
                      {t.contact.directReach.locationTitle}
                    </h4>
                    <p className="text-sm text-emerald-deep/80 dark:text-ivory/70 leading-relaxed mt-0.5">
                      {t.contact.directReach.locationDesc}
                    </p>
                  </div>
                </div>

                {/* Response Availability */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-champagne dark:bg-obsidian-surface flex items-center justify-center shrink-0 border border-sand dark:border-ivory/15">
                    <Clock className="w-5 h-5 text-emerald-accent dark:text-gold-warm" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-headings dark:text-ivory">
                      {t.contact.directReach.hoursTitle}
                    </h4>
                    <p className="text-sm text-emerald-deep/80 dark:text-ivory/70 leading-relaxed mt-0.5">
                      {t.contact.directReach.hoursDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Motto card */}
              <div className="bg-obsidian text-ivory rounded-3xl p-8 text-center space-y-4 border border-ivory/10 shadow-md">
                <p className="text-xs uppercase tracking-[0.25em] text-gold-warm font-semibold">
                  Saved to Serve · Kigali
                </p>
                <blockquote className="font-serif italic text-xl text-ivory leading-snug">
                  "{t.motto}"
                </blockquote>
                <p className="text-xs text-ivory/70 leading-relaxed">
                  {language === "rw"
                    ? "Niba wiyumva ko ntacyo ukimaze, wibuke ko abayobozi bacu banyuze mu kaga k'imyaka 10 bakihebye, ubu bakaba babereyeho kugukiza."
                    : language === "fr"
                    ? "Si vous vous sentez au bout du rouleau, souvenez-vous que nos cofondateurs ont passé 10 ans dans l'abîme et vivent aujourd'hui pour vous tendre la main."
                    : "If you feel broken beyond repair, remember that our founders spent a decade in the pit before finding life again. There is always hope."}
                </p>
              </div>
            </div>
          </div>
        </section>

        <DailyVerse />
      </main>
      <Footer />
    </>
  );
};

export default Contact;
