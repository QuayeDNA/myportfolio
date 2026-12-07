import type { ImgHTMLAttributes } from "react";

export function WaveArt(props: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  return (
    <img
      src="/svgs/wave-art.svg"
      alt=""
      aria-hidden="true"
      {...props}
    />
  );
}
