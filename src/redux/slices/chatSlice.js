// src/redux/slices/chatSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { sendMessageThunk } from "../thunks/chatThunks";

const initialState = {
  messages: [],          // { id, role, content, timestamp, sources, isStreaming }
  isStreaming: false,    // true while GPT is generating
  isLoading: false,      // true while waiting for first token
  error: null,
  chatHistory: [],       // [{ id, title, createdAt }]
  activeChatId: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    // Add a user message immediately
    addUserMessage(state, action) {
      state.messages.push({
        id: Date.now().toString(),
        role: "user",
        content: action.payload,
        timestamp: new Date().toISOString(),
        sources: [],
      });
      state.error = null;
    },

    // Add a blank AI message placeholder (shown while streaming)
    addAIMessagePlaceholder(state) {
      state.messages.push({
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: "",
        timestamp: new Date().toISOString(),
        sources: [],
        isStreaming: true,
      });
    },

    // Append a token to the last AI message
    appendToken(state, action) {
      const last = state.messages[state.messages.length - 1];
      if (last && last.role === "assistant") {
        last.content += action.payload;
      }
    },

    // Set sources on the last AI message (received before stream starts)
    setSources(state, action) {
      const last = state.messages[state.messages.length - 1];
      if (last && last.role === "assistant") {
        last.sources = action.payload;
      }
    },

    // Mark streaming as done
    finaliseAIMessage(state) {
      const last = state.messages[state.messages.length - 1];
      if (last && last.role === "assistant") {
        last.isStreaming = false;
      }
      state.isStreaming = false;
      state.isLoading = false;
    },

    setError(state, action) {
      state.error = action.payload;
      state.isStreaming = false;
      state.isLoading = false;
      // Mark last AI placeholder as failed
      const last = state.messages[state.messages.length - 1];
      if (last && last.role === "assistant" && last.isStreaming) {
        last.isStreaming = false;
        last.content = last.content || "Sorry, something went wrong. Please try again.";
      }
    },

    clearError(state) { state.error = null; },

    // Clear current chat
    newChat(state) {
      // Save current to history if it has messages
      if (state.messages.length > 0) {
        const firstUserMsg = state.messages.find((m) => m.role === "user");
        if (firstUserMsg && state.activeChatId) {
          const existing = state.chatHistory.find((h) => h.id === state.activeChatId);
          if (!existing) {
            state.chatHistory.unshift({
              id: state.activeChatId,
              title: firstUserMsg.content.slice(0, 60),
              createdAt: new Date().toISOString(),
              messages: state.messages,
            });
          }
        }
      }
      state.messages = [];
      state.activeChatId = Date.now().toString();
      state.error = null;
    },

    // Load a chat from history
    loadChat(state, action) {
      const chat = state.chatHistory.find((h) => h.id === action.payload);
      if (chat) {
        state.messages = chat.messages || [];
        state.activeChatId = chat.id;
      }
    },

    // Delete a chat from history
    deleteChat(state, action) {
      state.chatHistory = state.chatHistory.filter((h) => h.id !== action.payload);
      if (state.activeChatId === action.payload) {
        state.messages = [];
        state.activeChatId = Date.now().toString();
      }
    },

    // Edit a user message (for retry)
    editUserMessage(state, action) {
      const { id, content } = action.payload;
      const msg = state.messages.find((m) => m.id === id);
      if (msg) msg.content = content;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(sendMessageThunk.pending, (state) => {
        state.isLoading = true;
        state.isStreaming = true;
        state.error = null;
      })
      .addCase(sendMessageThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isStreaming = false;
        state.error = action.payload || "Request failed";
      });
  },
});

export const {
  addUserMessage,
  addAIMessagePlaceholder,
  appendToken,
  setSources,
  finaliseAIMessage,
  setError,
  clearError,
  newChat,
  loadChat,
  deleteChat,
  editUserMessage,
} = chatSlice.actions;

export default chatSlice.reducer;
