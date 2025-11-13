import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const initialState = {
  videos: [],
  currentVideo: null,
  myVideos: [],
  isLoading: false,
  error: null
};

// Get token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Async thunks
export const fetchVideos = createAsyncThunk(
  'videos/fetchVideos',
  async (_, { rejectWithValue }) => {
    try {
      const token = getAuthToken();
      const config = token
        ? { headers: { Authorization: `Bearer ${token}` } }
        : {};
      const response = await axios.get(`${API_URL}/videos`, config);
      return response.data.videos;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch videos'
      );
    }
  }
);

export const fetchMyVideos = createAsyncThunk(
  'videos/fetchMyVideos',
  async (_, { rejectWithValue }) => {
    try {
      const token = getAuthToken();
      if (!token) {
        return rejectWithValue('Not authenticated');
      }
      const response = await axios.get(`${API_URL}/videos/my-videos`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data.videos;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch videos'
      );
    }
  }
);

export const fetchVideo = createAsyncThunk(
  'videos/fetchVideo',
  async (videoId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/videos/${videoId}`);
      return response.data.video;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch video'
      );
    }
  }
);

export const uploadVideo = createAsyncThunk(
  'videos/uploadVideo',
  async (formData, { rejectWithValue }) => {
    try {
      const token = getAuthToken();
      const response = await axios.post(`${API_URL}/videos`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data.video;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to upload video'
      );
    }
  }
);

export const deleteVideo = createAsyncThunk(
  'videos/deleteVideo',
  async (videoId, { rejectWithValue }) => {
    try {
      const token = getAuthToken();
      await axios.delete(`${API_URL}/videos/${videoId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return videoId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete video'
      );
    }
  }
);

export const addComment = createAsyncThunk(
  'videos/addComment',
  async ({ videoId, text }, { rejectWithValue }) => {
    try {
      const token = getAuthToken();
      if (!token) {
        return rejectWithValue('Not authenticated');
      }
      const response = await axios.post(
        `${API_URL}/videos/${videoId}/comments`,
        { text },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data.video;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to add comment'
      );
    }
  }
);

const videoSlice = createSlice({
  name: 'videos',
  initialState,
  reducers: {
    clearCurrentVideo: (state) => {
      state.currentVideo = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Videos
      .addCase(fetchVideos.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.videos = action.payload;
      })
      .addCase(fetchVideos.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch My Videos
      .addCase(fetchMyVideos.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMyVideos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myVideos = action.payload;
      })
      .addCase(fetchMyVideos.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Video
      .addCase(fetchVideo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVideo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentVideo = action.payload;
      })
      .addCase(fetchVideo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Upload Video
      .addCase(uploadVideo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(uploadVideo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myVideos.unshift(action.payload);
      })
      .addCase(uploadVideo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Delete Video
      .addCase(deleteVideo.fulfilled, (state, action) => {
        state.myVideos = state.myVideos.filter(
          (video) => video._id !== action.payload
        );
        state.videos = state.videos.filter(
          (video) => video._id !== action.payload
        );
      });
  }
});

export const { clearCurrentVideo, clearError } = videoSlice.actions;
export default videoSlice.reducer;
