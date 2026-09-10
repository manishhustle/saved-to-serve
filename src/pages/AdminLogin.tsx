import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import {
  Lock,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  Mail,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  RefreshCw,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";
import { useTestimonies, ALLOWED_COFOUNDER_EMAILS } from "../context/TestimonyContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { requestMagicLink, verifyMagicLink, loginAdmin, logoutAdmin, isAdmin, adminUser } = useTestimonies();

  const [email, setEmail] = useState<string>("manishimweemmanuel57@gmail.com");
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [magicLinkSent, setMagicLinkSent] = useState<boolean>(false);
  const [generatedLink, setGeneratedLink] = useState<string>("");
  const [generatedToken, setGeneratedToken] = useState<string>("");
  const [usePasscodeFallback, setUsePasscodeFallback] = useState<boolean>(true);
  const [passcode, setPasscode] = useState<string>("");
  const [showPasscode, setShowPasscode] = useState<boolean>(false);

  // Only auto-redirect if explicitly requested via query parameter ?redirect=true
  useEffect(() => {
    if (isAdmin && adminUser && searchParams.get("redirect") === "true") {
      navigate("/admin-dashboard", { replace: true });
    }
  }, [isAdmin, adminUser, searchParams, navigate]);

  // Handle auto-authentication if URL contains ?token=...&email=...
  useEffect(() => {
    const urlToken = searchParams.get("token");
    const urlEmail = searchParams.get("email");
    if (urlToken && urlEmail) {
      const cleanEmail = urlEmail.trim().toLowerCase();
      if (ALLOWED_COFOUNDER_EMAILS.includes(cleanEmail)) {
        setIsSubmitting(true);
        verifyMagicLink(cleanEmail, urlToken).then((res) => {
          setIsSubmitting(false);
          if (res.success) {
            navigate("/admin-dashboard", { replace: true });
          } else {
            setError(res.error || "Magic link verification failed.");
          }
        });
      }
    }
  }, [searchParams, verifyMagicLink, navigate]);

  const isAllowedEmail = ALLOWED_COFOUNDER_EMAILS.includes(email.trim().toLowerCase());

  // Passwordless Magic Link submission
  const handleMagicLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();

    // STRICT CODE-LEVEL ENFORCEMENT: Access completely blocked unless matching co-founders
    if (!ALLOWED_COFOUNDER_EMAILS.includes(cleanEmail)) {
      setError(
        "Access Denied: Exclusive Co-Founder Portal. Access is restricted strictly to manishimweemmanuel57@gmail.com and buginnocent12@gmail.com. All other sign-in attempts are blocked."
      );
      return;
    }

    setIsSubmitting(true);
    const res = await requestMagicLink(cleanEmail);
    setIsSubmitting(false);

    if (res.success) {
      setMagicLinkSent(true);
      setGeneratedLink(res.magicLink || `/co-founder-portal?token=${res.token}&email=${encodeURIComponent(cleanEmail)}`);
      setGeneratedToken(res.token || "");
    } else {
      setError(res.error || "Failed to dispatch magic link. Please try again.");
    }
  };

  // Complete magic link login
  const handleAuthenticateViaMagicLink = async () => {
    const cleanEmail = email.trim().toLowerCase();
    setIsSubmitting(true);
    const res = await verifyMagicLink(cleanEmail, generatedToken);
    setIsSubmitting(false);
    if (res.success) {
      navigate("/admin-dashboard");
    } else {
      setError(res.error || "Verification failed. Please re-request a login link.");
    }
  };

  // Passcode fallback submission
  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();
    if (!ALLOWED_COFOUNDER_EMAILS.includes(cleanEmail)) {
      setError("Access Denied: Exclusive Co-Founder Portal. Unauthorized email.");
      return;
    }

    setIsSubmitting(true);
    const res = await loginAdmin(passcode, cleanEmail);
    setIsSubmitting(false);

    if (res.success) {
      navigate("/admin-dashboard");
    } else {
      setError(res.error || "Invalid secret key. Please check your credentials and try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream dark:bg-obsidian text-emerald-headings dark:text-ivory transition-colors duration-300">
      <Header />

      <main className="flex-grow flex items-center justify-center px-4 py-16 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Ambient background decoration */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-emerald-soft/30 dark:bg-emerald-950/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-champagne dark:bg-obsidian-surface/40 rounded-full blur-2xl pointer-events-none" />

        <div className="w-full max-w-md relative z-10 space-y-8">
          {/* Header Card / Security Notice */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-soft dark:bg-obsidian-card border border-emerald-accent/30 dark:border-ivory/15 text-xs font-semibold uppercase tracking-wider text-emerald-headings dark:text-gold-warm shadow-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-accent dark:text-gold-warm" />
              <span>Superadmin Portal · Co-Founder Access</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-emerald-headings dark:text-ivory">
              Superadmin Portal
            </h1>

            <p className="text-xs sm:text-sm text-emerald-headings/70 dark:text-ivory/70 max-w-sm mx-auto leading-relaxed">
              Superadmin login for Co-Founders{" "}
              <strong className="text-emerald-headings dark:text-ivory font-semibold">Manishimwe Emmanuel</strong> and{" "}
              <strong className="text-emerald-headings dark:text-ivory font-semibold">Bugingo Innocent</strong> with confidential superadmin credentials.
            </p>
          </div>

          {/* Login Container */}
          <div className="rounded-3xl bg-white/85 dark:bg-obsidian-card/90 backdrop-blur-md border border-sand dark:border-ivory/15 p-7 sm:p-9 shadow-xl space-y-6">
            {/* Active Session Status Banner */}
            {isAdmin && adminUser && (
              <div className="p-4 rounded-2xl bg-emerald-soft/80 dark:bg-obsidian-surface border border-emerald-accent/40 text-emerald-headings dark:text-ivory space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-accent dark:text-gold-warm" />
                    <div>
                      <p className="text-xs font-bold text-emerald-headings dark:text-ivory">
                        Currently Signed In: {adminUser.name}
                      </p>
                      <p className="text-[11px] text-emerald-headings/70 dark:text-ivory/70">
                        {adminUser.email} · {adminUser.role}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => logoutAdmin()}
                    className="px-2.5 py-1 text-[11px] font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10 rounded-lg border border-red-500/20 transition-colors cursor-pointer"
                  >
                    Sign Out / Switch
                  </button>
                </div>
                <div className="pt-1">
                  <Link
                    to="/admin-dashboard"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold shadow-xs hover:bg-emerald-deep transition-all cursor-pointer"
                  >
                    <span>Proceed to Superadmin Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {/* Quick Co-Founder Preset Chips */}
            <div className="space-y-2">
              <label className="text-[11px] uppercase tracking-widest text-emerald-headings/60 dark:text-ivory-dim font-bold">
                Authorized Co-Founder Profile
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEmail("manishimweemmanuel57@gmail.com");
                    setError("");
                    setMagicLinkSent(false);
                  }}
                  className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                    email === "manishimweemmanuel57@gmail.com"
                      ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian border-emerald-headings dark:border-ivory shadow-xs font-semibold"
                      : "bg-cream/60 dark:bg-obsidian-surface border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne"
                  }`}
                >
                  <p className="text-xs font-bold truncate">Emmanuel Manishimwe</p>
                  <p className="text-[10px] opacity-75 truncate">Co-Founder</p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEmail("buginnocent12@gmail.com");
                    setError("");
                    setMagicLinkSent(false);
                  }}
                  className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                    email === "buginnocent12@gmail.com"
                      ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian border-emerald-headings dark:border-ivory shadow-xs font-semibold"
                      : "bg-cream/60 dark:bg-obsidian-surface border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne"
                  }`}
                >
                  <p className="text-xs font-bold truncate">Innocent Bugingo</p>
                  <p className="text-[10px] opacity-75 truncate">Co-Founder</p>
                </button>
              </div>
            </div>

            {/* Error Message Banner */}
            {error && (
              <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs flex items-start gap-2.5 animate-in fade-in">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                <span className="leading-relaxed font-medium">{error}</span>
              </div>
            )}

            {!magicLinkSent && !usePasscodeFallback && (
              /* Minimalist Layout with Single Text Box for Email */
              <form onSubmit={handleMagicLinkSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-emerald-headings dark:text-ivory flex items-center justify-between">
                    <span>Co-Founder Email Address</span>
                    {!isAllowedEmail && email.length > 0 && (
                      <span className="text-[10px] text-red-600 dark:text-red-400 font-semibold">
                        Unauthorized Email
                      </span>
                    )}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      placeholder="manishimweemmanuel57@gmail.com"
                      className={`w-full px-4 py-3.5 rounded-2xl text-xs bg-cream dark:bg-obsidian-surface border transition-colors focus:outline-none ${
                        !isAllowedEmail && email.length > 0
                          ? "border-red-500/50 text-red-600 dark:text-red-400"
                          : "border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:border-emerald-accent dark:focus:border-gold-warm"
                      }`}
                    />
                  </div>
                  {!isAllowedEmail && email.length > 0 && (
                    <p className="text-[11px] text-red-600/90 dark:text-red-400/90 leading-tight">
                      Access is restricted strictly to <strong>manishimweemmanuel57@gmail.com</strong> or <strong>buginnocent12@gmail.com</strong>.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !isAllowedEmail}
                  className="w-full py-3.5 px-4 rounded-2xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold tracking-wider uppercase hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-cream/30 dark:border-obsidian/30 border-t-cream dark:border-t-obsidian rounded-full animate-spin" />
                      <span>Sending Passwordless Magic Link...</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 text-gold-warm" />
                      <span>Send Passwordless Magic Link</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setUsePasscodeFallback(true)}
                    className="text-[11px] text-emerald-headings/60 dark:text-ivory/60 hover:text-emerald-headings dark:hover:text-gold-warm underline cursor-pointer"
                  >
                    Or authenticate with Co-Founder Passcode
                  </button>
                </div>
              </form>
            )}

            {magicLinkSent && (
              /* Magic Link Dispatched Notification & Instant Authentication */
              <div className="space-y-4 text-center py-2 animate-in fade-in">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-soft dark:bg-obsidian-surface border border-emerald-accent/30 text-emerald-accent dark:text-gold-warm flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg text-emerald-headings dark:text-ivory">
                    Magic Link Dispatched
                  </h3>
                  <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 leading-relaxed">
                    A secure passwordless login link has been generated for:
                  </p>
                  <p className="text-xs font-mono font-semibold text-emerald-headings dark:text-gold-warm break-all">
                    {email}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-emerald-soft/50 dark:bg-obsidian-surface border border-emerald-accent/20 text-left space-y-1.5 text-xs text-emerald-headings/80 dark:text-ivory/80">
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-headings dark:text-gold-warm">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Instant Co-Founder Verification</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Click the button below to complete passwordless verification and open the Co-Founder Dashboard immediately:
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAuthenticateViaMagicLink}
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 rounded-2xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold tracking-wider uppercase hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-cream/30 dark:border-obsidian/30 border-t-cream dark:border-t-obsidian rounded-full animate-spin" />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 text-gold-warm" />
                      <span>Authenticate & Enter Dashboard</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between text-[11px] pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMagicLinkSent(false);
                      setError("");
                    }}
                    className="text-emerald-headings/60 dark:text-ivory/60 hover:underline cursor-pointer"
                  >
                    ← Re-enter email
                  </button>

                  <button
                    type="button"
                    onClick={handleMagicLinkSubmit}
                    className="text-emerald-accent dark:text-gold-warm hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Resend link
                  </button>
                </div>
              </div>
            )}

            {usePasscodeFallback && !magicLinkSent && (
              /* Passcode Fallback */
              <form onSubmit={handlePasscodeSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-emerald-headings dark:text-ivory flex items-center justify-between">
                    <span>Co-Founder Email</span>
                    <span className="text-[10px] text-emerald-headings/50 dark:text-ivory/40">Verified</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-emerald-headings dark:text-ivory">
                      Confidential Secret Key
                    </label>
                    <span className="text-[10px] text-emerald-headings/70 dark:text-ivory/60">
                      Co-Founder Passcode
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type={showPasscode ? "text" : "password"}
                      required
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="Enter your confidential secret key"
                      className="w-full pl-4 pr-11 py-3 rounded-2xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:ring-2 focus:ring-emerald-headings"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasscode(!showPasscode)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-headings/60 dark:text-ivory/60 hover:text-emerald-headings dark:hover:text-ivory transition-colors cursor-pointer"
                      title={showPasscode ? "Hide secret key" : "Show secret key"}
                    >
                      {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 rounded-2xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold tracking-wider uppercase hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Verifying...</span>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4 text-gold-warm" />
                      <span>Authenticate with Secret Key</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setUsePasscodeFallback(false)}
                    className="text-[11px] text-emerald-headings/60 dark:text-ivory/60 hover:text-emerald-headings dark:hover:text-gold-warm underline cursor-pointer"
                  >
                    ← Back to Passwordless Magic Link
                  </button>
                </div>
              </form>
            )}

            {/* Strict Notice Footer */}
            <div className="pt-4 border-t border-sand dark:border-ivory/10 text-center space-y-2">
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-emerald-headings/70 dark:text-ivory/60">
                <Lock className="w-3 h-3 text-gold-warm" />
                <span>Strict Co-Founder Session Integrity</span>
              </div>
              <p className="text-[10px] text-emerald-headings/50 dark:text-ivory/40 leading-relaxed">
                All community testimony submissions are queued for co-founder review. Nothing goes public without verified authorization.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/testimonies"
              className="text-xs font-medium text-emerald-accent dark:text-gold-warm hover:underline"
            >
              ← Return to Public Testimonies
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
