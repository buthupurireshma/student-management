# Quick MySQL Setup for Windows

## Do You Have MySQL Workbench?

If you have **MySQL Workbench** installed on your computer:

1. Open MySQL Workbench
2. Click the "+" button next to "MySQL Connections" to create a connection
3. Try connecting with these details:
   - **Hostname**: localhost
   - **Port**: 3306
   - **Username**: root
   - **Password**: (leave blank or try a password)

4. If it connects, you'll see the root password requirement
5. Once connected, create a new user:

```sql
-- Create a new user with a simple password
CREATE USER 'school_user'@'localhost' IDENTIFIED BY 'school123';

-- Grant permissions
GRANT ALL PRIVILEGES ON school_management.* TO 'school_user'@'localhost';
FLUSH PRIVILEGES;
```

Then update your `.env`:
```env
DB_USER=school_user
DB_PASSWORD=school123
```

---

## If You Use XAMPP/WAMP

- Open XAMPP/WAMP Control Panel
- Click "Shell" or open Command Prompt
- Run: `mysql -u root -p` (press Enter when asked for password)

Then create user as shown above.

---

## Don't Have Workbench? Use This Script

Run this Node.js script - it will guide you interactively:

```bash
node setup-mysql-user.js
```

(You'll need to provide your root password when prompted)
