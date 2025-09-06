import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Google Analytics configuration - replace with your actual GA tracking ID
const GA_TRACKING_ID = import.meta.env.VITE_GA_TRACKING_ID || 'GA_TRACKING_ID';

declare global {
  interface Window {
    gtag: (command: string, ...args: any[]) => void;
  }
}

export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Track page views
    if (typeof window.gtag !== 'undefined') {
      window.gtag('config', GA_TRACKING_ID, {
        page_path: location.pathname + location.search,
      });
    }
  }, [location]);

  const trackEvent = (action: string, category: string, label?: string, value?: number) => {
    if (typeof window.gtag !== 'undefined') {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value,
      });
    }
  };

  const trackProjectView = (projectTitle: string) => {
    trackEvent('view_project', 'Projects', projectTitle);
  };

  const trackContactForm = (action: 'start' | 'submit' | 'success') => {
    trackEvent(action, 'Contact Form');
  };

  const trackDownload = (filename: string) => {
    trackEvent('download', 'Files', filename);
  };

  const trackExternalLink = (linkText: string, destination: string) => {
    trackEvent('click_external_link', 'External Links', linkText);
    // Optional: You can log the destination for internal tracking
    console.log(`External link clicked: ${linkText} -> ${destination}`);
  };

  return {
    trackEvent,
    trackProjectView,
    trackContactForm,
    trackDownload,
    trackExternalLink,
  };
};

// Analytics Setup Component
export const AnalyticsSetup: React.FC = () => {
  useEffect(() => {
    // Load Google Analytics script
    if (GA_TRACKING_ID && GA_TRACKING_ID !== 'GA_TRACKING_ID') {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
      document.head.appendChild(script);

      script.onload = () => {
        window.gtag = window.gtag || function() {
          (window.gtag as any).q = (window.gtag as any).q || [];
          (window.gtag as any).q.push(arguments);
        };
        window.gtag('js', new Date());
        window.gtag('config', GA_TRACKING_ID);
      };

      return () => {
        document.head.removeChild(script);
      };
    }
  }, []);

  return null; // This component doesn't render anything
};
