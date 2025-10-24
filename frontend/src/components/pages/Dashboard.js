import React, { useContext, useEffect, useState } from 'react';
import NoteContext from '../../context/notes/noteContext';
import NoteItem from '../notes/NoteItem';
import NoteForm from '../notes/NoteForm';

const Dashboard = () => {
  const noteContext = useContext(NoteContext);
  const { notes, filtered, getNotes, loading } = noteContext;
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    getNotes();
    // eslint-disable-next-line
  }, []);

  const categories = ['all', ...new Set(notes.map(note => note.category))];

  const filteredNotes = activeCategory === 'all' 
    ? (filtered || notes)
    : (filtered || notes).filter(note => note.category === activeCategory);

  const [searchTerm, setSearchTerm] = useState('');
  
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };
  
  const searchedNotes = filteredNotes.filter(note => 
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-4">
          <NoteForm />
          <div className="card mt-3">
            <div className="card-header">Categories</div>
            <div className="list-group list-group-flush">
              {categories.map(category => (
                <button
                  key={category}
                  className={`list-group-item list-group-item-action ${
                    activeCategory === category ? 'active' : ''
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="col-md-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2>My Notes</h2>
            <div className="input-group w-50">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search notes..." 
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
          </div>
          {notes.length === 0 && !loading ? (
            <p>No notes found. Add a note to get started!</p>
          ) : searchedNotes.length === 0 ? (
            <p>No notes match your search criteria.</p>
          ) : (
            <div className="row">
              {searchedNotes.map(note => (
                <div className="col-md-6 mb-3" key={note._id}>
                  <NoteItem note={note} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;