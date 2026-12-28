import type { ImgHTMLAttributes } from "react";

export function FoundationArt(props: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  return (
    <img
      src="/svgs/foundation-art.svg"
      alt=""
      aria-hidden="true"
      {...props}
    />
  );
}
