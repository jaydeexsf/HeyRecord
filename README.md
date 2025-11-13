# Loom Clone - Video Recording & Sharing Platform

A complete production-ready clone of Loom.com built with the MERN stack (MongoDB, Express.js, React, Node.js). This platform allows users to record their screen, camera, or both, upload videos, share them with shareable links, and collaborate through comments.

## 🚀 Features

### Core Functionality
- **Video Recording**: Record screen, camera, or both simultaneously with audio
- **Video Upload & Storage**: Upload and store videos locally or on AWS S3
- **Video Playback**: Custom video player with play/pause, volume, speed controls, and fullscreen
- **User Authentication**: JWT-based authentication with signup/login
- **Video Library**: Dashboard to manage all your videos with search and filters
- **Sharing**: Generate shareable links for videos (public, private, unlisted)
- **Comments**: Comment system on videos (requires authentication)
- **User Profiles**: Manage profile, change password, view storage usage
- **Admin Dashboard**: Admin panel to manage users and videos

### UI/UX Features
- **Dark & Light Mode**: Toggle between dark and light themes (OnRender.com style)
- **Responsive Design**: Mobile-first, fully responsive layout
- **Modern UI**: Clean, minimalist design matching Loom.com aesthetic
- **OnRender.com Button Style**: No border radius, loader inside on click
- **Toast Notifications**: User-friendly notifications for all actions

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download Node.js](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download MongoDB](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud)
- **npm** or **yarn** package manager

## 🛠️ Installation

### Option 1: Using the Portable Node.js Setup Script (Windows)

**If you get execution policy errors, use the batch file instead (see below).**

1. **Navigate to the project directory**:
   ```powershell
   cd path/to/loom-clone
   ```

2. **Run the setup script**:
   
   **Using Batch File (Recommended - No execution policy issues):**
   ```cmd
   setup-node.bat
   ```
   
   **Using PowerShell:**
   ```powershell
   .\setup-node.ps1
   ```
   
   If you get execution policy errors, see [FIX-EXECUTION-POLICY.md](FIX-EXECUTION-POLICY.md) for solutions.

   This script will:
   - Download and set up portable Node.js if not already installed
   - Install all dependencies for both frontend and backend
   - Start the development servers

### Option 2: Quick Install (Batch File - No Execution Policy Issues)

1. **Run the quick install script**:
   ```cmd
   quick-install.bat
   ```
   
   This will install all dependencies in root, backend, and frontend directories.

2. **Run the development server**:
   ```cmd
   run-dev.bat
   ```

### Option 3: Manual Installation

1. **Clone the repository** (if you have it from git):
   ```bash
   git clone <repository-url>
   cd loom-clone
   ```

2. **Install root dependencies**:
   ```bash
   npm install
   ```

3. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Install frontend dependencies**:
   ```bash
   cd frontend
   npm install
   cd ..
   ```

## ⚙️ Configuration

### Backend Configuration

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Create a `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env` file** with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/loom-clone
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   NODE_ENV=development

   # AWS S3 Configuration (optional - use local storage if not set)
   AWS_ACCESS_KEY_ID=
   AWS_SECRET_ACCESS_KEY=
   AWS_REGION=us-east-1
   AWS_BUCKET_NAME=

   # Storage Type: 'local' or 's3'
   STORAGE_TYPE=local
   ```

   **Note**: 
   - Replace `MONGODB_URI` with your MongoDB connection string
   - For MongoDB Atlas (cloud), use: `mongodb+srv://username:password@cluster.mongodb.net/loom-clone`
   - Change `JWT_SECRET` to a secure random string in production
   - For AWS S3, fill in the AWS credentials and set `STORAGE_TYPE=s3`

### Frontend Configuration

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Create a `.env` file** (optional, defaults are set):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

## 🚀 Running the Application

### Development Mode

#### Option 1: Run both servers together (recommended)
From the root directory:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend server on `http://localhost:5173`

#### Option 2: Run servers separately

**Terminal 1 - Backend**:
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend**:
```bash
cd frontend
npm run dev
```

### Production Build

1. **Build the frontend**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Start the backend** (serves both frontend and backend in production):
   ```bash
   cd backend
   npm start
   ```

## 📁 Project Structure

```
loom-clone/
├── backend/
│   ├── models/
│   │   ├── User.js          # User model
│   │   └── Video.js         # Video model
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── videos.js        # Video routes
│   │   └── users.js         # User routes
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── utils/
│   │   └── upload.js        # File upload configuration
│   ├── uploads/             # Local video storage (if using local storage)
│   ├── server.js            # Express server entry point
│   ├── package.json
│   └── .env                 # Backend environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignUpPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── VideoRecorderPage.jsx
│   │   │   ├── VideoPlaybackPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── AdminPage.jsx
│   │   ├── store/
│   │   │   ├── store.js
│   │   │   └── slices/
│   │   │       ├── authSlice.js
│   │   │       ├── videoSlice.js
│   │   │       └── themeSlice.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── package.json             # Root package.json
├── setup-node.ps1           # Windows Node.js setup script
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Videos
- `GET /api/videos` - Get all videos (public + user's videos if authenticated)
- `GET /api/videos/my-videos` - Get current user's videos (requires auth)
- `GET /api/videos/:id` - Get single video by ID
- `POST /api/videos` - Upload a new video (requires auth)
- `PUT /api/videos/:id` - Update video (requires auth, owner only)
- `DELETE /api/videos/:id` - Delete video (requires auth, owner only)
- `POST /api/videos/:id/comments` - Add comment to video (requires auth)

### Users
- `GET /api/users/me` - Get current user profile (requires auth)
- `PUT /api/users/me` - Update user profile (requires auth)
- `PUT /api/users/me/password` - Change password (requires auth)
- `DELETE /api/users/me` - Delete user account (requires auth)

## 🎨 Design Guidelines

### Button Styling (OnRender.com Style)
- **No border radius** on buttons
- **Loader inside button** on click/loading state
- Small border radius (2px) only when absolutely necessary

### Dark & Light Mode
- **Dark Mode**: Black background, white text, minimal accent colors
- **Light Mode**: White background, black text (customizable)
- Toggle via header button or theme selector

### Colors
- Primary: Black (light mode) / White (dark mode)
- Secondary: Gray scales for UI elements
- Accent: Minimal use of accent colors

## 🔒 Security Notes

1. **JWT Secret**: Change the `JWT_SECRET` in production to a secure random string
2. **MongoDB**: Use strong authentication for MongoDB in production
3. **CORS**: Configure CORS properly for your production domain
4. **File Upload**: Implement file size limits and validation
5. **Rate Limiting**: Consider adding rate limiting in production
6. **HTTPS**: Always use HTTPS in production

## 🚢 Deployment

### Frontend Deployment (Vercel, Netlify, etc.)
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `dist` folder
3. Set environment variable: `VITE_API_URL=https://your-api-url.com/api`

### Backend Deployment (Heroku, DigitalOcean, AWS, etc.)
1. Set all environment variables in your hosting platform
2. Make sure MongoDB is accessible (use MongoDB Atlas for cloud)
3. Configure CORS to allow your frontend domain
4. For AWS S3, set up IAM user with S3 access

### Docker Deployment (Optional)
You can containerize the application using Docker. Example Dockerfile:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🐛 Troubleshooting

### PowerShell Execution Policy Issues
- **Error**: "cannot be loaded because running scripts is disabled"
- **Solution**: Use batch files instead (`.bat` files) - they don't require execution policy changes
  - Run `setup-node.bat` instead of `setup-node.ps1`
  - Run `quick-install.bat` instead of `quick-install.ps1`
  - See [FIX-EXECUTION-POLICY.md](FIX-EXECUTION-POLICY.md) for more solutions

### MongoDB Connection Issues
- **Error**: `connect ECONNREFUSED 127.0.0.1:27017`
- **Solution**: MongoDB is not running. Choose one:
  1. **Use MongoDB Atlas (Cloud - Recommended)**:
     - Go to https://www.mongodb.com/cloud/atlas
     - Create free account and cluster
     - Get connection string
     - Update `MONGODB_URI` in `backend/.env`
     - See [MONGODB-SETUP.md](MONGODB-SETUP.md) for detailed instructions
  2. **Install Local MongoDB**:
     - Download from https://www.mongodb.com/try/download/community
     - Install and start MongoDB service
  3. **Use Docker**:
     - Run: `docker run -d -p 27017:27017 --name mongodb mongo:latest`
- **For MongoDB Atlas**: Whitelist your IP address in Network Access
- **See [MONGODB-SETUP.md](MONGODB-SETUP.md) for detailed setup guide**

### Video Upload Issues
- Check file size limits (currently 500MB)
- Verify uploads directory exists and has write permissions
- Check AWS S3 credentials if using S3 storage

### CORS Issues
- Verify `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check CORS configuration in `server.js`

### Port Already in Use
- Change `PORT` in backend `.env`
- Change port in `vite.config.js` for frontend

### Dependencies Not Installed
- Run `quick-install.bat` to install all dependencies
- Or manually install in each directory (root, backend, frontend)
- Make sure `node_modules` exists in all three directories

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 🙏 Acknowledgments

- Inspired by [Loom.com](https://loom.com)
- UI design inspired by [OnRender.com](https://onrender.com)
- Built with React, Express, MongoDB, and Node.js

---

**Happy Coding! 🎉**
