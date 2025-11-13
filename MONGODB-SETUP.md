# MongoDB Setup Guide

## Quick Setup Options

### Option 1: MongoDB Atlas (Cloud - Recommended)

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

3. **Update your `.env` file**:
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
   - Follow the installation wizard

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
   
   Or if installed via Homebrew:
   ```bash
   brew services start mongodb-community
   ```

3. **Verify MongoDB is running**:
   ```cmd
   mongo --version
   ```
   
   Or test connection:
   ```cmd
   mongosh
   ```

4. **Update your `.env` file** (if needed):
   ```env
   MONGODB_URI=mongodb://localhost:27017/loom-clone
   ```

### Option 3: MongoDB with Docker (Alternative)

1. **Install Docker Desktop**:
   - Download from https://www.docker.com/products/docker-desktop
   - Install and start Docker Desktop

2. **Run MongoDB container**:
   ```cmd
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

3. **Verify MongoDB is running**:
   ```cmd
   docker ps
   ```

## Troubleshooting

### Error: connect ECONNREFUSED 127.0.0.1:27017

**Solution**: MongoDB is not running on your local machine.

**Options**:
1. Start MongoDB locally (see Option 2 above)
2. Use MongoDB Atlas (cloud) - see Option 1 above
3. Use Docker (see Option 3 above)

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

### MongoDB Service Won't Start

**Windows**:
1. Open Services (services.msc)
2. Find "MongoDB" service
3. Right-click and select "Start"
4. If it fails, check the MongoDB log file

**Mac/Linux**:
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB
brew services start mongodb-community
# or
mongod --dbpath /path/to/data
```

## Quick Test

After setting up MongoDB, test the connection:

1. **Update `.env` file** with your MongoDB connection string
2. **Restart the server**:
   ```cmd
   npm run dev
   ```
3. **Check the console** for:
   - ✅ `MongoDB connected` - Success!
   - ❌ `MongoDB connection error` - Check your connection string

## Production Setup

For production:
1. Use MongoDB Atlas (recommended)
2. Use a strong password
3. Whitelist only necessary IP addresses
4. Enable authentication
5. Use connection string with authentication
6. Enable SSL/TLS
7. Set up backups

## Environment Variables

Update `backend/.env`:

```env
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/loom-clone

# MongoDB Atlas (Cloud)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/loom-clone?retryWrites=true&w=majority
```

## Notes

- The server will continue running even if MongoDB is not connected
- Database features (authentication, video upload, etc.) will not work without MongoDB
- For development, MongoDB Atlas free tier is recommended (no installation needed)
- For production, always use MongoDB Atlas or a managed MongoDB service
