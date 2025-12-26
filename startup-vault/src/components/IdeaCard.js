import React from 'react';
import '../styles/IdeaCard.css';

const IdeaCard = ({ idea, onEdit, onDelete }) => {
  const getCategoryColor = (category) => {
    const colors = {
      Tech: '#3b82f6',
      Health: '#10b981',
      Finance: '#f59e0b',
      Education: '#8b5cf6',
      'E-commerce': '#ef4444',
      Social: '#06b6d4',
      Gaming: '#f97316'
    };
    return colors[category] || '#6b7280';
  };

  return (
    <div className="idea-card">
      <div className="card-header">
        <h3 className="idea-title">{idea.title}</h3>
        <span 
          className="category-badge"
          style={{ backgroundColor: getCategoryColor(idea.category) }}
        >
          {idea.category}
        </span>
      </div>
      
      <p className="idea-description">{idea.description}</p>
      
      <div className="card-footer">
        <span className="date-created">Created: {new Date(idea.createdAt).toLocaleDateString()}</span>
        <div className="card-actions">
          <button 
            onClick={() => onEdit(idea)}
            className="edit-button"
          >
            ✏️ Edit
          </button>
          <button 
            onClick={() => onDelete(idea._id)}
            className="delete-button"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;