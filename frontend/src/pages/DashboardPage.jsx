import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CalendarCheck2,
  CheckCircle2,
  Layers,
  Plus,
  RefreshCw,
  Send,
  XCircle,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import ApplicationTable from '../components/ApplicationTable';
import ConfirmModal from '../components/ConfirmModal';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import { useToast } from '../components/Toast';
import {
  deleteInternship,
  extractApiError,
  fetchDashboardStats,
} from '../services/api';

const EMPTY_STATS = {
  total: 0,
  applied: 0,
  interviewScheduled: 0,
  selected: 0,
  rejected: 0,
};

function percentage(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 100);
}

export default function DashboardPage() {
  const { showToast } = useToast();
  const [stats, setStats] = useState(EMPTY_STATS);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchDashboardStats();
      setStats(data.stats || EMPTY_STATS);
      setRecent(data.recent || []);
    } catch (err) {
      setError(extractApiError(err).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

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
      await loadDashboard();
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

  if (loading) {
    return (
      <div className="panel">
        <LoadingState message="Loading dashboard statistics..." />
      </div>
    );
  }

  return (
    <>
      {error && (
        <div className="error-banner" role="alert">
          <div className="error-banner-content">
            <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <div className="error-banner-title">
                Could not load dashboard data
              </div>
              <div className="error-banner-text">{error}</div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadDashboard}
          >
            <RefreshCw size={15} />
            <span>Retry</span>
          </button>
        </div>
      )}

      <section className="stats-grid" aria-label="Application statistics">
        <StatCard
          label="Total Applications"
          value={stats.total}
          meta="All tracked internships"
          variant="total"
          icon={Layers}
        />
        <StatCard
          label="Applied"
          value={stats.applied}
          meta={`${percentage(stats.applied, stats.total)}% of total`}
          variant="applied"
          icon={Send}
        />
        <StatCard
          label="Interview Scheduled"
          value={stats.interviewScheduled}
          meta={`${percentage(stats.interviewScheduled, stats.total)}% of total`}
          variant="interview"
          icon={CalendarCheck2}
        />
        <StatCard
          label="Selected"
          value={stats.selected}
          meta={`${percentage(stats.selected, stats.total)}% of total`}
          variant="selected"
          icon={CheckCircle2}
        />
        <StatCard
          label="Rejected"
          value={stats.rejected}
          meta={`${percentage(stats.rejected, stats.total)}% of total`}
          variant="rejected"
          icon={XCircle}
        />
      </section>

      {stats.total > 0 && (
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Application Pipeline Overview</h2>
              <p className="panel-subtitle">
                Live breakdown across all {stats.total} application
                {stats.total === 1 ? '' : 's'} stored in MongoDB
              </p>
            </div>
          </div>
          <div className="panel-body">
            <div className="breakdown-bar" role="img" aria-label="Status distribution bar">
              {stats.applied > 0 && (
                <div
                  className="breakdown-segment applied"
                  style={{ width: `${(stats.applied / stats.total) * 100}%` }}
                  title={`Applied: ${stats.applied}`}
                />
              )}
              {stats.interviewScheduled > 0 && (
                <div
                  className="breakdown-segment interview"
                  style={{
                    width: `${(stats.interviewScheduled / stats.total) * 100}%`,
                  }}
                  title={`Interview Scheduled: ${stats.interviewScheduled}`}
                />
              )}
              {stats.selected > 0 && (
                <div
                  className="breakdown-segment selected"
                  style={{ width: `${(stats.selected / stats.total) * 100}%` }}
                  title={`Selected: ${stats.selected}`}
                />
              )}
              {stats.rejected > 0 && (
                <div
                  className="breakdown-segment rejected"
                  style={{ width: `${(stats.rejected / stats.total) * 100}%` }}
                  title={`Rejected: ${stats.rejected}`}
                />
              )}
            </div>

            <div className="breakdown-legend">
              <div className="legend-item">
                <span className="legend-dot applied" />
                <span>
                  Applied: <strong>{stats.applied}</strong>
                </span>
              </div>
              <div className="legend-item">
                <span className="legend-dot interview" />
                <span>
                  Interview Scheduled: <strong>{stats.interviewScheduled}</strong>
                </span>
              </div>
              <div className="legend-item">
                <span className="legend-dot selected" />
                <span>
                  Selected: <strong>{stats.selected}</strong>
                </span>
              </div>
              <div className="legend-item">
                <span className="legend-dot rejected" />
                <span>
                  Rejected: <strong>{stats.rejected}</strong>
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Recent Applications</h2>
            <p className="panel-subtitle">
              Your 5 latest internship applications by date
            </p>
          </div>
          <Link to="/applications" className="btn btn-ghost">
            <span>View All</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {recent.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title="No internship applications yet"
            description="Start tracking your job hunt by adding your first internship application. Your dashboard stats will update automatically."
            action={
              <Link to="/add" className="btn btn-primary">
                <Plus size={16} />
                <span>Add Your First Internship</span>
              </Link>
            }
          />
        ) : (
          <ApplicationTable
            internships={recent}
            viewMode="table"
            onDeleteRequest={(item) => setDeleteTarget(item)}
          />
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
