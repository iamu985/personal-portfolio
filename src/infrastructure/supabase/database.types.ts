/**
 * Generated Supabase database types.
 *
 * Responsibility:
 * - Provide compile-time typing for all Supabase tables (generated via Supabase MCP).
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.5';
  };
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      certifications: {
        Row: {
          certificate_file_path: string | null;
          created_at: string;
          credential_url: string | null;
          id: string;
          issued_date: string | null;
          issuer: string;
          name: string;
        };
        Insert: {
          certificate_file_path?: string | null;
          created_at?: string;
          credential_url?: string | null;
          id?: string;
          issued_date?: string | null;
          issuer: string;
          name: string;
        };
        Update: {
          certificate_file_path?: string | null;
          created_at?: string;
          credential_url?: string | null;
          id?: string;
          issued_date?: string | null;
          issuer?: string;
          name?: string;
        };
        Relationships: [];
      };
      contact_submissions: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          message: string;
          name: string;
        };
        Insert: {
          created_at?: string;
          email: string;
          id?: string;
          message: string;
          name: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          id?: string;
          message?: string;
          name?: string;
        };
        Relationships: [];
      };
      education: {
        Row: {
          created_at: string;
          degree: string;
          end_year: number | null;
          field_of_study: string | null;
          id: string;
          institution: string;
          start_year: number;
        };
        Insert: {
          created_at?: string;
          degree: string;
          end_year?: number | null;
          field_of_study?: string | null;
          id?: string;
          institution: string;
          start_year: number;
        };
        Update: {
          created_at?: string;
          degree?: string;
          end_year?: number | null;
          field_of_study?: string | null;
          id?: string;
          institution?: string;
          start_year?: number;
        };
        Relationships: [];
      };
      experience: {
        Row: {
          achievements: string[];
          company: string;
          created_at: string;
          end_date: string | null;
          id: string;
          position: string;
          sort_order: number;
          start_date: string;
        };
        Insert: {
          achievements?: string[];
          company: string;
          created_at?: string;
          end_date?: string | null;
          id?: string;
          position: string;
          sort_order?: number;
          start_date: string;
        };
        Update: {
          achievements?: string[];
          company?: string;
          created_at?: string;
          end_date?: string | null;
          id?: string;
          position?: string;
          sort_order?: number;
          start_date?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          availability_status: string;
          avatar_url: string | null;
          email: string;
          full_name: string;
          id: string;
          location: string;
          professional_title: string;
          status_label: string;
          tagline: string;
          updated_at: string;
        };
        Insert: {
          availability_status?: string;
          avatar_url?: string | null;
          email?: string;
          full_name: string;
          id?: string;
          location?: string;
          professional_title: string;
          status_label?: string;
          tagline: string;
          updated_at?: string;
        };
        Update: {
          availability_status?: string;
          avatar_url?: string | null;
          email?: string;
          full_name?: string;
          id?: string;
          location?: string;
          professional_title?: string;
          status_label?: string;
          tagline?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      resume_files: {
        Row: {
          id: string;
          is_current: boolean;
          label: string;
          storage_path: string;
          uploaded_at: string;
        };
        Insert: {
          id?: string;
          is_current?: boolean;
          label?: string;
          storage_path: string;
          uploaded_at?: string;
        };
        Update: {
          id?: string;
          is_current?: boolean;
          label?: string;
          storage_path?: string;
          uploaded_at?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          key: string;
          updated_at: string;
          value: Json;
        };
        Insert: {
          key: string;
          updated_at?: string;
          value: Json;
        };
        Update: {
          key?: string;
          updated_at?: string;
          value?: Json;
        };
        Relationships: [];
      };
      skills: {
        Row: {
          category: string;
          created_at: string;
          description: string;
          id: string;
          name: string;
          sort_order: number;
        };
        Insert: {
          category: string;
          created_at?: string;
          description?: string;
          id?: string;
          name: string;
          sort_order?: number;
        };
        Update: {
          category?: string;
          created_at?: string;
          description?: string;
          id?: string;
          name?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      social_links: {
        Row: {
          id: string;
          label: string;
          platform: string;
          sort_order: number;
          url: string;
        };
        Insert: {
          id?: string;
          label: string;
          platform: string;
          sort_order?: number;
          url: string;
        };
        Update: {
          id?: string;
          label?: string;
          platform?: string;
          sort_order?: number;
          url?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type Tables<TName extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][TName]['Row'];

export type TablesInsert<TName extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][TName]['Insert'];

export type TablesUpdate<TName extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][TName]['Update'];
