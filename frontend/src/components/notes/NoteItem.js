import React, { useContext } from 'react';
import NoteContext from '../../context/notes/noteContext';

const NoteItem = ({ note }) => {
  const noteContext = useContext(NoteContext);
  const { deleteNote, setCurrent, clearCurrent } = noteContext;

  const { _id, title, content, category, date } = note;

  const onDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(_id);
      clearCurrent();
    }
  };

  // Get card color based on category
  const getCategoryColor = (cat) => {
    switch(cat) {
      case 'important': return 'border-danger';
      case 'work': return 'border-primary';
      case 'study': return 'border-info';
      case 'todo': return 'border-warning';
      default: return '';
    }
  };

  return (
    <div className={`card ${getCategoryColor(category)}`}>
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">{title}</h5>
        <span className={`badge ${category === 'important' ? 'bg-danger' : category === 'todo' ? 'bg-warning' : 'bg-primary'}`}>
          {category}
        </span>
      </div>
      <div className="card-body">
        <p className="card-text">{content}</p>
        <p className="text-muted small">
          Created: {new Date(date).toLocaleString()} 
          <span className="badge bg-secondary ms-2">{Math.floor((new Date() - new Date(date)) / (1000 * 60))} min ago</span>
        </p>
      </div>
      <div className="card-footer">
        <button
          className="btn btn-primary btn-sm me-2"
          onClick={() => setCurrent(note)}
        >
          Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteItem;