const User = require('../models/User');
// Note: Cannot install 'jsonwebtoken' or 'google-auth-library' in the current environment.
// Using mock tokens and Google payloads for now.
// const jwt = require('jsonwebtoken');
// const { OAuth2Client } = require('google-auth-library');

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.googleAuth = async (req, res) => {
    // const { tokenId } = req.body; // Real implementation would use this
    try {
        // In a real implementation, we would verify the token with Google.
        // const ticket = await client.verifyIdToken({ idToken: tokenId, audience: process.env.GOOGLE_CLIENT_ID });
        // const { name, email, picture, sub: googleId } = ticket.getPayload();

        // MOCK PAYLOAD to simulate Google's response
        const { name, email, googleId, picture } = {
            name: "Test User",
            email: "test.user@gmail.com",
            googleId: "12345678901234567890",
            picture: "https://lh3.googleusercontent.com/a/ACg8ocJ.../s96-c/photo.jpg"
        };

        let user = await User.findOne({ googleId: googleId });

        if (!user) {
            // If user doesn't exist, check if an account with that email already exists.
            user = await User.findOne({ email: email });
            if (user) {
                // If email exists, link the Google ID to that account.
                user.googleId = googleId;
                user.profilePicture = user.profilePicture || picture;
                await user.save();
            } else {
                // If no user found, create a new one.
                user = await User.create({
                    googleId: googleId,
                    name: name,
                    email: email,
                    profilePicture: picture,
                });
            }
        }

        // Mock JWT token generation
        const token = "mock_jwt_token_for_" + user._id;

        res.status(200).json({ token, user });

    } catch (error) {
        console.error('Google Auth Error:', error);
        res.status(500).json({ message: 'Error authenticating with Google', error: error.message });
    }
};

exports.sendOtp = async (req, res) => {
    // const { phone } = req.body;
    // Note: Cannot install a service like Twilio in the current environment.
    try {
        // Mock response
        console.log(`(Mock) OTP sent to phone number: ${req.body.phone}`);
        res.status(200).json({ message: 'OTP sent successfully (mock response)' });
    } catch (error) {
        res.status(500).json({ message: 'Error sending OTP', error: error.message });
    }
};

exports.verifyOtp = async (req, res) => {
    const { phone, code } = req.body;
    try {
        // Mock OTP verification. In a real app, this would check against a real service.
        if (code === '1234') { // Using a static code for testing
            let user = await User.findOne({ phone });

            if (!user) {
                // For OTP, we'll create a user with just the phone number if they don't exist.
                // The user can update their name later.
                user = await User.create({ phone, name: `User ${phone.slice(-4)}` });
            }

            // Mock JWT token generation
            const token = "mock_jwt_token_for_" + user._id;

            res.status(200).json({ token, user });
        } else {
            res.status(400).json({ message: 'Invalid OTP (use 1234 for mock)' });
        }
    } catch (error) {
        console.error('Verify OTP Error:', error);
        res.status(500).json({ message: 'Error verifying OTP', error: error.message });
    }
};