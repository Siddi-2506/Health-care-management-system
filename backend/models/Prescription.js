const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  recordId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MedicalRecord',
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  doctorName: {
    type: String,
  },
  hospitalName: {
    type: String,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  medications: [{
    name: String,
    dosage: String,
    frequency: String,
    duration: String,
  }],
  ocrText: {
    type: String, // To store the raw text extracted from the prescription image
  },
});

const Prescription = mongoose.model('Prescription', prescriptionSchema);

module.exports = Prescription;