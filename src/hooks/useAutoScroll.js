// src/hooks/useAutoScroll.js
import { useEffect, useRef } from "react";

/**
 * useAutoScroll — auto-scroll a container to bottom when `trigger` changes,
 * unless the user has manually scrolled up.
 *
 * @param {*} trigger      Any value whose change should trigger a scroll
 * @param {boolean} force  If true, always scroll (ignores user position)
 */
const useAutoScroll = (trigger, force = false) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const userScrolledUp = distanceFromBottom > 150;

    // Only auto-scroll if user is near the bottom (or force)
    if (!userScrolledUp || force) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [trigger, force]);

  return ref;
};

export default useAutoScroll;
