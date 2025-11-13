# Installation Guide

## Quick Setup (Windows with PowerShell)

### Option 1: Automatic Setup (Recommended)

1. **Run the setup script**:
   ```powershell
   .\setup-node.ps1
   ```

   This script will:
   - Download portable Node.js if needed
   - Install all dependencies (root, backend, frontend)
   - Start both frontend and backend servers

### Option 2: Manual Installation

1. **Install root dependencies**:
   ```powershell
   npm install
   ```

2. **Install backend dependencies**:
   ```powershell
   cd backend
   npm install
   cd ..
   ```

3. **Install frontend dependencies**:
   ```powershell
   cd frontend
   npm install
   cd ..
   ```

4. **Run the project**:
   ```powershell
   npm run dev
   ```

### Option 3: Install Dependencies Only

If you only want to install dependencies without running the project:

```powershell
.\install-dependencies.ps1
```

This will install all dependencies in root, backend, and frontend directories.

## Troubleshooting

### Error: 'nodemon' is not recognized

**Solution**: Install backend dependencies:
```powershell
cd backend
npm install
cd ..
```

### Error: 'vite' is not recognized

**Solution**: Install frontend dependencies:
```powershell
cd frontend
npm install
cd ..
```

### Error: Dependencies not installed

**Solution**: Run the install script:
```powershell
.\install-dependencies.ps1
```

Or manually install in each directory:
```powershell
# Root
npm install

# Backend
cd backend
npm install
cd ..

# Frontend
cd frontend
npm install
cd ..
```

### Error: Node.js not found

**Solution**: Make sure Node.js is installed or run the setup script:
```powershell
.\setup-node.ps1
```

## What Gets Installed

### Root Dependencies
- `concurrently` - Run multiple commands simultaneously

### Backend Dependencies
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `dotenv` - Environment variables
- `jsonwebtoken` - JWT authentication
- `bcryptjs` - Password hashing
- `cors` - CORS middleware
- `multer` - File upload
- `nodemon` - Development server (dev dependency)

### Frontend Dependencies
- `react` - UI library
- `react-dom` - React DOM
- `react-router-dom` - Routing
- `@reduxjs/toolkit` - State management
- `react-redux` - React Redux bindings
- `axios` - HTTP client
- `react-hot-toast` - Notifications
- `@fortawesome/react-fontawesome` - Icons
- `vite` - Build tool (dev dependency)
- `tailwindcss` - CSS framework (dev dependency)

## Next Steps

After installing dependencies:

1. **Configure MongoDB**: Update `backend/.env` with your MongoDB connection string
2. **Start MongoDB**: Make sure MongoDB is running
3. **Run the project**: `npm run dev`
4. **Access the app**:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000/api`

## Notes

- The setup script uses portable Node.js that doesn't require admin privileges
- All dependencies are installed locally in each directory
- The script automatically checks and installs missing dependencies
- If you get errors, make sure all dependencies are installed in all three directories (root, backend, frontend)
