const mongoose = require('mongoose');
const { WORK_MODES, APPLICATION_STATUSES } = require('../models/Internship');

const ALLOWED_FIELDS = [
  'companyName',
  'jobRole',
  'applicationDate',
  'location',
  'workMode',
  'stipend',
  'status',
  'notes',
];

function isValidDateInput(value) {
  if (!value) return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime());
}

/**
 * Validates that the :id route parameter is a valid MongoDB ObjectId.
 */
function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid internship ID format.',
    });
  }
  return next();
}

/**
 * Builds a sanitized payload and validates fields.
 * When `isCreate` is true, all required fields must be present.
 * When `isCreate` is false, only fields provided in the request body are validated.
 */
function validatePayload(body, isCreate) {
  const errors = {};
  const sanitized = {};

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      errors: { body: 'Request body must be a valid JSON object.' },
      sanitized,
    };
  }

  const has = (field) => Object.prototype.hasOwnProperty.call(body, field);

  // Company name
  if (isCreate || has('companyName')) {
    const val = typeof body.companyName === 'string' ? body.companyName.trim() : '';
    if (!val) {
      errors.companyName = 'Company name is required.';
    } else if (val.length > 120) {
      errors.companyName = 'Company name cannot exceed 120 characters.';
    } else {
      sanitized.companyName = val;
    }
  }

  // Job role
  if (isCreate || has('jobRole')) {
    const val = typeof body.jobRole === 'string' ? body.jobRole.trim() : '';
    if (!val) {
      errors.jobRole = 'Job role is required.';
    } else if (val.length > 120) {
      errors.jobRole = 'Job role cannot exceed 120 characters.';
    } else {
      sanitized.jobRole = val;
    }
  }

  // Application date
  if (isCreate || has('applicationDate')) {
    if (!isValidDateInput(body.applicationDate)) {
      errors.applicationDate = 'Please provide a valid application date.';
    } else {
      sanitized.applicationDate = new Date(body.applicationDate);
    }
  }

  // Location
  if (isCreate || has('location')) {
    const val = typeof body.location === 'string' ? body.location.trim() : '';
    if (!val) {
      errors.location = 'Location is required.';
    } else if (val.length > 120) {
      errors.location = 'Location cannot exceed 120 characters.';
    } else {
      sanitized.location = val;
    }
  }

  // Work mode
  if (isCreate || has('workMode')) {
    const val = typeof body.workMode === 'string' ? body.workMode.trim() : '';
    if (!WORK_MODES.includes(val)) {
      errors.workMode = `Work mode must be one of: ${WORK_MODES.join(', ')}.`;
    } else {
      sanitized.workMode = val;
    }
  }

  // Stipend (optional, defaults to 'Unpaid' if empty)
  if (has('stipend')) {
    if (body.stipend === null || body.stipend === undefined) {
      sanitized.stipend = 'Unpaid';
    } else if (typeof body.stipend !== 'string' && typeof body.stipend !== 'number') {
      errors.stipend = 'Stipend must be text or a number.';
    } else {
      const val = String(body.stipend).trim();
      if (val.length > 60) {
        errors.stipend = 'Stipend cannot exceed 60 characters.';
      } else {
        sanitized.stipend = val || 'Unpaid';
      }
    }
  } else if (isCreate) {
    sanitized.stipend = 'Unpaid';
  }

  // Status
  if (isCreate || has('status')) {
    const val =
      typeof body.status === 'string' && body.status.trim()
        ? body.status.trim()
        : isCreate
          ? 'Applied'
          : '';
    if (!APPLICATION_STATUSES.includes(val)) {
      errors.status = `Status must be one of: ${APPLICATION_STATUSES.join(', ')}.`;
    } else {
      sanitized.status = val;
    }
  }

  // Notes (optional)
  if (has('notes')) {
    if (body.notes === null || body.notes === undefined) {
      sanitized.notes = '';
    } else if (typeof body.notes !== 'string') {
      errors.notes = 'Notes must be text.';
    } else {
      const val = body.notes.trim();
      if (val.length > 2000) {
        errors.notes = 'Notes cannot exceed 2000 characters.';
      } else {
        sanitized.notes = val;
      }
    }
  } else if (isCreate) {
    sanitized.notes = '';
  }

  // Ensure update requests include at least one allowed field
  if (!isCreate && Object.keys(errors).length === 0) {
    const providedAllowed = ALLOWED_FIELDS.filter((field) => has(field));
    if (providedAllowed.length === 0) {
      errors.body = 'Please provide at least one field to update.';
    }
  }

  return { errors, sanitized };
}

function validateCreateInternship(req, res, next) {
  const { errors, sanitized } = validatePayload(req.body, true);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed. Please check the submitted fields.',
      errors,
    });
  }
  req.validatedBody = sanitized;
  return next();
}

function validateUpdateInternship(req, res, next) {
  const { errors, sanitized } = validatePayload(req.body, false);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed. Please check the submitted fields.',
      errors,
    });
  }
  req.validatedBody = sanitized;
  return next();
}

module.exports = {
  validateObjectId,
  validateCreateInternship,
  validateUpdateInternship,
};
