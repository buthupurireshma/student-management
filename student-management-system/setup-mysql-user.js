const mysql = require('mysql2/promise');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setup() {
  console.log('\n🔧 MySQL User Setup Tool\n');
  console.log('This tool will help you create a new MySQL user for the school management API.\n');

  try {
    // Get root password from user
    const rootPassword = await question('Enter your MySQL root password (press Enter if none): ');
    
    console.log('\nℹ️  If connection fails, you may need to:');
    console.log('   1. Reset MySQL root password');
    console.log('   2. Check if MySQL is actually running');
    console.log('   3. Use MySQL Workbench or phpMyAdmin instead\n');

    console.log('Connecting as root...');
    const rootConnection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: rootPassword || '',
      port: 3306
    });

    console.log('✅ Connected!\n');

    // Get desired credentials for new user
    const newUsername = await question('New username for the API (default: school_user): ') || 'school_user';
    const newPassword = await question('New user password (default: school123): ') || 'school123';

    // Create user
    console.log(`\n⏳ Creating user ${newUsername}...`);
    
    try {
      await rootConnection.query(`DROP USER IF EXISTS '${newUsername}'@'localhost'`);
    } catch (e) {
      // Ignore if user doesn't exist
    }

    await rootConnection.query(
      `CREATE USER '${newUsername}'@'localhost' IDENTIFIED BY '${newPassword}'`
    );

    // Grant permissions
    await rootConnection.query(
      `GRANT ALL PRIVILEGES ON school_management.* TO '${newUsername}'@'localhost'`
    );
    await rootConnection.query('FLUSH PRIVILEGES');

    console.log(`✅ User created: ${newUsername}\n`);

    // Create database
    console.log('Creating database school_management...');
    await rootConnection.query('CREATE DATABASE IF NOT EXISTS school_management');
    console.log('✅ Database created\n');

    await rootConnection.end();

    // Update .env file
    console.log('📝 Updating .env file...\n');
    const fs = require('fs');
    const envContent = `DB_HOST=localhost
DB_USER=${newUsername}
DB_PASSWORD=${newPassword}
DB_NAME=school_management
DB_PORT=3306
PORT=3000
NODE_ENV=development
`;
    fs.writeFileSync('.env', envContent);
    console.log('✅ .env file updated\n');

    console.log('═══════════════════════════════════════');
    console.log('✅ Setup Complete!\n');
    console.log('Credentials saved:');
    console.log(`  Username: ${newUsername}`);
    console.log(`  Password: ${newPassword}`);
    console.log(`  Database: school_management\n`);
    console.log('You can now run: npm start\n');
    console.log('═══════════════════════════════════════\n');

    process.exit(0);

  } catch (error) {
    console.error('\n❌ Setup failed!\n');
    console.error('Error:', error.message);
    
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\nPossible causes:');
      console.error('1. Root password is incorrect');
      console.error('2. MySQL requires authentication you don\'t have');
      console.error('3. Try using MySQL Workbench to manually create a user\n');
    }
    
    process.exit(1);
  } finally {
    rl.close();
  }
}

setup();
