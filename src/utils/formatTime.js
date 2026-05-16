// src/utils/formatTime.js

/**
 * Format a timestamp string to a human-readable time.
 * @param {string} iso  ISO-8601 timestamp
 * @returns {string}    e.g. "2:45 PM"
 */
export const formatTime = (iso) => {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

/**
 * Generate a unique ID.
 * @returns {string}
 */
export const uid = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

/**
 * Truncate text to a max length.
 * @param {string} text
 * @param {number} max
 * @returns {string}
 */
export const truncate = (text, max = 60) =>
  text?.length > max ? `${text.slice(0, max)}…` : text;
