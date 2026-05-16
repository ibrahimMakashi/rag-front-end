// src/components/navbar/Navbar.jsx
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { HiOutlineBars3 } from "react-icons/hi2";
import { RiRobot2Line } from "react-icons/ri";
import { toggleSidebar, toggleMobileSidebar } from "../../redux/slices/uiSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const { isStreaming } = useSelector((s) => s.chat);

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between px-4 h-14
                 bg-base-900/80 backdrop-blur-md border-b border-surface-border"
    >
      {/* ── Left: menu toggle + model ─────────────────────────────── */}
      <div className="flex items-center gap-3">
        {/* Desktop sidebar toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => dispatch(toggleSidebar())}
          className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg
                     hover:bg-surface-hover text-slate-400 hover:text-slate-200
                     transition-colors"
        >
          <HiOutlineBars3 className="text-xl" />
        </motion.button>

        {/* Mobile sidebar toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => dispatch(toggleMobileSidebar())}
          className="flex md:hidden items-center justify-center w-8 h-8 rounded-lg
                     hover:bg-surface-hover text-slate-400 hover:text-slate-200
                     transition-colors"
        >
          <HiOutlineBars3 className="text-xl" />
        </motion.button>

        {/* Model badge */}
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-surface-DEFAULT
                        border border-surface-border">
          <RiRobot2Line className="text-accent-400 text-sm" />
          <span className="text-xs font-medium text-slate-300">GPT-4o-mini</span>
          {/* Animated status dot */}
          <span className="relative flex h-1.5 w-1.5">
            <span className={`absolute inline-flex h-full w-full rounded-full opacity-75
                             ${isStreaming ? "bg-amber-400 animate-ping" : "bg-emerald-400 animate-ping"}`} />
            <span className={`relative inline-flex rounded-full h-1.5 w-1.5
                             ${isStreaming ? "bg-amber-400" : "bg-emerald-400"}`} />
          </span>
        </div>
      </div>

      {/* ── Right: RAG badge + avatar ─────────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg
                        bg-indigo-500/10 border border-indigo-500/20">
          <span className="text-xs font-medium text-indigo-400">RAG</span>
          <span className="text-xs text-slate-500">enabled</span>
        </div>

        {/* User avatar */}
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-pink-500
                        flex items-center justify-center text-white text-xs font-bold
                        cursor-pointer">
          U
        </div>
      </div>
    </header>
  );
};

export default Navbar;
