import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const DEFAULT_BANNER_TEXT =
  'Warmly welcoming Shasta County pets, horses & livestock — Hospital-grade mobile care right at your door.';

export const fetchSettings = createAsyncThunk(
  'settings/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/settings');
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Failed to load clinic settings'
      );
    }
  }
);

export const updateSettings = createAsyncThunk(
  'settings/update',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await api.put('/settings', payload);
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Failed to update settings'
      );
    }
  }
);

const settingsSlice = createSlice({
  name: 'settings',
  initialState: {
    acceptingNewClients: true,
    bannerText: DEFAULT_BANNER_TEXT,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.acceptingNewClients =
          action.payload?.acceptingNewClients ?? true;
        state.bannerText = action.payload?.bannerText || DEFAULT_BANNER_TEXT;
      })
      .addCase(fetchSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.acceptingNewClients = action.payload.acceptingNewClients;
        state.bannerText = action.payload.bannerText || DEFAULT_BANNER_TEXT;
      })
      .addCase(updateSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default settingsSlice.reducer;