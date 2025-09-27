const express = require('express');
const router = express.Router();
const recordController = require('../controllers/medicalRecordController');

// In a real application, we would have middleware to protect these routes.
// const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/v1/records
// @desc    Create a new medical record
// @access  Private
router.post('/', recordController.createRecord);

// @route   GET /api/v1/records
// @desc    Get all medical records for a user
// @access  Private
router.get('/', recordController.getRecords);

// @route   GET /api/v1/records/:id
// @desc    Get a single medical record by ID
// @access  Private
router.get('/:id', recordController.getRecordById);

// @route   DELETE /api/v1/records/:id
// @desc    Delete a medical record
// @access  Private
router.delete('/:id', recordController.deleteRecord);

module.exports = router;