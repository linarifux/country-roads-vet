import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const submitWaitlist = createAsyncThunk('waitlist/submit', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/waitlist', payload);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Could not join waitlist');
  }
});

export const fetchWaitlist = createAsyncThunk('waitlist/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/waitlist');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Could not load waitlist');
  }
});

const waitlistSlice = createSlice({
  name: 'waitlist',
  initialState: { entries: [], loading: false, submitted: false, error: null },
  reducers: {
    resetWaitlistState: (state) => {
      state.submitted = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitWaitlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitWaitlist.fulfilled, (state) => {
        state.loading = false;
        state.submitted = true;
      })
      .addCase(submitWaitlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchWaitlist.fulfilled, (state, action) => {
        state.entries = action.payload;
      });
  },
});

export const { resetWaitlistState } = waitlistSlice.actions;
export default waitlistSlice.reducer;