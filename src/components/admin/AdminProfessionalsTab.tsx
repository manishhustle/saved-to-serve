import React, { useState, useEffect } from "react";
import {
  UserCheck,
  Plus,
  Trash2,
  Edit3,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  X,
  Stethoscope,
  Building2,
  Globe
} from "lucide-react";
import { ProfessionalHelpItem, ProfessionalSpecialty } from "../../types";
import { adminContentService } from "../../services/adminContentService";

interface Props {
  onNotify: (msg: string) => void;
}

export const AdminProfessionalsTab: React.FC<Props> = ({ onNotify }) => {
  const [professionals, setProfessionals] = useState<ProfessionalHelpItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>("");

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    specialty: "Psychologist" as ProfessionalSpecialty,
    organization: "",
    location: "Kigali, Rwanda",
    phone: "",
    email: "",
    bio: "",
    imageUrl: "",
    availability: "Monday - Friday (By Appointment)",
    languagesInput: "Kinyarwanda, English",
    isVerified: true,
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const items = await adminContentService.getProfessionals();
      setProfessionals(items);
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
      name: "",
      title: "Licensed Clinical Psychologist",
      specialty: "Psychologist",
      organization: "Kigali Mental Health Clinic",
      location: "Gasabo District, Kigali",
      phone: "+250 788 ",
      email: "",
      bio: "Specializing in adolescent addiction recovery, trauma counseling, and family reunification in Kigali.",
      imageUrl: "",
      availability: "Monday - Friday (By Appointment)",
      languagesInput: "Kinyarwanda, English",
      isVerified: true,
    });
    setFormError("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: ProfessionalHelpItem) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      title: item.title,
      specialty: item.specialty,
      organization: item.organization,
      location: item.location,
      phone: item.phone,
      email: item.email || "",
      bio: item.bio,
      imageUrl: item.imageUrl || "",
      availability: item.availability,
      languagesInput: item.languages ? item.languages.join(", ") : "Kinyarwanda, English",
      isVerified: item.isVerified,
    });
    setFormError("");
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to permanently remove "${name}" from the professionals directory?`)) {
      return;
    }
    const res = await adminContentService.deleteProfessional(id);
    if (res.success) {
      setProfessionals((prev) => prev.filter((p) => p.id !== id));
      onNotify(`"${name}" has been removed from the directory.`);
    } else {
      alert(res.error || "Failed to remove professional");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!formData.name.trim() || !formData.title.trim() || !formData.phone.trim() || !formData.bio.trim()) {
      setFormError("Name, Title, Phone, and Bio are required.");
      return;
    }

    setSubmitting(true);
    const languages = formData.languagesInput
      .split(",")
      .map((l) => l.trim())
      .filter(Boolean);

    try {
      if (editingId) {
        const res = await adminContentService.updateProfessional(editingId, {
          name: formData.name,
          title: formData.title,
          specialty: formData.specialty,
          organization: formData.organization,
          location: formData.location,
          phone: formData.phone,
          email: formData.email || undefined,
          bio: formData.bio,
          imageUrl: formData.imageUrl || undefined,
          availability: formData.availability,
          languages,
          isVerified: formData.isVerified,
        });

        if (res.success && res.professional) {
          setProfessionals((prev) =>
            prev.map((p) => (p.id === editingId ? res.professional! : p))
          );
          onNotify(`Professional "${formData.name}" updated successfully.`);
          setIsModalOpen(false);
        } else {
          setFormError(res.error || "Update failed");
        }
      } else {
        const res = await adminContentService.createProfessional({
          name: formData.name,
          title: formData.title,
          specialty: formData.specialty,
          organization: formData.organization,
          location: formData.location,
          phone: formData.phone,
          email: formData.email || undefined,
          bio: formData.bio,
          imageUrl: formData.imageUrl || undefined,
          availability: formData.availability,
          languages,
          isVerified: formData.isVerified,
        });

        if (res.success && res.professional) {
          setProfessionals((prev) => [res.professional!, ...prev]);
          onNotify(`Registered "${formData.name}" to professional help directory.`);
          setIsModalOpen(false);
        } else {
          setFormError(res.error || "Creation failed");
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
      {/* Top Banner & Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white/90 dark:bg-obsidian-card/90 backdrop-blur-sm border border-sand dark:border-ivory/15 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-soft dark:bg-obsidian-surface text-emerald-accent dark:text-gold-warm">
              <Stethoscope className="w-5 h-5" />
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-emerald-headings dark:text-ivory">
              Professional Help & Clinical Directory
            </h2>
          </div>
          <p className="text-xs text-emerald-headings/70 dark:text-ivory/70 max-w-xl">
            Superadmin directory management: Add and remove licensed psychologists, Caraes Ndera psychiatrists, clinical counselors, and acute detox leads.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="px-5 py-3 rounded-2xl bg-emerald-headings text-cream dark:bg-ivory dark:text-obsidian text-xs font-bold uppercase tracking-wider hover:bg-emerald-deep dark:hover:bg-sand transition-all shadow-md flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Professional</span>
        </button>
      </div>

      {/* Directory Content List */}
      {loading ? (
        <div className="py-16 text-center space-y-3">
          <div className="w-8 h-8 mx-auto border-3 border-emerald-headings/20 dark:border-ivory/20 border-t-emerald-headings dark:border-t-ivory rounded-full animate-spin" />
          <p className="text-xs text-emerald-headings/60 dark:text-ivory/60">Loading clinical directory...</p>
        </div>
      ) : professionals.length === 0 ? (
        <div className="py-16 text-center space-y-3 rounded-3xl bg-white/60 dark:bg-obsidian-card border border-sand dark:border-ivory/15 p-8">
          <UserCheck className="w-10 h-10 mx-auto text-emerald-headings/30 dark:text-ivory/30" />
          <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
            No professional help profiles registered yet
          </h3>
          <p className="text-xs text-emerald-headings/60 dark:text-ivory/60">
            Click the button above to add licensed psychologists or Caraes Ndera therapists.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {professionals.map((prof) => (
            <div
              key={prof.id}
              className="rounded-3xl bg-white/90 dark:bg-obsidian-card/90 backdrop-blur-sm border border-sand dark:border-ivory/15 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Header with name and badge */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-lg font-bold text-emerald-headings dark:text-ivory">
                        {prof.name}
                      </h3>
                      {prof.isVerified && (
                        <ShieldCheck className="w-4 h-4 text-emerald-accent dark:text-gold-warm" title="Verified Specialist" />
                      )}
                    </div>
                    <p className="text-xs text-emerald-accent dark:text-gold-warm font-medium mt-0.5">
                      {prof.title}
                    </p>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-soft text-emerald-headings dark:bg-obsidian-surface dark:text-ivory border border-emerald-accent/20 shrink-0">
                    {prof.specialty}
                  </span>
                </div>

                {/* Organization & Location */}
                <div className="space-y-1 text-xs text-emerald-headings/70 dark:text-ivory/70">
                  <p className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 shrink-0 text-emerald-headings/50 dark:text-ivory/50" />
                    <span>{prof.organization}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-emerald-headings/50 dark:text-ivory/50" />
                    <span>{prof.location}</span>
                  </p>
                </div>

                {/* Bio */}
                <p className="text-xs text-emerald-headings/80 dark:text-ivory/80 leading-relaxed bg-sand/20 dark:bg-obsidian-surface/60 p-3 rounded-2xl border border-sand/40 dark:border-ivory/10">
                  {prof.bio}
                </p>

                {/* Contact & Availability */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                  <a
                    href={`tel:${prof.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-1.5 text-emerald-headings dark:text-ivory font-mono font-bold hover:text-emerald-accent transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-accent" />
                    <span>{prof.phone}</span>
                  </a>

                  {prof.email && (
                    <a
                      href={`mailto:${prof.email}`}
                      className="flex items-center gap-1.5 text-emerald-headings/80 dark:text-ivory/80 truncate hover:text-emerald-headings"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{prof.email}</span>
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2 text-[11px] text-emerald-headings/60 dark:text-ivory/60 pt-1">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{prof.availability}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-sand/50 dark:border-ivory/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-headings/50 dark:text-ivory/50">
                  <Globe className="w-3 h-3" />
                  <span>{prof.languages?.join(", ") || "Kinyarwanda"}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(prof)}
                    className="px-3 py-1.5 rounded-xl text-xs text-emerald-headings/70 hover:text-emerald-headings dark:text-ivory/70 dark:hover:text-ivory hover:bg-sand/40 dark:hover:bg-obsidian-surface transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(prof.id, prof.name)}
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

      {/* Add / Edit Professional Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl bg-white dark:bg-obsidian-card rounded-3xl border border-sand dark:border-ivory/20 p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-sand dark:border-ivory/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-soft dark:bg-obsidian-surface flex items-center justify-center text-emerald-accent dark:text-gold-warm border border-emerald-accent/30">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-emerald-headings dark:text-ivory">
                    {editingId ? "Edit Professional Profile" : "Register Professional Help"}
                  </h3>
                  <p className="text-[11px] text-emerald-headings/60 dark:text-ivory/60">
                    Superadmin direct control (Founder Bugingo Innocent)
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Full Name & Qualifications *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Dr. Charles Mudenge or Clarisse Uwase, MSc"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Specialty Category *
                  </label>
                  <select
                    value={formData.specialty}
                    onChange={(e) => setFormData({ ...formData, specialty: e.target.value as ProfessionalSpecialty })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none cursor-pointer"
                  >
                    <option value="Psychologist">Psychologist</option>
                    <option value="Psychiatrist">Psychiatrist</option>
                    <option value="Addiction Counselor">Addiction Counselor</option>
                    <option value="Clinical Social Worker">Clinical Social Worker</option>
                    <option value="Detox Physician">Detox Physician</option>
                    <option value="Trauma Specialist">Trauma Specialist</option>
                    <option value="Peer Recovery Coach">Peer Recovery Coach</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-emerald-headings dark:text-ivory">
                  Official Role / Professional Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Consultant Clinical Psychiatrist & Addiction Medicine Lead"
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Hospital / Organization
                  </label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="e.g. Caraes Ndera, CHUK, or Private Practice"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Location / District *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Ndera, Gasabo District, Kigali"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Direct Phone / Hotline *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+250 788 123 456"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="specialist@domain.rw"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-emerald-headings dark:text-ivory">
                  Clinical Bio & Expertise *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Detail years of experience, specific modalities (CBT, medical detox, adolescent trauma)..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Availability / Clinic Hours
                  </label>
                  <input
                    type="text"
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                    placeholder="e.g. Tuesdays & Thursdays (10am - 4pm)"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-emerald-headings dark:text-ivory">
                    Languages (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formData.languagesInput}
                    onChange={(e) => setFormData({ ...formData, languagesInput: e.target.value })}
                    placeholder="Kinyarwanda, English, French"
                    className="w-full px-4 py-2.5 rounded-2xl bg-cream dark:bg-obsidian-surface border border-sand dark:border-ivory/20 text-emerald-headings dark:text-ivory focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="verifiedCheck"
                  checked={formData.isVerified}
                  onChange={(e) => setFormData({ ...formData, isVerified: e.target.checked })}
                  className="rounded border-sand text-emerald-accent focus:ring-emerald-accent"
                />
                <label htmlFor="verifiedCheck" className="text-xs text-emerald-headings dark:text-ivory cursor-pointer font-medium">
                  Mark as Officially Verified Rwanda Specialist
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
                  {submitting ? "Saving..." : editingId ? "Update Professional" : "Register Professional"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProfessionalsTab;
