import { useState } from "react";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function useContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Returns true if Supabase handled the submission */
  const submitToSupabase = async (data: ContactFormData): Promise<boolean> => {
    if (!isSupabaseConfigured || !supabase) return false;

    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const { error: err } = await supabase
        .from("contact_submissions")
        .insert({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
        });

      if (err) throw err;

      setSuccess(true);
      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit contact form"
      );
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setSuccess(false);
    setError(null);
  };

  return {
    submitToSupabase,
    submitting,
    success,
    error,
    reset,
    /** Whether Supabase is available for form submissions */
    isEnabled: isSupabaseConfigured,
  };
}
