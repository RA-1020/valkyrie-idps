'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Papa from 'papaparse';
import '../../styles/dashboard.css';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

interface TrafficData {
  timestamp: string;
  bytes: number;
  application: string;
}

interface SecurityEvent {
  timestamp: string;
  severity: string;
  eventType: string;
  sourceIp: string;
  destinationIp: string;
  description: string;
}

export default function Dashboard() {
  const [trafficData, setTrafficData] = useState<TrafficData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load and parse CSV data
    fetch('/data/network_traffic.csv')
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          dynamicTyping: true,
          complete: (results) => {
            setTrafficData(results.data as TrafficData[]);
            setLoading(false);
          },
        });
      });
  }, []);

  // Mock security events data
  const securityEvents: SecurityEvent[] = [
    {
      timestamp: '2024-01-15 14:30:00',
      severity: 'High',
      eventType: 'Intrusion Attempt',
      sourceIp: '192.168.1.120',
      destinationIp: '172.16.0.5',
      description: 'Possible SQL injection attack',
    },
    {
      timestamp: '2024-01-15 15:15:00',
      severity: 'Medium',
      eventType: 'Malware Detected',
      sourceIp: '192.168.1.150',
      destinationIp: '192.168.1.200',
      description: 'Trojan horse detected in email attachment',
    },
    {
      timestamp: '2024-01-15 16:00:00',
      severity: 'Low',
      eventType: 'Unauthorized Access',
      sourceIp: '10.0.0.50',
      destinationIp: '192.168.1.10',
      description: 'Failed login attempt from external IP',
    },
    {
      timestamp: '2024-01-15 17:45:00',
      severity: 'Medium',
      eventType: 'DDoS Attack',
      sourceIp: '203.0.113.45',
      destinationIp: '192.168.1.50',
      description: 'Denial of service attack detected',
    },
    {
      timestamp: '2024-01-15 18:30:00',
      severity: 'High',
      eventType: 'Data Breach',
      sourceIp: '172.16.0.10',
      destinationIp: '192.168.1.100',
      description: 'Sensitive data exfiltration detected',
    },
  ];

  // Calculate traffic volume over time
  const getTrafficOverTime = () => {
    if (trafficData.length === 0) return { x: [], y: [] };

    const hourlyData: { [key: string]: number } = {};
    
    trafficData.forEach((item) => {
      if (item.timestamp && item.bytes) {
        const hour = item.timestamp.split(':')[0];
        hourlyData[hour] = (hourlyData[hour] || 0) + item.bytes / (1024 * 1024 * 1024);
      }
    });

    return {
      x: Object.keys(hourlyData),
      y: Object.values(hourlyData),
    };
  };

  // Calculate top applications by bandwidth
  const getTopApplications = () => {
    if (trafficData.length === 0) return { x: [], y: [] };

    const appData: { [key: string]: number } = {};
    
    trafficData.forEach((item) => {
      if (item.application && item.bytes) {
        appData[item.application] = (appData[item.application] || 0) + item.bytes / (1024 * 1024 * 1024);
      }
    });

    const sorted = Object.entries(appData)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      x: sorted.map(([app]) => app),
      y: sorted.map(([, bytes]) => bytes),
    };
  };

  const trafficOverTime = getTrafficOverTime();
  const topApplications = getTopApplications();

  const totalTraffic = trafficData.reduce((sum, item) => sum + (item.bytes || 0), 0) / (1024 * 1024 * 1024);

  return (
    <div className="layout-container">
      <div className="content-wrapper">
        {/* Header Section */}
        <div className="header-section">
          <div className="header-content">
            <h1 className="page-title">Dashboard</h1>
            <p className="page-description">Overview of network activity and security status</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="stats-section">
          <div className="stat-card">
            <p className="stat-label">Total Traffic</p>
            <p className="stat-value">12.5 GB</p>
            <p className="stat-change stat-change-positive">+5%</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Security Alerts</p>
            <p className="stat-value">47</p>
            <p className="stat-change stat-change-negative">-12%</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">System Uptime</p>
            <p className="stat-value">99.8%</p>
            <p className="stat-change stat-change-positive">+0.2%</p>
          </div>
        </div>

        {/* Network Traffic Section */}
        <h2 className="section-title">Network Traffic</h2>
        
        <div className="charts-section">
          {/* Traffic Volume Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <p className="chart-title">Traffic Volume Over Time</p>
              <p className="chart-value">2.3 GB</p>
              <div className="chart-meta">
                <p className="chart-period">Last 24 Hours</p>
                <p className="chart-change chart-change-positive">+10%</p>
              </div>
            </div>
            
            <div className="chart-container">
              <Plot
                data={[
                  {
                    x: trafficOverTime.x.length > 0 ? trafficOverTime.x : ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
                    y: trafficOverTime.y.length > 0 ? trafficOverTime.y : [1.2, 1.8, 1.5, 1.0, 2.0, 2.3, 1.7],
                    type: 'scatter',
                    mode: 'lines',
                    line: { color: '#6b7280', width: 2 },
                    fill: 'none',
                  },
                ]}
                layout={{
                  autosize: true,
                  margin: { l: 40, r: 20, t: 10, b: 30 },
                  xaxis: { 
                    showgrid: false, 
                    zeroline: false,
                    showticklabels: true,
                    tickfont: { color: '#9cabba', size: 10 },
                    color: '#9cabba'
                  },
                  yaxis: { 
                    showgrid: false, 
                    zeroline: false,
                    showticklabels: false
                  },
                  plot_bgcolor: 'transparent',
                  paper_bgcolor: 'transparent',
                }}
                config={{ displayModeBar: false }}
                style={{ width: '100%', height: '200px' }}
              />
            </div>
          </div>

          {/* Top Applications Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <p className="chart-title">Top Applications by Bandwidth</p>
              <p className="chart-value">1.8 GB</p>
              <div className="chart-meta">
                <p className="chart-period">Last 24 Hours</p>
                <p className="chart-change chart-change-negative">-5%</p>
              </div>
            </div>
            
            <div className="bar-chart-container">
              {(topApplications.x.length > 0 ? topApplications.x.slice(0, 5) : ['App 1', 'App 2', 'App 3', 'App 4', 'App 5']).map((app, index) => {
                const dataValues = topApplications.y.length > 0 ? topApplications.y : [0.5, 0.7, 0.9, 1.0, 1.4];
                const maxValue = Math.max(...dataValues);
                const percentage = (dataValues[index] / maxValue) * 100;
                return (
                  <div key={index} className="bar-item">
                    <div className="bar" style={{ height: `${percentage}%` }}></div>
                    <p className="bar-label">{typeof app === 'string' ? (app.length > 6 ? `App ${index + 1}` : app) : `App ${index + 1}`}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Security Events Section */}
        <h2 className="section-title">Security Events</h2>
        
        <div className="events-section">
          <div className="events-table-container">
            <table className="events-table">
              <thead>
                <tr className="table-header">
                  <th className="col-timestamp">Timestamp</th>
                  <th className="col-severity">Severity</th>
                  <th className="col-event-type">Event Type</th>
                  <th className="col-source-ip">Source IP</th>
                  <th className="col-destination-ip">Destination IP</th>
                  <th className="col-description">Description</th>
                </tr>
              </thead>
              <tbody>
                {securityEvents.map((event, index) => (
                  <tr key={index} className="table-row">
                    <td className="col-timestamp">{event.timestamp}</td>
                    <td className="col-severity">
                      <button className={`severity-badge severity-${event.severity.toLowerCase()}`}>
                        <span className="severity-text">{event.severity}</span>
                      </button>
                    </td>
                    <td className="col-event-type">{event.eventType}</td>
                    <td className="col-source-ip">{event.sourceIp}</td>
                    <td className="col-destination-ip">{event.destinationIp}</td>
                    <td className="col-description">{event.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
