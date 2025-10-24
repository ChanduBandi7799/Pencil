import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './components/pages/Home';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/pages/Dashboard';
import AuthSuccess from './components/auth/AuthSuccess';
import PrivateRoute from './components/routing/PrivateRoute';
import Alerts from './components/layout/Alerts';

import AuthState from './context/auth/AuthState';
import NoteState from './context/notes/NoteState';
import AlertState from './context/alert/AlertState';
import setAuthToken from './utils/setAuthToken';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Load token into global headers
if (localStorage.token) {
  setAuthToken(localStorage.token);
}

const App = () => {
  return (
    <AuthState>
      <NoteState>
        <AlertState>
          <Router>
            <div className="App">
              <Navbar />
              <div className="container mt-4">
                <Alerts />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/auth/success" element={<AuthSuccess />} />
                  <Route
                    path="/dashboard"
                    element={
                      <PrivateRoute>
                        <Dashboard />
                      </PrivateRoute>
                    }
                  />
                </Routes>
              </div>
            </div>
          </Router>
        </AlertState>
      </NoteState>
    </AuthState>
  );
};

export default App;
