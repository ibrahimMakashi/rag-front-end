// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import chatReducer from "./slices/chatSlice";
import uiReducer from "./slices/uiSlice";

const store = configureStore({
  reducer: {
    chat: chatReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these Redux Toolkit paths for the SSE streaming data
        ignoredActions: ["chat/appendToken", "chat/addAIMessagePlaceholder"],
      },
    }),
});

export default store;
