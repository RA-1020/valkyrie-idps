"use client";

import "../../styles/settings.css";

export default function Settings() {
  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>System Settings</h1>
        <p>Configure system rules, manage users, and set notification preferences.</p>
      </div>

      <div className="section">
        <h2>Rule Updates</h2>
        <div className="rule-update-item">
          <div className="rule-info">
            <div className="rule-details">
              <p className="rule-title">Update Rules</p>
              <p className="last-updated">Last updated: Not available</p>
            </div>
            <div className="rule-action">
              <button className="btn btn-secondary">Check for Updates</button>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>User Management</h2>
        <div className="table-container">
          <div className="table-wrapper">
            <table className="user-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={4} className="no-users">No users available</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="section-actions">
          <button className="btn btn-primary">Add User</button>
        </div>
      </div>

      <div className="section">
        <h2>Notification Preferences</h2>
        
        <div className="form-group">
          <label htmlFor="email_notifications">Email Notifications</label>
          <select id="email_notifications" className="form-select">
            <option value="enabled">Enabled</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="sms_notifications">SMS Notifications</label>
          <select id="sms_notifications" className="form-select">
            <option value="enabled">Enabled</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>
      </div>

      <div className="section">
        <h2>Reports and Logs</h2>
        <div className="section-actions">
          <button className="btn btn-primary">Export Reports</button>
          <button className="btn btn-primary">Manage Logs</button>
        </div>
      </div>
    </div>
  );
}
