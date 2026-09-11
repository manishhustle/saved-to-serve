import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Download,
  Search,
  Filter,
  Sparkles,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Award,
  Layers,
  FileText,
  HeartHandshake,
  ArrowRight,
  BookMarked,
  X,
  PhoneCall,
  Clock,
  Compass
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useTestimonies } from "../context/TestimonyContext";
import { useLanguage } from "../context/LanguageContext";
import { HumuraHubMaterial, MaterialCategory } from "../types";
import { adminContentService } from "../services/adminContentService";

export const HumuraHub: React.FC = () => {
  const { isAdmin, adminUser } = useTestimonies();
  const { language } = useLanguage();

  const [materials, setMaterials] = useState<HumuraHubMaterial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All");

  // Reader / Detail Modal
  const [readingMaterial, setReadingMaterial] = useState<HumuraHubMaterial | null>(null);

  // Superadmin Add/Edit Modal
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formSubmitting, setFormSubmitting] = useState<boolean>(false);
  const [formSuccess, setFormSuccess] = useState<string>("");
  const [formError, setFormError] = useState<string>("");

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "Books & Handbooks" as MaterialCategory,
    description: "",
    fileType: "PDF Book" as const,
    fileSize: "2.5 MB",
    keySkillsInput: "",
    difficulty: "All Levels" as const,
    language: "English" as const,
    featured: false,
    downloadUrl: "#",
    readUrl: "#",
  });

  const categories: { label: string; value: string }[] = [
    { label: "All Learning Materials", value: "All" },
    { label: "Books & Handbooks", value: "Books & Handbooks" },
    { label: "Vocational Skills", value: "Vocational Skills" },
    { label: "Relapse Prevention", value: "Relapse Prevention" },
    { label: "Mental Wellness", value: "Mental Wellness" },
    { label: "Digital Skills", value: "Digital Skills" },
    { label: "Spiritual Growth", value: "Spiritual Growth" },
  ];

  const loadMaterials = async () => {
    setLoading(true);
    try {
      const list = await adminContentService.getHumuraHubMaterials();
      setMaterials(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMaterials();
  }, []);

  const handleOpenCreateModal = () => {
    setEditingId(null);
    setFormData({
      title: "",
      author: adminUser?.name || "SAVED TO SERVE Mentorship Desk",
      category: "Books & Handbooks",
      description: "",
      fileType: "PDF Book",
      fileSize: "2.5 MB",
      keySkillsInput: "Mindfulness, Resilience, Relapse Prevention",
      difficulty: "All Levels",
      language: "English",
      featured: true,
      downloadUrl: "#",
      readUrl: "#",
    });
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: HumuraHubMaterial) => {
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
      downloadUrl: item.downloadUrl || "#",
      readUrl: item.readUrl || "#",
    });
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to remove "${title}" from HUMURA Hub?`)) {
      return;
    }
    const res = await adminContentService.deleteHumuraHubMaterial(id);
    if (res.success) {
      setMaterials((prev) => prev.filter((m) => m.id !== id));
      if (readingMaterial?.id === id) {
        setReadingMaterial(null);
      }
    } else {
      alert(res.error || "Failed to delete item");
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!formData.title.trim() || !formData.author.trim() || !formData.description.trim()) {
      setFormError("Title, Author, and Description are required.");
      return;
    }

    setFormSubmitting(true);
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
          setFormSuccess("Material updated successfully!");
          setTimeout(() => setIsModalOpen(false), 800);
        } else {
          setFormError(res.error || "Update failed.");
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
          setFormSuccess("Book/Material published to HUMURA Hub!");
          setTimeout(() => setIsModalOpen(false), 800);
        } else {
          setFormError(res.error || "Failed to publish.");
        }
      }
    } catch (err: any) {
      setFormError(err.message || "An unexpected error occurred.");
    } finally {
      setFormSubmitting(false);
    }
  };

  // Filtered list
  const filteredMaterials = materials.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesLanguage =
      selectedLanguage === "All" || item.language === selectedLanguage;
    const search = searchTerm.toLowerCase();
    const matchesSearch =
      !searchTerm ||
      item.title.toLowerCase().includes(search) ||
      item.author.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search) ||
      (item.keySkills && item.keySkills.some((s) => s.toLowerCase().includes(search)));

    return matchesCategory && matchesLanguage && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-cream dark:bg-obsidian text-emerald-headings dark:text-ivory transition-colors duration-300">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-emerald-headings dark:bg-obsidian-card py-20 px-6 sm:px-12 text-cream dark:text-ivory border-b border-sand dark:border-ivory/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-accent/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-soft/20 border border-emerald-accent/30 text-xs font-semibold uppercase tracking-wider text-gold-warm">
                <BookOpen className="w-4 h-4" />
                <span>HUMURA Hub · Learning & Empowerment Sanctuary</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-cream dark:text-ivory">
                Rebuilding Futures with Knowledge & New Skills
              </h1>

              <p className="text-sm sm:text-base text-cream/80 dark:text-ivory/80 leading-relaxed">
                Free practical books, vocational manuals, relapse prevention blueprints, and mental wellness workbooks curated by Founders{" "}
                <strong className="text-white dark:text-gold-warm font-semibold">Manishimwe Emmanuel</strong>,{" "}
                <strong className="text-white dark:text-gold-warm font-semibold">Bugingo Innocent (Founder of SAVED TO SERVE)</strong>, and Rwandan clinical specialists.
              </p>
            </div>

            {/* Superadmin Quick Action or Hub Stats */}
            <div className="flex flex-col gap-3">
              {isAdmin && (
                <button
                  type="button"
                  onClick={handleOpenCreateModal}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold-warm text-obsidian font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-gold-light transition-all transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Post New Book or Material</span>
                </button>
              )}

              <div className="p-4 rounded-2xl bg-black/20 dark:bg-obsidian-surface/60 border border-white/10 backdrop-blur-sm flex items-center gap-6">
                <div>
                  <p className="text-2xl font-serif font-bold text-gold-warm">
                    {materials.length}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-cream/70 dark:text-ivory/60">
                    Free Publications
                  </p>
                </div>
                <div className="w-px h-8 bg-white/20" />
                <div>
                  <p className="text-2xl font-serif font-bold text-cream dark:text-ivory">
                    100%
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-cream/70 dark:text-ivory/60">
                    Free for Kigali Youth
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-10">
        {/* Search & Filter Controls */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-emerald-headings/50 dark:text-ivory/50" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search books, skills (e.g. tailoring, CBT, coding)..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl text-xs bg-white/80 dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings dark:text-ivory placeholder:text-emerald-headings/40 dark:placeholder:text-ivory/40 focus:outline-none focus:ring-2 focus:ring-emerald-accent shadow-xs"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-emerald-headings/40 hover:text-emerald-headings dark:text-ivory/40 dark:hover:text-ivory"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Language Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              <span className="text-[11px] font-semibold text-emerald-headings/60 dark:text-ivory/60 mr-1 flex items-center gap-1">
                <Filter className="w-3 h-3" />
                <span>Language:</span>
              </span>
              {["All", "English", "Kinyarwanda", "Bilingual"].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                    selectedLanguage === lang
                      ? "bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian shadow-xs"
                      : "bg-sand/40 dark:bg-obsidian-card border border-sand dark:border-ivory/10 text-emerald-headings/70 dark:text-ivory/70 hover:bg-champagne"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Horizontal Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.value
                    ? "bg-emerald-accent text-white shadow-sm"
                    : "bg-white dark:bg-obsidian-card border border-sand dark:border-ivory/15 text-emerald-headings/80 dark:text-ivory/80 hover:bg-sand/30"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Superadmin Notification Bar if logged in */}
        {isAdmin && (
          <div className="p-4 rounded-2xl bg-emerald-soft/60 dark:bg-obsidian-card border border-emerald-accent/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-headings dark:text-ivory">
              <ShieldCheck className="w-5 h-5 text-emerald-accent dark:text-gold-warm shrink-0" />
              <span>
                <strong>Superadmin Active ({adminUser?.name || "Co-Founder"}):</strong> You have direct privileges to add, edit, or delete any book or learning guide.
              </span>
            </div>
            <button
              type="button"
              onClick={handleOpenCreateModal}
              className="px-4 py-2 rounded-xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian font-bold hover:bg-emerald-deep transition-all cursor-pointer shrink-0 flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Post New Material</span>
            </button>
          </div>
        )}

        {/* Materials Grid */}
        {loading ? (
          <div className="py-24 text-center space-y-4">
            <div className="w-10 h-10 mx-auto border-3 border-emerald-headings/20 dark:border-ivory/20 border-t-emerald-headings dark:border-t-ivory rounded-full animate-spin" />
            <p className="text-xs uppercase tracking-wider text-emerald-headings/60 dark:text-ivory/60 font-medium">
              Opening HUMURA Hub Archives...
            </p>
          </div>
        ) : filteredMaterials.length === 0 ? (
          <div className="py-20 text-center space-y-4 rounded-3xl bg-white/60 dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-8">
            <BookMarked className="w-12 h-12 mx-auto text-emerald-headings/30 dark:text-ivory/30" />
            <h3 className="font-serif text-xl font-bold text-emerald-headings dark:text-ivory">
              No materials match your filter
            </h3>
            <p className="text-xs text-emerald-headings/60 dark:text-ivory/60 max-w-sm mx-auto">
              Try adjusting your search query or selecting a different category from above.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
                setSelectedLanguage("All");
              }}
              className="px-5 py-2.5 rounded-full bg-emerald-headings text-cream text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMaterials.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl bg-white/90 dark:bg-obsidian-card/90 backdrop-blur-sm border border-sand dark:border-ivory/15 p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Category & Badge Header */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-soft text-emerald-headings dark:bg-emerald-950/40 dark:text-gold-warm border border-emerald-accent/20">
                      {item.category}
                    </span>

                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-headings/60 dark:text-ivory/60">
                      <span className="px-2 py-0.5 rounded-md bg-sand/40 dark:bg-obsidian-surface border border-sand/60 dark:border-ivory/10 font-medium">
                        {item.fileType}
                      </span>
                      <span>{item.fileSize}</span>
                    </div>
                  </div>

                  {/* Title & Author */}
                  <div>
                    <h3 className="font-serif text-xl font-bold text-emerald-headings dark:text-ivory leading-snug group-hover:text-emerald-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 mt-1 flex items-center gap-1">
                      <span>By</span>
                      <strong className="font-semibold text-emerald-headings dark:text-ivory">
                        {item.author}
                      </strong>
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-emerald-headings/80 dark:text-ivory/80 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>

                  {/* Key Skills */}
                  {item.keySkills && item.keySkills.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-sand/40 dark:border-ivory/10">
                      <p className="text-[10px] uppercase tracking-wider text-emerald-headings/50 dark:text-ivory/50 font-bold">
                        Skills You Will Learn:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.keySkills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-lg bg-champagne/60 dark:bg-obsidian-surface text-[10px] font-medium text-emerald-headings/90 dark:text-ivory/90 border border-sand/60 dark:border-ivory/10"
                          >
                            ✓ {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Action Footer */}
                <div className="mt-6 pt-4 border-t border-sand/60 dark:border-ivory/10 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-emerald-headings/60 dark:text-ivory/50">
                    <span>Language: <strong className="text-emerald-headings dark:text-ivory">{item.language}</strong></span>
                    <span>Level: <strong className="text-emerald-headings dark:text-ivory">{item.difficulty}</strong></span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setReadingMaterial(item)}
                      className="py-2.5 px-3 rounded-2xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold tracking-wider uppercase hover:bg-emerald-deep dark:hover:bg-sand transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Online</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        alert(`Downloading "${item.title}" (${item.fileSize}). Saving to your device...`);
                      }}
                      className="py-2.5 px-3 rounded-2xl bg-sand/60 hover:bg-sand dark:bg-obsidian-surface dark:hover:bg-obsidian-surface/80 border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory text-xs font-semibold tracking-wider uppercase transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                  </div>

                  {/* Superadmin actions on each card */}
                  {isAdmin && (
                    <div className="pt-2 flex items-center justify-end gap-2 border-t border-sand/40 dark:border-ivory/10">
                      <button
                        type="button"
                        onClick={() => handleOpenEditModal(item)}
                        className="p-2 rounded-xl text-emerald-headings/70 hover:text-emerald-headings dark:text-ivory/70 dark:hover:text-gold-warm hover:bg-sand/40 dark:hover:bg-obsidian-surface transition-colors cursor-pointer text-[11px] flex items-center gap-1"
                        title="Edit this material"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.title)}
                        className="p-2 rounded-xl text-red-600 hover:text-red-700 hover:bg-red-500/10 transition-colors cursor-pointer text-[11px] flex items-center gap-1"
                        title="Remove from HUMURA Hub"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Community Mental Health & Counseling Bridge Banner */}
        <section className="rounded-3xl bg-emerald-headings text-cream dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-8 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-gold-warm text-xs font-semibold uppercase tracking-wider">
                <HeartHandshake className="w-4 h-4" />
                <span>Rwandan Clinical & Peer Support Network</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-cream dark:text-ivory">
                Need One-on-One Guidance with a Psychologist or Recovery Mentor?
              </h2>
              <p className="text-xs sm:text-sm text-cream/80 dark:text-ivory/80 leading-relaxed max-w-2xl">
                Learning new skills is one pillar; having compassionate professional accompaniment is another. Connect with licensed psychologists from Caraes Ndera, CHUK, and Kigali counseling centers or speak privately with Emmanuel and Bugingo.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-full bg-gold-warm text-obsidian text-xs font-bold uppercase tracking-wider text-center hover:bg-gold-light transition-all shadow-md flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Professional Help</span>
              </Link>
              <Link
                to="/programs"
                className="px-6 py-3.5 rounded-full border border-cream/30 text-cream text-xs font-bold uppercase tracking-wider text-center hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>View STS 6 Pillars</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Reader / Detail Modal */}
      {readingMaterial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-2xl bg-white dark:bg-obsidian-card rounded-3xl border border-sand dark:border-ivory/20 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-sand dark:border-ivory/10 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-soft text-emerald-headings dark:bg-emerald-950 dark:text-gold-warm">
                    {readingMaterial.category}
                  </span>
                  <span className="text-xs text-emerald-headings/60 dark:text-ivory/60">
                    {readingMaterial.fileType} · {readingMaterial.fileSize}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-emerald-headings dark:text-ivory">
                  {readingMaterial.title}
                </h3>
                <p className="text-xs text-emerald-headings/70 dark:text-ivory/70">
                  Authored by <strong className="font-semibold text-emerald-headings dark:text-ivory">{readingMaterial.author}</strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setReadingMaterial(null)}
                className="p-2 rounded-full hover:bg-sand/60 dark:hover:bg-obsidian-surface text-emerald-headings/60 hover:text-emerald-headings dark:text-ivory/60 dark:hover:text-ivory cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Book Excerpt / Summary content */}
            <div className="space-y-4 text-xs sm:text-sm text-emerald-headings/90 dark:text-ivory/90 leading-relaxed">
              <div className="p-4 rounded-2xl bg-emerald-soft/40 dark:bg-obsidian-surface border border-emerald-accent/20">
                <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-headings dark:text-gold-warm mb-1">
                  Executive Summary & Learning Objective
                </h4>
                <p className="text-xs leading-relaxed text-emerald-headings/80 dark:text-ivory/80">
                  {readingMaterial.description}
                </p>
              </div>

              {readingMaterial.keySkills && readingMaterial.keySkills.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-headings/70 dark:text-ivory/60">
                    Core Modules Covered:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {readingMaterial.keySkills.map((skill, idx) => (
                      <li
                        key={idx}
                        className="p-2 rounded-xl bg-sand/30 dark:bg-obsidian-surface/60 border border-sand/50 dark:border-ivory/10 flex items-center gap-2 font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-accent shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-sand/40 dark:bg-obsidian-surface border border-sand dark:border-ivory/15 space-y-2">
                <p className="text-xs font-semibold text-emerald-headings dark:text-ivory">
                  Sample Excerpt from Module 1:
                </p>
                <p className="text-xs italic font-serif leading-relaxed text-emerald-headings/80 dark:text-ivory/80">
                  "Recovery and learning are two sides of the same coin. When you sit down with needle and thread, or with wood and chisel, or study the biological triggers of your own brain, you cease to be a victim of your past and become the master of your tomorrow. Kigali belongs to the men and women who rebuild."
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-sand dark:border-ivory/10">
              <button
                type="button"
                onClick={() => setReadingMaterial(null)}
                className="px-5 py-2.5 rounded-full border border-sand dark:border-ivory/20 text-xs font-semibold text-emerald-headings/70 dark:text-ivory/70 hover:bg-sand/30 cursor-pointer"
              >
                Close Preview
              </button>
              <button
                type="button"
                onClick={() => {
                  alert(`Downloading full document: "${readingMaterial.title}"`);
                }}
                className="px-6 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Full Manual</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Superadmin Add / Edit Material Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl bg-white dark:bg-obsidian-card rounded-3xl border border-sand dark:border-ivory/20 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-sand dark:border-ivory/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-soft dark:bg-obsidian-surface flex items-center justify-center text-emerald-accent dark:text-gold-warm border border-emerald-accent/30">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-emerald-headings dark:text-ivory">
                    {editingId ? "Edit HUMURA Hub Material" : "Post New Book or Material"}
                  </h3>
                  <p className="text-[11px] text-emerald-headings/60 dark:text-ivory/60">
                    Superadmin privileged action (Emmanuel & Bugingo)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full hover:bg-sand/60 dark:hover:bg-obsidian-surface text-emerald-headings/60 hover:text-emerald-headings dark:text-ivory/60 dark:hover:text-ivory cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs font-medium">
                {formError}
              </div>
            )}

            {formSuccess && (
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                {formSuccess}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-emerald-headings dark:text-ivory">
                  Book or Material Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Sobriety in the City: Kigali Relapse Prevention"
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Author / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="e.g. Manishimwe Emmanuel & Bugingo Innocent"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Category *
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
                  Summary & Practical Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the skills and transformation this material offers to young people..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-emerald-headings dark:text-ivory">
                  Key Skills Taught (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.keySkillsInput}
                  onChange={(e) => setFormData({ ...formData, keySkillsInput: e.target.value })}
                  placeholder="e.g. Urge Surfing, Pattern Cutting, HTML Basics"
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
                    placeholder="2.5 MB"
                    className="w-full px-3 py-2 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featuredCheck"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="rounded border-sand text-emerald-accent focus:ring-emerald-accent"
                />
                <label htmlFor="featuredCheck" className="text-xs text-emerald-headings dark:text-ivory cursor-pointer font-medium">
                  Feature this publication prominently on HUMURA Hub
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
                  disabled={formSubmitting}
                  className="px-6 py-2.5 rounded-full bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep cursor-pointer disabled:opacity-50"
                >
                  {formSubmitting
                    ? "Publishing..."
                    : editingId
                    ? "Save Changes"
                    : "Publish to Hub"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default HumuraHub;
