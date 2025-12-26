import React from 'react';
import IdeaCard from './IdeaCard';
import '../styles/IdeaList.css';

const IdeaList = ({ ideas, onEdit, onDelete }) => {
  if (ideas.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-content">
          <h2>No ideas found</h2>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      </div>
    );
  }

  return (
    <div className="ideas-container">
      <div className="ideas-grid">
        {ideas.map(idea => (
          <IdeaCard
            key={idea._id}
            idea={idea}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default IdeaList;