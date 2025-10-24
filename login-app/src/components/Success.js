
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Success = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card mt-5 border-success">
            <div className="card-body text-center">
              <h1 className="card-title text-success">Login Successful!</h1>
              <p className="card-text">Welcome to the application.</p>
              <Link to="/profile" className="btn btn-info mt-3">Go to Profile</Link>
              <Link to="/chat" className="btn btn-success mt-3 ms-3">Go to Chat</Link>
              <button onClick={handleLogout} className="btn btn-primary mt-3 ms-3">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
