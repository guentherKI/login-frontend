
import React from 'react';

const Profile = () => {
  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card mt-5">
            <div className="card-body">
              <h1 className="card-title">Profile</h1>
              <p className="card-text">This is a protected page. You can only see this if you are logged in.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
