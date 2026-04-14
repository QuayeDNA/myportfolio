import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";
import {
  navigationItems as staticNav,
  services as staticServices,
  contactInfo as staticContactInfo,
} from "../../constants/data";
import type { NavItem } from "../../types";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface ContactInfo {
  phone: string;
  email: string;
  github: string;
  linkedin: string;
}

export function useSiteData() {
  const [navigationItems, setNavigationItems] =
    useState<NavItem[]>(staticNav);
  const [services, setServices] = useState<Service[]>(
    staticServices as Service[]
  );
  const [contactInfo, setContactInfo] = useState<ContactInfo>(
    staticContactInfo as ContactInfo
  );
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let cancelled = false;

    async function fetchData() {
      try {
        const [navRes, svcRes, ciRes] = await Promise.all([
          supabase!
            .from("navigation_items")
            .select("*")
            .order("sort_order"),
          supabase!.from("services").select("*").order("sort_order"),
          supabase!.from("contact_info").select("*"),
        ]);

        if (cancelled) return;

        if (navRes.error) throw navRes.error;
        if (svcRes.error) throw svcRes.error;
        if (ciRes.error) throw ciRes.error;

        setNavigationItems(
          navRes.data.map((r) => ({
            id: r.id,
            label: r.label,
            icon: r.icon,
            path: r.path,
            tooltip: r.tooltip,
          }))
        );

        setServices(
          svcRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            description: r.description,
            icon: r.icon,
            color: r.color,
          }))
        );

        const ciMap: Record<string, string> = {};
        for (const row of ciRes.data) {
          ciMap[row.key] = row.value;
        }
        setContactInfo({
          phone: ciMap.phone ?? staticContactInfo.phone,
          email: ciMap.email ?? staticContactInfo.email,
          github: ciMap.github ?? staticContactInfo.github,
          linkedin: ciMap.linkedin ?? staticContactInfo.linkedin,
        });
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load site data"
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  return { navigationItems, services, contactInfo, loading, error };
}
