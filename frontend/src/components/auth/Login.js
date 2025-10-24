import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/auth/authContext';

const Login = () => {
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  const { login, error, clearErrors, isAuthenticated } = authContext;

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const [user, setUser] = useState({
    email: '',
    password: ''
  });

  const { email, password } = user;

  const onChange = e => setUser({ ...user, [e.target.name]: e.target.value });

  const onSubmit = e => {
    e.preventDefault();
    login({
      email,
      password
    });
  };

  return (
    <div className='form-container'>
      <h1 className='text-primary text-center'>
        Account <span className='text-dark'>Login</span>
      </h1>
      <form onSubmit={onSubmit}>
        <div className='form-group mb-3'>
          <label htmlFor='email'>Email Address</label>
          <input
            id='email'
            type='email'
            name='email'
            value={email}
            onChange={onChange}
            className='form-control'
            required
          />
        </div>
        <div className='form-group mb-3'>
          <label htmlFor='password'>Password</label>
          <input
            id='password'
            type='password'
            name='password'
            value={password}
            onChange={onChange}
            className='form-control'
            required
          />
        </div>
        <input
          type='submit'
          value='Login'
          className='btn btn-primary btn-block w-100'
        />
      </form>
      <div className='text-center mt-3'>
        <p>
          Don't have an account? <Link to='/register'>Register</Link>
        </p>
        <div className='mt-3'>
          <a href='http://localhost:5000/api/auth/google' className='btn btn-danger'>
            <i className='fab fa-google'></i> Login with Google
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;