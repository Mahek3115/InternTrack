const { Internship, APPLICATION_STATUSES } = require('../models/Internship');

/**
 * Escapes special regular expression characters so user search input
 * is matched literally and safely.
 */
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * GET /api/internships/stats
 * Aggregates application counts by status and fetches the 5 most recent entries.
 */
async function getInternshipStats(req, res, next) {
  try {
    const [groupedCounts, recent] = await Promise.all([
      Internship.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
          },
        },
      ]),
      Internship.find()
        .sort({ applicationDate: -1, createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

    const countByStatus = groupedCounts.reduce((acc, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {});

    const applied = countByStatus['Applied'] || 0;
    const interviewScheduled = countByStatus['Interview Scheduled'] || 0;
    const selected = countByStatus['Selected'] || 0;
    const rejected = countByStatus['Rejected'] || 0;
    const total = applied + interviewScheduled + selected + rejected;

    return res.status(200).json({
      success: true,
      data: {
        stats: {
          total,
          applied,
          interviewScheduled,
          selected,
          rejected,
        },
        recent,
      },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/internships?search=&status=
 * Returns all internships matching optional search (companyName / jobRole) and status filters.
 */
async function getInternships(req, res, next) {
  try {
    const filter = {};
    const { search, status } = req.query;

    if (typeof status === 'string' && status.trim() && status !== 'All') {
      const normalizedStatus = status.trim();
      if (!APPLICATION_STATUSES.includes(normalizedStatus)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status filter. Allowed values: All, ${APPLICATION_STATUSES.join(', ')}.`,
        });
      }
      filter.status = normalizedStatus;
    }

    if (typeof search === 'string' && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ companyName: regex }, { jobRole: regex }];
    }

    const internships = await Internship.find(filter)
      .sort({ applicationDate: -1, createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: internships.length,
      data: internships,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/internships/:id
 * Returns a single internship application by MongoDB ID.
 */
async function getInternshipById(req, res, next) {
  try {
    const internship = await Internship.findById(req.params.id).lean();

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship application not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: internship,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * POST /api/internships
 * Creates a new internship application.
 */
async function createInternship(req, res, next) {
  try {
    const internship = await Internship.create(req.validatedBody);

    return res.status(201).json({
      success: true,
      message: 'Internship application added successfully.',
      data: internship,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * PUT /api/internships/:id
 * Updates an existing internship application.
 */
async function updateInternship(req, res, next) {
  try {
    const internship = await Internship.findByIdAndUpdate(
      req.params.id,
      { $set: req.validatedBody },
      { new: true, runValidators: true }
    ).lean();

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship application not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Internship application updated successfully.',
      data: internship,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * DELETE /api/internships/:id
 * Deletes an internship application permanently.
 */
async function deleteInternship(req, res, next) {
  try {
    const internship = await Internship.findByIdAndDelete(req.params.id).lean();

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship application not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Internship application deleted successfully.',
      data: { _id: internship._id },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getInternshipStats,
  getInternships,
  getInternshipById,
  createInternship,
  updateInternship,
  deleteInternship,
};
