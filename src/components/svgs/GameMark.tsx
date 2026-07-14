import type { ImgHTMLAttributes } from "react";

export function GameMark(props: Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  return (
    <img
      src="/svgs/game-mark.svg"
      alt=""
      aria-hidden="true"
      {...props}
    />
  );
}
