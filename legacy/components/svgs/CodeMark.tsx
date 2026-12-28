import type { ImgHTMLAttributes } from "react";

export function CodeMark(props: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  return (
    <img
      src="/svgs/code-mark.svg"
      alt=""
      aria-hidden="true"
      {...props}
    />
  );
}
