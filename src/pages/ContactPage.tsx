import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { Heading, Text, Input, Textarea, Button, Divider } from "../components/ui";
import { Mail, MapPin } from "lucide-react";

export function ContactPage() {
  usePageMeta("Contact");

  return (
    <PageReveal title="CONTACT">
      <div className="max-w-2xl mx-auto px-4 py-16">
        <header className="mb-12">
          <Heading level={1}>Get in touch</Heading>
          <Text muted className="mt-2">
            Have a project, question, or just want to say hi? Drop a message below.
          </Text>
        </header>

        <form
          className="space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input
              label="Name"
              placeholder="Your name"
              required
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <Input
            label="Subject"
            placeholder="What's this about?"
          />
          <Textarea
            label="Message"
            placeholder="Tell me about your project..."
            rows={6}
            required
          />
          <div className="flex items-center justify-between flex-wrap gap-4">
            <Button type="submit" variant="solid" size="lg">
              Send message
            </Button>
            <div className="flex items-center gap-4 text-text-muted">
              <span className="flex items-center gap-1.5 text-sm">
                <Mail size={14} />
                dave@example.com
              </span>
              <span className="flex items-center gap-1.5 text-sm">
                <MapPin size={14} />
                Ghana
              </span>
            </div>
          </div>
        </form>

        <Divider weight="sm" className="my-16" />

        <footer className="text-center">
          <Text size="sm" muted>
            Or find me on social media — links coming soon.
          </Text>
        </footer>
      </div>
    </PageReveal>
  );
}
