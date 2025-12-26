const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Test route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Server is running',
    message: 'Backend is working!',
    timestamp: new Date().toISOString()
  });
});

// Test auth route
app.post('/api/auth/register', (req, res) => {
  console.log('📝 Registration attempt:', req.body);
  res.json({
    message: 'Test registration successful',
    user: { id: 1, name: 'Test User', email: 'test@test.com' },
    token: 'test-token'
  });
});

app.post('/api/auth/login', (req, res) => {
  console.log('🔑 Login attempt:', req.body);
  res.json({
    message: 'Test login successful',
    user: { id: 1, name: 'Test User', email: 'test@test.com' },
    token: 'test-token'
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Test Server running on http://localhost:${PORT}`);
  console.log('📊 Health check: http://localhost:' + PORT + '/api/health');
  console.log('✅ Server is ready for testing');
});