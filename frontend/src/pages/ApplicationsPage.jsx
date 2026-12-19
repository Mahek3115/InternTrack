import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  LayoutGrid,
  Plus,
  RefreshCw,
  Search,
  Table2,
  X,
} from 'lucide-react';
import ApplicationTable from '../components/ApplicationTable';
import ConfirmModal from '../components/ConfirmModal';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import { useToast } from '../components/Toast';
import {
  deleteInternship,
  extractApiError,
  fetchInternships,
} from '../services/api';
import { APPLICATION_STATUSES } from '../services/formatters';

const STATUS_FILTER_OPTIONS = ['All', ...APPLICATION_STATUSES];

export default function ApplicationsPage() {
  const { showToast } = useToast();
  const [internships, setInternships] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('table');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Debounce search query to avoid sending a request on every single keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchInternships({
        search: debouncedSearch,
        status: statusFilter,
      });
      setInternships(data);
    } catch (err) {
      setError(extractApiError(err).message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, statusFilter]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const handleClearFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setStatusFilter('All');
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteInternship(deleteTarget._id);
      showToast({
        type: 'success',
        title: 'Application deleted',
        message: `Removed ${deleteTarget.companyName} – ${deleteTarget.jobRole}.`,
      });
      setDeleteTarget(null);
      await loadApplications();
    } catch (err) {
      showToast({
        type: 'error',
        title: 'Delete failed',
        message: extractApiError(err).message,
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const hasActiveFilters = Boolean(debouncedSearch) || statusFilter !== 'All';

  return (
    <>
      {error && (
        <div className="error-banner" role="alert">
          <div className="error-banner-content">
            <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <div className="error-banner-title">
                Unable to load applications
              </div>
              <div className="error-banner-text">{error}</div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadApplications}
          >
            <RefreshCw size={15} />
            <span>Retry</span>
          </button>
        </div>
      )}

      <section className="panel">
        <div className="panel-header" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <div className="toolbar">
            <div className="search-input-wrap">
              <Search size={16} />
              <input
                type="text"
                className="search-input"
                placeholder="Search by company or job role..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Search applications by company name or job role"
              />
              {searchInput && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchInput('')}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by application status"
            >
              {STATUS_FILTER_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? 'All Statuses' : option}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleClearFilters}
              >
                Clear Filters
              </button>
            )}

            <div className="view-toggle" role="group" aria-label="Layout view">
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                onClick={() => setViewMode('table')}
              >
                <Table2 size={15} />
                <span>Table</span>
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
                onClick={() => setViewMode('cards')}
              >
                <LayoutGrid size={15} />
                <span>Cards</span>
              </button>
            </div>
          </div>

          <div className="status-pills-row" aria-label="Quick status filters">
            {STATUS_FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                className={`status-filter-pill ${statusFilter === option ? 'active' : ''}`}
                onClick={() => setStatusFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <LoadingState message="Fetching internship applications..." />
        ) : internships.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title={
              hasActiveFilters
                ? 'No matching applications found'
                : 'No internship applications yet'
            }
            description={
              hasActiveFilters
                ? 'Try adjusting your search keywords or clearing the status filter.'
                : 'Add your first internship application to start managing your pipeline.'
            }
            action={
              hasActiveFilters ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleClearFilters}
                >
                  Clear Filters
                </button>
              ) : (
                <Link to="/add" className="btn btn-primary">
                  <Plus size={16} />
                  <span>Add Internship</span>
                </Link>
              )
            }
          />
        ) : viewMode === 'cards' ? (
          <div className="panel-body">
            <ApplicationTable
              internships={internships}
              viewMode="cards"
              onDeleteRequest={(item) => setDeleteTarget(item)}
            />
          </div>
        ) : (
          <ApplicationTable
            internships={internships}
            viewMode="table"
            onDeleteRequest={(item) => setDeleteTarget(item)}
          />
        )}

        {!loading && internships.length > 0 && (
          <div
            style={{
              padding: '12px 22px',
              borderTop: '1px solid var(--border)',
              fontSize: 12.5,
              color: 'var(--text-muted)',
              background: 'var(--bg-surface-subtle)',
            }}
          >
            Showing <strong>{internships.length}</strong> application
            {internships.length === 1 ? '' : 's'}
            {hasActiveFilters ? ' matching your filters' : ''}.
          </div>
        )}
      </section>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete application?"
        description={
          deleteTarget
            ? `Are you sure you want to permanently delete your application for ${deleteTarget.jobRole} at ${deleteTarget.companyName}? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Application"
        isProcessing={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
