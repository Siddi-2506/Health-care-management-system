const MedicalRecord = require('../models/MedicalRecord');

// A helper function to get userId. In a real app, this would come from `req.user`
// provided by an authentication middleware. For now, we'll get it from the body/query.
const getUserIdFromRequest = (req) => {
    return req.body.userId || req.query.userId;
};


// @desc    Create a new medical record
// @route   POST /api/v1/records
// @access  Private (to be enforced by middleware)
exports.createRecord = async (req, res) => {
    try {
        const userId = getUserIdFromRequest(req);
        if (!userId) {
            return res.status(400).json({ message: 'User ID is required.' });
        }

        const { recordType, details, documentUrl } = req.body;
        const newRecord = new MedicalRecord({
            userId,
            recordType,
            details,
            documentUrl,
        });

        const savedRecord = await newRecord.save();
        res.status(201).json(savedRecord);

    } catch (error) {
        console.error('Create Record Error:', error);
        res.status(500).json({ message: 'Error creating medical record', error: error.message });
    }
};

// @desc    Get all medical records for a user
// @route   GET /api/v1/records
// @access  Private (to be enforced by middleware)
exports.getRecords = async (req, res) => {
    try {
        const userId = getUserIdFromRequest(req);
        if (!userId) {
            return res.status(400).json({ message: 'User ID is required as a query parameter.' });
        }

        const records = await MedicalRecord.find({ userId: userId }).sort({ createdAt: -1 });
        res.status(200).json(records);

    } catch (error) {
        console.error('Get Records Error:', error);
        res.status(500).json({ message: 'Error fetching medical records', error: error.message });
    }
};

// @desc    Get a single medical record by ID
// @route   GET /api/v1/records/:id
// @access  Private (to be enforced by middleware)
exports.getRecordById = async (req, res) => {
    try {
        const record = await MedicalRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({ message: 'Medical record not found' });
        }

        // In a real app, we would also verify that record.userId matches the logged-in user's ID.
        // if (record.userId.toString() !== req.user.id) {
        //     return res.status(401).json({ message: 'User not authorized' });
        // }

        res.status(200).json(record);

    } catch (error) {
        console.error('Get Record By ID Error:', error);
        res.status(500).json({ message: 'Error fetching medical record', error: error.message });
    }
};

// @desc    Delete a medical record
// @route   DELETE /api/v1/records/:id
// @access  Private (to be enforced by middleware)
exports.deleteRecord = async (req, res) => {
    try {
        const record = await MedicalRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({ message: 'Medical record not found' });
        }

        // In a real app, we would also verify ownership before deleting.
        // if (record.userId.toString() !== req.user.id) {
        //     return res.status(401).json({ message: 'User not authorized' });
        // }

        await record.deleteOne(); // Using .deleteOne() on the document instance

        res.status(200).json({ message: 'Medical record deleted successfully' });
    } catch (error) {
        console.error('Delete Record Error:', error);
        res.status(500).json({ message: 'Error deleting medical record', error: error.message });
    }
};