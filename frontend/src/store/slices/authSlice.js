import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  isAuthenticated: false,
  error: null
};

// Async thunks
export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    // Simulate API call with delay for loading animation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Accept any registration - create a demo user
    const demoUser = {
      _id: 'demo-user-' + Date.now(),
      name: userData.name || 'Demo User',
      email: userData.email,
      role: 'user'
    };
    
    const demoToken = 'demo-token-' + Date.now();
    localStorage.setItem('token', demoToken);
    
    return {
      user: demoUser,
      token: demoToken
    };
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    // Simulate API call with delay for loading animation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Accept any credentials - create a demo user
    const demoUser = {
      _id: 'demo-user-123',
      name: credentials.email.split('@')[0] || 'Demo User',
      email: credentials.email,
      role: 'user'
    };
    
    const demoToken = 'demo-token-' + Date.now();
    localStorage.setItem('token', demoToken);
    
    return {
      user: demoUser,
      token: demoToken
    };
  }
);

export const checkAuth = createAsyncThunk(
  'auth/checkAuth',
  async (_, { rejectWithValue }) => {
    const token = localStorage.getItem('token');
    if (!token) {
      return rejectWithValue('No token found');
    }

    // If it's a demo token, create a demo user
    if (token.startsWith('demo-token-')) {
      // Try to get user info from localStorage or create default
      const storedUser = localStorage.getItem('demoUser');
      if (storedUser) {
        return { user: JSON.parse(storedUser) };
      }
      // Create a default demo user
      const demoUser = {
        _id: 'demo-user-123',
        name: 'Demo User',
        email: 'demo@example.com',
        role: 'user'
      };
      localStorage.setItem('demoUser', JSON.stringify(demoUser));
      return { user: demoUser };
    }

    // For real tokens, try API call
    try {
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      localStorage.removeItem('token');
      return rejectWithValue('Not authenticated');
    }
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  localStorage.removeItem('token');
  localStorage.removeItem('demoUser');
  return null;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
        // Store demo user in localStorage
        if (action.payload.token.startsWith('demo-token-')) {
          localStorage.setItem('demoUser', JSON.stringify(action.payload.user));
        }
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
        // Store demo user in localStorage
        if (action.payload.token.startsWith('demo-token-')) {
          localStorage.setItem('demoUser', JSON.stringify(action.payload.user));
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Check Auth
      .addCase(checkAuth.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(checkAuth.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      })
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      });
  }
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
