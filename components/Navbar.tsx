"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/dashboard" && pathname === "/dashboard") return true;
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && path !== "/dashboard" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-brand">
          <svg className="logo-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#6366f1" stroke="#818cf8" strokeWidth="1.5" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="brand-text">Valkyrie</span>
        </div>

        {/* Navigation Links */}
        <div className="navbar-nav">
          <Link
            href="/dashboard"
            className={`nav-link ${isActive("/dashboard") ? "active" : ""}`}
          >
            Dashboard
          </Link>
          <Link
            href="/alerts"
            className={`nav-link ${isActive("/alerts") ? "active" : ""}`}
          >
            Alerts
          </Link>
          <Link
            href="/reports"
            className={`nav-link ${isActive("/reports") ? "active" : ""}`}
          >
            Reports
          </Link>
          <Link
            href="/settings"
            className={`nav-link ${isActive("/settings") ? "active" : ""}`}
          >
            Settings
          </Link>
        </div>

        {/* Right Side Icons */}
        <div className="navbar-right">
          <button className="icon-btn notification-btn" title="Notifications">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </button>

          <div className="user-menu">
            <button className="user-avatar" title="User Menu">
              U
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
