/**
 * Central type definitions shared by the public site, the admin panel and the API.
 */

/* ---------------------------------------------------------------- Static content */

export type TabKey = 'saba' | 'upisi';

export interface Campus {
  city: string;
  badge: string;
  address: string;
  phone: string;
  landline: string;
  email: string;
  tracks: string;
}

/** Icons are referenced by key so static data stays serialisable (server -> client). */
export type TrackIconKey = 'laptop' | 'megaphone' | 'scale';
export type PillarIconKey = 'book' | 'users' | 'globe' | 'trophy';

export interface TrackProject {
  title: string;
  author: string;
  desc: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface CurriculumYear {
    year: string;
    subjects: string[];
}

export interface Track {
  id: string;
  shortName: string;
  title: string;
  tag: string;
  icon: TrackIconKey;
  summary: string;
  subjects: string[];
  skills: string[];
  futureEducation: string;
  faqs: Faq[];
}

export interface QuizOption {
  text: string;
  track: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface AiKnowledgeItem {
  keywords: string[];
  answer: string;
}

export interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
  showRedirect?: boolean;
}

export interface GallerySlide {
  image: string;
  badge: string;
  quote: string;
  sub: string;
}

export interface AccreditationDoc {
  id: string;
  qualification: string;
  sector: string;
  docNumber: string;
  date: string;
  docUrl: string;
}

export interface Pillar {
  icon: PillarIconKey;
  title: string;
  desc: string;
}

export interface ErasmusDestination {
  city: string;
  focus: string;
}

export interface EnrollmentForm {
  parentName: string;
  studentName: string;
  phone: string;
  email: string;
  currentGrade: string;
  track: string;
  city: string;
  contactMethod: string;
  preferredTime: string;
}

/* ---------------------------------------------------------------- Dynamic content (Supabase) */

export type NewsKind = 'news' | 'activity';
export type ErasmusStatus = 'completed' | 'visited';

/** Row shape of `public.news`. */
export interface NewsRow {
  id: string;
  slug: string;
  kind: NewsKind;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image_path: string | null;
  published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

/** Row shape of `public.erasmus_projects`. */
export interface ErasmusRow {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  description: string;
  status: ErasmusStatus;
  country: string;
  city: string | null;
  partner_organization: string | null;
  project_code: string | null;
  start_date: string | null;
  end_date: string | null;
  participants_count: number | null;
  website_url: string | null;
  cover_image_path: string | null;
  gallery_paths: string[];
  published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

/** A stored image: relative storage path + ready-to-render public URL. */
export interface MediaImage {
  path: string;
  url: string;
}

export interface NewsItem extends Omit<NewsRow, 'cover_image_path'> {
  cover: MediaImage | null;
}

export interface ErasmusItem extends Omit<ErasmusRow, 'cover_image_path' | 'gallery_paths'> {
  cover: MediaImage | null;
  gallery: MediaImage[];
}

/* ---------------------------------------------------------------- API */

export interface ApiErrorBody {
  error: string;
  /** Per-field validation messages, when applicable. */
  fields?: Record<string, string>;
}

export type AdminResource = 'news' | 'erasmus';
