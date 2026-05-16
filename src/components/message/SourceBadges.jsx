// src/components/message/SourceBadges.jsx
import { motion } from "framer-motion";
import { HiOutlineDocumentText } from "react-icons/hi2";

/**
 * Clean a raw fileName into a readable label.
 *  "my report (2024).pdf"  →  "my report (2024)"
 *  "folder/sub/file.PDF"   →  "file"
 */
const cleanName = (fileName) => {
  if (!fileName) return "Unknown";
  // Take only the last path segment, then strip the extension
  const base = fileName.split(/[\\/]/).pop();
  return base.replace(/\.[^.]+$/, ""); // remove last extension
};

const SourceBadges = ({ sources }) => {
  if (!sources || sources.length === 0) return null;

  // Deduplicate: same file + same page = one badge
  const seen = new Set();
  const unique = sources.filter(({ fileName, pageNumber }) => {
    const key = `${fileName}__${pageNumber}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: 0.1 }}
      className="mt-3 pt-3 border-t border-surface-border flex flex-wrap gap-2 items-center"
    >
      <span className="text-xs text-slate-600 font-medium">Sources:</span>

      {unique.map(({ fileName, pageNumber }, i) => (
        <span
          key={i}
          title={`${fileName} — page ${pageNumber}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                     bg-indigo-500/10 border border-indigo-500/20
                     text-xs text-indigo-300 font-medium"
        >
          <HiOutlineDocumentText className="text-indigo-400 flex-shrink-0" />
          {cleanName(fileName)}&nbsp;·&nbsp;p{pageNumber}
        </span>
      ))}
    </motion.div>
  );
};

export default SourceBadges;
