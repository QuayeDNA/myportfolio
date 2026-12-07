import { useState } from "react";
import { WorkPreviewFrame } from "./WorkPreviewFrame";
import type { ClientSite } from "../types";

interface ClientSitesCarouselProps {
  sites: ClientSite[];
}

export function ClientSitesCarousel({ sites }: ClientSitesCarouselProps) {
  const [index, setIndex] = useState(0);
  const count = sites.length;
  const site = sites[Math.min(index, count - 1)];

  const goTo = (next: number) => setIndex(((next % count) + count) % count);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    }
  };

  return (
    <div className="client-carousel" role="region" aria-roledescription="carousel" onKeyDown={handleKeyDown}>
      <div className="client-carousel-nav" role="group" aria-label="Client websites">
        <button type="button" onClick={() => goTo(index - 1)} disabled={count <= 1} aria-label="Previous site">
          ←
        </button>
        <span className="client-carousel-index" aria-live="polite">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => goTo(index + 1)} disabled={count <= 1} aria-label="Next site">
          →
        </button>
      </div>

      <WorkPreviewFrame key={site.title} title={site.title} previewImage={site.previewImage} liveUrl={site.liveUrl} />

      <div className="client-carousel-meta">
        {site.tagline && <p className="client-carousel-caption">{site.tagline}</p>}
        {site.links && site.links.length > 0 && (
          <div className="client-carousel-links">
            {site.links.map((link) => (
              <a key={link.url} className="btn" href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
