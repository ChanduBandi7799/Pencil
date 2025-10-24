import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-8 text-center">
          <h1 className="display-4 mb-4">Welcome to Pencil</h1>
          <p className="lead">
            <em>just note it</em> - A simple and powerful application to manage your notes
          </p>
          <div className="d-grid gap-2 d-md-block mt-4">
            <Link to="/login" className="btn btn-primary me-md-2">
              Login
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Register
            </Link>
          </div>
          <div className="mt-5">
            <h3>Features</h3>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">Create and manage notes</li>
              <li className="list-group-item">Categorize your notes</li>
              <li className="list-group-item">Search functionality</li>
              <li className="list-group-item">Secure authentication</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;