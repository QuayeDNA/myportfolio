import type { ImgHTMLAttributes } from "react";

export function IdentityMark(props: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  return (
    <img
      src="/svgs/identity-mark.svg"
      alt=""
      aria-hidden="true"
      {...props}
    />
  );
}
