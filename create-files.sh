#!/bin/bash

# Alerts Page
cat > app/alerts/page.tsx << 'ALERTSEOF'
"use client";

import { useState } from "react";
import "../../styles/alerts.css";

export default function Alerts() {
  return (
    <div className="alerts-container">
      <div className="alerts-header">
        <h1>Alerts</h1>
        <p>Comprehensive list of security alerts with filtering and sorting options.</p>
      </div>

      <div className="filter-controls">
        <button className="filter-btn" data-filter="severity">
          <span>Severity</span>
          <svg className="caret-icon" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path>
          </svg>
        </button>
        <button className="filter-btn" data-filter="timestamp">
          <span>Timestamp</span>
          <svg className="caret-icon" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path>
          </svg>
        </button>
        <button className="filter-btn" data-filter="source_ip">
          <span>Source IP</span>
          <svg className="caret-icon" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path>
          </svg>
        </button>
        <button className="filter-btn" data-filter="destination_ip">
          <span>Destination IP</span>
          <svg className="caret-icon" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path>
          </svg>
        </button>
        <button className="filter-btn" data-filter="description">
          <span>Description</span>
          <svg className="caret-icon" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path>
          </svg>
        </button>
      </div>

      <div className="table-container">
        <div className="table-wrapper">
          <table className="alerts-table">
            <thead>
              <tr>
                <th className="col-timestamp">Timestamp</th>
                <th className="col-severity">Severity</th>
                <th className="col-source-ip">Source IP</th>
                <th className="col-destination-ip">Destination IP</th>
                <th className="col-description">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="no-alerts">No alerts found</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
ALERTSEOF

# Settings Page
cat > app/settings/page.tsx << 'SETTINGSEOF'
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
SETTINGSEOF

chmod +x create-files.sh
