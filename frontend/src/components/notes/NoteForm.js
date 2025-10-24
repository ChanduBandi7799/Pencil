import React, { useState, useContext, useEffect } from 'react';
import NoteContext from '../../context/notes/noteContext';

const NoteForm = () => {
  const noteContext = useContext(NoteContext);
  const { addNote, updateNote, current, clearCurrent } = noteContext;
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);

  const [note, setNote] = useState({
    title: '',
    content: '',
    category: 'personal',
    date: new Date().toISOString()
  });

  useEffect(() => {
    if (current !== null) {
      setNote(current);
    } else {
      setNote({
        title: '',
        content: '',
        category: 'personal'
      });
    }

    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window) {
      const recognitionInstance = new window.webkitSpeechRecognition();
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      
      recognitionInstance.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('');
        
        if (event.results[0].isFinal) {
          setNote({ ...note, content: note.content + ' ' + transcript });
        }
      };
      
      setRecognition(recognitionInstance);
    }
  }, [noteContext, current]);

  const { title, content, category } = note;

  const onChange = e => setNote({ ...note, [e.target.name]: e.target.value });
  
  const toggleListening = () => {
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  const onSubmit = e => {
    e.preventDefault();
    if (current === null) {
      addNote(note);
    } else {
      updateNote(note);
    }
    clearAll();
  };

  const clearAll = () => {
    clearCurrent();
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>{current ? 'Edit Note' : 'Add Note'}</h3>
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              name="title"
              value={title}
              onChange={onChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="content" className="form-label">
              Content
            </label>
            <textarea
              className="form-control"
              name="content"
              value={content}
              onChange={onChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="category" className="form-label">
              Category
            </label>
            <select
              className="form-select"
              name="category"
              value={category}
              onChange={onChange}
            >
              <option value="personal">Personal</option>
              <option value="work">Work</option>
              <option value="study">Study</option>
              <option value="important">Important</option>
              <option value="todo">To-Do</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="d-flex align-items-center">
            <button type="submit" className="btn btn-primary">
              {current ? 'Update Note' : 'Add Note'}
            </button>
            {current && (
              <button
                type="button"
                className="btn btn-light ms-2"
                onClick={clearAll}
              >
                Cancel
              </button>
            )}
            <button
              type="button"
              className={`btn ms-2 ${isListening ? 'btn-danger' : 'btn-info'}`}
              onClick={toggleListening}
              disabled={!recognition}
            >
              {isListening ? 'Stop Dictation' : 'Start Dictation'}
              <i className={`ms-2 fas fa-${isListening ? 'microphone-slash' : 'microphone'}`}></i>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteForm;