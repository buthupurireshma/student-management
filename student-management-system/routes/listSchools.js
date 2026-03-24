const express = require('express');
const pool = require('../config/database');
const { validateLocationParams } = require('../utils/validation');
const { calculateDistance } = require('../utils/distance');

const router = express.Router();

// List Schools API
router.get('/listSchools', async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    // Validate location parameters
    const validation = validateLocationParams(latitude, longitude);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }

    const userLat = parseFloat(latitude);
    const userLon = parseFloat(longitude);

    // Get connection from pool
    const connection = await pool.getConnection();

    try {
      // Fetch all schools from database
      const query = 'SELECT id, name, address, latitude, longitude FROM schools ORDER BY id';
      const [schools] = await connection.query(query);

      // Calculate distance for each school and add to response
      const schoolsWithDistance = schools.map(school => ({
        id: school.id,
        name: school.name,
        address: school.address,
        latitude: school.latitude,
        longitude: school.longitude,
        distance: calculateDistance(userLat, userLon, school.latitude, school.longitude)
      }));

      // Sort by distance (closest first)
      schoolsWithDistance.sort((a, b) => a.distance - b.distance);

      res.status(200).json({
        success: true,
        message: 'Schools retrieved and sorted by proximity',
        userLocation: {
          latitude: userLat,
          longitude: userLon
        },
        data: schoolsWithDistance,
        total: schoolsWithDistance.length
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error listing schools:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;
