import React, { createContext, useContext } from "react";
import { useProjects } from "../../hooks/old/useProjects";
import { useBlogPosts, type BlogPost } from "../../hooks/old/useBlogPosts";
import { useSkills } from "../../hooks/old/useSkills";
import { useSiteData } from "../../hooks/old/useSiteData";
import { useResume } from "../../hooks/old/useResume";
import type { Project, ProjectCategory } from "../../types/project";
import type { NavItem } from "../../types";
import type { ResumeData } from "../../constants/resumeData";

interface SiteDataContextValue {
  // Projects
  projects: Project[];
  projectCategories: ProjectCategory[];

  // Blog
  blogPosts: BlogPost[];

  // Skills (grouped by category)
  skills: Record<string, { id: string; name: string; level: number }[]>;

  // Navigation & services & contact
  navigationItems: NavItem[];
  services: { id: string; title: string; description: string; icon: string; color: string }[];
  contactInfo: { phone: string; email: string; github: string; linkedin: string };

  // Resume
  resumeData: ResumeData;

  // Global loading (true while any fetch is still in flight)
  loading: boolean;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const {
    projects,
    categories: projectCategories,
    loading: projLoading,
  } = useProjects();
  const { blogPosts, loading: blogLoading } = useBlogPosts();
  const { skills, loading: skillsLoading } = useSkills();
  const {
    navigationItems,
    services,
    contactInfo,
    loading: siteLoading,
  } = useSiteData();
  const { resumeData, loading: resumeLoading } = useResume();

  const loading =
    projLoading || blogLoading || skillsLoading || siteLoading || resumeLoading;

  return (
    <SiteDataContext.Provider
      value={{
        projects,
        projectCategories,
        blogPosts,
        skills,
        navigationItems,
        services,
        contactInfo,
        resumeData,
        loading,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteDataContext() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error("useSiteDataContext must be used within SiteDataProvider");
  }
  return ctx;
}
