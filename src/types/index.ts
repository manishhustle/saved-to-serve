export type Language = "en" | "rw" | "fr";

export type ThemeMode = "light" | "dark";

export interface ValueItem {
  title: string;
  desc: string;
}

export interface FounderStory {
  name: string;
  role: string;
  yearsInAddiction: string;
  quote: string;
  storyParagraphs: string[];
  currentFocus: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  keyActivities: string[];
  impactMetric: string;
  targetAudience: string;
  iconName: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "humura";
  text: string;
  timestamp: string;
  isCrisis?: boolean;
  actions?: {
    label: string;
    href?: string;
    onClick?: () => void;
  }[];
}

export type TestimonyCategory =
  | "Street Outreach"
  | "Door-to-Door Outreach"
  | "Addiction Recovery"
  | "Family Reconciliation"
  | "Youth Mentorship"
  | "Medical Detox & Faith"
  | "Life Rebuilding";

export interface TestimonyItem {
  id: string;
  name: string;
  title: string;
  category: TestimonyCategory;
  recoveryDuration: string;
  location: string;
  quote: string;
  fullStory: string;
  scriptureOrAnchor?: string;
  imageUrl?: string;
  // Optional verification document or media uploaded by user or admin
  verificationFileUrl?: string;
  verificationFileName?: string;
  verificationFileType?: string;
  verificationFileSize?: string;
  // Audio & video testimony files
  audioUrl?: string;
  audioFileName?: string;
  videoUrl?: string;
  videoFileName?: string;
  videoFileSize?: string;
  attachmentUrl?: string;
  attachmentName?: string;
  attachmentType?: string;
  attachmentSize?: string;
  status: "published" | "draft" | "pending";
  isFeatured?: boolean;
  authorEmail?: string;
  authorPhone?: string;
  isAnonymous?: boolean;
  createdAt: string;
  updatedAt?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export type ProfessionalSpecialty =
  | "Psychologist"
  | "Psychiatrist"
  | "Addiction Counselor"
  | "Clinical Social Worker"
  | "Detox Physician"
  | "Trauma Specialist"
  | "Peer Recovery Coach";

export interface ProfessionalHelpItem {
  id: string;
  name: string;
  title: string;
  specialty: ProfessionalSpecialty;
  organization: string;
  location: string;
  phone: string;
  email?: string;
  bio: string;
  imageUrl?: string;
  availability: string;
  languages: string[];
  isVerified: boolean;
  createdAt: string;
  updatedAt?: string;
}

export type MaterialCategory =
  | "Books & Handbooks"
  | "Vocational Skills"
  | "Relapse Prevention"
  | "Mental Wellness"
  | "Digital Skills"
  | "Spiritual Growth";

export interface HumuraHubMaterial {
  id: string;
  title: string;
  author: string;
  category: MaterialCategory;
  description: string;
  fileType: "PDF Book" | "Workbook" | "Skill Guide" | "Audio Course" | "Handbook";
  fileSize: string;
  coverImageUrl?: string;
  downloadUrl?: string;
  readUrl?: string;
  keySkills: string[];
  difficulty: "Beginner" | "Intermediate" | "All Levels";
  language: "English" | "Kinyarwanda" | "French" | "Bilingual";
  featured?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface PageAnnouncement {
  id: string;
  title: string;
  message: string;
  type: "info" | "urgent" | "event" | "outreach" | "quote" | "update";
  targetPage?: string;
  active: boolean;
  linkText?: string;
  linkUrl?: string;
  imageUrl?: string;
  author?: string;
  badge?: string;
  createdAt: string;
  updatedAt?: string;
}
