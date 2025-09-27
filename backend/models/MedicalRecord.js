const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  recordType: {
    type: String,
    enum: ['diagnosis', 'prescription', 'lab_report'],
    required: true,
  },
  details: {
    type: Object, // Flexible object to store details based on recordType
  },
  documentUrl: {
    type: String, // URL to the scanned document/image
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const MedicalRecord = mongoose.model('MedicalRecord', medicalRecordSchema);

module.exports = MedicalRecord;