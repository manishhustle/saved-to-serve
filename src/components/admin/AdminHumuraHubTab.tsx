import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  CheckCircle2,
  X,
  FileText,
  Download,
  BookMarked,
  Sparkles,
  Layers
} from "lucide-react";
import { HumuraHubMaterial, MaterialCategory } from "../../types";
import { adminContentService } from "../../services/adminContentService";

interface Props {
  onNotify: (msg: string) => void;
}

export const AdminHumuraHubTab: React.FC<Props> = ({ onNotify }) => {
  const [materials, setMaterials] = useState<HumuraHubMaterial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>("");

  const [formData, setFormData] = useState({
    title: "",
    author: "Manishimwe Emmanuel & Bugingo Innocent",
    category: "Books & Handbooks" as MaterialCategory,
    description: "",
    fileType: "PDF Book" as const,
    fileSize: "2.4 MB",
    keySkillsInput: "Relapse Prevention, Urge Surfing, Peer Accountability",
    difficulty: "All Levels" as const,
    language: "English" as const,
    featured: true,
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const items = await adminContentService.getHumuraHubMaterials();
      setMaterials(items);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({
      title: "",
      author: "SAVED TO SERVE Mentorship Desk",
      category: "Books & Handbooks",
      description: "",
      fileType: "PDF Book",
      fileSize: "2.4 MB",
      keySkillsInput: "Emotional Regulation, Habit Breaking, Vocational Independence",
      difficulty: "All Levels",
      language: "English",
      featured: true,
    });
    setFormError("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: HumuraHubMaterial) => {
    setEditingId(item.id);
    setFormData({
      title: item.title,
      author: item.author,
      category: item.category,
      description: item.description,
      fileType: item.fileType as any,
      fileSize: item.fileSize,
      keySkillsInput: item.keySkills ? item.keySkills.join(", ") : "",
      difficulty: item.difficulty as any,
      language: item.language as any,
      featured: Boolean(item.featured),
    });
    setFormError("");
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to permanently remove "${title}" from HUMURA Hub?`)) {
      return;
    }
    const res = await adminContentService.deleteHumuraHubMaterial(id);
    if (res.success) {
      setMaterials((prev) => prev.filter((m) => m.id !== id));
      onNotify(`"${title}" has been removed from HUMURA Hub.`);
    } else {
      alert(res.error || "Failed to remove material");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!formData.title.trim() || !formData.author.trim() || !formData.description.trim()) {
      setFormError("Title, Author, and Description are required.");
      return;
    }

    setSubmitting(true);
    const keySkills = formData.keySkillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      if (editingId) {
        const res = await adminContentService.updateHumuraHubMaterial(editingId, {
          title: formData.title,
          author: formData.author,
          category: formData.category,
          description: formData.description,
          fileType: formData.fileType,
          fileSize: formData.fileSize,
          keySkills,
          difficulty: formData.difficulty,
          language: formData.language,
          featured: formData.featured,
        });

        if (res.success && res.material) {
          setMaterials((prev) =>
            prev.map((m) => (m.id === editingId ? res.material! : m))
          );
          onNotify(`Updated "${formData.title}" in HUMURA Hub.`);
          setIsModalOpen(false);
        } else {
          setFormError(res.error || "Update failed");
        }
      } else {
        const res = await adminContentService.createHumuraHubMaterial({
          title: formData.title,
          author: formData.author,
          category: formData.category,
          description: formData.description,
          fileType: formData.fileType,
          fileSize: formData.fileSize,
          keySkills,
          difficulty: formData.difficulty,
          language: formData.language,
          featured: formData.featured,
          downloadUrl: "#",
          readUrl: "#",
        });

        if (res.success && res.material) {
          setMaterials((prev) => [res.material!, ...prev]);
          onNotify(`Published "${formData.title}" to HUMURA Hub.`);
          setIsModalOpen(false);
        } else {
          setFormError(res.error || "Publish failed");
        }
      }
    } catch (err: any) {
      setFormError(err.message || "Network error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white/90 dark:bg-obsidian-card/90 backdrop-blur-sm border border-sand dark:border-ivory/15 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-soft dark:bg-obsidian-surface text-emerald-accent dark:text-gold-warm">
              <BookOpen className="w-5 h-5" />
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-emerald-headings dark:text-ivory">
              HUMURA Hub · Learning & Skills Curriculum
            </h2>
          </div>
          <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 max-w-xl">
            Superadmin privileges: Upload and manage books, vocational skill manuals, relapse prevention blueprints, and study materials for recovering youth.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/humura-hub"
            target="_blank"
            className="px-4 py-3 rounded-2xl border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory text-xs font-semibold hover:bg-sand/30 transition-all flex items-center gap-1.5"
          >
            <span>View Live Hub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="px-5 py-3 rounded-2xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-md flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Post New Book / Material</span>
          </button>
        </div>
      </div>

      {/* Materials List */}
      {loading ? (
        <div className="py-16 text-center space-y-3">
          <div className="w-8 h-8 mx-auto border-3 border-emerald-headings/20 dark:border-ivory/20 border-t-emerald-headings dark:border-t-ivory rounded-full animate-spin" />
          <p className="text-xs text-emerald-headings/60 dark:text-ivory/60">Loading HUMURA Hub catalog...</p>
        </div>
      ) : materials.length === 0 ? (
        <div className="py-16 text-center space-y-3 rounded-3xl bg-white/60 dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-8">
          <BookMarked className="w-10 h-10 mx-auto text-emerald-headings/30 dark:text-ivory/30" />
          <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
            No materials published in HUMURA Hub yet
          </h3>
          <p className="text-xs text-emerald-headings/60 dark:text-ivory/60">
            Click the button above to publish books or skill manuals.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {materials.map((mat) => (
            <div
              key={mat.id}
              className="rounded-3xl bg-white/90 dark:bg-obsidian-card/90 backdrop-blur-sm border border-sand dark:border-ivory/15 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
                      {mat.title}
                    </h3>
                    <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 mt-0.5">
                      By <strong className="font-semibold text-emerald-headings dark:text-ivory">{mat.author}</strong>
                    </p>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-soft text-emerald-headings dark:bg-obsidian-surface dark:text-gold-warm border border-emerald-accent/20 shrink-0">
                    {mat.category}
                  </span>
                </div>

                <p className="text-xs text-emerald-headings/80 dark:text-ivory/80 leading-relaxed bg-sand/20 dark:bg-obsidian-surface/60 p-3 rounded-2xl border border-sand/40 dark:border-ivory/10">
                  {mat.description}
                </p>

                {mat.keySkills && mat.keySkills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mat.keySkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-lg bg-sand/40 dark:bg-obsidian-surface text-[10px] text-emerald-headings dark:text-ivory font-medium border border-sand/50 dark:border-ivory/10"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-sand/50 dark:border-ivory/10 flex items-center justify-between">
                <div className="text-[11px] text-emerald-headings/60 dark:text-ivory/50">
                  <span>{mat.fileType} · {mat.fileSize} · {mat.language}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(mat)}
                    className="px-3 py-1.5 rounded-xl text-xs text-emerald-headings/70 hover:text-emerald-headings dark:text-ivory/70 dark:hover:text-ivory hover:bg-sand/40 dark:hover:bg-obsidian-surface transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(mat.id, mat.title)}
                    className="px-3 py-1.5 rounded-xl text-xs text-red-600 hover:text-red-700 hover:bg-red-500/10 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl bg-white dark:bg-obsidian-card rounded-3xl border border-sand dark:border-ivory/20 p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-sand dark:border-ivory/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-soft dark:bg-obsidian-surface flex items-center justify-center text-emerald-accent dark:text-gold-warm border border-emerald-accent/30">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-emerald-headings dark:text-ivory">
                    {editingId ? "Edit HUMURA Hub Publication" : "Add Book or Skill Material"}
                  </h3>
                  <p className="text-[11px] text-emerald-headings/60 dark:text-ivory/60">
                    Superadmin direct control (Emmanuel & Bugingo)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full hover:bg-sand/60 dark:hover:bg-obsidian-surface text-emerald-headings/60 hover:text-emerald-headings dark:text-ivory/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs font-medium">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-emerald-headings dark:text-ivory">
                  Title of Publication / Guide *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Kigali Youth Tailoring Manual: From Fabric to Enterprise"
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Author / Department *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="e.g. Manishimwe Emmanuel or STS Vocational Guild"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Curriculum Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as MaterialCategory })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none cursor-pointer"
                  >
                    <option value="Books & Handbooks">Books & Handbooks</option>
                    <option value="Vocational Skills">Vocational Skills</option>
                    <option value="Relapse Prevention">Relapse Prevention</option>
                    <option value="Mental Wellness">Mental Wellness</option>
                    <option value="Digital Skills">Digital Skills</option>
                    <option value="Spiritual Growth">Spiritual Growth</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-emerald-headings dark:text-ivory">
                  Summary & Educational Value *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Explain what youth will master through this material..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-emerald-headings dark:text-ivory">
                  Core Skills Taught (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.keySkillsInput}
                  onChange={(e) => setFormData({ ...formData, keySkillsInput: e.target.value })}
                  placeholder="e.g. Urge Surfing, Micro-Enterprise, Pattern Drafting"
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Format
                  </label>
                  <select
                    value={formData.fileType}
                    onChange={(e) => setFormData({ ...formData, fileType: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  >
                    <option value="PDF Book">PDF Book</option>
                    <option value="Skill Guide">Skill Guide</option>
                    <option value="Workbook">Workbook</option>
                    <option value="Handbook">Handbook</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Language
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  >
                    <option value="English">English</option>
                    <option value="Kinyarwanda">Kinyarwanda</option>
                    <option value="Bilingual">Bilingual</option>
                    <option value="French">French</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Approx Size
                  </label>
                  <input
                    type="text"
                    value={formData.fileSize}
                    onChange={(e) => setFormData({ ...formData, fileSize: e.target.value })}
                    placeholder="2.4 MB"
                    className="w-full px-3 py-2 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="featuredCheck"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="rounded border-sand text-emerald-accent focus:ring-emerald-accent"
                />
                <label htmlFor="featuredCheck" className="text-xs text-emerald-headings dark:text-ivory cursor-pointer font-medium">
                  Feature prominently on HUMURA Hub home section
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sand dark:border-ivory/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-sand dark:border-ivory/20 text-xs text-emerald-headings/70 dark:text-ivory/70 hover:bg-sand/30 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep cursor-pointer disabled:opacity-50"
                >
                  {submitting ? "Saving..." : editingId ? "Update Publication" : "Publish to Hub"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminHumuraHubTab;
