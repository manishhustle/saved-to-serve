import React, { useState, useEffect, useRef } from "react";
import {
  Layers,
  PlusCircle,
  Trash2,
  ExternalLink,
  Sparkles,
  AlertCircle,
  Calendar,
  Quote,
  Megaphone,
  CheckCircle2,
  Image as ImageIcon,
  Eye,
  X,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";
import { adminContentService } from "../../services/adminContentService";
import { PageAnnouncement } from "../../types";

interface Props {
  onNotify: (msg: string) => void;
  adminName?: string;
}

export const AdminPageContentTab: React.FC<Props> = ({ onNotify, adminName }) => {
  const [items, setItems] = useState<PageAnnouncement[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterPage, setFilterPage] = useState<string>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState<"info" | "urgent" | "event" | "outreach" | "quote" | "update">("update");
  const [badge, setBadge] = useState("");
  const [targetPage, setTargetPage] = useState("all");
  const [linkText, setLinkText] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadAnnouncements = async () => {
    setLoading(true);
    try {
      const data = await adminContentService.getAnnouncements();
      setItems(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const handleDelete = async (id: string, itemTitle: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${itemTitle}"?`)) {
      return;
    }
    setDeletingId(id);
    const res = await adminContentService.deleteAnnouncement(id);
    setDeletingId(null);
    if (res.success) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      onNotify(`"${itemTitle}" was deleted successfully from the page.`);
    } else {
      onNotify(res.error || "Failed to delete item.");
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

    const res = await adminContentService.createAnnouncement({
      title: title.trim(),
      message: message.trim(),
      type,
      targetPage: targetPage || "all",
      active: true,
      badge: badge.trim() || undefined,
      linkText: linkText.trim() || undefined,
      linkUrl: linkUrl.trim() || undefined,
      imageUrl: imageUrl.trim() || undefined,
      author: adminName || "SAVED TO SERVE Founder",
    });

    setSubmitting(false);

    if (res.success && res.announcement) {
      setItems((prev) => [res.announcement!, ...prev]);
      setIsModalOpen(false);
      onNotify(`Content "${title.trim()}" published to ${targetPage === "all" ? "all pages" : targetPage}.`);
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

  const filteredItems = items.filter((item) => {
    if (filterPage === "all") return true;
    return item.targetPage === filterPage;
  });

  const getPageDisplayName = (p?: string) => {
    switch (p) {
      case "all":
        return "All Pages (Global)";
      case "/":
      case "home":
        return "Home Page (/)";
      case "/about":
        return "About Page (/about)";
      case "/programs":
        return "Programs Page (/programs)";
      case "/testimonies":
        return "Testimonies Page (/testimonies)";
      case "/humura-hub":
        return "HUMURA Hub (/humura-hub)";
      case "/contact":
        return "Contact Page (/contact)";
      default:
        return p || "All Pages";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 shadow-xs">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-accent dark:text-gold-warm uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Anywhere Page Content Manager</span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-emerald-headings dark:text-ivory">
            Manage & Publish Content to Any Page
          </h2>
          <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 leading-relaxed max-w-2xl">
            As a verified Superadmin, you can publish notices, announcements, media cards, or alerts to any specific page or across all pages at once, and delete them anytime.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-md shrink-0 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-gold-warm" />
          <span>+ Add Content to Any Page</span>
        </button>
      </div>

      {/* Page Filter Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-emerald-headings/80 dark:text-ivory/80 mr-1">Filter by Page:</span>
        {[
          { id: "all", label: "All Items" },
          { id: "/", label: "Home" },
          { id: "/about", label: "About" },
          { id: "/programs", label: "Programs" },
          { id: "/testimonies", label: "Testimonies" },
          { id: "/humura-hub", label: "HUMURA Hub" },
          { id: "/contact", label: "Contact" },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilterPage(f.id)}
            className={`px-3 py-1.5 rounded-full font-semibold transition-all cursor-pointer ${
              filterPage === f.id
                ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                : "bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/10 hover:bg-sand/30"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Items List */}
      {loading ? (
        <div className="p-12 text-center text-xs text-emerald-headings/60 dark:text-ivory/60">
          Loading page content...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-cream dark:bg-obsidian-card border border-dashed border-sand dark:border-ivory/20 space-y-3">
          <Layers className="w-8 h-8 text-emerald-headings/40 dark:text-ivory/40 mx-auto" />
          <h3 className="font-serif font-bold text-base text-emerald-headings dark:text-ivory">
            No Content Items Found for this Page
          </h3>
          <p className="text-xs text-emerald-headings/60 dark:text-ivory/60 max-w-md mx-auto">
            Click "+ Add Content to Any Page" above to publish announcements, news, or banners to any page.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-3xl bg-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 shadow-xs flex flex-col justify-between gap-4 hover:border-emerald-accent/40 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-soft text-emerald-headings dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-accent/20">
                      {item.badge || item.type}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-headings/60 dark:text-ivory/60">
                      Target: {getPageDisplayName(item.targetPage)}
                    </span>
                  </div>

                  <span className="text-[10px] text-emerald-headings/40 dark:text-ivory/40">
                    {item.createdAt}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-base text-emerald-headings dark:text-ivory leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-emerald-headings/80 dark:text-ivory/80 leading-relaxed line-clamp-3">
                  {item.message}
                </p>

                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-32 object-cover rounded-2xl border border-sand dark:border-ivory/10 shadow-xs"
                  />
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-sand dark:border-ivory/10 text-xs">
                {item.targetPage && item.targetPage !== "all" ? (
                  <Link
                    to={item.targetPage}
                    className="inline-flex items-center gap-1 text-emerald-accent dark:text-gold-warm font-semibold hover:underline"
                  >
                    <span>View Page Live</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                ) : (
                  <span className="text-[11px] text-emerald-headings/60 dark:text-ivory/60">
                    Visible on all pages
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.title)}
                  disabled={deletingId === item.id}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-red-600 hover:bg-red-500/10 border border-red-500/20 text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal to Add Content */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-obsidian-card rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-sand dark:border-ivory/20 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-sand dark:border-ivory/10">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-emerald-accent dark:text-gold-warm" />
                <h3 className="font-serif font-bold text-lg text-emerald-headings dark:text-ivory">
                  Add Content to Any Page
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
                  placeholder="e.g. Special Community Announcement or Event"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-bold text-emerald-headings dark:text-ivory">
                    Target Page *
                  </label>
                  <select
                    value={targetPage}
                    onChange={(e) => setTargetPage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  >
                    <option value="all">All Pages (Global Banner)</option>
                    <option value="/">Home Page (/)</option>
                    <option value="/about">About Page (/about)</option>
                    <option value="/programs">Programs Page (/programs)</option>
                    <option value="/testimonies">Testimonies Page (/testimonies)</option>
                    <option value="/humura-hub">HUMURA Hub (/humura-hub)</option>
                    <option value="/contact">Contact Page (/contact)</option>
                  </select>
                </div>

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
                    Custom Badge (Optional)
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
                    Image / Photo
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
                    placeholder="e.g. Read Details"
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
                  {submitting ? "Publishing..." : "Publish Content"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminPageContentTab;
