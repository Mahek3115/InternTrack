import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import {
  APPLICATION_STATUSES,
  WORK_MODES,
  getTodayInputValue,
  toDateInputValue,
} from '../services/formatters';

function buildInitialState(initialValues) {
  return {
    companyName: initialValues?.companyName || '',
    jobRole: initialValues?.jobRole || '',
    applicationDate: initialValues?.applicationDate
      ? toDateInputValue(initialValues.applicationDate)
      : getTodayInputValue(),
    location: initialValues?.location || '',
    workMode: initialValues?.workMode || 'Remote',
    stipend: initialValues?.stipend || '',
    status: initialValues?.status || 'Applied',
    notes: initialValues?.notes || '',
  };
}

function validateForm(values) {
  const errors = {};

  if (!values.companyName.trim()) {
    errors.companyName = 'Company name is required.';
  } else if (values.companyName.trim().length > 120) {
    errors.companyName = 'Company name cannot exceed 120 characters.';
  }

  if (!values.jobRole.trim()) {
    errors.jobRole = 'Job role is required.';
  } else if (values.jobRole.trim().length > 120) {
    errors.jobRole = 'Job role cannot exceed 120 characters.';
  }

  if (!values.applicationDate) {
    errors.applicationDate = 'Application date is required.';
  }

  if (!values.location.trim()) {
    errors.location = 'Location is required.';
  } else if (values.location.trim().length > 120) {
    errors.location = 'Location cannot exceed 120 characters.';
  }

  if (!WORK_MODES.includes(values.workMode)) {
    errors.workMode = 'Please select a valid work mode.';
  }

  if (values.stipend.trim().length > 60) {
    errors.stipend = 'Stipend cannot exceed 60 characters.';
  }

  if (!APPLICATION_STATUSES.includes(values.status)) {
    errors.status = 'Please select a valid application status.';
  }

  if (values.notes.trim().length > 2000) {
    errors.notes = 'Notes cannot exceed 2000 characters.';
  }

  return errors;
}

export default function InternshipForm({
  initialValues = null,
  isSubmitting = false,
  submitLabel = 'Save Application',
  serverErrors = null,
  onSubmit,
  onCancel,
}) {
  const [formData, setFormData] = useState(() =>
    buildInitialState(initialValues)
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(buildInitialState(initialValues));
  }, [initialValues]);

  useEffect(() => {
    if (serverErrors && Object.keys(serverErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...serverErrors }));
    }
  }, [serverErrors]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      companyName: formData.companyName.trim(),
      jobRole: formData.jobRole.trim(),
      applicationDate: formData.applicationDate,
      location: formData.location.trim(),
      workMode: formData.workMode,
      stipend: formData.stipend.trim() || 'Unpaid',
      status: formData.status,
      notes: formData.notes.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="companyName" className="form-label">
            Company Name<span className="form-required">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            className={`form-control ${errors.companyName ? 'has-error' : ''}`}
            placeholder="e.g. Stripe, Google, Razorpay"
            value={formData.companyName}
            onChange={handleChange}
            maxLength={120}
            required
          />
          {errors.companyName && (
            <span className="form-error">{errors.companyName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="jobRole" className="form-label">
            Job Role<span className="form-required">*</span>
          </label>
          <input
            id="jobRole"
            name="jobRole"
            type="text"
            className={`form-control ${errors.jobRole ? 'has-error' : ''}`}
            placeholder="e.g. Software Engineering Intern"
            value={formData.jobRole}
            onChange={handleChange}
            maxLength={120}
            required
          />
          {errors.jobRole && (
            <span className="form-error">{errors.jobRole}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="applicationDate" className="form-label">
            Application Date<span className="form-required">*</span>
          </label>
          <input
            id="applicationDate"
            name="applicationDate"
            type="date"
            className={`form-control ${errors.applicationDate ? 'has-error' : ''}`}
            value={formData.applicationDate}
            onChange={handleChange}
            required
          />
          {errors.applicationDate && (
            <span className="form-error">{errors.applicationDate}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="location" className="form-label">
            Location<span className="form-required">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className={`form-control ${errors.location ? 'has-error' : ''}`}
            placeholder="e.g. Bengaluru, India or San Francisco, CA"
            value={formData.location}
            onChange={handleChange}
            maxLength={120}
            required
          />
          {errors.location && (
            <span className="form-error">{errors.location}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="workMode" className="form-label">
            Work Mode<span className="form-required">*</span>
          </label>
          <select
            id="workMode"
            name="workMode"
            className={`form-control ${errors.workMode ? 'has-error' : ''}`}
            value={formData.workMode}
            onChange={handleChange}
          >
            {WORK_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
          {errors.workMode && (
            <span className="form-error">{errors.workMode}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="stipend" className="form-label">
            Stipend
          </label>
          <input
            id="stipend"
            name="stipend"
            type="text"
            className={`form-control ${errors.stipend ? 'has-error' : ''}`}
            placeholder="e.g. ₹25,000/month, $2,000/mo, or Unpaid"
            value={formData.stipend}
            onChange={handleChange}
            maxLength={60}
          />
          {errors.stipend ? (
            <span className="form-error">{errors.stipend}</span>
          ) : (
            <span className="form-hint">
              Leave blank to save as &ldquo;Unpaid&rdquo;.
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="status" className="form-label">
            Application Status<span className="form-required">*</span>
          </label>
          <select
            id="status"
            name="status"
            className={`form-control ${errors.status ? 'has-error' : ''}`}
            value={formData.status}
            onChange={handleChange}
          >
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          {errors.status && (
            <span className="form-error">{errors.status}</span>
          )}
        </div>

        <div className="form-group full-width">
          <label htmlFor="notes" className="form-label">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            className={`form-control ${errors.notes ? 'has-error' : ''}`}
            placeholder="Add referral details, interview round topics, recruiter contact, or follow-up reminders..."
            value={formData.notes}
            onChange={handleChange}
            maxLength={2000}
          />
          {errors.notes ? (
            <span className="form-error">{errors.notes}</span>
          ) : (
            <span className="form-hint">
              {formData.notes.length}/2000 characters
            </span>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner spinner-sm" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save size={16} />
              <span>{submitLabel}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
