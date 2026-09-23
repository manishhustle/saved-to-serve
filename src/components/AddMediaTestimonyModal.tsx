import React, { useState, useRef } from "react";
import {
  X,
  Video,
  Image as ImageIcon,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Film,
  Camera,
  BookOpen,
  MapPin,
  Clock,
  ShieldCheck,
  Play,
  Trash2,
} from "lucide-react";
import { TestimonyCategory, TestimonyItem } from "../types";
import { useTestimonies } from "../context/TestimonyContext";
import TestimonyVideoPlayer from "./TestimonyVideoPlayer";

interface AddMediaTestimonyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (testimony: TestimonyItem) => void;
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

// Curated high quality recovery sample assets for instant 1-click demonstration
const SAMPLE_MEDIA = {
  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  videoFileName: "kigali_street_outreach_testimony.mp4",
  imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
  name: "Jean-Claude Hakizimana",
  title: "A Light in the Alleyways of Nyamirambo: 3 Years Free from Substances",
  category: "Addiction Recovery" as TestimonyCategory,
  recoveryDuration: "3 Years Clean & Rebuilding",
  location: "Nyamirambo, Nyarugenge, Kigali",
  quote: "I walked these streets with my head down in shame for five years. Today, through SAVED TO SERVE, I return with an open heart to bring meals, medical referrals, and living hope to brothers still trapped.",
  fullStory: `My descent into chemical dependency started during a period of deep family crisis and unemployment in Kigali. At first, it was an escape from emotional pain; soon, it became a daily prison that consumed every coin, alienated my siblings, and stripped away my self-respect.

The turning point arrived on a rainy Tuesday morning in Nyamirambo when Bugingo Innocent and the outreach brothers from SAVED TO SERVE approached me. Instead of judgment, they offered a warm meal, clean clothes, and a listening ear. They stayed beside me during clinical detox at Caraes Ndera and walked with me through every agonizing stage of withdrawal.

Now, after three years of sustained sobriety, I lead door-to-door visits in the very neighborhoods where I once hid. We provide ongoing brotherhood, job skills mentoring, and spiritual grounding. This video and photo are proof that no life in Kigali is too broken to be redeemed.`,
  scripture: "Isaiah 61:1 — 'He has sent me to bind up the brokenhearted, to proclaim freedom for the captives.'",
};

export const AddMediaTestimonyModal: React.FC<AddMediaTestimonyModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { addTestimony, isAdmin, adminUser, refreshTestimonies } = useTestimonies();

  // Form Fields
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<TestimonyCategory>("Street Outreach");
  const [recoveryDuration, setRecoveryDuration] = useState("");
  const [location, setLocation] = useState("Kigali, Rwanda");
  const [quote, setQuote] = useState("");
  const [fullStory, setFullStory] = useState("");
  const [scripture, setScripture] = useState("");

  // Media States
  const [videoUrl, setVideoUrl] = useState("");
  const [videoFileName, setVideoFileName] = useState("");
  const [videoFileSize, setVideoFileSize] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFileName, setImageFileName] = useState("");

  // UI States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [activeTab, setActiveTab] = useState<"media" | "story">("media");

  // File input refs
  const videoFileInputRef = useRef<HTMLInputElement | null>(null);
  const photoFileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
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
      setErrorMsg("");
    };
    reader.onerror = () => {
      setErrorMsg("Failed to read video file. Please try another video.");
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fName = file.name;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setImageUrl(dataUrl);
      setImageFileName(fName);
      setErrorMsg("");
    };
    reader.onerror = () => {
      setErrorMsg("Failed to read image file.");
    };
    reader.readAsDataURL(file);
  };

  // 1-Click Auto Fill Sample Video & Photo Story
  const handleLoadSample = () => {
    setName(SAMPLE_MEDIA.name);
    setTitle(SAMPLE_MEDIA.title);
    setCategory(SAMPLE_MEDIA.category);
    setRecoveryDuration(SAMPLE_MEDIA.recoveryDuration);
    setLocation(SAMPLE_MEDIA.location);
    setQuote(SAMPLE_MEDIA.quote);
    setFullStory(SAMPLE_MEDIA.fullStory);
    setScripture(SAMPLE_MEDIA.scripture);
    setVideoUrl(SAMPLE_MEDIA.videoUrl);
    setVideoFileName(SAMPLE_MEDIA.videoFileName);
    setVideoFileSize("3.8 MB");
    setImageUrl(SAMPLE_MEDIA.imageUrl);
    setImageFileName("jean_claude_field_portrait.jpg");
    setErrorMsg("");
    setSuccessMsg("Loaded sample video, photo, and authentic recovery narrative!");
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setErrorMsg("Please provide the person's name or pseudonym.");
      return;
    }
    if (!title.trim()) {
      setErrorMsg("Please provide a story title/headline.");
      return;
    }
    if (!quote.trim()) {
      setErrorMsg("Please include a memorable quote or anchor statement.");
      return;
    }
    if (!fullStory.trim()) {
      setErrorMsg("Please provide the testimony journey story.");
      return;
    }
    if (!videoUrl && !imageUrl) {
      setErrorMsg("Please attach at least a video or a photo to this testimony.");
      return;
    }

    setIsSubmitting(true);

    try {
      // If media files are raw data URLs, upload them to generate clean streaming URLs
      let finalVideoUrl = videoUrl.trim();
      let finalImageUrl = imageUrl.trim();

      if (finalVideoUrl.startsWith("data:")) {
        try {
          const upRes = await fetch("/api/upload", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fileName: videoFileName || "testimony-video.mp4",
              fileType: "video/mp4",
              dataUrl: finalVideoUrl,
            }),
          });
          const upData = await upRes.json();
          if (upRes.ok && upData.success && upData.url) {
            finalVideoUrl = upData.url;
          }
        } catch (e) {
          console.warn("Pre-upload video failed, relying on server processor", e);
        }
      }

      if (finalImageUrl.startsWith("data:")) {
        try {
          const upRes = await fetch("/api/upload", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fileName: imageFileName || "testimony-photo.jpg",
              fileType: "image/jpeg",
              dataUrl: finalImageUrl,
            }),
          });
          const upData = await upRes.json();
          if (upRes.ok && upData.success && upData.url) {
            finalImageUrl = upData.url;
          }
        } catch (e) {
          console.warn("Pre-upload image failed, relying on server processor", e);
        }
      }

      const res = await addTestimony({
        name: name.trim(),
        title: title.trim(),
        category,
        recoveryDuration: recoveryDuration.trim() || "Clean & Restored",
        location: location.trim() || "Kigali, Rwanda",
        quote: quote.trim(),
        fullStory: fullStory.trim(),
        scriptureOrAnchor: scripture.trim() || undefined,
        videoUrl: finalVideoUrl || undefined,
        videoFileName: videoFileName || undefined,
        videoFileSize: videoFileSize || undefined,
        imageUrl: finalImageUrl || undefined,
        status: "published",
        isFeatured: true, // Pinned so it appears prominently
        authorEmail: adminUser?.email || "buginnocent12@gmail.com",
        reviewedBy: adminUser?.name || "Bugingo Innocent (Founder)",
        reviewedAt: new Date().toISOString().slice(0, 10),
      });

      setIsSubmitting(false);

      if (res.success && res.testimony) {
        setSuccessMsg("Video & photo testimony published successfully to Testimonies page!");
        refreshTestimonies();
        if (onSuccess) {
          onSuccess(res.testimony);
        }
        setTimeout(() => {
          onClose();
        }, 1200);
      } else {
        setErrorMsg(res.error || "Failed to publish testimony. Please try again.");
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMsg(err?.message || "Failed to submit video and photo testimony.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-obsidian/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl my-8 bg-cream dark:bg-obsidian rounded-3xl border border-sand dark:border-ivory/20 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-sand dark:border-ivory/10 bg-champagne/40 dark:bg-obsidian-surface/60 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-headings dark:bg-ivory text-cream dark:text-obsidian flex items-center justify-center shadow-xs">
              <Film className="w-5 h-5 text-gold-warm" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg sm:text-xl font-bold text-emerald-headings dark:text-ivory">
                  Add Video & Photo Testimony
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-soft dark:bg-obsidian-card text-emerald-headings dark:text-gold-warm text-[10px] font-bold uppercase tracking-wider border border-emerald-accent/20">
                  Live Media
                </span>
              </div>
              <p className="text-xs text-emerald-headings/70 dark:text-ivory/70">
                Upload video interviews, outreach clips, and field photos to the testimonies page.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-sand/30 dark:hover:bg-ivory/10 text-emerald-headings/70 dark:text-ivory/70 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Fill Sample Helper Banner */}
        <div className="px-5 py-3 bg-emerald-soft/50 dark:bg-emerald-950/30 border-b border-emerald-accent/20 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-emerald-headings dark:text-emerald-300">
            <Sparkles className="w-4 h-4 text-gold-warm shrink-0" />
            <span>Need a fast test? Click below to load an authentic video & photo story.</span>
          </div>
          <button
            type="button"
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-xs cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-warm" />
            <span>⚡ Auto-Fill Sample Media Story</span>
          </button>
        </div>

        {/* Messages */}
        {errorMsg && (
          <div className="mx-5 sm:mx-6 mt-4 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mx-5 sm:mx-6 mt-4 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* SECTION A: MEDIA UPLOAD (VIDEO & PHOTO) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-sand dark:border-ivory/10 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-headings dark:text-gold-warm flex items-center gap-1.5">
                <Video className="w-4 h-4 text-gold-warm" />
                <span>Step 1: Attach Video & Photo</span>
              </span>
              <span className="text-[11px] text-emerald-headings/60 dark:text-ivory-dim font-medium">
                Direct MP4/WebM Upload or Video Link
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* VIDEO UPLOADER */}
              <div className="p-4 rounded-2xl bg-champagne/40 dark:bg-obsidian-surface border border-sand dark:border-ivory/15 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
                    <Video className="w-4 h-4 text-emerald-accent" />
                    <span>Testimony Video</span>
                  </label>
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
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                {/* Hidden File Input */}
                <input
                  ref={videoFileInputRef}
                  type="file"
                  accept="video/*,.mp4,.webm,.mov,.m4v,.mkv"
                  className="hidden"
                  onChange={handleVideoFileChange}
                />

                {/* Video Preview Player */}
                {videoUrl ? (
                  <div className="space-y-2">
                    <TestimonyVideoPlayer videoUrl={videoUrl} title="Uploaded Video Preview" />
                    <div className="flex items-center justify-between text-[11px] text-emerald-headings/70 dark:text-ivory/70">
                      <span className="font-semibold truncate max-w-[180px]">
                        {videoFileName || "Video Ready"}
                      </span>
                      {videoFileSize && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-headings/10 dark:bg-ivory/10 text-[10px]">
                          {videoFileSize}
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => videoFileInputRef.current?.click()}
                      className="w-full py-5 px-4 rounded-xl border border-dashed border-emerald-accent/40 hover:border-emerald-accent bg-white dark:bg-obsidian text-xs text-emerald-headings dark:text-ivory flex flex-col items-center justify-center gap-2 cursor-pointer transition-all group"
                    >
                      <div className="w-9 h-9 rounded-full bg-emerald-soft dark:bg-obsidian-surface flex items-center justify-center text-emerald-accent group-hover:scale-105 transition-transform">
                        <Upload className="w-4 h-4" />
                      </div>
                      <span className="font-bold">Upload Video File (.mp4, .webm, .mov)</span>
                      <span className="text-[10px] text-emerald-headings/60 dark:text-ivory-dim">
                        Direct upload or drag video here
                      </span>
                    </button>

                    <div className="relative flex items-center justify-center py-1">
                      <div className="border-t border-sand dark:border-ivory/15 w-full" />
                      <span className="bg-champagne/40 dark:bg-obsidian-surface px-2 text-[10px] uppercase font-bold text-emerald-headings/40 dark:text-ivory/40">
                        Or Paste Video URL
                      </span>
                      <div className="border-t border-sand dark:border-ivory/15 w-full" />
                    </div>

                    <input
                      type="text"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      placeholder="https://youtube.com/watch?v=... or direct MP4 link"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                    />
                  </div>
                )}
              </div>

              {/* PHOTO UPLOADER */}
              <div className="p-4 rounded-2xl bg-champagne/40 dark:bg-obsidian-surface border border-sand dark:border-ivory/15 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-emerald-headings dark:text-ivory flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-emerald-accent" />
                    <span>Testimony Photo</span>
                  </label>
                  {imageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setImageUrl("");
                        setImageFileName("");
                      }}
                      className="text-[11px] text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                {/* Hidden File Input */}
                <input
                  ref={photoFileInputRef}
                  type="file"
                  accept="image/*,.jpg,.jpeg,.png,.webp"
                  className="hidden"
                  onChange={handlePhotoFileChange}
                />

                {/* Photo Preview */}
                {imageUrl ? (
                  <div className="space-y-2">
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-black/10 border border-sand dark:border-ivory/20">
                      <img
                        src={imageUrl}
                        alt="Testimony Portrait"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-emerald-headings/70 dark:text-ivory/70">
                      <span className="font-semibold truncate">
                        {imageFileName || "Photo attached"}
                      </span>
                      <button
                        type="button"
                        onClick={() => photoFileInputRef.current?.click()}
                        className="text-emerald-headings dark:text-gold-warm font-semibold underline text-[11px] cursor-pointer"
                      >
                        Change Photo
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => photoFileInputRef.current?.click()}
                      className="w-full py-5 px-4 rounded-xl border border-dashed border-emerald-accent/40 hover:border-emerald-accent bg-white dark:bg-obsidian text-xs text-emerald-headings dark:text-ivory flex flex-col items-center justify-center gap-2 cursor-pointer transition-all group"
                    >
                      <div className="w-9 h-9 rounded-full bg-emerald-soft dark:bg-obsidian-surface flex items-center justify-center text-emerald-accent group-hover:scale-105 transition-transform">
                        <ImageIcon className="w-4 h-4" />
                      </div>
                      <span className="font-bold">Upload Outreach / Portrait Photo</span>
                      <span className="text-[10px] text-emerald-headings/60 dark:text-ivory-dim">
                        Supports .jpg, .png, .webp (max 10MB)
                      </span>
                    </button>

                    <div className="relative flex items-center justify-center py-1">
                      <div className="border-t border-sand dark:border-ivory/15 w-full" />
                      <span className="bg-champagne/40 dark:bg-obsidian-surface px-2 text-[10px] uppercase font-bold text-emerald-headings/40 dark:text-ivory/40">
                        Or Paste Image Link
                      </span>
                      <div className="border-t border-sand dark:border-ivory/15 w-full" />
                    </div>

                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/... or image link"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SECTION B: STORY DETAILS */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between border-b border-sand dark:border-ivory/10 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-headings dark:text-gold-warm flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-gold-warm" />
                <span>Step 2: Story & Person Details</span>
              </span>
              <span className="text-[11px] text-emerald-headings/60 dark:text-ivory-dim font-medium">
                Verified Community Journey
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Person / Author Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Jean-Claude Hakizimana"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Recovery Duration / Clean Time *
                </label>
                <input
                  type="text"
                  required
                  value={recoveryDuration}
                  onChange={(e) => setRecoveryDuration(e.target.value)}
                  placeholder="e.g., 3 Years Clean & Rebuilding"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Outreach Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TestimonyCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent font-medium cursor-pointer"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                  Kigali Location / District *
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Nyamirambo, Nyarugenge, Kigali"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Headline / Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Reclaiming Hope from the Streets of Nyamirambo"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Key Quote / Anchor Sentence *
              </label>
              <textarea
                required
                rows={2}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="A memorable statement from the video or recovery journey..."
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Full Testimony Narrative *
              </label>
              <textarea
                required
                rows={4}
                value={fullStory}
                onChange={(e) => setFullStory(e.target.value)}
                placeholder="Write the full testimony story detailing the before, the turning point, and life after freedom..."
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Scriptural Anchor or Motivational Verse (Optional)
              </label>
              <input
                type="text"
                value={scripture}
                onChange={(e) => setScripture(e.target.value)}
                placeholder="e.g., Psalm 40:2 or Romans 12:2"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-obsidian border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none focus:border-emerald-accent"
              />
            </div>
          </div>

          {/* Footer Action Controls */}
          <div className="pt-4 border-t border-sand dark:border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[11px] text-emerald-headings/70 dark:text-ivory/70">
              <ShieldCheck className="w-4 h-4 text-gold-warm" />
              <span>Direct live publication to the public Testimonies page</span>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-full border border-sand dark:border-ivory/20 text-xs font-semibold uppercase tracking-wider text-emerald-headings dark:text-ivory hover:bg-sand/30 dark:hover:bg-ivory/10 cursor-pointer transition-all"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-md cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Publishing Media...</span>
                ) : (
                  <>
                    <Film className="w-4 h-4 text-gold-warm" />
                    <span>Publish Video & Photo to Testimonies</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMediaTestimonyModal;
