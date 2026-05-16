// src/components/sidebar/Sidebar.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { HiOutlinePencilSquare } from "react-icons/hi2";
import { RiRobot2Line } from "react-icons/ri";
import { IoSettingsOutline } from "react-icons/io5";
import { newChat, loadChat, deleteChat } from "../../redux/slices/chatSlice";
import { closeMobileSidebar } from "../../redux/slices/uiSlice";
import { truncate, formatTime } from "../../utils/formatTime";
import { MdDeleteOutline } from "react-icons/md";

const Sidebar = ({ mobile = false }) => {
  const dispatch = useDispatch();
  const { chatHistory, activeChatId } = useSelector((s) => s.chat);

  const handleNewChat = () => {
    dispatch(newChat());
    if (mobile) dispatch(closeMobileSidebar());
  };

  const handleLoadChat = (id) => {
    dispatch(loadChat(id));
    if (mobile) dispatch(closeMobileSidebar());
  };

  return (
    <div className="flex flex-col h-full bg-base-900 border-r border-surface-border">
      {/* ── Logo ─────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-surface-border">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center flex-shrink-0">
          <RiRobot2Line className="text-white text-lg" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-slate-100 leading-none">RAG Assistant</h1>
          <p className="text-xs text-slate-500 mt-0.5">Powered by GPT-4o-mini</p>
        </div>
      </div>

      {/* ── New Chat Button ───────────────────────────────────────── */}
      <div className="px-3 pt-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleNewChat}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl
                     bg-accent-600 hover:bg-accent-500 text-white text-sm font-medium
                     transition-colors duration-200 shadow-lg shadow-accent-600/20"
        >
          <HiOutlinePencilSquare className="text-base flex-shrink-0" />
          New Chat
        </motion.button>
      </div>

      {/* ── Chat History ─────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-3 pt-4 pb-2 space-y-1">
        {chatHistory.length > 0 && (
          <p className="px-2 text-xs font-medium text-slate-600 uppercase tracking-wider mb-2">
            Recent
          </p>
        )}
        <AnimatePresence initial={false}>
          {chatHistory.map((chat) => (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className={`group relative flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer
                          transition-all duration-150 ${
                            activeChatId === chat.id
                              ? "bg-surface-hover border border-surface-border"
                              : "hover:bg-base-800"
                          }`}
              onClick={() => handleLoadChat(chat.id)}
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-300 truncate leading-snug">
                  {truncate(chat.title, 38)}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {formatTime(chat.createdAt)}
                </p>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="opacity-0 group-hover:opacity-100 p-1 rounded-lg
                           hover:bg-red-500/20 text-slate-500 hover:text-red-400
                           transition-all duration-150"
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(deleteChat(chat.id));
                }}
              >
                <MdDeleteOutline className="text-base" />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>

        {chatHistory.length === 0 && (
          <p className="text-xs text-slate-600 text-center py-6">
            No previous conversations
          </p>
        )}
      </div>

      {/* ── Settings ─────────────────────────────────────────────── */}
      <div className="px-3 pb-4 border-t border-surface-border pt-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl
                     hover:bg-base-800 text-slate-400 hover:text-slate-200
                     text-sm transition-all duration-150"
        >
          <IoSettingsOutline className="text-base" />
          Settings
        </motion.button>
      </div>
    </div>
  );
};

export default Sidebar;
