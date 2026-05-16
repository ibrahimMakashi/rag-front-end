// src/components/common/ScrollToBottomBtn.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { HiOutlineChevronDown } from "react-icons/hi2";

const ScrollToBottomBtn = ({ scrollRef }) => {
  const { showScrollButton } = useSelector((s) => s.ui);

  const scrollToBottom = () => {
    scrollRef?.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {showScrollButton && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 8 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToBottom}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10
                     flex items-center gap-1.5 px-3 py-1.5 rounded-full
                     glass-card shadow-lg text-xs text-slate-300
                     hover:text-white hover:border-accent-500/40
                     transition-colors duration-150"
        >
          <HiOutlineChevronDown className="text-sm" />
          Scroll to bottom
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToBottomBtn;
