import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  formData: {
    hcpName: "",
    hospital: "",
    speciality: "",
    interactionType: "",
    visitDate: "",
    visitTime: "",
    products: "",
    discussion: "",
    followUp: "",
    nextVisit: "",
  },

  chatMessages: [
    {
      sender: "ai",
      message:
        "👋 Hello! Tell me about your interaction with the Healthcare Professional.",
    },
  ],

  loading: false,
};

const interactionSlice = createSlice({
  name: "interaction",

  initialState,

  reducers: {
    setFormData(state, action) {
      state.formData = {
        ...state.formData,
        ...action.payload,
      };
    },

    resetForm(state) {
      state.formData = initialState.formData;
    },

    addChatMessage(state, action) {
      state.chatMessages.push(action.payload);
    },

    clearChat(state) {
      state.chatMessages = initialState.chatMessages;
    },

    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const {
  setFormData,
  resetForm,
  addChatMessage,
  clearChat,
  setLoading,
} = interactionSlice.actions;

export default interactionSlice.reducer;