/** Supabase Database type definitions — matches the schema in supabase/schema.sql */

export type Database = {
  public: {
    Tables: {
      project_categories: {
        Row: {
          id: string;
          name: string;
          icon: string;
          description: string;
          color: string;
          sort_order: number;
        };
        Insert: {
          id: string;
          name: string;
          icon: string;
          description: string;
          color: string;
          sort_order?: number;
        };
        Update: {
          id?: string;
          name?: string;
          icon?: string;
          description?: string;
          color?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          id: string;
          title: string;
          description: string;
          short_description: string;
          category: string;
          images: string[];
          technologies: string[];
          live_url: string | null;
          github_url: string | null;
          orientation: "portrait" | "landscape" | "square";
          year: string;
          status: "completed" | "in-progress" | "concept";
          featured: boolean;
          created_at: string;
        };
        Insert: {
          id: string;
          title: string;
          description: string;
          short_description: string;
          category: string;
          images: string[];
          technologies: string[];
          live_url?: string | null;
          github_url?: string | null;
          orientation?: "portrait" | "landscape" | "square";
          year: string;
          status?: "completed" | "in-progress" | "concept";
          featured?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          short_description?: string;
          category?: string;
          images?: string[];
          technologies?: string[];
          live_url?: string | null;
          github_url?: string | null;
          orientation?: "portrait" | "landscape" | "square";
          year?: string;
          status?: "completed" | "in-progress" | "concept";
          featured?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      blog_posts: {
        Row: {
          id: string;
          title: string;
          excerpt: string;
          content: string;
          date: string;
          read_time: string;
          tags: string[];
          cover_image: string | null;
          author: string;
          created_at: string;
        };
        Insert: {
          id: string;
          title: string;
          excerpt: string;
          content: string;
          date: string;
          read_time: string;
          tags: string[];
          cover_image?: string | null;
          author?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          excerpt?: string;
          content?: string;
          date?: string;
          read_time?: string;
          tags?: string[];
          cover_image?: string | null;
          author?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      skills: {
        Row: {
          id: string;
          name: string;
          level: number;
          category: "design" | "software" | "technical" | "gamedev";
          sort_order: number;
        };
        Insert: {
          id: string;
          name: string;
          level: number;
          category: "design" | "software" | "technical" | "gamedev";
          sort_order?: number;
        };
        Update: {
          id?: string;
          name?: string;
          level?: number;
          category?: "design" | "software" | "technical" | "gamedev";
          sort_order?: number;
        };
        Relationships: [];
      };
      services: {
        Row: {
          id: string;
          title: string;
          description: string;
          icon: string;
          color: string;
          sort_order: number;
        };
        Insert: {
          id: string;
          title: string;
          description: string;
          icon: string;
          color: string;
          sort_order?: number;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          icon?: string;
          color?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      navigation_items: {
        Row: {
          id: string;
          label: string;
          icon: string;
          path: string;
          tooltip: string;
          sort_order: number;
        };
        Insert: {
          id: string;
          label: string;
          icon: string;
          path: string;
          tooltip: string;
          sort_order?: number;
        };
        Update: {
          id?: string;
          label?: string;
          icon?: string;
          path?: string;
          tooltip?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      contact_info: {
        Row: {
          key: string;
          value: string;
        };
        Insert: {
          key: string;
          value: string;
        };
        Update: {
          key?: string;
          value?: string;
        };
        Relationships: [];
      };
      contact_submissions: {
        Row: {
          id: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          subject?: string;
          message?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      experience: {
        Row: {
          id: number;
          title: string;
          company: string;
          location: string;
          duration: string;
          responsibilities: string[];
          type: string;
          is_current: boolean;
          sort_order: number;
        };
        Insert: {
          title: string;
          company: string;
          location: string;
          duration: string;
          responsibilities: string[];
          type?: string;
          is_current?: boolean;
          sort_order?: number;
        };
        Update: {
          id?: number;
          title?: string;
          company?: string;
          location?: string;
          duration?: string;
          responsibilities?: string[];
          type?: string;
          is_current?: boolean;
          sort_order?: number;
        };
        Relationships: [];
      };
      education: {
        Row: {
          id: number;
          degree: string;
          institution: string;
          duration: string;
          grade: string | null;
          status: string | null;
          sort_order: number;
        };
        Insert: {
          degree: string;
          institution: string;
          duration: string;
          grade?: string | null;
          status?: string | null;
          sort_order?: number;
        };
        Update: {
          id?: number;
          degree?: string;
          institution?: string;
          duration?: string;
          grade?: string | null;
          status?: string | null;
          sort_order?: number;
        };
        Relationships: [];
      };
      certifications: {
        Row: {
          id: number;
          name: string;
          issuer: string;
          year: string;
          description: string | null;
          sort_order: number;
        };
        Insert: {
          name: string;
          issuer: string;
          year: string;
          description?: string | null;
          sort_order?: number;
        };
        Update: {
          id?: number;
          name?: string;
          issuer?: string;
          year?: string;
          description?: string | null;
          sort_order?: number;
        };
        Relationships: [];
      };
      resume_config: {
        Row: {
          key: string;
          value: string;
        };
        Insert: {
          key: string;
          value: string;
        };
        Update: {
          key?: string;
          value?: string;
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
