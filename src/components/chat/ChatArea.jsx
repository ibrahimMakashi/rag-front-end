// src/components/chat/ChatArea.jsx
import { useSelector } from "react-redux";
import { AnimatePresence, motion } from "framer-motion";
import MessageBubble from "../message/MessageBubble";
import WelcomeScreen from "./WelcomeScreen";
import ScrollToBottomBtn from "../common/ScrollToBottomBtn";
import useAutoScroll from "../../hooks/useAutoScroll";
import useScrollButton from "../../hooks/useScrollButton";

const ChatArea = () => {
  const { messages } = useSelector((s) => s.chat);
  const { scrollToBottom: trigger } = useSelector((s) => s.ui);

  // Auto-scroll ref — scrolls when `trigger` changes
  const scrollRef = useAutoScroll(trigger);

  // Show FAB when user scrolls up
  useScrollButton(scrollRef);

  return (
    <div className="relative flex-1 min-h-0">
      {/* ── Scrollable message list ─────────────────────────────── */}
      <div
        ref={scrollRef}
        className="h-full overflow-y-auto chat-scroll"
      >
        {messages.length === 0 ? (
          <WelcomeScreen />
        ) : (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
            </AnimatePresence>
            {/* Bottom padding so last message isn't hidden by input */}
            <div className="h-4" />
          </div>
        )}
      </div>

      {/* ── Scroll to bottom FAB ────────────────────────────────── */}
      <ScrollToBottomBtn scrollRef={scrollRef} />
    </div>
  );
};

export default ChatArea;
