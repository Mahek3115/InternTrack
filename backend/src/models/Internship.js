const mongoose = require('mongoose');

const WORK_MODES = ['Remote', 'On-site', 'Hybrid'];
const APPLICATION_STATUSES = [
  'Applied',
  'Interview Scheduled',
  'Selected',
  'Rejected',
];

const internshipSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required.'],
      trim: true,
      maxlength: [120, 'Company name cannot exceed 120 characters.'],
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required.'],
      trim: true,
      maxlength: [120, 'Job role cannot exceed 120 characters.'],
    },
    applicationDate: {
      type: Date,
      required: [true, 'Application date is required.'],
    },
    location: {
      type: String,
      required: [true, 'Location is required.'],
      trim: true,
      maxlength: [120, 'Location cannot exceed 120 characters.'],
    },
    workMode: {
      type: String,
      required: [true, 'Work mode is required.'],
      enum: {
        values: WORK_MODES,
        message: `Work mode must be one of: ${WORK_MODES.join(', ')}.`,
      },
    },
    stipend: {
      type: String,
      trim: true,
      maxlength: [60, 'Stipend cannot exceed 60 characters.'],
      default: 'Unpaid',
    },
    status: {
      type: String,
      required: [true, 'Application status is required.'],
      enum: {
        values: APPLICATION_STATUSES,
        message: `Status must be one of: ${APPLICATION_STATUSES.join(', ')}.`,
      },
      default: 'Applied',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, 'Notes cannot exceed 2000 characters.'],
      default: '',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Indexes for common search, filter, and sort queries
internshipSchema.index({ status: 1, applicationDate: -1 });
internshipSchema.index({ companyName: 1, jobRole: 1 });

const Internship = mongoose.model('Internship', internshipSchema);

module.exports = {
  Internship,
  WORK_MODES,
  APPLICATION_STATUSES,
};
