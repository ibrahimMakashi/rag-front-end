// src/hooks/useScrollButton.js
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setShowScrollButton } from "../redux/slices/uiSlice";

/**
 * useScrollButton — watches scroll position and shows/hides
 * the "scroll to bottom" FAB via Redux.
 *
 * @param {React.RefObject} scrollRef  Ref to the scrollable container
 */
const useScrollButton = (scrollRef) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const el = scrollRef?.current;
    if (!el) return;

    const handleScroll = () => {
      const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
      dispatch(setShowScrollButton(distFromBottom > 200));
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [scrollRef, dispatch]);
};

export default useScrollButton;
