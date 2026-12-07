import type { ImgHTMLAttributes } from "react";

export function ToolkitArt(props: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  return (
    <img
      src="/svgs/toolkit-art.svg"
      alt=""
      aria-hidden="true"
      {...props}
    />
  );
}
