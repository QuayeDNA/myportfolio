import type { ImgHTMLAttributes } from "react";

export function DesignMark(props: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  return (
    <img
      src="/svgs/design-mark.svg"
      alt=""
      aria-hidden="true"
      {...props}
    />
  );
}
