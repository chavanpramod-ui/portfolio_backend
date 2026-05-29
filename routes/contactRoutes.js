const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact'); // Import the schema we just made

// @route   POST /api/contact
// @desc    Save a new contact message to the database
router.post('/', async (req, res) => {
  try {
    // 1. Grab the data sent from the React frontend
    const { name, email, message } = req.body;

    // 2. Create a new document using our Schema
    const newMessage = new Contact({
      name,
      email,
      message
    });

    // 3. Save it to MongoDB
    await newMessage.save();

    // 4. Send a success response back to React
    res.status(201).json({ success: true, message: 'Message sent successfully!' });

  } catch (error) {
    console.error(`Error saving message: ${error.message}`);
    res.status(500).json({ success: false, message: 'Server Error: Could not send message' });
  }
});

module.exports = router;