# Backend Setup Instructions

## Prerequisites
1. **Node.js** (v14 or higher)
2. **MongoDB** installed locally or MongoDB Atlas account
3. **MongoDB Compass** (optional, for GUI)

## Step 1: Install MongoDB
### Option A: Local Installation
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Install and start MongoDB service
3. Default connection: `mongodb://localhost:27017`

### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/atlas
2. Create a free cluster
3. Get connection string and update `.env` file

## Step 2: Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm run dev
```

## Step 3: Frontend Setup
```bash
# Navigate to frontend directory
cd startup-vault

# Install axios for API calls (if not already installed)
npm install axios

# Start React app
npm start
```

## Step 4: Test the Application
1. Backend runs on: http://localhost:5000
2. Frontend runs on: http://localhost:3000
3. Create a new account and test CRUD operations

## Environment Variables (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/startup-vault
JWT_SECRET=your-super-secret-jwt-key-here
```

## API Endpoints
- POST /api/auth/register - User registration
- POST /api/auth/login - User login
- GET /api/ideas - Get user's ideas
- POST /api/ideas - Create new idea
- PUT /api/ideas/:id - Update idea
- DELETE /api/ideas/:id - Delete idea

## Troubleshooting
1. **MongoDB Connection Error**: Ensure MongoDB is running
2. **CORS Error**: Backend includes CORS middleware
3. **JWT Error**: Check JWT_SECRET in .env file
4. **Port Conflicts**: Change PORT in .env if needed