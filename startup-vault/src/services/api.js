const API_BASE_URL = 'http://localhost:5000/api';

const getAuthToken = () => localStorage.getItem('token');

const apiCall = async (endpoint, options = {}) => {
  const token = getAuthToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    ...options
  };

  try {
    console.log('🌐 API Call:', `${API_BASE_URL}${endpoint}`, config);
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error:', response.status, errorText);
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }
    
    const data = await response.json();
    console.log('✅ API Success:', data);
    return data;
  } catch (error) {
    console.error('🚫 Network Error:', error.message);
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Cannot connect to server. Make sure backend is running on http://localhost:5000');
    }
    throw error;
  }
};

export const authAPI = {
  login: (credentials) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  }),
  
  register: (userData) => apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  })
};

export const ideasAPI = {
  getAll: () => apiCall('/ideas'),
  
  create: (idea) => apiCall('/ideas', {
    method: 'POST',
    body: JSON.stringify(idea)
  }),
  
  update: (id, idea) => apiCall(`/ideas/${id}`, {
    method: 'PUT',
    body: JSON.stringify(idea)
  }),
  
  delete: (id) => apiCall(`/ideas/${id}`, {
    method: 'DELETE'
  })
};