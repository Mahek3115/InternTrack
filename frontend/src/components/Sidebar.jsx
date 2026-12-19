import { NavLink } from 'react-router-dom';
import {
  Briefcase,
  LayoutDashboard,
  PlusCircle,
  X,
} from 'lucide-react';
import logo from '../assets/logo.svg';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/applications', label: 'Applications', icon: Briefcase },
  { to: '/add', label: 'Add Internship', icon: PlusCircle },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <img src={logo} alt="InternTrack" width="36" height="36" />
          <div>
            <div className="sidebar-brand-title">InternTrack</div>
            <div className="sidebar-brand-subtitle">Application Tracker</div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-section-label">Workspace</div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-title">Stay Organized</div>
          <div className="sidebar-footer-text">
            Track every role, interview date, and outcome in one place.
          </div>
        </div>
      </aside>
    </>
  );
}
