import '../../pages/pagestyle/Admin.css';
import React from 'react';

function Admin() {
  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>
      <p>Welcome, Admin! Manage your system here.</p>

      <div className="admin-actions">
        <button className="admin-button">View Users</button>
        <button className="admin-button">Manage Courses</button>
        <button className="admin-button">View Reports</button>
      </div>
    </div>
  );
}

export default Admin;
