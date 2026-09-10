import React, { useState, useRef } from "react";
import {
  Upload,
  FileText,
  Image,
  CheckCircle2,
  Copy,
  Trash2,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  FileCheck
} from "lucide-react";
import { adminContentService } from "../../services/adminContentService";

interface Props {
  onNotify: (msg: string) => void;
}

interface UploadedItem {
  id: string;
  title: string;
  category: string;
  fileName: string;
  fileType: string;
  size: string;
  url: string;
  uploadedAt: string;
}

export const AdminMediaUploadTab: React.FC<Props> = ({ onNotify }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [uploading, setUploading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [customTitle, setCustomTitle] = useState<string>("");
  const [assetCategory, setAssetCategory] = useState<string>("HUMURA Hub Book & Guide");

  // Local state for uploaded assets
  const [uploadedAssets, setUploadedAssets] = useState<UploadedItem[]>(() => {
    const saved = localStorage.getItem("sts_uploaded_assets");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: "asset-sample-1",
        title: "Kigali Youth Recovery Handbook Cover",
        category: "HUMURA Hub Book & Guide",
        fileName: "recovery-handbook-kigali.jpg",
        fileType: "image/jpeg",
        size: "420 KB",
        url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80",
        uploadedAt: "2026-03-08",
      },
      {
        id: "asset-sample-2",
        title: "Caraes Ndera Psychiatric Bridge Guidelines",
        category: "Clinical Document",
        fileName: "ndera-referral-guidelines.pdf",
        fileType: "application/pdf",
        size: "1.2 MB",
        url: "#",
        uploadedAt: "2026-03-05",
      }
    ];
  });

  const saveAssets = (list: UploadedItem[]) => {
    setUploadedAssets(list);
    localStorage.setItem("sts_uploaded_assets", JSON.stringify(list));
  };

  const processFile = (file: File) => {
    setError("");
    if (file.size > 20 * 1024 * 1024) {
      setError("File size exceeds 20MB limit.");
      return;
    }

    const reader = new FileReader();
    setUploading(true);

    reader.onload = async () => {
      const dataUrl = reader.result as string;
      const titleToUse = customTitle.trim() || file.name.replace(/\.[^/.]+$/, "");
      
      try {
        const res = await adminContentService.uploadAsset({
          fileName: file.name,
          fileType: file.type,
          dataUrl,
          title: titleToUse,
        });

        const newItem: UploadedItem = {
          id: `upload-${Date.now()}`,
          title: titleToUse,
          category: assetCategory,
          fileName: file.name,
          fileType: file.type,
          size: `${(file.size / 1024).toFixed(1)} KB`,
          url: res.url || dataUrl,
          uploadedAt: new Date().toISOString().slice(0, 10),
        };

        saveAssets([newItem, ...uploadedAssets]);
        onNotify(`Uploaded "${file.name}" successfully!`);
        setCustomTitle("");
      } catch (err: any) {
        setError(err.message || "Failed to upload file");
      } finally {
        setUploading(false);
      }
    };

    reader.onerror = () => {
      setError("Failed to read file.");
      setUploading(false);
    };

    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDeleteAsset = (id: string, title: string) => {
    if (!window.confirm(`Delete uploaded asset "${title}"?`)) return;
    const updated = uploadedAssets.filter((a) => a.id !== id);
    saveAssets(updated);
    onNotify(`Deleted asset "${title}".`);
  };

  const copyUrlToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    onNotify("Asset link copied to clipboard!");
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-white/90 dark:bg-obsidian-card/90 backdrop-blur-sm border border-sand dark:border-ivory/15 shadow-sm space-y-1">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-emerald-soft dark:bg-obsidian-surface text-emerald-accent dark:text-gold-warm">
            <Upload className="w-5 h-5" />
          </span>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-emerald-headings dark:text-ivory">
            Superadmin Universal Asset Uploader
          </h2>
        </div>
        <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 max-w-xl">
          Superadmin privilege: Upload any document, PDF book, outreach flyer, clinic referral protocol, or verification photography to embed anywhere on SAVED TO SERVE.
        </p>
      </div>

      {/* Upload Box */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-obsidian-card/90 border border-sand dark:border-ivory/15 shadow-sm space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-emerald-headings dark:text-ivory">
              Document / Asset Title (Optional)
            </label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="e.g. Kigali Youth Tailoring Blueprint PDF"
              className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-emerald-headings dark:text-ivory">
              Asset Category / Usage
            </label>
            <select
              value={assetCategory}
              onChange={(e) => setAssetCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none cursor-pointer"
            >
              <option value="HUMURA Hub Book & Guide">HUMURA Hub Book & Guide</option>
              <option value="Vocational Curriculum">Vocational Curriculum</option>
              <option value="Outreach Photography">Outreach Photography</option>
              <option value="Clinical Document">Clinical Document</option>
              <option value="Event Poster & Flyer">Event Poster & Flyer</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs font-medium">
            {error}
          </div>
        )}

        {/* Drag & Drop Area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center cursor-pointer transition-all ${
            dragActive
              ? "border-emerald-accent bg-emerald-soft/30 dark:bg-emerald-950/20 scale-[1.01]"
              : "border-sand dark:border-ivory/20 hover:border-emerald-accent/60 bg-cream/40 dark:bg-obsidian-surface/40"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            accept="image/*,application/pdf,.doc,.docx,.epub,.txt"
            className="hidden"
          />

          <div className="space-y-3 max-w-sm mx-auto">
            <div className="w-12 h-12 rounded-full bg-emerald-soft dark:bg-obsidian-card mx-auto flex items-center justify-center text-emerald-accent dark:text-gold-warm border border-emerald-accent/30 shadow-xs">
              <Upload className="w-6 h-6" />
            </div>

            <div>
              <p className="font-serif text-base font-bold text-emerald-headings dark:text-ivory">
                {uploading ? "Processing & encrypting file..." : "Click or drag & drop files here"}
              </p>
              <p className="text-xs text-emerald-headings/60 dark:text-ivory/60 mt-1">
                Supports PDF books, Word docs, JPG, PNG, and EPUB guides (up to 20MB)
              </p>
            </div>

            <button
              type="button"
              disabled={uploading}
              className="px-5 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep cursor-pointer"
            >
              {uploading ? "Uploading..." : "Select File"}
            </button>
          </div>
        </div>
      </div>

      {/* Uploaded Library Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
            Uploaded Superadmin Library ({uploadedAssets.length})
          </h3>
          <span className="text-xs text-emerald-headings/50 dark:text-ivory/50">
            Available across all STS pages
          </span>
        </div>

        {uploadedAssets.length === 0 ? (
          <div className="py-12 text-center rounded-3xl bg-white/60 dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-6">
            <FileText className="w-8 h-8 mx-auto text-emerald-headings/30 dark:text-ivory/30" />
            <p className="text-xs text-emerald-headings/60 dark:text-ivory/60 mt-2">
              No custom files uploaded yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {uploadedAssets.map((asset) => (
              <div
                key={asset.id}
                className="rounded-2xl bg-white dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-soft dark:bg-obsidian-surface text-[10px] font-bold text-emerald-headings dark:text-gold-warm uppercase">
                      {asset.category}
                    </span>
                    <span className="text-[10px] text-emerald-headings/50 dark:text-ivory/50">
                      {asset.size}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-sm text-emerald-headings dark:text-ivory truncate">
                    {asset.title}
                  </h4>
                  <p className="text-[11px] text-emerald-headings/60 dark:text-ivory/60 truncate font-mono">
                    {asset.fileName}
                  </p>
                </div>

                <div className="pt-2 border-t border-sand/60 dark:border-ivory/10 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => copyUrlToClipboard(asset.url)}
                    className="flex items-center gap-1 text-emerald-accent dark:text-gold-warm hover:underline cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteAsset(asset.id, asset.title)}
                    className="p-1.5 rounded-lg text-red-600 hover:text-red-700 hover:bg-red-500/10 transition-colors cursor-pointer"
                    title="Delete asset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminMediaUploadTab;
