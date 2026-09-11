import { ProfessionalHelpItem, HumuraHubMaterial, PageAnnouncement } from "../types";

export const adminContentService = {
  // ==========================================
  // Professional Help (Psychologists & Doctors)
  // ==========================================
  async getProfessionals(): Promise<ProfessionalHelpItem[]> {
    try {
      const res = await fetch("/api/professionals");
      if (!res.ok) throw new Error("Failed to load professionals");
      const data = await res.json();
      return data.professionals || [];
    } catch (err) {
      console.error("Error in getProfessionals:", err);
      // Fallback local initial data
      const local = localStorage.getItem("sts_local_professionals");
      if (local) {
        try { return JSON.parse(local); } catch (e) {}
      }
      return [];
    }
  },

  async createProfessional(item: Omit<ProfessionalHelpItem, "id" | "createdAt" | "updatedAt">): Promise<{ success: boolean; professional?: ProfessionalHelpItem; error?: string }> {
    try {
      const res = await fetch("/api/professionals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true, professional: data.professional };
      }
      return { success: false, error: data.error || "Failed to create professional" };
    } catch (err: any) {
      // Local fallback
      const fallbackItem: ProfessionalHelpItem = {
        ...item,
        id: `prof-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      const local = localStorage.getItem("sts_local_professionals");
      const list = local ? JSON.parse(local) : [];
      list.unshift(fallbackItem);
      localStorage.setItem("sts_local_professionals", JSON.stringify(list));
      return { success: true, professional: fallbackItem };
    }
  },

  async updateProfessional(id: string, updates: Partial<ProfessionalHelpItem>): Promise<{ success: boolean; professional?: ProfessionalHelpItem; error?: string }> {
    try {
      const res = await fetch(`/api/professionals/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true, professional: data.professional };
      }
      return { success: false, error: data.error || "Failed to update professional" };
    } catch (err: any) {
      return { success: false, error: err.message || "Network error" };
    }
  },

  async deleteProfessional(id: string): Promise<{ success: boolean; error?: string }> {
    try {
      const res = await fetch(`/api/professionals/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true };
      }
      return { success: false, error: data.error || "Failed to delete professional" };
    } catch (err: any) {
      const local = localStorage.getItem("sts_local_professionals");
      if (local) {
        const list = JSON.parse(local).filter((p: any) => p.id !== id);
        localStorage.setItem("sts_local_professionals", JSON.stringify(list));
      }
      return { success: true };
    }
  },

  // ==========================================
  // HUMURA Hub (Learning Materials & Books)
  // ==========================================
  async getHumuraHubMaterials(): Promise<HumuraHubMaterial[]> {
    try {
      const res = await fetch("/api/humura-hub/materials");
      if (!res.ok) throw new Error("Failed to load materials");
      const data = await res.json();
      return data.materials || [];
    } catch (err) {
      console.error("Error in getHumuraHubMaterials:", err);
      const local = localStorage.getItem("sts_local_humura_hub");
      if (local) {
        try { return JSON.parse(local); } catch (e) {}
      }
      return [];
    }
  },

  async createHumuraHubMaterial(item: Omit<HumuraHubMaterial, "id" | "createdAt" | "updatedAt">): Promise<{ success: boolean; material?: HumuraHubMaterial; error?: string }> {
    try {
      const res = await fetch("/api/humura-hub/materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true, material: data.material };
      }
      return { success: false, error: data.error || "Failed to publish material" };
    } catch (err: any) {
      const fallbackMaterial: HumuraHubMaterial = {
        ...item,
        id: `hub-mat-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      const local = localStorage.getItem("sts_local_humura_hub");
      const list = local ? JSON.parse(local) : [];
      list.unshift(fallbackMaterial);
      localStorage.setItem("sts_local_humura_hub", JSON.stringify(list));
      return { success: true, material: fallbackMaterial };
    }
  },

  async updateHumuraHubMaterial(id: string, updates: Partial<HumuraHubMaterial>): Promise<{ success: boolean; material?: HumuraHubMaterial; error?: string }> {
    try {
      const res = await fetch(`/api/humura-hub/materials/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true, material: data.material };
      }
      return { success: false, error: data.error || "Failed to update material" };
    } catch (err: any) {
      return { success: false, error: err.message || "Network error" };
    }
  },

  async deleteHumuraHubMaterial(id: string): Promise<{ success: boolean; error?: string }> {
    try {
      const res = await fetch(`/api/humura-hub/materials/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true };
      }
      return { success: false, error: data.error || "Failed to delete material" };
    } catch (err: any) {
      const local = localStorage.getItem("sts_local_humura_hub");
      if (local) {
        const list = JSON.parse(local).filter((m: any) => m.id !== id);
        localStorage.setItem("sts_local_humura_hub", JSON.stringify(list));
      }
      return { success: true };
    }
  },

  // ==========================================
  // General Uploads & Assets
  // ==========================================
  async uploadAsset(payload: { fileName: string; fileType: string; dataUrl: string; title?: string }): Promise<{ success: boolean; url?: string; error?: string }> {
    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true, url: data.url };
      }
      return { success: false, error: data.error || "Upload failed" };
    } catch (err: any) {
      // Return the dataUrl directly if offline
      return { success: true, url: payload.dataUrl };
    }
  },

  // ==========================================
  // Page Announcements & Anywhere Content
  // ==========================================
  async getAnnouncements(): Promise<PageAnnouncement[]> {
    try {
      const res = await fetch("/api/announcements");
      if (!res.ok) throw new Error("Failed to fetch announcements");
      const data = await res.json();
      return data.announcements || [];
    } catch (err) {
      console.error("Error in getAnnouncements:", err);
      const local = localStorage.getItem("sts_local_announcements");
      if (local) {
        try { return JSON.parse(local); } catch (e) {}
      }
      return [];
    }
  },

  async createAnnouncement(
    payload: Omit<PageAnnouncement, "id" | "createdAt">
  ): Promise<{ success: boolean; announcement?: PageAnnouncement; error?: string }> {
    try {
      const res = await fetch("/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true, announcement: data.announcement };
      }
      return { success: false, error: data.error || "Failed to create content" };
    } catch (err: any) {
      const fallback: PageAnnouncement = {
        ...payload,
        id: `notice-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      const local = localStorage.getItem("sts_local_announcements");
      const list = local ? JSON.parse(local) : [];
      list.unshift(fallback);
      localStorage.setItem("sts_local_announcements", JSON.stringify(list));
      return { success: true, announcement: fallback };
    }
  },

  async updateAnnouncement(
    id: string,
    updates: Partial<PageAnnouncement>
  ): Promise<{ success: boolean; announcement?: PageAnnouncement; error?: string }> {
    try {
      const res = await fetch(`/api/announcements/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true, announcement: data.announcement };
      }
      return { success: false, error: data.error || "Failed to update content" };
    } catch (err: any) {
      return { success: false, error: err.message || "Network error" };
    }
  },

  async deleteAnnouncement(id: string): Promise<{ success: boolean; error?: string }> {
    try {
      const res = await fetch(`/api/announcements/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { success: true };
      }
      return { success: false, error: data.error || "Failed to delete announcement" };
    } catch (err: any) {
      const local = localStorage.getItem("sts_local_announcements");
      if (local) {
        const list = JSON.parse(local).filter((a: any) => a.id !== id);
        localStorage.setItem("sts_local_announcements", JSON.stringify(list));
      }
      return { success: true };
    }
  },
};
