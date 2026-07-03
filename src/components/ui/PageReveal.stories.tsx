import { PageReveal } from "./PageReveal";

export default { title: "PageReveal" };

export const Default = () => (
  <PageReveal title="TEST">
    <div className="p-8">
      <p className="font-mono text-text-muted">Content revealed after the animation.</p>
    </div>
  </PageReveal>
);
