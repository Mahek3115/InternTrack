import { Link } from 'react-router-dom';
import { Menu, Plus } from 'lucide-react';

export default function Topbar({ title, subtitle, apiStatus, onOpenMenu }) {
  const pillClass =
    apiStatus === 'online'
      ? 'api-status-pill online'
      : apiStatus === 'offline'
        ? 'api-status-pill offline'
        : 'api-status-pill';

  const pillLabel =
    apiStatus === 'online'
      ? 'API & DB Connected'
      : apiStatus === 'offline'
        ? 'API Disconnected'
        : 'Checking API...';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div style={{ minWidth: 0 }}>
          <h1 className="topbar-title">{title}</h1>
          {subtitle && <p className="topbar-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="topbar-right">
        <div className={pillClass} title={pillLabel}>
          <span className="status-dot" />
          <span className="status-label">{pillLabel}</span>
        </div>
        <Link to="/add" className="btn btn-primary">
          <Plus size={16} />
          <span>Add Internship</span>
        </Link>
      </div>
    </header>
  );
}
