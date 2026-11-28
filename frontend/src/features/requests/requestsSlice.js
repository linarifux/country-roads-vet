import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const submitClientRequest = createAsyncThunk('requests/submit', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/requests', payload);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Could not submit request');
  }
});

export const fetchClientRequests = createAsyncThunk('requests/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/requests');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Could not load requests');
  }
});

export const updateRequestStatus = createAsyncThunk('requests/updateStatus', async ({ id, status }, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/requests/${id}`, { status });
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Could not update status');
  }
});

const requestsSlice = createSlice({
  name: 'requests',
  initialState: { items: [], loading: false, submitted: false, error: null },
  reducers: {
    resetRequestState: (state) => {
      state.submitted = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitClientRequest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitClientRequest.fulfilled, (state) => {
        state.loading = false;
        state.submitted = true;
      })
      .addCase(submitClientRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchClientRequests.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(updateRequestStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((item) => item._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      });
  },
});

export const { resetRequestState } = requestsSlice.actions;
export default requestsSlice.reducer;