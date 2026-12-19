import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import InternshipForm from '../components/InternshipForm';
import LoadingState from '../components/LoadingState';
import { useToast } from '../components/Toast';
import {
  createInternship,
  extractApiError,
  fetchInternshipById,
  updateInternship,
} from '../services/api';

export default function AddInternshipPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(isEditMode);
  const [loadError, setLoadError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState(null);

  useEffect(() => {
    if (!isEditMode) {
      setInitialValues(null);
      setLoading(false);
      setLoadError('');
      return;
    }

    let isMounted = true;
    setLoading(true);
    setLoadError('');

    fetchInternshipById(id)
      .then((data) => {
        if (isMounted) setInitialValues(data);
      })
      .catch((err) => {
        if (isMounted) setLoadError(extractApiError(err).message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id, isEditMode]);

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setServerErrors(null);

    try {
      if (isEditMode) {
        await updateInternship(id, payload);
        showToast({
          type: 'success',
          title: 'Application updated',
          message: `Saved changes for ${payload.companyName} – ${payload.jobRole}.`,
        });
      } else {
        await createInternship(payload);
        showToast({
          type: 'success',
          title: 'Application added',
          message: `Added ${payload.companyName} – ${payload.jobRole} to your tracker.`,
        });
      }
      navigate('/applications');
    } catch (err) {
      const parsed = extractApiError(err);
      if (parsed.fieldErrors) {
        setServerErrors(parsed.fieldErrors);
      }
      showToast({
        type: 'error',
        title: isEditMode ? 'Update failed' : 'Could not add application',
        message: parsed.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: 880, width: '100%' }}>
      <div style={{ marginBottom: 16 }}>
        <Link to="/applications" className="btn btn-ghost" style={{ paddingLeft: 6 }}>
          <ArrowLeft size={16} />
          <span>Back to Applications</span>
        </Link>
      </div>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">
              {isEditMode
                ? 'Edit Internship Application'
                : 'Add New Internship Application'}
            </h2>
            <p className="panel-subtitle">
              {isEditMode
                ? 'Update application details, interview progress, or notes.'
                : 'Fill in the internship details below to save it to MongoDB.'}
            </p>
          </div>
        </div>

        <div className="panel-body">
          {loading ? (
            <LoadingState message="Loading application details..." />
          ) : loadError ? (
            <div className="error-banner" role="alert">
              <div className="error-banner-content">
                <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div className="error-banner-title">
                    Could not load application
                  </div>
                  <div className="error-banner-text">{loadError}</div>
                </div>
              </div>
              <Link to="/applications" className="btn btn-secondary">
                Back to List
              </Link>
            </div>
          ) : (
            <InternshipForm
              initialValues={initialValues}
              isSubmitting={isSubmitting}
              serverErrors={serverErrors}
              submitLabel={isEditMode ? 'Update Application' : 'Add Application'}
              onSubmit={handleSubmit}
              onCancel={() => navigate('/applications')}
            />
          )}
        </div>
      </section>
    </div>
  );
}
