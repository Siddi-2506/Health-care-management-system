# System Design Document: Digital Health Management System (DHMS)

## 1. High-Level Architecture

The DHMS is designed as a three-tier application:

- **Frontend (Client):** A Progressive Web App (PWA) built with React.js. It will be responsible for the user interface and user experience, ensuring it is responsive, accessible, and works in low-connectivity environments.
- **Backend (Server):** A Node.js application using the Express framework. It will handle all business logic, data processing, and communication with the database and external services.
- **Database:** A MongoDB database to store all application data. Its flexible, schema-less nature is ideal for handling diverse and evolving health data.

External services will be integrated for specific functionalities:
- **Firebase:** For OTP-based authentication.
- **Google OAuth:** For social login capabilities.
- **Google Maps API:** For location-based services.
- **Tesseract.js:** For Optical Character Recognition (OCR) to read prescriptions.

*An architecture diagram will be added here in a future update.*

## 2. Database Schema (MongoDB)

Here are the initial Mongoose schemas for the core collections.

### `users` collection
```javascript
{
  _id: ObjectId,
  googleId: { type: String, sparse: true, unique: true },
  phone: { type: String, sparse: true, unique: true },
  name: { type: String, required: true },
  email: { type: String },
  profilePicture: String,
  languagePreference: { type: String, enum: ['en', 'ml', 'hi'], default: 'en' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}
```

### `medicalRecords` collection
```javascript
{
  _id: ObjectId,
  userId: { type: ObjectId, ref: 'User', required: true },
  recordType: { type: String, enum: ['diagnosis', 'prescription', 'lab_report'], required: true },
  details: {
    // Flexible object to store details based on recordType
  },
  documentUrl: String, // URL to the scanned document/image
  createdAt: { type: Date, default: Date.now },
}
```

### `prescriptions` collection (linked from `medicalRecords`)
```javascript
{
  _id: ObjectId,
  recordId: { type: ObjectId, ref: 'MedicalRecord' },
  userId: { type: ObjectId, ref: 'User' },
  doctorName: String,
  hospitalName: String,
  date: Date,
  medications: [{
    name: String,
    dosage: String,
    frequency: String,
    duration: String
  }],
  ocrText: String, // Text extracted from the prescription image
}
```

## 3. REST API Endpoints (Initial)

The backend will expose the following RESTful API endpoints. All routes will be prefixed with `/api/v1`.

### Authentication
- `POST /auth/google`: Authenticate/register user with Google.
- `POST /auth/otp/send`: Send OTP to a user's phone number.
- `POST /auth/otp/verify`: Verify OTP and log the user in.

### Users
- `GET /users/me`: Get the profile of the currently logged-in user.
- `PUT /users/me`: Update the profile of the currently logged-in user.

### Medical Records
- `POST /records`: Upload a new medical record (diagnosis, prescription, lab report).
- `GET /records`: Get all medical records for the logged-in user.
- `GET /records/:id`: Get a specific medical record.
- `DELETE /records/:id`: Delete a medical record.

### AI Assistant
- `POST /ai/parse-prescription`: Takes an image URL of a prescription, performs OCR, and returns the structured data.
- `POST /ai/chat`: Endpoint for the AI chatbot to answer user questions about their health data.