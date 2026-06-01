import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const GUEST_USER = {
  _id: 'guest-user',
  name: 'Guest Shopper',
  email: 'guest@madcart.com',
  role: 'user',
};

export const login = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', credentials);
    localStorage.setItem('madcart_token', data.token);
    return data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Login failed');
  }
});

export const register = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/register', payload);
    return data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Registration failed');
  }
});

export const fetchMe = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/auth/me');
    return data;
  } catch {
    return rejectWithValue('Not authenticated');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: GUEST_USER,
    token: null,
    guestMode: true,
    loading: false,
    error: null,
    needsOtp: false,
  },
  reducers: {
    useGuestMode: (state) => {
      state.user = GUEST_USER;
      state.token = null;
      state.guestMode = true;
      localStorage.removeItem('madcart_token');
    },
    logout: (state) => {
      state.user = GUEST_USER;
      state.token = null;
      state.guestMode = true;
      localStorage.removeItem('madcart_token');
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.guestMode = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload;
        s.token = a.payload.token;
        s.guestMode = false;
        s.needsOtp = false;
      })
      .addCase(login.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(fetchMe.fulfilled, (s, a) => {
        s.user = a.payload;
        s.guestMode = false;
      });
  },
});

export const { logout, setUser, clearError, useGuestMode } = authSlice.actions;
export default authSlice.reducer;
