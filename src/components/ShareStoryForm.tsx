import React, { useState, useRef } from "react";
import {
  ShieldCheck,
  Upload,
  FileCheck,
  CheckCircle2,
  AlertCircle,
  X,
  FileText,
  Lock,
  Flame,
  ArrowRight,
  User,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  BookOpen,
  Info,
} from "lucide-react";
import { useTestimonies } from "../context/TestimonyContext";
import { TestimonyCategory } from "../types";

interface ShareStoryFormProps {
  onSuccess?: () => void;
  isModal?: boolean;
}

export const ShareStoryForm: React.FC<ShareStoryFormProps> = ({ onSuccess, isModal = false }) => {
  const { submitPublicTestimony } = useTestimonies();

  const [authorName, setAuthorName] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [authorPhone, setAuthorPhone] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<TestimonyCategory>("Addiction Recovery");
  const [recoveryDuration, setRecoveryDuration] = useState("");
  const [location, setLocation] = useState("Kigali, Rwanda");
  const [quote, setQuote] = useState("");
  const [fullStory, setFullStory] = useState("");
  const [scriptureOrAnchor, setScriptureOrAnchor] = useState("");

  // Verification File State
  const [verificationFileUrl, setVerificationFileUrl] = useState<string | undefined>(undefined);
  const [verificationFileName, setVerificationFileName] = useState<string | undefined>(undefined);
  const [verificationFileType, setVerificationFileType] = useState<string | undefined>(undefined);
  const [verificationFileSize, setVerificationFileSize] = useState<string | undefined>(undefined);
  const [fileUploadError, setFileUploadError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [formError, setFormError] = useState("");

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileProcess = (file: File) => {
    setFileUploadError("");

    // 10MB limit
    if (file.size > 10 * 1024 * 1024) {
      setFileUploadError("File size exceeds 10MB limit. Please upload a smaller file.");
      return;
    }

    // Format file size
    const sizeInMb = (file.size / (1024 * 1024)).toFixed(1);
    const formattedSize = file.size < 1024 * 1024
      ? `${(file.size / 1024).toFixed(0)} KB`
      : `${sizeInMb} MB`;

    const reader = new FileReader();
    reader.onload = (event) => {
      setVerificationFileUrl(event.target?.result as string);
      setVerificationFileName(file.name);
      setVerificationFileType(file.type || "application/octet-stream");
      setVerificationFileSize(formattedSize);
    };
    reader.onerror = () => {
      setFileUploadError("Could not read uploaded file. Please try again.");
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileProcess(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileProcess(file);
    }
  };

  const removeAttachedFile = () => {
    setVerificationFileUrl(undefined);
    setVerificationFileName(undefined);
    setVerificationFileType(undefined);
    setVerificationFileSize(undefined);
    setFileUploadError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!authorName.trim() || !title.trim() || !quote.trim() || !fullStory.trim()) {
      setFormError("Please fill in your name/alias, testimony title, key quote, and story narrative.");
      return;
    }

    setIsSubmitting(true);

    const displayName = isAnonymous
      ? `${authorName.trim()} (Pseudonym)`
      : authorName.trim();

    const res = await submitPublicTestimony({
      name: displayName,
      title: title.trim(),
      category,
      recoveryDuration: recoveryDuration.trim() || "In Freedom",
      location: location.trim() || "Kigali, Rwanda",
      quote: quote.trim(),
      fullStory: fullStory.trim(),
      scriptureOrAnchor: scriptureOrAnchor.trim() || undefined,
      authorEmail: authorEmail.trim() || undefined,
      authorPhone: authorPhone.trim() || undefined,
      isAnonymous,
      verificationFileUrl,
      verificationFileName,
      verificationFileType,
      verificationFileSize,
      isFeatured: false,
    });

    setIsSubmitting(false);

    if (res.success) {
      setSubmitSuccess(true);
      setSuccessMessage(
        res.message ||
          "Your testimony was received securely for confidential review. Founders Manishimwe Emmanuel and Bugingo Innocent (Founder of SAVED TO SERVE) will verify your submission before publication."
      );
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 3500);
      }
    } else {
      setFormError(res.error || "Failed to submit testimony. Please try again.");
    }
  };

  const resetForm = () => {
    setAuthorName("");
    setIsAnonymous(false);
    setAuthorPhone("");
    setAuthorEmail("");
    setTitle("");
    setCategory("Addiction Recovery");
    setRecoveryDuration("");
    setLocation("Kigali, Rwanda");
    setQuote("");
    setFullStory("");
    setScriptureOrAnchor("");
    removeAttachedFile();
    setSubmitSuccess(false);
    setSuccessMessage("");
    setFormError("");
  };

  if (submitSuccess) {
    return (
      <div className="p-8 sm:p-10 rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/20 text-center space-y-5 animate-in fade-in">
        <div className="w-16 h-16 rounded-full bg-emerald-deep/15 dark:bg-emerald-950/60 border border-emerald-accent/30 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8 text-emerald-accent dark:text-gold-warm" />
        </div>

        <div className="space-y-2 max-w-lg mx-auto">
          <h3 className="font-serif text-2xl font-bold text-emerald-headings dark:text-ivory">
            Murakoze Cyane! Your Story Was Received
          </h3>
          <p className="text-xs sm:text-sm text-emerald-headings/80 dark:text-ivory/80 leading-relaxed">
            {successMessage}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-champagne/60 dark:bg-obsidian-surface border border-sand dark:border-ivory/15 text-xs text-emerald-headings/70 dark:text-ivory/70 max-w-md mx-auto space-y-1 text-left">
          <p className="font-bold flex items-center gap-1.5 text-emerald-headings dark:text-ivory">
            <ShieldCheck className="w-4 h-4 text-gold-warm" />
            <span>Absolute Truth Guarantee</span>
          </p>
          <p className="text-[11px] leading-relaxed">
            Every submission is held strictly in private co-founder custody. Nothing goes public without prior review. If further verification is needed, Emmanuel or Innocent will reach out confidentially.
          </p>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={resetForm}
            className="px-6 py-2.5 rounded-full border border-sand dark:border-ivory/20 text-xs font-semibold text-emerald-headings dark:text-ivory hover:bg-champagne cursor-pointer"
          >
            Submit Another Testimony
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${isModal ? "" : "max-w-4xl mx-auto"}`}>
      {/* Header & Truth Notice */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-soft dark:bg-obsidian-surface border border-emerald-accent/30 dark:border-ivory/15 text-xs font-semibold uppercase tracking-wider text-emerald-headings dark:text-gold-warm shadow-xs">
          <Flame className="w-3.5 h-3.5 text-gold-warm" />
          <span>Share Your Story · Grounded in Truth</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-headings dark:text-ivory">
          Share Your Healing Journey
        </h2>

        <p className="text-xs sm:text-sm text-emerald-headings/75 dark:text-ivory/75 leading-relaxed">
          Your honest story can bring hope to a youth on Kigali's streets or an anxious family searching for a way out. We uphold the strictest standards of absolute truth and confidentiality.
        </p>

        {/* Co-founder Escrow & Truth Protocol Banner */}
        <div className="p-4 rounded-2xl bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 shrink-0 text-amber-600 dark:text-gold-warm mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-xs uppercase tracking-wider">
              Strict Rule of Absolute Truth & Confidential Review
            </p>
            <p className="text-[11px] leading-relaxed opacity-90">
              To honor our sacred pledge, <strong>nothing goes public without direct founder review</strong>. Submissions are securely delivered to <strong>Manishimwe Emmanuel</strong> and <strong>Bugingo Innocent (Founder of SAVED TO SERVE)</strong> for verification. Your contact information and identity documents are never published.
            </p>
          </div>
        </div>
      </div>

      {formError && (
        <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs flex items-center gap-2.5 animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600 dark:text-red-400" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Author Name and Anonymous Option */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-gold-warm" />
              <span>Your Name or Safe Alias *</span>
            </label>
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="e.g., Jean-Paul M. or 'A Brother in Gasabo'"
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory placeholder:text-emerald-headings/40 dark:placeholder:text-ivory/30 focus:outline-none focus:border-emerald-accent"
            />
            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id={`isAnon-${isModal ? "modal" : "section"}`}
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="rounded text-emerald-accent focus:ring-emerald-accent cursor-pointer"
              />
              <label
                htmlFor={`isAnon-${isModal ? "modal" : "section"}`}
                className="text-[11px] text-emerald-headings/70 dark:text-ivory/70 cursor-pointer"
              >
                Use this as a protective pseudonym on public display
              </label>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
              <span>Story Category *</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TestimonyCategory)}
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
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

        {/* Private Contact Details for Co-Founders only */}
        <div className="p-4 rounded-2xl bg-champagne/50 dark:bg-obsidian-surface/60 border border-sand dark:border-ivory/15 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-headings dark:text-ivory">
            <Lock className="w-3.5 h-3.5 text-gold-warm" />
            <span>Confidential Contact Details (Seen ONLY by Emmanuel & Innocent)</span>
          </div>
          <p className="text-[11px] text-emerald-headings/70 dark:text-ivory/60">
            Provide your phone or email so the co-founders can verify your journey privately before publishing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-gold-warm absolute left-3 top-3" />
              <input
                type="tel"
                value={authorPhone}
                onChange={(e) => setAuthorPhone(e.target.value)}
                placeholder="Phone / WhatsApp (e.g. +250 78...)"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-card border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>

            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-gold-warm absolute left-3 top-3" />
              <input
                type="email"
                value={authorEmail}
                onChange={(e) => setAuthorEmail(e.target.value)}
                placeholder="Email address (confidential)"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-card border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>
          </div>
        </div>

        {/* Duration & Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold-warm" />
              <span>Time Clean / Sobriety Milestone</span>
            </label>
            <input
              type="text"
              value={recoveryDuration}
              onChange={(e) => setRecoveryDuration(e.target.value)}
              placeholder="e.g., 2 Years Clean, 8 Months in Freedom"
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold-warm" />
              <span>Outreach Location in Rwanda</span>
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Gasabo District, Kigali"
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
            />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
            Story Headline / Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Reached on the streets of Nyamirambo, now mentoring other youth"
            className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
          />
        </div>

        {/* Pull Quote */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
            Core Turning Point Quote *
          </label>
          <input
            type="text"
            required
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="One powerful sentence that describes the moment everything began to change..."
            className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
          />
        </div>

        {/* Full Narrative */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
            Your Full Testimony Narrative *
          </label>
          <textarea
            required
            rows={5}
            value={fullStory}
            onChange={(e) => setFullStory(e.target.value)}
            placeholder="Write candidly: How did substance abuse start? What was the breaking point? How did outreach, clinical detox, mentors, or prayer help you? What does your life look like today?"
            className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent resize-y leading-relaxed"
          />
        </div>

        {/* Scripture Anchor */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-gold-warm" />
            <span>Spiritual Anchor or Scripture (Optional)</span>
          </label>
          <input
            type="text"
            value={scriptureOrAnchor}
            onChange={(e) => setScriptureOrAnchor(e.target.value)}
            placeholder="e.g., 2 Corinthians 5:17 or Psalm 40:2"
            className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
          />
        </div>

        {/* OPTIONAL FILE UPLOAD ELEMENT FOR IDENTITY VERIFICATION */}
        <div className="space-y-2 pt-1">
          <label className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-gold-warm" />
              <span>Identity & Recovery Verification File (Optional)</span>
            </span>
            <span className="text-[10px] text-emerald-headings/50 dark:text-ivory/50 font-normal">
              PDF, JPG, PNG up to 10MB
            </span>
          </label>

          <p className="text-[11px] text-emerald-headings/65 dark:text-ivory/65 leading-relaxed">
            Attach a document verifying your healing journey (e.g., hospital detox note, rehab completion slip, pastor/mentor endorsement, or identity document). This document is strictly for co-founders to review and will never be published online.
          </p>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileInputChange}
            accept="image/*,.pdf,.doc,.docx"
            className="hidden"
          />

          {verificationFileName ? (
            <div className="p-3.5 rounded-2xl bg-emerald-deep/10 dark:bg-emerald-950/40 border border-emerald-accent/30 flex items-center justify-between gap-3 animate-in fade-in">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <FileCheck className="w-5 h-5 text-emerald-accent dark:text-gold-warm shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-emerald-headings dark:text-ivory truncate">
                    {verificationFileName}
                  </p>
                  <p className="text-[10px] text-emerald-headings/60 dark:text-ivory/60">
                    {verificationFileSize} · Ready for confidential review
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={removeAttachedFile}
                className="p-1.5 rounded-full hover:bg-red-500/20 text-red-600 dark:text-red-400 transition-colors cursor-pointer"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-6 rounded-2xl border-2 border-dashed transition-all text-center cursor-pointer flex flex-col items-center justify-center gap-2 ${
                isDragging
                  ? "border-emerald-accent bg-emerald-soft/50 dark:bg-emerald-950/30"
                  : "border-sand dark:border-ivory/20 bg-cream/50 dark:bg-obsidian-surface/40 hover:bg-champagne/40"
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 flex items-center justify-center text-emerald-accent dark:text-gold-warm shadow-xs">
                <Upload className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Click or drag verification document here
                </p>
                <p className="text-[11px] text-emerald-headings/60 dark:text-ivory/50">
                  Optional proof for Founders Manishimwe Emmanuel and Bugingo Innocent (Founder of SAVED TO SERVE)
                </p>
              </div>
            </div>
          )}

          {fileUploadError && (
            <p className="text-[11px] text-red-600 dark:text-red-400">
              {fileUploadError}
            </p>
          )}
        </div>

        {/* Submit Actions */}
        <div className="pt-4 border-t border-sand dark:border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-emerald-headings/60 dark:text-ivory/50 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-gold-warm" />
            <span>Guaranteed confidential co-founder custody</span>
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                <span>Encrypting & Sending for Review...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-gold-warm" />
                <span>Submit Testimony for Review</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ShareStoryForm;
