// src/components/layout/MainLayout.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";
import ChatArea from "../chat/ChatArea";
import ChatInput from "../input/ChatInput";
import ErrorBanner from "../common/ErrorBanner";
import { closeMobileSidebar } from "../../redux/slices/uiSlice";

const SIDEBAR_WIDTH = 260;

const MainLayout = () => {
  const dispatch = useDispatch();
  const { sidebarOpen, mobileSidebarOpen } = useSelector((s) => s.ui);

  return (
    <div className="flex h-screen bg-base-950 overflow-hidden">

      {/* ── Desktop Sidebar ──────────────────────────────────────── */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            key="desktop-sidebar"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: SIDEBAR_WIDTH, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="hidden md:block flex-shrink-0 overflow-hidden"
            style={{ width: SIDEBAR_WIDTH }}
          >
            <Sidebar />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── Mobile Sidebar Overlay ───────────────────────────────── */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
              onClick={() => dispatch(closeMobileSidebar())}
            />
            {/* Drawer */}
            <motion.aside
              key="mobile-sidebar"
              initial={{ x: -SIDEBAR_WIDTH }}
              animate={{ x: 0 }}
              exit={{ x: -SIDEBAR_WIDTH }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="fixed top-0 left-0 h-full z-50 md:hidden"
              style={{ width: SIDEBAR_WIDTH }}
            >
              <Sidebar mobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Main Content ─────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top navbar */}
        <Navbar />

        {/* Chat area — fills remaining height */}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <ChatArea />
          <ErrorBanner />
          <ChatInput />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
