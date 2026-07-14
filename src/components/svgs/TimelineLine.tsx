import type { ImgHTMLAttributes } from "react";

export function TimelineLine(props: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  return (
    <img
      src="/svgs/timeline-line.svg"
      alt=""
      aria-hidden="true"
      {...props}
    />
  );
}
