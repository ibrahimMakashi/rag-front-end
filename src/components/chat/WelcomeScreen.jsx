// src/components/chat/WelcomeScreen.jsx
import { motion } from "framer-motion";
import { RiRobot2Line } from "react-icons/ri";
import { HiOutlineDocumentText, HiOutlineLightBulb, HiOutlineSparkles } from "react-icons/hi2";
import { useDispatch } from "react-redux";
import { sendMessageThunk } from "../../redux/thunks/chatThunks";

const suggestions = [
  {
    icon: HiOutlineDocumentText,
    label: "Summarise documents",
    prompt: "Summarise the key points from the uploaded documents.",
  },
  {
    icon: HiOutlineLightBulb,
    label: "Key insights",
    prompt: "What are the most important insights from the documents?",
  },
  {
    icon: HiOutlineSparkles,
    label: "Main topics",
    prompt: "What are the main topics covered in the documents?",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const WelcomeScreen = () => {
  const dispatch = useDispatch();

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center h-full px-6 py-16 text-center"
    >
      {/* Icon */}
      <motion.div variants={item} className="mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-600 to-purple-600
                        flex items-center justify-center shadow-2xl shadow-indigo-900/50 mx-auto">
          <RiRobot2Line className="text-white text-3xl" />
        </div>
      </motion.div>

      {/* Heading */}
      <motion.h2 variants={item} className="text-2xl font-semibold text-slate-100 mb-2">
        How can I help you today?
      </motion.h2>
      <motion.p variants={item} className="text-sm text-slate-500 max-w-xs mb-10">
        Ask questions about your documents. I'll retrieve relevant information and generate precise answers.
      </motion.p>

      {/* Suggestion chips */}
      <motion.div variants={item} className="flex flex-wrap gap-3 justify-center max-w-lg">
        {suggestions.map((s) => (
          <motion.button
            key={s.label}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => dispatch(sendMessageThunk({ question: s.prompt }))}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl
                       glass-card hover:border-accent-500/40 hover:bg-surface-hover
                       text-sm text-slate-300 hover:text-slate-100
                       transition-all duration-200 text-left"
          >
            <s.icon className="text-accent-400 text-base flex-shrink-0" />
            {s.label}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default WelcomeScreen;
