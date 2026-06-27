import { Link } from "./Link";

export default { title: "Link" };

export const Inline = () => (
  <p className="font-sans text-text">
    This is an <Link href="#">inline link</Link> within text.
  </p>
);

export const Underline = () => (
  <Link variant="underline" href="#">
    Underline link
  </Link>
);

export const Button = () => (
  <Link variant="button" href="#">
    Button link
  </Link>
);

export const AllVariants = () => (
  <div className="flex flex-col gap-4 items-start">
    <p className="font-sans text-text">
      An <Link href="#">inline link</Link> sits in text.
    </p>
    <Link variant="underline" href="#">Underline style</Link>
    <Link variant="button" href="#">Button style</Link>
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Link</h2>
      <p className="font-sans text-sm text-text-muted">Anchor element with three distinct styles.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">variant</span>: "inline" | "underline" | "button" (default: "inline")</p>
        <p><span className="text-accent">All standard anchor attributes</span> (href, target, rel, etc.)</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Link variant="underline" href="/about">
  About me
</Link>`}</pre>
    </div>
  </div>
);
