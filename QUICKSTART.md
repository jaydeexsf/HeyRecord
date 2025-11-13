# Quick Start Guide

This guide will help you get the Loom Clone application up and running quickly.

## Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js v18+ installed
- ✅ MongoDB installed and running (or MongoDB Atlas account)
- ✅ Terminal/Command Prompt access

## Quick Setup (Windows with PowerShell)

1. **Open PowerShell in the project directory**

2. **Run the setup script**:
   ```powershell
   .\setup-node.ps1
   ```

   This will automatically:
   - Download portable Node.js if needed
   - Install all dependencies
   - Start both frontend and backend servers

3. **Open your browser** and navigate to:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000/api`

## Manual Setup

### Step 1: Backend Setup

1. **Navigate to backend folder**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create `.env` file**:
   ```bash
   # Copy the example file
   copy .env.example .env   # Windows
   # or
   cp .env.example .env     # Mac/Linux
   ```

4. **Edit `.env` file**:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/loom-clone
   JWT_SECRET=change-this-to-a-random-string
   JWT_EXPIRE=7d
   NODE_ENV=development
   STORAGE_TYPE=local
   ```

5. **Start MongoDB** (if using local MongoDB):
   ```bash
   mongod
   ```

6. **Start the backend server**:
   ```bash
   npm run dev
   ```

### Step 2: Frontend Setup

1. **Open a new terminal** and navigate to frontend:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the frontend server**:
   ```bash
   npm run dev
   ```

## First Steps

1. **Open the application**: Navigate to `http://localhost:5173`

2. **Create an account**: Click "Sign Up" on the landing page

3. **Start recording**: 
   - Log in to your account
   - Click "New Recording" in the dashboard
   - Choose your recording mode (Screen, Camera, or Both)
   - Click "Start Recording"

4. **Test features**:
   - Record a short video
   - Save it with a title
   - View it in your dashboard
   - Copy the shareable link
   - Test the video playback page

## Common Issues

### MongoDB Connection Error
- **Issue**: `MongoServerError: connect ECONNREFUSED`
- **Solution**: Make sure MongoDB is running:
  - Windows: Check MongoDB service in Services
  - Mac/Linux: Run `mongod` in terminal
  - Or use MongoDB Atlas (cloud) instead

### Port Already in Use
- **Issue**: `Error: listen EADDRINUSE: address already in use`
- **Solution**: Change the PORT in `backend/.env` file

### CORS Errors
- **Issue**: `CORS policy: No 'Access-Control-Allow-Origin' header`
- **Solution**: Check `FRONTEND_URL` in `backend/.env` matches your frontend URL

### Video Recording Not Working
- **Issue**: No video recording permissions
- **Solution**: 
  - Grant browser permissions for camera/microphone/screen
  - Use HTTPS in production (required for screen recording)
  - Try a different browser (Chrome/Edge recommended)

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Explore the codebase to understand the structure
- Customize the UI to match your preferences
- Deploy to production when ready

## Support

If you encounter any issues:
1. Check the [Troubleshooting](README.md#-troubleshooting) section in README
2. Verify all prerequisites are installed correctly
3. Check console logs for error messages
4. Ensure MongoDB is accessible and running

---

**Happy Recording! 🎥**
