import React, { useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthContext from '../../context/auth/authContext';

const AuthSuccess = () => {
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const { setTokenFromUrl } = authContext;

  useEffect(() => {
    // Get token from URL
    const query = new URLSearchParams(location.search);
    const token = query.get('token');

    if (token) {
      setTokenFromUrl(token);
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  }, [location, navigate, setTokenFromUrl]);

  return (
    <div className="text-center mt-5">
      <h2>Authentication Successful</h2>
      <p>Redirecting to dashboard...</p>
    </div>
  );
};

export default AuthSuccess;