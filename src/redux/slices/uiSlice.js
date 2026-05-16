// src/redux/slices/uiSlice.js
import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    sidebarOpen: true,        // desktop default
    mobileSidebarOpen: false, // mobile overlay
    scrollToBottom: false,    // trigger signal for auto-scroll
    showScrollButton: false,  // show "scroll to bottom" FAB
  },
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen(state, action) {
      state.sidebarOpen = action.payload;
    },
    toggleMobileSidebar(state) {
      state.mobileSidebarOpen = !state.mobileSidebarOpen;
    },
    closeMobileSidebar(state) {
      state.mobileSidebarOpen = false;
    },
    triggerScrollToBottom(state) {
      state.scrollToBottom = !state.scrollToBottom; // toggle to trigger effect
    },
    setShowScrollButton(state, action) {
      state.showScrollButton = action.payload;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  toggleMobileSidebar,
  closeMobileSidebar,
  triggerScrollToBottom,
  setShowScrollButton,
} = uiSlice.actions;

export default uiSlice.reducer;
