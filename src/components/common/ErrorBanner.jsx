// src/components/common/ErrorBanner.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { IoAlertCircleOutline, IoClose } from "react-icons/io5";
import { clearError } from "../../redux/slices/chatSlice";

const ErrorBanner = () => {
  const dispatch = useDispatch();
  const { error } = useSelector((s) => s.chat);

  return (
    <AnimatePresence>
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mx-4 mb-2 flex items-center gap-3 px-4 py-3 rounded-xl
                     bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
        >
          <IoAlertCircleOutline className="text-lg flex-shrink-0" />
          <span className="flex-1">{error}</span>
          <button
            onClick={() => dispatch(clearError())}
            className="flex-shrink-0 hover:text-red-300 transition-colors"
          >
            <IoClose className="text-lg" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ErrorBanner;
