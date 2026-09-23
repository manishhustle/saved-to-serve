import React, { useState, useRef } from "react";
import {
  Upload,
  FileText,
  Image as ImageIcon,
  Music,
  Video,
  CheckCircle2,
  FileCheck,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  X,
  Plus,
  Play,
  Volume2,
  Trash2,
  Eye,
  FileUp,
  Clock,
  MapPin,
  Quote,
  BookOpen,
  User,
  HeartHandshake,
  Download,
  Film,
} from "lucide-react";
import TestimonyVideoPlayer from "../TestimonyVideoPlayer";
import { useTestimonies } from "../../context/TestimonyContext";
import { TestimonyCategory, TestimonyItem } from "../../types";

interface Props {
  onSuccess?: (testimony: TestimonyItem) => void;
  onNotify: (msg: string) => void;
}

const CATEGORIES: TestimonyCategory[] = [
  "Street Outreach",
  "Door-to-Door Outreach",
  "Addiction Recovery",
  "Family Reconciliation",
  "Youth Mentorship",
  "Medical Detox & Faith",
  "Life Rebuilding",
];

export const AdminUploadTestimonyTab: React.FC<Props> = ({ onSuccess, onNotify }) => {
  const { addTestimony, adminUser, refreshTestimonies } = useTestimonies();

  // Primary Testimony Details
  const [name, setName] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<TestimonyCategory>("Street Outreach");
  const [recoveryDuration, setRecoveryDuration] = useState("Clean & Restored");
  const [location, setLocation] = useState("Gasabo District, Kigali");
  const [quote, setQuote] = useState("");
  const [fullStory, setFullStory] = useState("");
  const [scriptureOrAnchor, setScriptureOrAnchor] = useState("");
  const [authorPhone, setAuthorPhone] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState<"published" | "pending" | "draft">("published");

  // Media & Attachments State
  const [imageUrl, setImageUrl] = useState<string>("");
  const [imageFileName, setImageFileName] = useState<string>("");

  const [audioUrl, setAudioUrl] = useState<string>("");
  const [audioFileName, setAudioFileName] = useState<string>("");

  const [videoUrl, setVideoUrl] = useState<string>("");
  const [videoFileName, setVideoFileName] = useState<string>("");
  const [videoFileSize, setVideoFileSize] = useState<string>("");

  const [attachmentUrl, setAttachmentUrl] = useState<string>("");
  const [attachmentName, setAttachmentName] = useState<string>("");
  const [attachmentType, setAttachmentType] = useState<string>("");
  const [attachmentSize, setAttachmentSize] = useState<string>("");

  // Verification Supporting Document State
  const [verificationFileUrl, setVerificationFileUrl] = useState<string>("");
  const [verificationFileName, setVerificationFileName] = useState<string>("");
  const [verificationFileType, setVerificationFileType] = useState<string>("");
  const [verificationFileSize, setVerificationFileSize] = useState<string>("");

  // UI state
  const [dragActive, setDragActive] = useState(false);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [autoFillNotice, setAutoFillNotice] = useState("");

  // Input refs
  const masterFileInputRef = useRef<HTMLInputElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const audioInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const docInputRef = useRef<HTMLInputElement | null>(null);

  // Helper to format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  // -------------------------------------------------------------
  // Master Drag-and-Drop & File Processor
  // Auto-parses documents or routes media into appropriate inputs
  // -------------------------------------------------------------
  const handleMasterFileDrop = async (file: File) => {
    setFormError("");
    setAutoFillNotice("");
    setIsProcessingFile(true);

    const fName = file.name;
    const fType = file.type;
    const fSize = formatFileSize(file.size);

    // 1. If Text or Document file (.txt, .md, .json, .csv)
    if (
      fType.includes("text") ||
      fName.endsWith(".txt") ||
      fName.endsWith(".md") ||
      fName.endsWith(".json")
    ) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = (e.target?.result as string) || "";
        parseAndPopulateTestimonyText(content, fName);

        // Also save as attached document
        setAttachmentName(fName);
        setAttachmentType(fType || "text/plain");
        setAttachmentSize(fSize);
        setAttachmentUrl(content.length < 500000 ? "data:text/plain;charset=utf-8," + encodeURIComponent(content) : "");

        setIsProcessingFile(false);
        setAutoFillNotice(`Successfully extracted story fields from "${fName}". Review and edit below.`);
      };
      reader.onerror = () => {
        setIsProcessingFile(false);
        setFormError("Could not read text from uploaded file.");
      };
      reader.readAsText(file);
      return;
    }

    // 2. If Image file (Portrait / Outreach photo)
    if (fType.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setImageUrl(dataUrl);
        setImageFileName(fName);
        setIsProcessingFile(false);
        setAutoFillNotice(`Outreach photo "${fName}" attached. Add name and story details below.`);
      };
      reader.readAsDataURL(file);
      return;
    }

    // 3. If Video file (.mp4, .webm, .mov, .m4v, .mkv)
    if (
      fType.startsWith("video/") ||
      fName.endsWith(".mp4") ||
      fName.endsWith(".webm") ||
      fName.endsWith(".mov") ||
      fName.endsWith(".m4v") ||
      fName.endsWith(".mkv")
    ) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setVideoUrl(dataUrl);
        setVideoFileName(fName);
        setVideoFileSize(fSize);
        setIsProcessingFile(false);
        setAutoFillNotice(`Video testimony "${fName}" (${fSize}) uploaded. Preview player loaded below.`);
      };
      reader.readAsDataURL(file);
      return;
    }

    // 4. If Audio file (Voice Testimony recording)
    if (fType.startsWith("audio/") || fName.endsWith(".mp3") || fName.endsWith(".wav") || fName.endsWith(".m4a") || fName.endsWith(".ogg")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setAudioUrl(dataUrl);
        setAudioFileName(fName);
        setIsProcessingFile(false);
        setAutoFillNotice(`Audio voice testimony "${fName}" uploaded. Listen to preview below.`);
      };
      reader.readAsDataURL(file);
      return;
    }

    // 4. If PDF or other document (.pdf, .doc, .docx) -> Attach as Verification Document
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setVerificationFileUrl(dataUrl);
      setVerificationFileName(fName);
      setVerificationFileType(fType || "application/pdf");
      setVerificationFileSize(fSize);

      setAttachmentUrl(dataUrl);
      setAttachmentName(fName);
      setAttachmentType(fType);
      setAttachmentSize(fSize);

      // Try to set title from file name if blank
      if (!title) {
        setTitle(fName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "));
      }

      setIsProcessingFile(false);
      setAutoFillNotice(`Document "${fName}" (${fSize}) attached as verified testimony record.`);
    };
    reader.readAsDataURL(file);
  };

  // Smart text parser for uploaded documents
  const parseAndPopulateTestimonyText = (text: string, fileName: string) => {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

    let detectedName = "";
    let detectedTitle = "";
    let detectedCategory: TestimonyCategory | null = null;
    let detectedDuration = "";
    let detectedLocation = "";
    let detectedQuote = "";
    let detectedScripture = "";
    const storyLines: string[] = [];

    for (const line of lines) {
      const lower = line.toLowerCase();

      if (/^(name|author|person|izina|nom):/i.test(line)) {
        detectedName = line.replace(/^(name|author|person|izina|nom):/i, "").trim();
      } else if (/^(title|headline|umutwe|titre):/i.test(line)) {
        detectedTitle = line.replace(/^(title|headline|umutwe|titre):/i, "").trim();
      } else if (/^(category|type|ubwoko):/i.test(line)) {
        const catVal = line.replace(/^(category|type|ubwoko):/i, "").trim();
        const matched = CATEGORIES.find((c) => c.toLowerCase() === catVal.toLowerCase());
        if (matched) detectedCategory = matched;
      } else if (/^(duration|sobriety|clean|recovery|igihe|duree):/i.test(line)) {
        detectedDuration = line.replace(/^(duration|sobriety|clean|recovery|igihe|duree):/i, "").trim();
      } else if (/^(location|district|city|aho|lieu):/i.test(line)) {
        detectedLocation = line.replace(/^(location|district|city|aho|lieu):/i, "").trim();
      } else if (/^(quote|citation|ijambo|anchor quote):/i.test(line)) {
        detectedQuote = line.replace(/^(quote|citation|ijambo|anchor quote):/i, "").trim().replace(/^["']|["']$/g, "");
      } else if (/^(scripture|verse|anchor|bible|icyanditswe):/i.test(line)) {
        detectedScripture = line.replace(/^(scripture|verse|anchor|bible|icyanditswe):/i, "").trim();
      } else {
        storyLines.push(line);
      }
    }

    const storyText = storyLines.join("\n\n");

    if (detectedName) setName(detectedName);
    if (detectedTitle) setTitle(detectedTitle);
    else if (storyLines[0] && storyLines[0].length < 100) {
      setTitle(storyLines[0]);
    } else {
      setTitle(fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "));
    }

    if (detectedCategory) setCategory(detectedCategory);
    if (detectedDuration) setRecoveryDuration(detectedDuration);
    if (detectedLocation) setLocation(detectedLocation);
    if (detectedScripture) setScriptureOrAnchor(detectedScripture);

    if (detectedQuote) {
      setQuote(detectedQuote);
    } else if (storyLines.length > 0) {
      // Pick a suitable quote from story
      const candidate = storyLines.find((l) => l.length > 30 && l.length < 180) || storyLines[0].slice(0, 150);
      setQuote(candidate.replace(/^["']|["']$/g, ""));
    }

    if (storyText) {
      setFullStory(storyText);
    } else {
      setFullStory(text);
    }
  };

  // Quick Template Injector
  const loadTemplate = (type: "street" | "doortodoor" | "detox") => {
    if (type === "street") {
      setName("Jean de Dieu N.");
      setTitle("Rescued from Nyabugogo Alleys to Registered Welder in Gasabo");
      setCategory("Street Outreach");
      setRecoveryDuration("2 Years Clean & Employed");
      setLocation("Nyabugogo & Gisozi, Kigali");
      setQuote("When Bugingo Innocent walked into the alley at 11 PM and handed me warm bread instead of calling the police, I knew God had not forgotten my name.");
      setFullStory(
        `I spent five continuous years sleeping in the concrete drainage tunnels near Nyabugogo bus park. I used whatever money I made carrying luggage to buy illicit substances, trying to numb the cold and the shame.\n\nDuring a late-night street outreach by Saved to Serve, Founder Bugingo sat on a wooden crate right next to me. He didn't lecture me or make empty promises. He told me his own ten-year story on these same streets and asked if I wanted to wake up clean tomorrow.\n\nSTS helped arrange medical triage, sheltered me in a brotherhood house, and enrolled me into vocational metalwork training. Today, I operate an electric welding workshop in Gisozi and mentor two young boys who used to sleep where I slept.`
      );
      setScriptureOrAnchor("Psalm 40:2 — 'He brought me up also out of a horrible pit, out of the miry clay, and set my feet upon a rock.'");
    } else if (type === "doortodoor") {
      setName("Uwimana Beatrice (Mother of 2)");
      setTitle("Restored Home: How a Door-to-Door Knock Saved Our Household");
      setCategory("Door-to-Door Outreach");
      setRecoveryDuration("14 Months Restored");
      setLocation("Kimisagara, Nyarugenge");
      setQuote("Addiction kept my son locked in our bedroom in silence for three years. Saved to Serve broke through the shame in our own living room.");
      setFullStory(
        `We were terrified of our neighbors finding out. Every time my teenage son returned home disoriented, we locked the gates and wept in secret. We believed our family was cursed.\n\nWhen Saved to Serve conducted quiet door-to-door home visits in Kimisagara, they approached with zero condemnation. They sat in our living room, prayed with us, and spoke directly with my son as older brothers who understood the trap.\n\nThey connected him to clinical counseling at Caraes Ndera and brought him into the youth fellowship. Today, our living room is full of laughter again, and my son is completing his secondary school diploma.`
      );
      setScriptureOrAnchor("Joel 2:25 — 'I will restore to you the years that the swarming locust has eaten.'");
    } else {
      setName("Emmanuel M.");
      setTitle("Medical Detox at Caraes Ndera & Finding Holy Purpose");
      setCategory("Medical Detox & Faith");
      setRecoveryDuration("3 Years Clean & Married");
      setLocation("Kabeza, Kicukiro");
      setQuote("Faith gave me the will to live, and medical detox gave my body the biological break it needed to survive withdrawal.");
      setFullStory(
        `Severe chemical dependency attacks both the spirit and the body. Whenever I tried quitting on sheer willpower alone, the violent physical tremors and hallucinations overwhelmed me.\n\nSaved to Serve understood the science of recovery. They did not dismiss medical science; they physically escorted me to Caraes Ndera Hospital for a safe 10-day medically supervised detox while holding vigil in prayer.\n\nFollowing physical stabilization, STS provided the daily peer brotherhood that kept me accountable. Three years later, I am happily married, working full-time in logistics, and serving on the hospital outreach team.`
      );
      setScriptureOrAnchor("2 Corinthians 5:17 — 'Therefore, if anyone is in Christ, he is a new creation; old things have passed away; behold, all things have become new.'");
    }
    setAutoFillNotice("Loaded outreach template. You can now tweak the details or upload media.");
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fName = file.name;
    const fSize = formatFileSize(file.size);
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setVideoUrl(dataUrl);
      setVideoFileName(fName);
      setVideoFileSize(fSize);
      setAutoFillNotice(`Video file "${fName}" (${fSize}) selected for testimony.`);
    };
    reader.readAsDataURL(file);
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim()) {
      setFormError("Author or person's name is required.");
      return;
    }
    if (!title.trim()) {
      setFormError("Testimony headline / title is required.");
      return;
    }
    if (!quote.trim()) {
      setFormError("Key pull quote is required.");
      return;
    }
    if (!fullStory.trim()) {
      setFormError("Full testimony story narrative is required.");
      return;
    }

    setIsSubmitting(true);

    try {
      const displayName = isAnonymous ? `${name.trim().charAt(0)}. (Anonymous for Privacy)` : name.trim();

      const result = await addTestimony({
        name: displayName,
        title: title.trim(),
        category,
        recoveryDuration: recoveryDuration.trim() || "Clean & Restored",
        location: location.trim() || "Gasabo District, Kigali",
        quote: quote.trim(),
        fullStory: fullStory.trim(),
        scriptureOrAnchor: scriptureOrAnchor.trim() || undefined,
        imageUrl: imageUrl || undefined,
        audioUrl: audioUrl || undefined,
        audioFileName: audioFileName || undefined,
        videoUrl: videoUrl.trim() || undefined,
        videoFileName: videoFileName || undefined,
        videoFileSize: videoFileSize || undefined,
        attachmentUrl: attachmentUrl || undefined,
        attachmentName: attachmentName || undefined,
        attachmentType: attachmentType || undefined,
        attachmentSize: attachmentSize || undefined,
        verificationFileUrl: verificationFileUrl || undefined,
        verificationFileName: verificationFileName || undefined,
        verificationFileType: verificationFileType || undefined,
        verificationFileSize: verificationFileSize || undefined,
        status,
        isFeatured,
        isAnonymous,
        authorEmail: authorEmail.trim() || adminUser?.email,
        authorPhone: authorPhone.trim() || undefined,
        reviewedBy: adminUser?.name || "Bugingo Innocent (Founder)",
        reviewedAt: new Date().toISOString().slice(0, 10),
      });

      setIsSubmitting(false);

      if (result.success && result.testimony) {
        onNotify(`Testimony for "${displayName}" successfully uploaded and ${status === "published" ? "published live" : "saved"}.`);
        if (onSuccess) {
          onSuccess(result.testimony);
        }
        refreshTestimonies();

        // Reset Form
        setName("");
        setIsAnonymous(false);
        setTitle("");
        setQuote("");
        setFullStory("");
        setScriptureOrAnchor("");
        setImageUrl("");
        setImageFileName("");
        setAudioUrl("");
        setAudioFileName("");
        setVideoUrl("");
        setAttachmentUrl("");
        setAttachmentName("");
        setVerificationFileUrl("");
        setVerificationFileName("");
        setAuthorPhone("");
        setAuthorEmail("");
        setAutoFillNotice("");
      } else {
        setFormError(result.error || "Failed to upload testimony. Please review fields.");
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setFormError(err.message || "An unexpected error occurred during testimony upload.");
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 sm:p-8 space-y-3 relative overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-soft dark:bg-obsidian-surface text-emerald-headings dark:text-gold-warm text-xs font-semibold uppercase tracking-wider border border-emerald-accent/20">
              <Upload className="w-3.5 h-3.5 text-gold-warm" />
              <span>Executive Testimony Upload Center</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-headings dark:text-ivory">
              Upload Outreach Testimony
            </h2>
            <p className="text-xs sm:text-sm text-emerald-headings/70 dark:text-ivory/70 max-w-2xl leading-relaxed">
              Upload written stories, voice audio recordings, field outreach photos, or verified hospital detox certificates. Published testimonies go live instantly across SAVED TO SERVE Kigali.
            </p>
          </div>

          {/* Quick Template Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="text-[11px] font-semibold text-emerald-headings/60 dark:text-ivory/50 block w-full sm:w-auto">
              Quick Templates:
            </span>
            <button
              type="button"
              onClick={() => loadTemplate("street")}
              className="px-3 py-1.5 rounded-full bg-champagne dark:bg-obsidian-surface hover:bg-sand border border-sand dark:border-ivory/20 text-[11px] font-semibold text-emerald-headings dark:text-ivory transition-all cursor-pointer"
            >
              Street Outreach
            </button>
            <button
              type="button"
              onClick={() => loadTemplate("doortodoor")}
              className="px-3 py-1.5 rounded-full bg-champagne dark:bg-obsidian-surface hover:bg-sand border border-sand dark:border-ivory/20 text-[11px] font-semibold text-emerald-headings dark:text-ivory transition-all cursor-pointer"
            >
              Door-to-Door
            </button>
            <button
              type="button"
              onClick={() => loadTemplate("detox")}
              className="px-3 py-1.5 rounded-full bg-champagne dark:bg-obsidian-surface hover:bg-sand border border-sand dark:border-ivory/20 text-[11px] font-semibold text-emerald-headings dark:text-ivory transition-all cursor-pointer"
            >
              Medical Detox
            </button>
          </div>
        </div>
      </div>

      {/* MASTER DROPZONE: Drop Any File to Auto-Parse & Attach */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          const file = e.dataTransfer.files?.[0];
          if (file) handleMasterFileDrop(file);
        }}
        className={`rounded-3xl border-2 border-dashed p-8 text-center transition-all duration-200 relative ${
          dragActive
            ? "border-emerald-accent bg-emerald-soft/50 dark:bg-emerald-950/30 shadow-lg scale-[1.005]"
            : "border-sand dark:border-ivory/20 bg-champagne/40 dark:bg-obsidian-surface/40 hover:border-emerald-accent/50"
        }`}
      >
        <input
          type="file"
          ref={masterFileInputRef}
          accept=".txt,.md,.pdf,.doc,.docx,.json,image/*,audio/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleMasterFileDrop(file);
          }}
          className="hidden"
        />

        <div className="max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian flex items-center justify-center mx-auto shadow-md">
            {isProcessingFile ? (
              <div className="w-6 h-6 border-2 border-cream/30 border-t-cream dark:border-obsidian/30 dark:border-t-obsidian rounded-full animate-spin" />
            ) : (
              <FileUp className="w-7 h-7 text-gold-warm" />
            )}
          </div>

          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
              Drag & Drop Any Testimony File to Auto-Upload
            </h3>
            <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 leading-relaxed">
              Upload a <strong>document (.txt, .pdf, .docx, .md)</strong> to auto-fill the story, or an <strong>outreach photo</strong>, or a <strong>recorded audio voice testimony (.mp3, .wav, .m4a)</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => masterFileInputRef.current?.click()}
              className="px-5 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep transition-all shadow-xs cursor-pointer flex items-center gap-2"
            >
              <Upload className="w-3.5 h-3.5 text-gold-warm" />
              <span>Browse Testimony File</span>
            </button>
            <span className="text-xs text-emerald-headings/50 dark:text-ivory/50">or fill details manually below</span>
          </div>
        </div>
      </div>

      {/* Auto-Fill Banner Alert */}
      {autoFillNotice && (
        <div className="p-4 rounded-2xl bg-emerald-deep/10 dark:bg-emerald-950/40 border border-emerald-accent/40 text-emerald-deep dark:text-emerald-300 text-xs flex items-center justify-between gap-3 animate-in fade-in">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-gold-warm shrink-0" />
            <span>{autoFillNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setAutoFillNotice("")}
            className="text-emerald-deep/70 hover:text-emerald-deep cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Validation Error Alert */}
      {formError && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs flex items-center gap-2.5 animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      {/* MAIN TESTIMONY UPLOAD & EDIT FORM */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* SECTION 1: IDENTITY & CLASSIFICATION */}
        <div className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="border-b border-sand dark:border-ivory/10 pb-3 flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory flex items-center gap-2">
              <User className="w-4 h-4 text-gold-warm" />
              <span>1. Person & Outreach Details</span>
            </h3>
            <span className="text-[11px] text-emerald-headings/50 dark:text-ivory/50 font-mono">* Required fields</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Author / Person's Name */}
            <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Person's Name *
                </label>
                <button
                  type="button"
                  onClick={() => setIsAnonymous(!isAnonymous)}
                  className="text-[11px] font-semibold text-emerald-accent dark:text-gold-warm hover:underline cursor-pointer"
                >
                  {isAnonymous ? "Use Real Name" : "Make Anonymous"}
                </button>
              </div>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jean de Dieu N. or Mukamana Chantal"
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
              {isAnonymous && (
                <p className="text-[10px] text-amber-600 dark:text-amber-400">
                  Will appear publicly as: "{name ? name.charAt(0) + ". (Anonymous)" : "Anonymous"}" to protect dignity.
                </p>
              )}
            </div>

            {/* Testimony Headline */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Testimony Headline / Story Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. From 6 Years on Nyabugogo Streets to Certified Carpenter"
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Outreach Pillar / Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TestimonyCategory)}
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Recovery Duration / Milestone */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Recovery Milestone / Duration *
              </label>
              <input
                type="text"
                required
                value={recoveryDuration}
                onChange={(e) => setRecoveryDuration(e.target.value)}
                placeholder="e.g. 2 Years Clean & Employed"
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Outreach Location in Rwanda
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Gasabo District, Kigali"
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: TESTIMONY STORY & DECLARATION */}
        <div className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="border-b border-sand dark:border-ivory/10 pb-3 flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory flex items-center gap-2">
              <Quote className="w-4 h-4 text-gold-warm" />
              <span>2. Story Narrative & Heart Declaration</span>
            </h3>
            <span className="text-[11px] text-emerald-headings/50 dark:text-ivory/50 font-mono">
              {fullStory ? `${fullStory.split(/\s+/).filter(Boolean).length} words` : "0 words"}
            </span>
          </div>

          <div className="space-y-5">
            {/* Key Pull Quote */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Key Pull Quote (Shown on cards & hero spotlights) *
                </label>
                <span className="text-[10px] text-emerald-headings/50 dark:text-ivory/50">
                  {quote.length}/240 characters
                </span>
              </div>
              <input
                type="text"
                required
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="The single most memorable, life-changing turning point sentence..."
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>

            {/* Full Story Narrative */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Full Story Narrative *
                </label>
                <div className="flex items-center gap-1.5 text-[11px]">
                  <span className="text-emerald-headings/60 dark:text-ivory/60">Insert section helper:</span>
                  <button
                    type="button"
                    onClick={() => setFullStory((prev) => prev + (prev ? "\n\n" : "") + "The Past & Addiction:\n")}
                    className="px-2 py-0.5 rounded bg-champagne dark:bg-obsidian-surface hover:bg-sand text-emerald-headings dark:text-ivory cursor-pointer font-medium"
                  >
                    + Past
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullStory((prev) => prev + (prev ? "\n\n" : "") + "The Turning Point & Encounter with STS:\n")}
                    className="px-2 py-0.5 rounded bg-champagne dark:bg-obsidian-surface hover:bg-sand text-emerald-headings dark:text-ivory cursor-pointer font-medium"
                  >
                    + Turning Point
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullStory((prev) => prev + (prev ? "\n\n" : "") + "Life Today & Serving Others:\n")}
                    className="px-2 py-0.5 rounded bg-champagne dark:bg-obsidian-surface hover:bg-sand text-emerald-headings dark:text-ivory cursor-pointer font-medium"
                  >
                    + Today
                  </button>
                </div>
              </div>

              <textarea
                rows={7}
                required
                value={fullStory}
                onChange={(e) => setFullStory(e.target.value)}
                placeholder="Describe how Saved to Serve encountered them on street sweeps or home visits, the medical and spiritual support provided, and how their life has been renewed..."
                className="w-full px-4 py-3 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent resize-y font-sans leading-relaxed"
              />
            </div>

            {/* Scripture Anchor */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-gold-warm" />
                <span>Scripture Anchor or Guiding Life Motto (Optional)</span>
              </label>
              <input
                type="text"
                value={scriptureOrAnchor}
                onChange={(e) => setScriptureOrAnchor(e.target.value)}
                placeholder="e.g. Isaiah 61:1 — To preach good tidings to the poor... or Psalm 40:2"
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: MEDIA & FILE ATTACHMENTS (IMAGE, AUDIO, VIDEO, VERIFICATION DOC) */}
        <div className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="border-b border-sand dark:border-ivory/10 pb-3 flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory flex items-center gap-2">
              <Upload className="w-4 h-4 text-gold-warm" />
              <span>3. Media & File Attachments</span>
            </h3>
            <span className="text-[11px] text-emerald-headings/50 dark:text-ivory/50">
              Attach field photos, voice notes, video links, or certificates
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Attachment 1: Portrait / Outreach Photo */}
            <div className="rounded-2xl border border-sand dark:border-ivory/15 p-4 bg-champagne/30 dark:bg-obsidian-surface/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-emerald-accent" />
                  <span>Outreach Portrait / Field Photo</span>
                </span>
                {imageUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setImageUrl("");
                      setImageFileName("");
                    }}
                    className="text-[11px] text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              {imageUrl ? (
                <div className="flex items-center gap-4">
                  <img
                    src={imageUrl}
                    alt="Uploaded Testimony Preview"
                    className="w-20 h-20 rounded-xl object-cover border border-sand dark:border-ivory/20 shadow-xs"
                  />
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-emerald-headings dark:text-ivory truncate max-w-[200px]">
                      {imageFileName || "Field portrait attached"}
                    </p>
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="text-[11px] text-emerald-accent dark:text-gold-warm hover:underline cursor-pointer"
                    >
                      Change photo
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <input
                    type="file"
                    ref={photoInputRef}
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          setImageUrl(ev.target?.result as string);
                          setImageFileName(file.name);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="w-full py-4 rounded-xl border border-dashed border-sand dark:border-ivory/20 hover:border-emerald-accent bg-white dark:bg-obsidian text-xs text-emerald-headings/80 dark:text-ivory/80 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Field Photo from Device</span>
                  </button>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Or paste image URL (https://...)"
                    className="w-full px-3 py-1.5 rounded-lg text-[11px] bg-white dark:bg-obsidian border border-sand dark:border-ivory/15 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Attachment 2: Recorded Audio / Voice Note */}
            <div className="rounded-2xl border border-sand dark:border-ivory/15 p-4 bg-champagne/30 dark:bg-obsidian-surface/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
                  <Music className="w-4 h-4 text-gold-warm" />
                  <span>Audio / Voice Testimony Recording</span>
                </span>
                {audioUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setAudioUrl("");
                      setAudioFileName("");
                    }}
                    className="text-[11px] text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove Audio</span>
                  </button>
                )}
              </div>

              {audioUrl ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-headings dark:text-ivory">
                    <Volume2 className="w-4 h-4 text-gold-warm" />
                    <span className="truncate">{audioFileName || "Voice testimony loaded"}</span>
                  </div>
                  <audio controls src={audioUrl} className="w-full h-9 rounded" />
                </div>
              ) : (
                <div className="space-y-2">
                  <input
                    type="file"
                    ref={audioInputRef}
                    accept="audio/*,.mp3,.wav,.m4a,.ogg"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          setAudioUrl(ev.target?.result as string);
                          setAudioFileName(file.name);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => audioInputRef.current?.click()}
                    className="w-full py-4 rounded-xl border border-dashed border-sand dark:border-ivory/20 hover:border-emerald-accent bg-white dark:bg-obsidian text-xs text-emerald-headings/80 dark:text-ivory/80 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Music className="w-3.5 h-3.5" />
                    <span>Upload Recorded Voice File (.mp3, .wav, .m4a)</span>
                  </button>
                  <p className="text-[10px] text-emerald-headings/60 dark:text-ivory/60">
                    Allows community members to listen to spoken Kinyarwanda/French testimony.
                  </p>
                </div>
              )}
            </div>

            {/* Attachment 3: Verification / Medical Rehab Document */}
            <div className="rounded-2xl border border-sand dark:border-ivory/15 p-4 bg-champagne/30 dark:bg-obsidian-surface/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-emerald-accent" />
                  <span>Verification / Medical Record (Confidential)</span>
                </span>
                {verificationFileUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setVerificationFileUrl("");
                      setVerificationFileName("");
                      setVerificationFileType("");
                      setVerificationFileSize("");
                    }}
                    className="text-[11px] text-red-500 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              {verificationFileUrl ? (
                <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-obsidian border border-sand dark:border-ivory/20">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 text-gold-warm shrink-0" />
                    <div className="truncate">
                      <p className="text-xs font-semibold text-emerald-headings dark:text-ivory truncate">
                        {verificationFileName || "Verification Document"}
                      </p>
                      <p className="text-[10px] text-emerald-headings/60 dark:text-ivory/60">
                        {verificationFileSize || "Verified format"}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-soft text-emerald-headings text-[10px] font-bold">
                    Attached
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  <input
                    type="file"
                    ref={docInputRef}
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                          setVerificationFileUrl(ev.target?.result as string);
                          setVerificationFileName(file.name);
                          setVerificationFileType(file.type);
                          setVerificationFileSize(formatFileSize(file.size));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => docInputRef.current?.click()}
                    className="w-full py-4 rounded-xl border border-dashed border-sand dark:border-ivory/20 hover:border-emerald-accent bg-white dark:bg-obsidian text-xs text-emerald-headings/80 dark:text-ivory/80 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <FileCheck className="w-3.5 h-3.5" />
                    <span>Attach Clinical / Detox / Baptism Record (.pdf, image)</span>
                  </button>
                  <p className="text-[10px] text-emerald-headings/60 dark:text-ivory/60">
                    Caraes Ndera discharge slips, baptism letters, or vocational training diplomas.
                  </p>
                </div>
              )}
            </div>

            {/* Attachment 4: Video Testimony Uploader & Player */}
            <div className="rounded-2xl border border-sand dark:border-ivory/15 p-4 bg-champagne/30 dark:bg-obsidian-surface/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-emerald-headings" />
                  <span>Video Testimony (File Upload or Stream)</span>
                </span>
                {videoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setVideoUrl("");
                      setVideoFileName("");
                      setVideoFileSize("");
                    }}
                    className="text-[11px] text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove Video</span>
                  </button>
                )}
              </div>

              {/* Hidden file picker */}
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*,.mp4,.webm,.mov,.m4v,.mkv"
                onChange={handleVideoFileChange}
                className="hidden"
              />

              {videoUrl ? (
                <div className="space-y-2">
                  <TestimonyVideoPlayer videoUrl={videoUrl} title="Admin Uploaded Video Preview" />
                  <div className="flex items-center justify-between text-[11px] text-emerald-headings/70 dark:text-ivory/70">
                    <span className="font-semibold truncate max-w-[200px]">
                      {videoFileName || "Video ready for publication"}
                    </span>
                    {videoFileSize && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-headings/10 dark:bg-ivory/10 text-[10px]">
                        {videoFileSize}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => videoInputRef.current?.click()}
                      className="text-emerald-headings dark:text-gold-warm font-semibold underline cursor-pointer"
                    >
                      Change Video File
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="w-full py-4 rounded-xl border border-dashed border-emerald-accent/40 hover:border-emerald-accent bg-white dark:bg-obsidian text-xs text-emerald-headings dark:text-ivory flex items-center justify-center gap-2 cursor-pointer transition-all group"
                  >
                    <Film className="w-4 h-4 text-gold-warm group-hover:scale-110 transition-transform" />
                    <span className="font-bold">Upload Video Testimony File (.mp4, .webm, .mov)</span>
                  </button>

                  <div className="relative flex items-center justify-center">
                    <div className="border-t border-sand dark:border-ivory/15 w-full" />
                    <span className="bg-champagne/30 dark:bg-obsidian-surface/30 px-2 text-[10px] uppercase font-bold text-emerald-headings/40 dark:text-ivory/40">
                      Or Link Stream (YouTube / Vimeo / CDN)
                    </span>
                    <div className="border-t border-sand dark:border-ivory/15 w-full" />
                  </div>

                  <input
                    type="text"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://youtube.com/watch?v=... or direct video link"
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                  />
                  <p className="text-[10px] text-emerald-headings/60 dark:text-ivory/60">
                    Upload street interview clips, rehabilitation graduation videos, or paste YouTube/Vimeo links.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 4: PUBLISHING CONTROLS & SUBMIT */}
        <div className="rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="border-b border-sand dark:border-ivory/10 pb-3 flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold-warm" />
              <span>4. Publishing Controls & Authorization</span>
            </h3>
            <span className="text-[11px] text-emerald-headings/50 dark:text-ivory/50">
              Executive Superadmin Action
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Status Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Publication Status *
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "published" | "pending" | "draft")}
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent cursor-pointer font-semibold"
              >
                <option value="published">Publish Live Instantly</option>
                <option value="pending">Save to Pending Review</option>
                <option value="draft">Save as Draft</option>
              </select>
            </div>

            {/* Author Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Person's Phone (Private Record)
              </label>
              <input
                type="text"
                value={authorPhone}
                onChange={(e) => setAuthorPhone(e.target.value)}
                placeholder="+250 78... (Internal only)"
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>

            {/* Author Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Contact Email (Private Record)
              </label>
              <input
                type="email"
                value={authorEmail}
                onChange={(e) => setAuthorEmail(e.target.value)}
                placeholder="founder@savedtoserve.org"
                className="w-full px-4 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>
          </div>

          {/* Featured Spotlight Toggle */}
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-champagne/40 dark:bg-obsidian-surface/40 border border-sand dark:border-ivory/15">
            <input
              type="checkbox"
              id="isFeatured"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="w-4 h-4 rounded text-emerald-accent focus:ring-emerald-accent cursor-pointer"
            />
            <label htmlFor="isFeatured" className="text-xs font-medium text-emerald-headings dark:text-ivory cursor-pointer">
              <strong>Pin to Hero Spotlight:</strong> Feature this testimony prominently on the Home page top banner and hero rotator.
            </label>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-sand dark:border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-emerald-headings/60 dark:text-ivory/60">
              Logged by: <strong>{adminUser?.name || "Bugingo Innocent"}</strong> ({adminUser?.email})
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-cream/30 border-t-cream dark:border-obsidian/30 dark:border-t-obsidian rounded-full animate-spin" />
                  <span>Uploading Testimony...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-gold-warm" />
                  <span>
                    {status === "published"
                      ? "Upload & Publish Testimony Live"
                      : "Save Testimony Record"}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AdminUploadTestimonyTab;
