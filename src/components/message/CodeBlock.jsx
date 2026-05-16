// src/components/message/CodeBlock.jsx
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { IoCopyOutline, IoCheckmark } from "react-icons/io5";
import { motion } from "framer-motion";

const CodeBlock = ({ language, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="relative my-3 rounded-xl overflow-hidden border border-surface-border">
      {/* ── Header bar ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-2
                      bg-base-800 border-b border-surface-border">
        <span className="text-xs font-mono text-slate-400 lowercase">
          {language || "code"}
        </span>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-slate-400
                     hover:text-slate-200 transition-colors"
        >
          {copied ? (
            <>
              <IoCheckmark className="text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <IoCopyOutline />
              <span>Copy</span>
            </>
          )}
        </motion.button>
      </div>

      {/* ── Syntax highlighted code ──────────────────────────────── */}
      <SyntaxHighlighter
        language={language || "text"}
        style={oneDark}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          background: "#0f0f17",
          fontSize: "0.8rem",
          lineHeight: "1.6",
        }}
        showLineNumbers={value.split("\n").length > 4}
        wrapLongLines={false}
      >
        {value}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock;
