const express = require('express');
const {
  getInternshipStats,
  getInternships,
  getInternshipById,
  createInternship,
  updateInternship,
  deleteInternship,
} = require('../controllers/internshipController');
const {
  validateObjectId,
  validateCreateInternship,
  validateUpdateInternship,
} = require('../middleware/validateInternship');

const router = express.Router();

// Register /stats before /:id so Express does not match "stats" as an ID parameter
router.get('/stats', getInternshipStats);

router
  .route('/')
  .get(getInternships)
  .post(validateCreateInternship, createInternship);

router
  .route('/:id')
  .get(validateObjectId, getInternshipById)
  .put(validateObjectId, validateUpdateInternship, updateInternship)
  .delete(validateObjectId, deleteInternship);

module.exports = router;
