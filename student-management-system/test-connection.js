const mysql = require('mysql2/promise');
require('dotenv').config();

async function testConnection() {
  console.log('\n🔍 Testing MySQL Connection...\n');
  console.log('Connection Details:');
  console.log(`  Host: ${process.env.DB_HOST || 'localhost'}`);
  console.log(`  Port: ${process.env.DB_PORT || 3306}`);
  console.log(`  User: ${process.env.DB_USER || 'root'}`);
  console.log(`  Password: ${process.env.DB_PASSWORD ? '(set)' : '(empty)'}`);
  console.log('');

  try {
    console.log('⏳ Attempting connection...');
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    console.log('✅ Connection successful!\n');

    // Try to get MySQL version
    try {
      const [[result]] = await connection.query('SELECT VERSION() as version');
      console.log(`MySQL Version: ${result.version}\n`);
    } catch (e) {
      console.log('(Could not retrieve version)\n');
    }

    await connection.end();
    console.log('✅ All tests passed! Your credentials are correct.');
    console.log('You can now run: npm start\n');
    process.exit(0);

  } catch (error) {
    console.error('❌ Connection failed!\n');
    console.error('Error:', error.message);
    
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n💡 This means:');
      console.error('   - Username might be wrong');
      console.error('   - Password is wrong or missing');
      console.error('   - MySQL root user requires a password that you haven\'t set in .env\n');
      console.error('Try these options:');
      console.error('1. If MySQL has NO password, leave DB_PASSWORD empty (already set)');
      console.error('2. If MySQL HAS a password, add it to .env: DB_PASSWORD=your_password');
      console.error('3. Create a new MySQL user with known credentials\n');
    } else if (error.code === 'ECONNREFUSED') {
      console.error('\n💡 This means:');
      console.error('   - MySQL is not listening on port 3306');
      console.error('   - Check if MySQL is actually running');
      console.error('   - Check the port in .env file\n');
    } else if (error.code === 'ENOTFOUND') {
      console.error('\n💡 This means:');
      console.error('   - Cannot find MySQL host');
      console.error('   - Check DB_HOST in .env file\n');
    }

    process.exit(1);
  }
}

testConnection();
