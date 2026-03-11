import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Async Thunks
export const fetchInteractions = createAsyncThunk('crm/fetchInteractions', async () => {
  const response = await axios.get(`${API_BASE_URL}/interactions`);
  return response.data;
});

export const logInteractionForm = createAsyncThunk('crm/logInteractionForm', async (data) => {
  const response = await axios.post(`${API_BASE_URL}/log-interaction`, data);
  return response.data;
});

export const logInteractionChat = createAsyncThunk('crm/logInteractionChat', async (message) => {
  const response = await axios.post(`${API_BASE_URL}/chat-interaction`, { message });
  return response.data;
});

// Use createSlice for CRM interactions
const crmSlice = createSlice({
  name: 'crm',
  initialState: {
    interactions: [],
    loading: false,
    error: null,
    chatSession: [],
    extractedEntities: null,
    lastLogged: null,
  },
  reducers: {
    clearExtracted: (state) => {
      state.extractedEntities = null;
    },
    addChatMessage: (state, action) => {
      state.chatSession.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Interactions
      .addCase(fetchInteractions.pending, (state) => { state.loading = true; })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.loading = false;
        state.interactions = action.payload;
      })
      // Log Form
      .addCase(logInteractionForm.fulfilled, (state, action) => {
        state.interactions.unshift(action.payload);
        state.lastLogged = action.payload;
      })
      // Log Chat (AI Magic)
      .addCase(logInteractionChat.pending, (state) => { state.loading = true; })
      .addCase(logInteractionChat.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.status === 'success') {
          state.interactions.unshift(action.payload.data);
          state.extractedEntities = {
            ...action.payload.extracted_entities,
            summary: action.payload.data.summary,
            suggestions: action.payload.data.next_step_suggestion
          };
          state.chatSession.push({
            role: 'ai',
            content: `Success! I've logged the interaction with ${action.payload.data.hcp_name}.`,
            summary: action.payload.data.summary,
            suggestion: action.payload.data.next_step_suggestion
          });
        }
      });
  }
});

export const { clearExtracted, addChatMessage } = crmSlice.actions;

export const store = configureStore({
  reducer: {
    crm: crmSlice.reducer,
  },
});
