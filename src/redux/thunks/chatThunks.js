// src/redux/thunks/chatThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addUserMessage,
  addAIMessagePlaceholder,
  appendToken,
  setSources,
  finaliseAIMessage,
  setError,
} from "../slices/chatSlice";
import { triggerScrollToBottom } from "../slices/uiSlice";
import { flushSync } from "react-dom";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const sendMessageThunk = createAsyncThunk(
  "chat/sendMessage",
  async ({ question, fileId, topK }, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(addUserMessage(question));
      dispatch(addAIMessagePlaceholder());
      dispatch(triggerScrollToBottom());

      const response = await fetch(`${API_BASE}/api/rag/ask/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          fileId: fileId || undefined,
          topK: topK || 5,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server error ${response.status}: ${response.statusText}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          // Process any remaining buffered content
          const remaining = buffer.trim();
          if (remaining) {
            for (const line of remaining.split("\n")) {
              parseLine(line.trim(), dispatch);
            }
          }
          break;
        }

        buffer += decoder.decode(value, { stream: true });

        // Split on newlines, keep last incomplete line in buffer
        const newlineIdx = buffer.lastIndexOf("\n");
        if (newlineIdx === -1) continue; // no complete line yet

        const complete = buffer.slice(0, newlineIdx);
        buffer = buffer.slice(newlineIdx + 1);

        for (const line of complete.split("\n")) {
          const trimmed = line.trim();
          if (trimmed) parseLine(trimmed, dispatch);
        }

        dispatch(triggerScrollToBottom());
      }

      dispatch(finaliseAIMessage());
      dispatch(triggerScrollToBottom());
      return { success: true };

    } catch (err) {
      console.error("[RAG stream error]", err);
      dispatch(setError(err.message || "Connection failed"));
      return rejectWithValue(err.message);
    }
  }
);

function parseLine(line, dispatch) {
  if (!line.startsWith("data:")) return;

  const raw = line.slice(line.indexOf(":") + 1).trim();
  if (!raw || raw === "[DONE]") return;

  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    console.warn("[SSE parse error]", raw);
    return;
  }

  console.log("[SSE event]", event.type, event.token ? event.token.slice(0, 20) : "");

  switch (event.type) {
    case "sources":
      dispatch(setSources(event.sources ?? []));
      break;
    case "token":
      if (typeof event.token === "string") {
        dispatch(appendToken(event.token));
      }
      break;
    case "done":
      dispatch(finaliseAIMessage());
      break;
    case "error":
      dispatch(setError(event.message ?? "Stream error"));
      break;
    default:
      console.warn("[SSE unknown type]", event.type);
  }
}
