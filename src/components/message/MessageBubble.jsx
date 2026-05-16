// src/components/message/MessageBubble.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { IoCopyOutline, IoCheckmark } from "react-icons/io5";
import { RiRobot2Line } from "react-icons/ri";
import MarkdownRenderer from "./MarkdownRenderer";
import SourceBadges from "./SourceBadges";
import { formatTime } from "../../utils/formatTime";

const bubbleVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

// ── AI Message ────────────────────────────────────────────────────────────────
const AIMessage = ({ message }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Show thinking dots ONLY when actively streaming with zero content
  const showDots = message.isStreaming && !message.content;

  return (
    <motion.div
      variants={bubbleVariants}
      initial="hidden"
      animate="visible"
      className="flex gap-3 max-w-3xl w-full"
    >
      {/* Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600
                      flex items-center justify-center mt-1 shadow-md">
        <RiRobot2Line className="text-white text-sm" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="glass-card rounded-2xl rounded-tl-sm px-5 py-4 min-h-[48px]">
          {showDots ? (
            /* Thinking dots */
            <div className="flex items-center gap-1.5 py-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-slate-500"
                  animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                  transition={{ duration: 0.9, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </div>
          ) : (
            /* Content — always render MarkdownRenderer so streaming cursor shows */
            <MarkdownRenderer
              content={message.content}
              isStreaming={message.isStreaming}
            />
          )}

          {/* Sources — shown after streaming finishes */}
          {!message.isStreaming && (
            <SourceBadges sources={message.sources} />
          )}
        </div>

        {/* Action row */}
        {!message.isStreaming && message.content && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-1 mt-1.5 ml-1"
          >
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs text-slate-600 hover:text-slate-400
                         px-2 py-1 rounded-lg hover:bg-base-800 transition-all"
            >
              {copied
                ? <><IoCheckmark className="text-emerald-400" /> <span className="text-emerald-400">Copied</span></>
                : <><IoCopyOutline /> Copy</>
              }
            </button>
            <span className="text-xs text-slate-700 ml-1">{formatTime(message.timestamp)}</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

// ── User Message ──────────────────────────────────────────────────────────────
const UserMessage = ({ message }) => (
  <motion.div
    variants={bubbleVariants}
    initial="hidden"
    animate="visible"
    className="flex justify-end"
  >
    <div className="max-w-xl">
      <div className="user-bubble rounded-2xl rounded-tr-sm px-5 py-3.5 shadow-lg shadow-indigo-900/20">
        <p className="text-sm text-white leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
      </div>
      <div className="flex justify-end mt-1.5 mr-1">
        <span className="text-xs text-slate-700">{formatTime(message.timestamp)}</span>
      </div>
    </div>
  </motion.div>
);

// ── Main export ───────────────────────────────────────────────────────────────
const MessageBubble = ({ message }) => {
  if (message.role === "user") return <UserMessage message={message} />;
  return <AIMessage message={message} />;
};

export default MessageBubble;
