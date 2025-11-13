# MongoDB Setup Guide

## Quick Setup Options

### Option 1: MongoDB Atlas (Cloud - Recommended) ✅

1. **Create a free MongoDB Atlas account**:
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for a free account
   - Create a free cluster (M0)

2. **Get your connection string**:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Replace `<dbname>` with `loom-clone`

3. **Update your `.env` file** in `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/loom-clone?retryWrites=true&w=majority
   ```

4. **Whitelist your IP address**:
   - In MongoDB Atlas, go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Or add your specific IP address

### Option 2: Local MongoDB Installation

1. **Download MongoDB Community Server**:
   - Go to https://www.mongodb.com/try/download/community
   - Download and install MongoDB Community Server

2. **Start MongoDB**:
   
   **Windows (Service)**:
   - MongoDB should start automatically as a service
   - Check if MongoDB service is running in Services
   - Or start manually: `net start MongoDB`
   
   **Windows (Manual)**:
   ```cmd
   mongod --dbpath C:\data\db
   ```
   (Make sure the directory exists: `mkdir C:\data\db`)
   
   **Mac/Linux**:
   ```bash
   mongod
   ```

3. **Update your `.env` file** in `backend/.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/loom-clone
   ```

## Create .env File

Create a `.env` file in the `backend` directory:

1. **Copy the example file** (if it exists):
   ```cmd
   copy .env.example .env
   ```

2. **Or create a new `.env` file** with this content:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/loom-clone
   # For MongoDB Atlas (cloud), use:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/loom-clone?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   NODE_ENV=development
   STORAGE_TYPE=local
   FRONTEND_URL=http://localhost:5173
   ```

3. **Update `MONGODB_URI`** with your MongoDB connection string

## Verify Setup

After setting up MongoDB:

1. **Restart the server**:
   ```cmd
   npm run dev
   ```

2. **Check the console** for:
   - ✅ `MongoDB connected` - Success!
   - ❌ `MongoDB connection error` - Check your connection string

## Troubleshooting

### Error: connect ECONNREFUSED 127.0.0.1:27017

**Solution**: MongoDB is not running on your local machine.

**Options**:
1. Start MongoDB locally (see Option 2 above)
2. Use MongoDB Atlas (cloud) - see Option 1 above (Recommended)
3. Use Docker: `docker run -d -p 27017:27017 --name mongodb mongo:latest`

### Error: Authentication failed

**Solution**: Check your MongoDB connection string:
- Make sure the password is correct
- Make sure the username is correct
- Make sure you've whitelisted your IP address (for Atlas)

### Error: Network access denied

**Solution**: For MongoDB Atlas:
1. Go to "Network Access" in MongoDB Atlas
2. Add your IP address or allow access from anywhere
3. Wait a few minutes for changes to propagate

## Next Steps

After MongoDB is connected:
1. The server will continue running
2. Database features (authentication, video upload, etc.) will work
3. You can create accounts and upload videos

## Notes

- The server will continue running even if MongoDB is not connected
- Database features will not work without MongoDB
- For development, MongoDB Atlas free tier is recommended (no installation needed)
- For production, always use MongoDB Atlas or a managed MongoDB service
