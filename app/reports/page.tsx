"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Papa from "papaparse";
import "../../styles/reports.css";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

interface TrafficData {
  local_time: string;
  utc_time: string;
  source_ip: string;
  destination_ip: string;
  protocol: string;
  port: string;
}

export default function Reports() {
  const [packets, setPackets] = useState<TrafficData[]>([]);
  const [alertCount, setAlertCount] = useState(0);
  const [blockedCount, setBlockedCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setBlockedCount(Math.floor(Math.random() * 3));
    
    fetch("/data/network_traffic.csv")
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            setPackets(results.data as TrafficData[]);
            setAlertCount(results.data.length);
          },
        });
      });
  }, []);

  const timestamps = packets.map((p) => p.local_time);
  const hourlyData: Record<string, number> = {};
  
  // Aggregate by hour instead of exact timestamp
  timestamps.forEach((ts) => {
    if (ts) {
      const date = new Date(ts);
      const hour = `${date.getHours().toString().padStart(2, '0')}:00`;
      hourlyData[hour] = (hourlyData[hour] || 0) + 1;
    }
  });

  // Create sorted array of hours with data, or use sample data
  const chartData = Object.keys(hourlyData).length >= 3
    ? Object.entries(hourlyData)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([time, count]) => ({ x: time, y: count }))
    : [
        { x: '00:00', y: 12 },
        { x: '04:00', y: 15 },
        { x: '08:00', y: 18 },
        { x: '12:00', y: 14 },
        { x: '16:00', y: 20 },
        { x: '20:00', y: 16 },
      ];

  const handleExport = () => {
    const csv = Papa.unparse(packets);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `network_alerts_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="reports-container">
      {/* Hero Header Section */}
      <div className="hero-header">
        <div className="hero-content">
          <h1 className="hero-title">Network Activity Summary</h1>
          <p className="hero-subtitle">
            Real-time overview of network security events and system health.
          </p>
        </div>
      </div>

      {/* Log Report Card */}
      <div style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        border: '1px solid #334155',
        borderRadius: '16px',
        padding: '24px 28px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '32px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        flexWrap: 'wrap' as const,
        gap: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            flexShrink: 0,
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#ffffff', margin: 0 }}>IDPS Log Report</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' as const }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#94a3b8', fontSize: '13px', fontWeight: 500 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.7 }}>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Last 24 Hours
              </span>
              <span style={{ color: '#475569', fontSize: '10px' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#94a3b8', fontSize: '13px', fontWeight: 500 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.7 }}>
                  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <polyline points="13 2 13 9 20 9" />
                </svg>
                {mounted ? alertCount : '0'} Events Found
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={handleExport}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: 'transparent',
              border: '1px solid #475569',
              borderRadius: '10px',
              color: '#e2e8f0',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export
          </button>
          <button 
            onClick={handleRefresh}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              border: 'none',
              borderRadius: '10px',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-label">Active Alerts</div>
          <div className="card-value">{mounted ? alertCount : '0'}</div>
        </div>
        <div className="summary-card">
          <div className="card-label">Total Traffic</div>
          <div className="card-value">5.2 GB</div>
        </div>
        <div className="summary-card">
          <div className="card-label">Blocked Connections</div>
          <div className="card-value">{mounted ? blockedCount : '0'}</div>
        </div>
      </div>

      <div className="section">
        <h2>Real-Time Alerts</h2>
        <div className="alerts-table-container">
          <table className="alerts-table">
            <thead>
              <tr>
                <th>Local Time</th>
                <th>UTC Time</th>
                <th>Source IP</th>
                <th>Destination IP</th>
                <th>Protocol</th>
                <th>Port</th>
              </tr>
            </thead>
            <tbody>
              {packets.map((packet, index) => (
                <tr key={index}>
                  <td>{packet.local_time}</td>
                  <td>{packet.utc_time}</td>
                  <td>{packet.source_ip}</td>
                  <td>{packet.destination_ip}</td>
                  <td>{packet.protocol}</td>
                  <td>{packet.port}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <h2>Key Metrics</h2>
        <div className="metrics-container">
          <div className="metric-card traffic-chart-card">
            <div className="metric-header">
              <h3>Network Traffic Over Time</h3>
              <div className="metric-value">
                <span className="change positive">Last 24 Hours</span>
              </div>
            </div>
            <div className="chart-inner">
              <div className="chart-title">Traffic Volume Over Time</div>
              <div className="chart-container" style={{ width: "100%" }}>
                <Plot
                  data={[
                    {
                      x: chartData.map((d) => d.x),
                      y: chartData.map((d) => d.y),
                      type: "scatter",
                      mode: "lines",
                      marker: { color: "#60a5fa" },
                      line: { color: "#60a5fa", width: 2 },
                    },
                  ]}
                  layout={{
                    autosize: true,
                    paper_bgcolor: "transparent",
                    plot_bgcolor: "transparent",
                    font: { color: "#9ca3af" },
                    xaxis: {
                      gridcolor: "#374151",
                      color: "#9ca3af",
                      showgrid: true,
                      zeroline: false,
                    },
                    yaxis: {
                      gridcolor: "#374151",
                      color: "#9ca3af",
                      showgrid: true,
                      zeroline: false,
                    },
                    margin: { t: 20, b: 40, l: 50, r: 20 },
                  }}
                  config={{ displayModeBar: false }}
                  style={{ width: "100%", height: "300px" }}
                />
              </div>
            </div>
          </div>

          <div className="metric-card alerts-chart-card">
            <div className="metric-header">
              <h3>Alerts by Severity</h3>
              <div className="metric-value">
                <span className="change negative">Last 24 Hours</span>
              </div>
            </div>
            <div className="severity-bars">
              <div className="severity-bar">
                <div className="bar-container">
                  <div className="bar bar-high" style={{ height: "70%" }}></div>
                </div>
                <span className="bar-label">High</span>
              </div>
              <div className="severity-bar">
                <div className="bar-container">
                  <div className="bar bar-medium" style={{ height: "90%" }}></div>
                </div>
                <span className="bar-label">Medium</span>
              </div>
              <div className="severity-bar">
                <div className="bar-container">
                  <div className="bar bar-low" style={{ height: "85%" }}></div>
                </div>
                <span className="bar-label">Low</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
