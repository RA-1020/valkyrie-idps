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
