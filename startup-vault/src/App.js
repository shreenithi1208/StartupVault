import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import IdeaForm from './components/IdeaForm';
import IdeaList from './components/IdeaList';
import Auth from './components/Auth';
import { ideasAPI } from './services/api';
import './styles/App.css';

function App() {
  const [ideas, setIdeas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingIdea, setEditingIdea] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing user session
  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    const token = localStorage.getItem('token');
    if (currentUser && token) {
      const userData = JSON.parse(currentUser);
      setUser(userData);
      setIsAuthenticated(true);
    }
  }, []);

  // Load ideas from backend
  useEffect(() => {
    if (user) {
      loadIdeas();
    }
  }, [user]);

  const loadIdeas = async () => {
    try {
      const ideas = await ideasAPI.getAll();
      setIdeas(ideas);
    } catch (error) {
      console.error('Error loading ideas:', error);
    }
  };

  const addIdea = async (idea) => {
    try {
      const newIdea = await ideasAPI.create(idea);
      setIdeas([newIdea, ...ideas]);
      setShowForm(false);
    } catch (error) {
      alert(error.message);
    }
  };

  const updateIdea = async (updatedIdea) => {
    try {
      const updated = await ideasAPI.update(updatedIdea._id, updatedIdea);
      setIdeas(ideas.map(idea => 
        idea._id === updated._id ? updated : idea
      ));
      setEditingIdea(null);
      setShowForm(false);
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteIdea = async (id) => {
    try {
      await ideasAPI.delete(id);
      setIdeas(ideas.filter(idea => idea._id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  const startEditing = (idea) => {
    setEditingIdea(idea);
    setShowForm(true);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    setUser(null);
    setIsAuthenticated(false);
    setIdeas([]);
    setShowForm(false);
    setEditingIdea(null);
  };

  const filteredIdeas = ideas.filter(idea => {
    const matchesSearch = idea.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === '' || idea.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  if (!isAuthenticated) {
    return (
      <div className={`app ${darkMode ? 'dark' : ''}`}>
        <Auth onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Navbar 
        onAddClick={() => setShowForm(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filterCategory={filterCategory}
        onFilterChange={setFilterCategory}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        user={user}
        onLogout={handleLogout}
      />
      
      {!showForm && ideas.length === 0 && (
        <div className="landing-page">
          <div className="hero">
            <h1>Startup Idea Vault</h1>
            <p>Capture, organize, and nurture your next big idea</p>
            <button 
              className="cta-button"
              onClick={() => setShowForm(true)}
            >
              Add Your First Idea
            </button>
          </div>
        </div>
      )}

      {showForm && (
        <IdeaForm
          onSubmit={editingIdea ? updateIdea : addIdea}
          onCancel={() => {
            setShowForm(false);
            setEditingIdea(null);
          }}
          editingIdea={editingIdea}
        />
      )}

      {!showForm && ideas.length > 0 && (
        <IdeaList
          ideas={filteredIdeas}
          onEdit={startEditing}
          onDelete={deleteIdea}
        />
      )}
    </div>
  );
}

export default App;