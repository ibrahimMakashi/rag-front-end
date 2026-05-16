// src/components/input/ChatInput.jsx
import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { IoSendSharp, IoStop, IoAttachOutline, IoMicOutline } from "react-icons/io5";
import { sendMessageThunk } from "../../redux/thunks/chatThunks";

const MAX_ROWS = 6;
const MIN_HEIGHT = 48; // px

const ChatInput = () => {
  const dispatch = useDispatch();
  const { isStreaming, isLoading } = useSelector((s) => s.chat);
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);
  const isBusy = isStreaming || isLoading;

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const lineHeight = 24;
    const maxHeight = lineHeight * MAX_ROWS + 24;
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  }, [value]);

  const handleSend = () => {
    const q = value.trim();
    if (!q || isBusy) return;
    dispatch(sendMessageThunk({ question: q }));
    setValue("");
    // Reset height
    if (textareaRef.current) textareaRef.current.style.height = `${MIN_HEIGHT}px`;
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="sticky bottom-0 z-20 px-4 pb-4 pt-2
                    bg-gradient-to-t from-base-950 via-base-950/95 to-transparent">
      {/* ── Error banner ─────────────────────────────────────────── */}
      <AnimatePresence>
        {/* Shown from parent via error state if needed */}
      </AnimatePresence>

      {/* ── Input container ──────────────────────────────────────── */}
      <motion.div
        initial={false}
        className="max-w-3xl mx-auto"
      >
        <div className="relative flex items-end gap-2 p-2 rounded-2xl
                        bg-surface-DEFAULT border border-surface-border
                        shadow-2xl shadow-black/40 focus-within:border-accent-500/50
                        transition-colors duration-200">

          {/* ── Attachment icon ───────────────────────────────────── */}
          <button className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center
                             text-slate-500 hover:text-slate-300 hover:bg-base-700
                             transition-all duration-150 mb-0.5">
            <IoAttachOutline className="text-lg" />
          </button>

          {/* ── Textarea ─────────────────────────────────────────── */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isBusy}
            placeholder={isBusy ? "Generating response…" : "Ask anything about your documents…"}
            rows={1}
            style={{ minHeight: `${MIN_HEIGHT}px` }}
            className="flex-1 resize-none bg-transparent text-sm text-slate-200
                       placeholder:text-slate-600 outline-none leading-6 py-3 px-1
                       disabled:opacity-50 disabled:cursor-not-allowed
                       scrollbar-thin scrollbar-thumb-surface-border"
          />

          {/* ── Mic icon ─────────────────────────────────────────── */}
          <button className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center
                             text-slate-500 hover:text-slate-300 hover:bg-base-700
                             transition-all duration-150 mb-0.5">
            <IoMicOutline className="text-lg" />
          </button>

          {/* ── Send / Stop button ────────────────────────────────── */}
          <AnimatePresence mode="wait">
            {isBusy ? (
              <motion.button
                key="stop"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center
                           bg-red-500/20 border border-red-500/30 text-red-400
                           hover:bg-red-500/30 transition-all duration-150 mb-0.5"
                title="Stop generation"
              >
                <IoStop className="text-base" />
              </motion.button>
            ) : (
              <motion.button
                key="send"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSend}
                disabled={!value.trim()}
                className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center
                            transition-all duration-150 mb-0.5
                            ${value.trim()
                              ? "bg-accent-600 hover:bg-accent-500 text-white shadow-md shadow-accent-600/30"
                              : "bg-base-700 text-slate-600 cursor-not-allowed"
                            }`}
                title="Send (Enter)"
              >
                <IoSendSharp className="text-sm" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* ── Hint ─────────────────────────────────────────────── */}
        <p className="text-center text-xs text-slate-700 mt-2">
          Press <kbd className="px-1 py-0.5 rounded bg-base-700 text-slate-500 font-mono text-xs">Enter</kbd> to send ·{" "}
          <kbd className="px-1 py-0.5 rounded bg-base-700 text-slate-500 font-mono text-xs">Shift+Enter</kbd> for new line
        </p>
      </motion.div>
    </div>
  );
};

export default ChatInput;
