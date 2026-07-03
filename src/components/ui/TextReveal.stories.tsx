import { TextReveal } from "./TextReveal";

export default { title: "TextReveal" };

export const Default = () => (
  <TextReveal text="Hello World" className="text-4xl font-display font-black text-text" />
);

export const Slow = () => (
  <TextReveal text="Slow Reveal" staggerDelay={0.1} className="text-4xl font-display font-black text-text" />
);
