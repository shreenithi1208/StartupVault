import React, { useState, useEffect } from 'react';
import '../styles/IdeaForm.css';

const IdeaForm = ({ onSubmit, onCancel, editingIdea }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Tech'
  });

  const categories = ['Tech', 'Health', 'Finance', 'Education', 'E-commerce', 'Social', 'Gaming'];

  useEffect(() => {
    if (editingIdea) {
      setFormData({
        title: editingIdea.title,
        description: editingIdea.description,
        category: editingIdea.category
      });
    }
  }, [editingIdea]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim() && formData.description.trim()) {
      onSubmit(editingIdea ? { ...editingIdea, ...formData } : formData);
      setFormData({ title: '', description: '', category: 'Tech' });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="idea-form">
        <h2>{editingIdea ? 'Edit Idea' : 'Add New Startup Idea'}</h2>
        
        <div className="form-group">
          <label htmlFor="title">Idea Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter your startup idea title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your startup idea in detail"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="cancel-button">
            Cancel
          </button>
          <button type="submit" className="submit-button">
            {editingIdea ? 'Update Idea' : 'Add Idea'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default IdeaForm;