import { footerData } from "../../data/portfolioData";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink bg-paper text-ink">
      <div className="page grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-6 py-5 md:px-8">
        <p className="font-mono text-xs tracking-[0.1em] text-ink-faint">
          {footerData.copyPrefix}{year}{footerData.copySuffix}
        </p>

        <p className="justify-self-center font-display text-xl font-black leading-none text-ink">
          {footerData.mark}
        </p>

        <p className="justify-self-end font-mono text-xs tracking-[0.1em] text-ink-faint">
          {footerData.location}
        </p>
      </div>
    </footer>
  );
}
