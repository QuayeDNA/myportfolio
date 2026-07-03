import { useEffect } from "react";

const BASE_TITLE = "David Quaye - Full-Stack Developer & Designer";

export function usePageMeta(title?: string) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | ${BASE_TITLE}`;
    } else {
      document.title = BASE_TITLE;
    }
  }, [title]);
}
