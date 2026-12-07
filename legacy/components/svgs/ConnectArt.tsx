import type { ImgHTMLAttributes } from "react";

export function ConnectArt(props: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  return (
    <img
      src="/svgs/connect-art.svg"
      alt=""
      aria-hidden="true"
      {...props}
    />
  );
}
