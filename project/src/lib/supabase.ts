import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image_url?: string;
  github_url?: string;
  live_url?: string;
  features: string[];
  category: string;
  display_order: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  start_date?: string;
  end_date?: string;
  description?: string;
  responsibilities: string[];
  location?: string;
  display_order: number;
  created_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date?: string;
  organization?: string;
  icon: string;
  display_order: number;
  created_at: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issue_date?: string;
  credential_url?: string;
  icon: string;
  display_order: number;
  created_at: string;
}

export interface Publication {
  id: string;
  title: string;
  authors?: string;
  conference?: string;
  year?: number;
  description?: string;
  pdf_url?: string;
  doi?: string;
  display_order: number;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}
