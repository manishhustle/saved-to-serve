import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ShieldCheck,
  LogOut,
  Clock,
  CheckCircle2,
  Trash2,
  FileText,
  Eye,
  PlusCircle,
  MapPin,
  ExternalLink,
  Quote,
  Sparkles,
  AlertTriangle,
  FileCheck,
  Download,
  X,
  BookOpen,
  Phone,
  Mail,
  User,
  Flame,
  Shield,
  Upload,
  ArrowRight,
  Stethoscope,
  Layers,
} from "lucide-react";
import { useTestimonies } from "../context/TestimonyContext";
import { TestimonyItem, TestimonyCategory } from "../types";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AdminProfessionalsTab from "../components/admin/AdminProfessionalsTab";
import AdminHumuraHubTab from "../components/admin/AdminHumuraHubTab";
import AdminMediaUploadTab from "../components/admin/AdminMediaUploadTab";
import AdminPageContentTab from "../components/admin/AdminPageContentTab";
import AdminUploadTestimonyTab from "../components/admin/AdminUploadTestimonyTab";
import SavedToServeLogo from "../components/SavedToServeLogo";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const {
    isAdmin,
    adminUser,
    logoutAdmin,
    allTestimonies,
    pendingTestimonies,
    testimonies, // Published
    approveTestimony,
    deleteTestimony,
    addTestimony,
    updateTestimony,
    refreshTestimonies,
  } = useTestimonies();

  // Redirect unauthorized visitors directly to /admin-login
  useEffect(() => {
    if (!isAdmin || !adminUser) {
      navigate("/admin-login", { replace: true });
    }
  }, [isAdmin, adminUser, navigate]);

  const [activeTab, setActiveTab] = useState<
    "pending" | "active" | "upload-testimony" | "add" | "professionals" | "hub" | "upload" | "pages"
  >("pending");
  const [inspectingDoc, setInspectingDoc] = useState<TestimonyItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TestimonyItem | null>(null);
  const [successToast, setSuccessToast] = useState<string>("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Direct Entry Form State for Founder
  const [newAuthor, setNewAuthor] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<TestimonyCategory>("Street Outreach");
  const [newDuration, setNewDuration] = useState("");
  const [newLocation, setNewLocation] = useState("Gasabo District, Kigali");
  const [newQuote, setNewQuote] = useState("");
  const [newFullStory, setNewFullStory] = useState("");
  const [newScripture, setNewScripture] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newIsFeatured, setNewIsFeatured] = useState(false);
  const [directFormError, setDirectFormError] = useState("");
  const [isSubmittingDirect, setIsSubmittingDirect] = useState(false);
  const directImageInputRef = useRef<HTMLInputElement | null>(null);

  // Auto-clear toasts
  useEffect(() => {
    if (successToast) {
      const t = setTimeout(() => setSuccessToast(""), 5000);
      return () => clearTimeout(t);
    }
  }, [successToast]);

  const handleApprove = async (id: string, name: string) => {
    setActionLoading(id);
    const res = await approveTestimony(id);
    setActionLoading(null);
    if (res.success) {
      setSuccessToast(`"${name}" has been verified and published to the public site.`);
      refreshTestimonies();
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setActionLoading(deleteTarget.id);
    const res = await deleteTestimony(deleteTarget.id);
    setActionLoading(null);
    if (res.success) {
      setSuccessToast(`Testimony for "${deleteTarget.name}" was permanently removed.`);
      setDeleteTarget(null);
      refreshTestimonies();
    }
  };

  const handleToggleFeatured = async (item: TestimonyItem) => {
    const updatedStatus = !item.isFeatured;
    await updateTestimony(item.id, { isFeatured: updatedStatus });
    setSuccessToast(
      updatedStatus
        ? `"${item.name}" pinned to Hero Spotlight.`
        : `"${item.name}" removed from Hero Spotlight.`
    );
  };

  const handleUnpublish = async (item: TestimonyItem) => {
    await updateTestimony(item.id, { status: "pending" });
    setSuccessToast(`"${item.name}" moved back to Pending Review.`);
    refreshTestimonies();
  };

  const handleDirectImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setDirectFormError("Image file size exceeds 5MB limit.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewImageUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDirectFormError("");

    if (!newAuthor.trim() || !newTitle.trim() || !newQuote.trim() || !newFullStory.trim()) {
      setDirectFormError("Name, title, quote, and full testimony story are required.");
      return;
    }

    setIsSubmittingDirect(true);
    const res = await addTestimony({
      name: newAuthor.trim(),
      title: newTitle.trim(),
      category: newCategory,
      recoveryDuration: newDuration.trim() || "Clean & Restored",
      location: newLocation.trim() || "Kigali, Rwanda",
      quote: newQuote.trim(),
      fullStory: newFullStory.trim(),
      scriptureOrAnchor: newScripture.trim() || undefined,
      imageUrl: newImageUrl || undefined,
      status: "published",
      isFeatured: newIsFeatured,
      authorEmail: adminUser?.email,
      reviewedBy: adminUser?.name || "Bugingo Innocent (Founder)",
      reviewedAt: new Date().toISOString().slice(0, 10),
    });
    setIsSubmittingDirect(false);

    if (res.success) {
      setSuccessToast(`Testimony for "${newAuthor}" logged and published to live website.`);
      // Reset form
      setNewAuthor("");
      setNewTitle("");
      setNewDuration("");
      setNewQuote("");
      setNewFullStory("");
      setNewScripture("");
      setNewImageUrl("");
      setNewIsFeatured(false);
      setActiveTab("active");
    } else {
      setDirectFormError(res.error || "Failed to create testimony.");
    }
  };

  if (!isAdmin || !adminUser) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream dark:bg-obsidian text-emerald-headings dark:text-ivory transition-colors duration-300">
      <Header />

      <main className="flex-grow py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        {/* Executive Top Banner */}
        <div className="rounded-3xl bg-emerald-headings text-cream p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Ambient decorative glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-accent/20 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 relative z-10">
            <div className="flex items-center gap-3">
              <SavedToServeLogo className="w-12 h-12 shrink-0 drop-shadow-md" />
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-cream/15 text-cream text-[11px] font-bold tracking-wider uppercase border border-cream/20">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-warm" />
                  <span>Superadmin Control Center · Verified Session</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
                  SAVED TO SERVE Superadmin Dashboard
                </h1>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-cream/80 max-w-2xl leading-relaxed pt-1">
              Authenticated Superadmin: <strong className="text-cream">{adminUser.name}</strong> ({adminUser.email}).
              Full management privileges enabled: verify testimonies, register professional psychologists and doctors, publish books & skill guides to HUMURA Hub, and upload assets across the platform.
            </p>
          </div>

          <div className="flex items-center gap-3 relative z-10 shrink-0">
            <Link
              to="/testimonies"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-cream/15 hover:bg-cream/25 text-cream text-xs font-semibold tracking-wider uppercase border border-cream/20 transition-all"
            >
              <span>View Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={() => {
                logoutAdmin();
                navigate("/admin-login");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-400/30 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Success Notification Toast */}
        {successToast && (
          <div className="p-4 rounded-2xl bg-emerald-deep/10 dark:bg-emerald-950/40 border border-emerald-accent/30 text-emerald-deep dark:text-emerald-300 text-xs flex items-center justify-between gap-3 animate-in fade-in shadow-xs">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-accent shrink-0" />
              <span className="font-medium">{successToast}</span>
            </div>
            <button
              onClick={() => setSuccessToast("")}
              className="text-xs opacity-60 hover:opacity-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Minimalist Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={() => setActiveTab("pending")}
            className={`p-5 rounded-3xl text-left border transition-all cursor-pointer ${
              activeTab === "pending"
                ? "bg-amber-500/10 border-amber-500/40 shadow-sm"
                : "bg-cream dark:bg-obsidian-card border-sand dark:border-ivory/15 hover:bg-champagne"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-headings/70 dark:text-ivory-dim">
              <span>Pending Review</span>
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
            <p className="font-serif text-3xl font-bold text-emerald-headings dark:text-ivory mt-2">
              {pendingTestimonies.length}
            </p>
            <p className="text-[11px] text-emerald-headings/60 dark:text-ivory/60 mt-1">
              Awaiting founder verification
            </p>
          </button>

          <button
            onClick={() => setActiveTab("active")}
            className={`p-5 rounded-3xl text-left border transition-all cursor-pointer ${
              activeTab === "active"
                ? "bg-emerald-deep/10 border-emerald-accent/40 shadow-sm"
                : "bg-cream dark:bg-obsidian-card border-sand dark:border-ivory/15 hover:bg-champagne"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-headings/70 dark:text-ivory-dim">
              <span>Live on Website</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-accent" />
            </div>
            <p className="font-serif text-3xl font-bold text-emerald-headings dark:text-ivory mt-2">
              {testimonies.length}
            </p>
            <p className="text-[11px] text-emerald-headings/60 dark:text-ivory/60 mt-1">
              Active verified testimonies
            </p>
          </button>

          <button
            onClick={() => setActiveTab("upload-testimony")}
            className={`p-5 rounded-3xl text-left border transition-all cursor-pointer ${
              activeTab === "upload-testimony" || activeTab === "add"
                ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian border-emerald-headings dark:border-ivory shadow-sm"
                : "bg-cream dark:bg-obsidian-card border-sand dark:border-ivory/15 hover:bg-champagne"
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold opacity-75">
              <span>Superadmin Upload</span>
              <Upload className="w-4 h-4 text-gold-warm" />
            </div>
            <p className="font-serif text-xl font-bold mt-2">Upload Testimony</p>
            <p className="text-[11px] opacity-75 mt-1">Story, Audio, Video & Verified Files</p>
          </button>
        </div>

        {/* Tab Switcher Controls */}
        <div className="flex flex-wrap items-center gap-2 border-b border-sand dark:border-ivory/10 pb-4">
          <button
            onClick={() => setActiveTab("pending")}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "pending"
                ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                : "bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Pending Submissions</span>
            {pendingTestimonies.length > 0 && (
              <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
                {pendingTestimonies.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("active")}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "active"
                ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                : "bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Active Live Stories ({testimonies.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("upload-testimony")}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "upload-testimony" || activeTab === "add"
                ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                : "bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne"
            }`}
          >
            <Upload className="w-3.5 h-3.5 text-gold-warm" />
            <span>Upload Testimony</span>
          </button>

          <button
            onClick={() => setActiveTab("professionals")}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "professionals"
                ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                : "bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne"
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5 text-emerald-accent dark:text-gold-warm" />
            <span>Psychologists & Help</span>
          </button>

          <button
            onClick={() => setActiveTab("hub")}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "hub"
                ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                : "bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-gold-warm" />
            <span>HUMURA Hub (Books & Skills)</span>
          </button>

          <button
            onClick={() => setActiveTab("upload")}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "upload"
                ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                : "bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne"
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Anything</span>
          </button>

          <button
            onClick={() => setActiveTab("pages")}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "pages"
                ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                : "bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-emerald-accent dark:text-gold-warm" />
            <span>Page Content & Announcements</span>
          </button>
        </div>

        {/* TAB 1: PENDING SUBMISSIONS */}
        {activeTab === "pending" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-emerald-headings dark:text-ivory">
                  Pending Community Stories ({pendingTestimonies.length})
                </h2>
                <p className="text-xs text-emerald-headings/70 dark:text-ivory/70">
                  Submissions are confidential. Carefully inspect attached verification documents before approving to ensure absolute truth.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("upload-testimony")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-xs cursor-pointer shrink-0"
              >
                <Upload className="w-3.5 h-3.5 text-gold-warm" />
                <span>Upload New Testimony</span>
              </button>
            </div>

            {pendingTestimonies.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-cream dark:bg-obsidian-card border border-dashed border-sand dark:border-ivory/20 space-y-3">
                <FileCheck className="w-10 h-10 text-emerald-accent dark:text-gold-warm mx-auto" />
                <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
                  No Pending Stories Awaiting Review
                </h3>
                <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 max-w-md mx-auto leading-relaxed">
                  All community submissions have been reviewed. When youth or families submit their healing journey via the public "Share Your Story" form, they will appear here with any uploaded verification files.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {pendingTestimonies.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 sm:p-8 space-y-6 shadow-xs hover:border-emerald-accent/40 transition-all"
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sand dark:border-ivory/10 pb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30 flex items-center gap-1.5">
                          <Clock className="w-3 h-3" />
                          <span>Pending Review</span>
                        </span>
                        <span className="px-3 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider">
                          {item.category}
                        </span>
                        <span className="text-xs text-emerald-headings/60 dark:text-ivory-dim">
                          Submitted: {item.createdAt}
                        </span>
                      </div>

                      {/* Author Contact (Confidential to Founder) */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-headings/70 dark:text-ivory/70">
                        {item.authorEmail && (
                          <span className="inline-flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5 text-gold-warm" />
                            <span className="font-mono">{item.authorEmail}</span>
                          </span>
                        )}
                        {item.authorPhone && (
                          <span className="inline-flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-gold-warm" />
                            <span className="font-mono">{item.authorPhone}</span>
                          </span>
                        )}
                        {item.isAnonymous && (
                          <span className="px-2 py-0.5 rounded-md bg-zinc-200 dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-wider">
                            Requested Pseudonym
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Story Content */}
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <h3 className="font-serif text-xl sm:text-2xl font-bold text-emerald-headings dark:text-ivory leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 mt-1 flex items-center gap-2">
                            <span className="font-bold text-emerald-headings dark:text-ivory">
                              {item.name}
                            </span>
                            <span>·</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-gold-warm" />
                              {item.location}
                            </span>
                            <span>·</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-gold-warm" />
                              {item.recoveryDuration}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Pull Quote */}
                      <blockquote className="italic font-serif text-sm text-emerald-headings/90 dark:text-ivory/90 pl-4 border-l-2 border-gold-warm bg-champagne/40 dark:bg-obsidian-surface/40 p-3 rounded-r-xl">
                        <Quote className="w-4 h-4 text-gold-warm mb-1 inline-block mr-1 opacity-70" />
                        "{item.quote}"
                      </blockquote>

                      {/* Full Story Narrative */}
                      <div className="text-xs sm:text-sm text-emerald-headings/80 dark:text-ivory/80 leading-relaxed whitespace-pre-line bg-cream/70 dark:bg-obsidian-surface/60 p-4 rounded-2xl border border-sand dark:border-ivory/10">
                        {item.fullStory}
                      </div>

                      {item.scriptureOrAnchor && (
                        <p className="text-xs italic text-emerald-headings/70 dark:text-ivory/70 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-gold-warm shrink-0" />
                          <span>{item.scriptureOrAnchor}</span>
                        </p>
                      )}
                    </div>

                    {/* Attached Verification Document / Media Viewer */}
                    <div className="p-4 rounded-2xl bg-champagne/60 dark:bg-obsidian-surface border border-sand dark:border-ivory/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5 text-gold-warm" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-2">
                            <span>Identity / Verification Document</span>
                            {item.verificationFileUrl ? (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                                Attached
                              </span>
                            ) : (
                              <span className="text-[10px] text-emerald-headings/50 dark:text-ivory/50 font-normal">
                                (No verification document attached by author)
                              </span>
                            )}
                          </p>
                          <p className="text-[11px] text-emerald-headings/60 dark:text-ivory-dim">
                            {item.verificationFileName
                              ? `${item.verificationFileName} ${item.verificationFileSize ? `(${item.verificationFileSize})` : ""}`
                              : "Strictly confidential founder proof (rehab release, certificate, mentor note)."}
                          </p>
                        </div>
                      </div>

                      {item.verificationFileUrl && (
                        <button
                          type="button"
                          onClick={() => setInspectingDoc(item)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-emerald-deep transition-all cursor-pointer shadow-xs shrink-0"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect Verification File</span>
                        </button>
                      )}
                    </div>

                    {/* Action Buttons: Approve or Remove */}
                    <div className="pt-4 border-t border-sand dark:border-ivory/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-[11px] text-emerald-headings/60 dark:text-ivory-dim">
                        Approving will immediately publish this testimony to the live public site.
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setDeleteTarget(item)}
                          disabled={actionLoading === item.id}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-500/10 text-xs font-semibold transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Reject & Delete</span>
                        </button>

                        <button
                          onClick={() => handleApprove(item.id, item.name)}
                          disabled={actionLoading === item.id}
                          className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all cursor-pointer shadow-md"
                        >
                          {actionLoading === item.id ? (
                            <div className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-gold-warm" />
                          )}
                          <span>Approve & Publish</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ACTIVE LIVE STORIES */}
        {activeTab === "active" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-emerald-headings dark:text-ivory">
                  Active Live Testimonies ({testimonies.length})
                </h2>
                <p className="text-xs text-emerald-headings/70 dark:text-ivory/70">
                  Currently displayed publicly on the SAVED TO SERVE testimonies feed. You can spotlight stories, move them to pending, or permanently remove them.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("upload-testimony")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-xs cursor-pointer shrink-0"
              >
                <Upload className="w-3.5 h-3.5 text-gold-warm" />
                <span>Upload New Testimony</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonies.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 flex flex-col justify-between space-y-4 shadow-xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-deep/15 text-emerald-deep dark:text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                          Live
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-ivory text-[11px] font-medium">
                          {item.category}
                        </span>
                      </div>

                      {item.isFeatured && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gold-warm">
                          <Flame className="w-3.5 h-3.5" />
                          <span>Spotlight Hero</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory leading-snug">
                      {item.title}
                    </h3>

                    <p className="italic text-xs text-emerald-headings/80 dark:text-ivory/80 line-clamp-2 border-l-2 border-emerald-accent/40 pl-2">
                      "{item.quote}"
                    </p>

                    <div className="text-[11px] text-emerald-headings/60 dark:text-ivory-dim flex items-center justify-between pt-1">
                      <span>Author: <strong>{item.name}</strong></span>
                      <span>{item.location}</span>
                    </div>

                    {item.verificationFileUrl && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setInspectingDoc(item)}
                          className="text-[11px] font-semibold text-emerald-accent dark:text-gold-warm hover:underline flex items-center gap-1"
                        >
                          <FileCheck className="w-3 h-3" />
                          <span>View Verification Document</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-sand dark:border-ivory/10 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleToggleFeatured(item)}
                      className="text-xs text-emerald-headings/70 dark:text-ivory/70 hover:text-emerald-headings dark:hover:text-ivory font-medium cursor-pointer"
                    >
                      {item.isFeatured ? "Unpin Spotlight" : "Pin Spotlight"}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUnpublish(item)}
                        className="px-3 py-1.5 rounded-full border border-sand dark:border-ivory/20 text-xs text-emerald-headings/80 dark:text-ivory/80 hover:bg-champagne transition-colors cursor-pointer"
                        title="Move back to pending review"
                      >
                        Unpublish
                      </button>

                      <button
                        onClick={() => setDeleteTarget(item)}
                        className="px-3.5 py-1.5 rounded-full bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30 text-xs font-semibold hover:bg-red-500/25 transition-colors cursor-pointer flex items-center gap-1.5"
                        title="Permanently remove this testimony from the live website"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove From Live Site</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: DIRECT FOUNDER ENTRY */}
        {activeTab === "add" && (
          <div className="max-w-3xl mx-auto rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 sm:p-9 shadow-lg space-y-6">
            <div className="space-y-2 border-b border-sand dark:border-ivory/10 pb-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-accent dark:text-gold-warm uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Ground Outreach Field Log</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-emerald-headings dark:text-ivory">
                Direct Testimony Entry
              </h2>
              <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 leading-relaxed">
                Log real testimonies gathered directly during your street outreaches (*Ku Muhanda*) or door-to-door home visits (*Ku Nzu n'Inzu*) across Kigali. Stories entered here are instantly published to the public website under your founder credentials.
              </p>
            </div>

            {directFormError && (
              <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{directFormError}</span>
              </div>
            )}

            <form onSubmit={handleDirectSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                    Person's Name or Respectful Pseudonym *
                  </label>
                  <input
                    type="text"
                    required
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="e.g. Jean-Paul M. or Innocent"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                    Category *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as TestimonyCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                  >
                    <option value="Street Outreach">Street Outreach (Ku Muhanda)</option>
                    <option value="Door-to-Door Outreach">Door-to-Door Outreach (Ku Nzu n'Inzu)</option>
                    <option value="Addiction Recovery">Addiction Recovery</option>
                    <option value="Youth Mentorship">Youth Mentorship</option>
                    <option value="Family Reconciliation">Family Reconciliation</option>
                    <option value="Medical Detox & Faith">Medical Detox & Faith</option>
                    <option value="Life Rebuilding">Life Rebuilding</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Testimony Title / Headline *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Reached on the streets of Nyamirambo, now 14 months sober"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                    Clean Duration / Freedom Period
                  </label>
                  <input
                    type="text"
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                    placeholder="e.g. 1 Year Clean & Restored"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                    Outreach Location in Rwanda
                  </label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. Gasabo District, Kigali"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Key Pull Quote *
                </label>
                <input
                  type="text"
                  required
                  value={newQuote}
                  onChange={(e) => setNewQuote(e.target.value)}
                  placeholder="The single most powerful sentence that reflects their turning point..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Full Story Narrative *
                </label>
                <textarea
                  rows={5}
                  required
                  value={newFullStory}
                  onChange={(e) => setNewFullStory(e.target.value)}
                  placeholder="Detail the circumstances when you encountered them on the street or at home, their turning point, and their transformed life..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent resize-y"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Spiritual Anchor / Scripture (Optional)
                </label>
                <input
                  type="text"
                  value={newScripture}
                  onChange={(e) => setNewScripture(e.target.value)}
                  placeholder="e.g. Romans 8:28 or Psalm 40:2"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                />
              </div>

              {/* Photo Upload */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Outreach Photo (Optional)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    ref={directImageInputRef}
                    accept="image/*"
                    onChange={handleDirectImageUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => directImageInputRef.current?.click()}
                    className="px-4 py-2 rounded-xl bg-champagne dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-xs font-semibold text-emerald-headings dark:text-ivory hover:bg-sand transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choose Photo from Field</span>
                  </button>
                  {newImageUrl && (
                    <span className="text-xs text-emerald-accent dark:text-gold-warm font-semibold">
                      Photo attached!
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="directIsFeatured"
                  checked={newIsFeatured}
                  onChange={(e) => setNewIsFeatured(e.target.checked)}
                  className="rounded text-emerald-accent focus:ring-emerald-accent"
                />
                <label htmlFor="directIsFeatured" className="text-xs font-medium text-emerald-headings dark:text-ivory">
                  Feature this story prominently on the public homepage & top banner
                </label>
              </div>

              <div className="pt-4 border-t border-sand dark:border-ivory/10 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmittingDirect}
                  className="px-7 py-3 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all cursor-pointer shadow-md flex items-center gap-2"
                >
                  {isSubmittingDirect ? (
                    <div className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-gold-warm" />
                  )}
                  <span>Publish Directly to Live Site</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 4: PROFESSIONAL HELP (PSYCHOLOGISTS & DOCTORS) */}
        {activeTab === "professionals" && (
          <AdminProfessionalsTab onNotify={(msg) => setSuccessToast(msg)} />
        )}

        {/* TAB 5: HUMURA HUB (BOOKS & VOCATIONAL MATERIALS) */}
        {activeTab === "hub" && (
          <AdminHumuraHubTab onNotify={(msg) => setSuccessToast(msg)} />
        )}

        {/* TAB 6: UNIVERSAL ASSET UPLOADER */}
        {activeTab === "upload" && (
          <AdminMediaUploadTab onNotify={(msg) => setSuccessToast(msg)} />
        )}

        {/* TAB 7: PAGE CONTENT & ANYWHERE EDITOR */}
        {activeTab === "pages" && (
          <AdminPageContentTab
            onNotify={(msg) => setSuccessToast(msg)}
            adminName={adminUser.name}
          />
        )}

        {/* MODAL: VERIFICATION DOCUMENT INSPECTOR */}
        {inspectingDoc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in">
            <div className="w-full max-w-2xl bg-cream dark:bg-obsidian border border-sand dark:border-ivory/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-sand dark:border-ivory/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <FileCheck className="w-5 h-5 text-gold-warm" />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
                      Verification Document Inspector
                    </h3>
                    <p className="text-[11px] text-emerald-headings/60 dark:text-ivory-dim">
                      Submitted by: {inspectingDoc.name} ({inspectingDoc.authorEmail || "Private Submitter"})
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setInspectingDoc(null)}
                  className="p-2 rounded-full hover:bg-champagne dark:hover:bg-obsidian-surface text-emerald-headings dark:text-ivory cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-3 rounded-2xl bg-emerald-deep/10 dark:bg-emerald-950/40 border border-emerald-accent/25 text-xs text-emerald-headings/90 dark:text-ivory/90 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-gold-warm inline mr-1.5" />
                  <strong>Strict Founder Confidentiality:</strong> This file was submitted solely to verify rehabilitation release, clinical detox, or pastoral endorsement. It will not be exposed to the public.
                </div>

                {inspectingDoc.verificationFileUrl ? (
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-emerald-headings dark:text-ivory">
                      File: {inspectingDoc.verificationFileName || "Verification Document"}
                    </p>

                    {/* Image Preview if it's an image */}
                    {inspectingDoc.verificationFileUrl.startsWith("data:image") ||
                    inspectingDoc.verificationFileUrl.includes(".jpg") ||
                    inspectingDoc.verificationFileUrl.includes(".png") ||
                    inspectingDoc.verificationFileUrl.includes(".webp") ? (
                      <div className="rounded-2xl overflow-hidden border border-sand dark:border-ivory/20 bg-black/20 max-h-96 flex items-center justify-center">
                        <img
                          src={inspectingDoc.verificationFileUrl}
                          alt="Verification Document"
                          className="w-full h-auto max-h-96 object-contain"
                        />
                      </div>
                    ) : (
                      <div className="p-6 rounded-2xl bg-champagne dark:bg-obsidian-surface border border-sand dark:border-ivory/15 text-center space-y-3">
                        <FileText className="w-12 h-12 text-emerald-accent dark:text-gold-warm mx-auto" />
                        <p className="text-xs font-semibold text-emerald-headings dark:text-ivory">
                          {inspectingDoc.verificationFileName || "Embedded PDF / Document"}
                        </p>
                        <a
                          href={inspectingDoc.verificationFileUrl}
                          download={inspectingDoc.verificationFileName || "verification-document"}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-headings text-cream text-xs font-bold uppercase tracking-wider shadow-xs hover:bg-emerald-deep"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download / Open Document</span>
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-emerald-headings/60 dark:text-ivory/60 italic">
                    No document was attached to this testimony submission.
                  </p>
                )}

                {/* Submitter Narrative Context */}
                <div className="pt-3 border-t border-sand dark:border-ivory/10 space-y-2">
                  <h4 className="font-serif text-sm font-bold text-emerald-headings dark:text-ivory">
                    Story Summary to Compare
                  </h4>
                  <p className="text-xs text-emerald-headings/80 dark:text-ivory/80 italic">
                    "{inspectingDoc.quote}"
                  </p>
                  <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 line-clamp-3">
                    {inspectingDoc.fullStory}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sand dark:border-ivory/10">
                <button
                  onClick={() => setInspectingDoc(null)}
                  className="px-5 py-2 rounded-full border border-sand dark:border-ivory/20 text-xs font-medium hover:bg-champagne cursor-pointer"
                >
                  Close Inspector
                </button>

                {inspectingDoc.status === "pending" && (
                  <button
                    onClick={() => {
                      const target = inspectingDoc;
                      setInspectingDoc(null);
                      handleApprove(target.id, target.name);
                    }}
                    className="px-6 py-2 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep cursor-pointer flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-warm" />
                    <span>Approve & Publish Now</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* MODAL: DELETE CONFIRMATION */}
        {deleteTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
            <div className="w-full max-w-md bg-cream dark:bg-obsidian border border-sand dark:border-ivory/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
                <div className="w-10 h-10 rounded-full bg-red-500/15 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
                  Permanently Delete Testimony?
                </h3>
              </div>

              <p className="text-xs text-emerald-headings/80 dark:text-ivory/80 leading-relaxed">
                Are you sure you want to permanently remove the testimony of{" "}
                <strong className="text-emerald-headings dark:text-ivory">
                  "{deleteTarget.name}"
                </strong>
                ? This action cannot be undone and will permanently remove it from both the public site and database.
              </p>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setDeleteTarget(null)}
                  className="px-4 py-2 rounded-full border border-sand dark:border-ivory/20 text-xs font-medium hover:bg-champagne cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDeleteConfirm}
                  disabled={Boolean(actionLoading)}
                  className="px-5 py-2 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  {actionLoading ? (
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Trash2 className="w-3.5 h-3.5" />
                  )}
                  <span>Permanently Delete</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
