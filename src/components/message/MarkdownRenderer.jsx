// src/components/message/MarkdownRenderer.jsx
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";

const MarkdownRenderer = ({ content, isStreaming }) => {
  return (
    <div className="markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Route fenced code blocks to our syntax-highlighted CodeBlock
          code({ node, inline, className, children, ...props }) {
            const language = /language-(\w+)/.exec(className || "")?.[1];
            if (!inline && language) {
              return (
                <CodeBlock
                  language={language}
                  value={String(children).replace(/\n$/, "")}
                />
              );
            }
            // Inline code
            return (
              <code
                className="bg-base-700 text-indigo-300 px-1.5 py-0.5 rounded text-sm font-mono"
                {...props}
              >
                {children}
              </code>
            );
          },
          // Open links in new tab
          a({ href, children }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 underline transition-colors"
              >
                {children}
              </a>
            );
          },
          // Styled table
          table({ children }) {
            return (
              <div className="overflow-x-auto my-3">
                <table className="w-full border-collapse text-sm">{children}</table>
              </div>
            );
          },
          th({ children }) {
            return (
              <th className="border border-surface-border px-3 py-2 bg-surface-hover
                             text-slate-200 text-left font-medium text-xs uppercase tracking-wide">
                {children}
              </th>
            );
          },
          td({ children }) {
            return (
              <td className="border border-surface-border px-3 py-2 text-slate-300 text-sm">
                {children}
              </td>
            );
          },
          blockquote({ children }) {
            return (
              <blockquote className="border-l-4 border-indigo-500/60 pl-4 my-3
                                    text-slate-400 italic bg-indigo-500/5 py-2 rounded-r-lg">
                {children}
              </blockquote>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
      {/* Blinking cursor while streaming */}
      {isStreaming && <span className="typing-cursor" />}
    </div>
  );
};

export default MarkdownRenderer;
