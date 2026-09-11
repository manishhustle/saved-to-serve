import React, { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Megaphone,
  PlusCircle,
  Trash2,
  AlertCircle,
  Sparkles,
  Calendar,
  Quote,
  ExternalLink,
  X,
  ShieldCheck,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react";
import { useTestimonies } from "../context/TestimonyContext";
import { adminContentService } from "../services/adminContentService";
import { PageAnnouncement } from "../types";

export const PageAnnouncementsBanner: React.FC = () => {
  const location = useLocation();
  const { isAdmin, adminUser } = useTestimonies();
  const [announcements, setAnnouncements] = useState<PageAnnouncement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Modal Form State
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState<"info" | "urgent" | "event" | "outreach" | "quote" | "update">("update");
  const [badge, setBadge] = useState("");
  const [targetPage, setTargetPage] = useState("current");
  const [linkText, setLinkText] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const fetchItems = async () => {
    try {
      const items = await adminContentService.getAnnouncements();
      setAnnouncements(items);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const currentPath = location.pathname;

  // Filter items relevant for current page
  const pageItems = announcements.filter((item) => {
    if (!item.active) return false;
    if (!item.targetPage || item.targetPage === "all") return true;
    if (item.targetPage === "home" && currentPath === "/") return true;
    if (item.targetPage === currentPath) return true;
    return false;
  });

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to permanently delete this content item?")) {
      return;
    }
    setDeletingId(id);
    const res = await adminContentService.deleteAnnouncement(id);
    setDeletingId(null);
    if (res.success) {
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setFormError("Image must be smaller than 5MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setImageUrl(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) {
      setFormError("Title and description are required.");
      return;
    }

    setSubmitting(true);
    setFormError("");

    const pageToSet = targetPage === "current" ? currentPath : targetPage;

    const res = await adminContentService.createAnnouncement({
      title: title.trim(),
      message: message.trim(),
      type,
      targetPage: pageToSet,
      active: true,
      badge: badge.trim() || undefined,
      linkText: linkText.trim() || undefined,
      linkUrl: linkUrl.trim() || undefined,
      imageUrl: imageUrl.trim() || undefined,
      author: adminUser?.name || "SAVED TO SERVE Founder",
    });

    setSubmitting(false);

    if (res.success && res.announcement) {
      setAnnouncements((prev) => [res.announcement!, ...prev]);
      setIsModalOpen(false);
      // Reset form
      setTitle("");
      setMessage("");
      setBadge("");
      setLinkText("");
      setLinkUrl("");
      setImageUrl("");
    } else {
      setFormError(res.error || "Failed to publish content.");
    }
  };

  // If there are no items and user is not admin, do not render extra space
  if (pageItems.length === 0 && !isAdmin) {
    return null;
  }

  const getTypeStyle = (t: string) => {
    switch (t) {
      case "urgent":
        return {
          bg: "bg-red-500/10 dark:bg-red-950/30 border-red-500/30 text-red-700 dark:text-red-300",
          badge: "bg-red-600 text-white",
          icon: AlertCircle,
        };
      case "event":
        return {
          bg: "bg-amber-500/10 dark:bg-amber-950/30 border-amber-500/30 text-amber-800 dark:text-amber-200",
          badge: "bg-amber-600 text-white",
          icon: Calendar,
        };
      case "quote":
        return {
          bg: "bg-purple-500/10 dark:bg-purple-950/30 border-purple-500/30 text-purple-800 dark:text-purple-200",
          badge: "bg-purple-600 text-white",
          icon: Quote,
        };
      case "outreach":
        return {
          bg: "bg-emerald-soft/80 dark:bg-emerald-950/30 border-emerald-accent/30 text-emerald-headings dark:text-ivory",
          badge: "bg-emerald-accent text-white",
          icon: Sparkles,
        };
      default:
        return {
          bg: "bg-blue-500/10 dark:bg-blue-950/30 border-blue-500/30 text-blue-800 dark:text-blue-200",
          badge: "bg-[#2b5278] text-white",
          icon: Megaphone,
        };
    }
  };

  return (
    <section className="w-full bg-cream/40 dark:bg-obsidian-surface/40 border-b border-sand/60 dark:border-ivory/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Admin Quick Page Bar */}
        {isAdmin && (
          <div className="mb-3 p-2.5 rounded-2xl bg-emerald-soft/70 dark:bg-obsidian-card border border-emerald-accent/30 flex flex-wrap items-center justify-between gap-2 shadow-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-accent dark:text-gold-warm" />
              <span className="text-xs font-bold text-emerald-headings dark:text-ivory">
                Admin Page Editor ({currentPath})
              </span>
              <span className="text-[11px] text-emerald-headings/70 dark:text-ivory/70 hidden sm:inline">
                · Add, edit, or delete notices and content on this page
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold shadow-xs hover:bg-emerald-deep transition-all cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ Add Content to this Page</span>
            </button>
          </div>
        )}

        {/* Displayed Page Content Items */}
        {pageItems.length > 0 && (
          <div className="space-y-3">
            {pageItems.map((item) => {
              const style = getTypeStyle(item.type);
              const IconComp = style.icon;

              return (
                <div
                  key={item.id}
                  className={`p-3.5 sm:p-4 rounded-2xl border ${style.bg} relative transition-all shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3`}
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="p-2 rounded-xl bg-white/60 dark:bg-white/10 shrink-0 mt-0.5">
                      <IconComp className="w-4 h-4" />
                    </div>

                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${style.badge}`}>
                          {item.badge || item.type}
                        </span>

                        <h4 className="font-serif font-bold text-sm sm:text-base leading-snug">
                          {item.title}
                        </h4>

                        {item.author && (
                          <span className="text-[11px] opacity-75 font-medium">
                            by {item.author}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line opacity-90">
                        {item.message}
                      </p>

                      {item.imageUrl && (
                        <div className="pt-2">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="max-h-48 rounded-xl object-cover border border-black/10 shadow-xs"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions (Link & Admin Delete) */}
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    {item.linkText && item.linkUrl && (
                      item.linkUrl.startsWith("http") ? (
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-white/15 text-xs font-semibold hover:shadow-xs transition-all"
                        >
                          <span>{item.linkText}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <Link
                          to={item.linkUrl}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-white/15 text-xs font-semibold hover:shadow-xs transition-all"
                        >
                          <span>{item.linkText}</span>
                        </Link>
                      )
                    )}

                    {isAdmin && (
                      <button
                        type="button"
                        onClick={(e) => handleDelete(item.id, e)}
                        disabled={deletingId === item.id}
                        className="p-1.5 text-red-600 hover:text-red-700 hover:bg-red-500/15 rounded-lg border border-red-500/30 transition-colors cursor-pointer"
                        title="Delete this content (Admin)"
                        aria-label="Delete content"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Admin Modal to Add Content */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-obsidian-card rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-sand dark:border-ivory/20 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-sand dark:border-ivory/10">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-emerald-accent dark:text-gold-warm" />
                <h3 className="font-serif font-bold text-lg text-emerald-headings dark:text-ivory">
                  Add Content to Page
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreate} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-emerald-headings dark:text-ivory">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Special Community Outreach in Nyabugogo"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-bold text-emerald-headings dark:text-ivory">
                    Category / Type
                  </label>
                  <select
                    value={type}
                    onChange={(e: any) => setType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  >
                    <option value="update">Update / News</option>
                    <option value="outreach">Outreach Notice</option>
                    <option value="event">Event / Fellowship</option>
                    <option value="urgent">Urgent Call</option>
                    <option value="quote">Word of Hope</option>
                    <option value="info">General Information</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-emerald-headings dark:text-ivory">
                    Target Page
                  </label>
                  <select
                    value={targetPage}
                    onChange={(e) => setTargetPage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  >
                    <option value="current">Current Page ({currentPath})</option>
                    <option value="all">All Pages (Global Banner)</option>
                    <option value="/">Home Page</option>
                    <option value="/about">About Page</option>
                    <option value="/programs">Programs Page</option>
                    <option value="/testimonies">Testimonies Page</option>
                    <option value="/humura-hub">HUMURA Hub Page</option>
                    <option value="/contact">Contact & Emergency Page</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-emerald-headings dark:text-ivory">
                  Message / Content *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter the full announcement or message for visitors..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-bold text-emerald-headings dark:text-ivory">
                    Custom Badge / Tag (Optional)
                  </label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="e.g. Announcement"
                    className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-emerald-headings dark:text-ivory">
                    Image / Photo Attachment
                  </label>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-2 px-3 rounded-xl border border-dashed border-emerald-accent/40 hover:bg-emerald-soft/30 flex items-center justify-center gap-1.5 cursor-pointer text-emerald-headings dark:text-ivory"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>{imageUrl ? "Image Attached" : "Choose Image"}</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageFileChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-bold text-emerald-headings dark:text-ivory">
                    Button Text (Optional)
                  </label>
                  <input
                    type="text"
                    value={linkText}
                    onChange={(e) => setLinkText(e.target.value)}
                    placeholder="e.g. Learn More"
                    className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-emerald-headings dark:text-ivory">
                    Button Link URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="e.g. /programs or https://..."
                    className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-sand dark:border-ivory/20 hover:bg-gray-100 dark:hover:bg-white/10 font-semibold cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian font-bold shadow-md hover:bg-emerald-deep transition-all cursor-pointer disabled:opacity-50"
                >
                  {submitting ? "Publishing..." : "Publish to Page"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
export default PageAnnouncementsBanner;
