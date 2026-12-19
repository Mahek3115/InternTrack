import { Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Pencil,
  Trash2,
  Wallet,
  Laptop,
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatDisplayDate } from '../services/formatters';

function getCompanyInitial(companyName) {
  return companyName?.trim()?.charAt(0)?.toUpperCase() || '?';
}

export default function ApplicationTable({
  internships,
  viewMode = 'table',
  onDeleteRequest,
}) {
  if (viewMode === 'cards') {
    return (
      <div className="cards-grid">
        {internships.map((item) => (
          <article key={item._id} className="app-card">
            <div className="app-card-header">
              <div className="company-cell" style={{ minWidth: 0 }}>
                <div className="company-avatar" aria-hidden="true">
                  {getCompanyInitial(item.companyName)}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="company-name" title={item.companyName}>
                    {item.companyName}
                  </div>
                  <div className="role-name" title={item.jobRole}>
                    {item.jobRole}
                  </div>
                </div>
              </div>
              <StatusBadge status={item.status} />
            </div>

            <div className="app-card-meta">
              <div className="meta-item" title={`Location: ${item.location}`}>
                <MapPin size={14} />
                <span>{item.location}</span>
              </div>
              <div className="meta-item" title={`Work mode: ${item.workMode}`}>
                <Laptop size={14} />
                <span>{item.workMode}</span>
              </div>
              <div
                className="meta-item"
                title={`Applied on ${formatDisplayDate(item.applicationDate)}`}
              >
                <Calendar size={14} />
                <span>{formatDisplayDate(item.applicationDate)}</span>
              </div>
              <div
                className="meta-item"
                title={`Stipend: ${item.stipend || 'Unpaid'}`}
              >
                <Wallet size={14} />
                <span>{item.stipend || 'Unpaid'}</span>
              </div>
            </div>

            {item.notes ? (
              <p className="app-card-notes" title={item.notes}>
                {item.notes}
              </p>
            ) : (
              <p className="app-card-notes" style={{ fontStyle: 'italic' }}>
                No notes added yet.
              </p>
            )}

            <div className="app-card-footer">
              <span className="mode-pill">{item.workMode}</span>
              <div className="actions-cell">
                <Link
                  to={`/edit/${item._id}`}
                  className="btn-icon"
                  title="Edit application"
                  aria-label={`Edit ${item.companyName} ${item.jobRole}`}
                >
                  <Pencil size={16} />
                </Link>
                {onDeleteRequest && (
                  <button
                    type="button"
                    className="btn-icon danger"
                    onClick={() => onDeleteRequest(item)}
                    title="Delete application"
                    aria-label={`Delete ${item.companyName} ${item.jobRole}`}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Job Role</th>
            <th>Applied Date</th>
            <th>Location</th>
            <th>Work Mode</th>
            <th>Stipend</th>
            <th>Status</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {internships.map((item) => (
            <tr key={item._id}>
              <td>
                <div className="company-cell">
                  <div className="company-avatar" aria-hidden="true">
                    {getCompanyInitial(item.companyName)}
                  </div>
                  <div>
                    <div className="company-name">{item.companyName}</div>
                    {item.notes && (
                      <div className="notes-snippet" title={item.notes}>
                        {item.notes}
                      </div>
                    )}
                  </div>
                </div>
              </td>
              <td className="role-name">{item.jobRole}</td>
              <td>{formatDisplayDate(item.applicationDate)}</td>
              <td>{item.location}</td>
              <td>
                <span className="mode-pill">{item.workMode}</span>
              </td>
              <td>{item.stipend || 'Unpaid'}</td>
              <td>
                <StatusBadge status={item.status} />
              </td>
              <td>
                <div className="actions-cell">
                  <Link
                    to={`/edit/${item._id}`}
                    className="btn-icon"
                    title="Edit application"
                    aria-label={`Edit ${item.companyName} ${item.jobRole}`}
                  >
                    <Pencil size={16} />
                  </Link>
                  {onDeleteRequest && (
                    <button
                      type="button"
                      className="btn-icon danger"
                      onClick={() => onDeleteRequest(item)}
                      title="Delete application"
                      aria-label={`Delete ${item.companyName} ${item.jobRole}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
