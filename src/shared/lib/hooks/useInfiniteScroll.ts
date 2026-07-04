import { useEffect } from "react";

export const useInfiniteScroll = (
  ref: React.RefObject<HTMLElement | null>,
  callback: () => void,
  enabled = false
) => {
  useEffect(() => {
    if (!enabled) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        callback();
      }
    });

    observer.observe(el);

    return () => observer.disconnect();
  }, [ref, callback, enabled]);
};
