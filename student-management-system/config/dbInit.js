const mysql = require('mysql2/promise');
require('dotenv').config();

async function initializeDatabase() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      waitForConnections: true,
      connectionLimit: 1
    });

    try {
      // Create database if not exists
      await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
      console.log('Database created or already exists');

      // Switch to the database
      await connection.changeUser({ database: process.env.DB_NAME });

      // Create schools table
      const createTableQuery = `
        CREATE TABLE IF NOT EXISTS schools (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          address VARCHAR(500) NOT NULL,
          latitude FLOAT NOT NULL,
          longitude FLOAT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `;

      await connection.query(createTableQuery);
      console.log('Schools table created or already exists');

      // Insert sample data if table is empty
      const [rows] = await connection.query('SELECT COUNT(*) as count FROM schools');
      if (rows[0].count === 0) {
        const sampleData = [
          ['St. Mary School', '123 Main St, New York', 40.7128, -74.0060],
          ['Lincoln High School', '456 Oak Ave, New York', 40.7580, -73.9855],
          ['Central Middle School', '789 Pine Rd, New York', 40.7489, -73.9680],
          ['Brooklyn Academy', '321 Elm St, Brooklyn', 40.6782, -73.9442],
          ['Queens College', '654 Maple Dr, Queens', 40.7282, -73.8235]
        ];

        for (const [name, address, lat, lng] of sampleData) {
          await connection.query(
            'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
            [name, address, lat, lng]
          );
        }
        console.log('Sample data inserted');
      }

      await connection.end();
      console.log('Database initialization completed successfully');
    } finally {
      await connection.end();
    }
  } catch (error) {
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n❌ DATABASE CONNECTION FAILED');
      console.error('Error: MySQL Authentication Failed');
      console.error('\nPossible causes:');
      console.error('1. MySQL is not running - Start the MySQL service');
      console.error('2. Wrong credentials in .env file');
      console.error('3. Root user needs a password');
      console.error('\nSee MYSQL_SETUP.md for configuration help');
      console.error('Error details:', error.message);
    } else if (error.code === 'ECONNREFUSED') {
      console.error('\n❌ DATABASE CONNECTION REFUSED');
      console.error('Error: Cannot connect to MySQL server');
      console.error('\nPossible causes:');
      console.error('1. MySQL service is not running');
      console.error('2. Wrong host/port in .env file');
      console.error('3. MySQL is not installed');
      console.error('\nPlease start MySQL and try again');
      console.error('Error details:', error.message);
    } else {
      console.error('Database initialization error:', error.message);
    }
    throw error;
  }
}

module.exports = { initializeDatabase };
mysql -u rootmysql -u root