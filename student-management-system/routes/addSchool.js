const express = require('express');
const pool = require('../config/database');
const { validateSchoolData } = require('../utils/validation');

const router = express.Router();

// Add School API
router.post('/addSchool', async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    // Validate input data
    const validation = validateSchoolData({ name, address, latitude, longitude });
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }

    // Get connection from pool
    const connection = await pool.getConnection();

    try {
      // Insert school into database
      const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
      const [result] = await connection.query(query, [
        name.trim(),
        address.trim(),
        parseFloat(latitude),
        parseFloat(longitude)
      ]);

      res.status(201).json({
        success: true,
        message: 'School added successfully',
        data: {
          id: result.insertId,
          name: name.trim(),
          address: address.trim(),
          latitude: parseFloat(latitude),
          longitude: parseFloat(longitude)
        }
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error adding school:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;
