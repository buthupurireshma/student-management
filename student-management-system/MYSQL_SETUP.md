# MySQL Setup Guide

## Option 1: MySQL with No Password (Development)

If you installed MySQL with no password for root:

### Windows - Start MySQL Service
```bash
# Check if MySQL is running
Get-Service MySQL80

# Start MySQL if not running
Start-Service MySQL80

# Or use MySQL command line
mysql -u root
```

### Connect to MySQL and create database
```bash
mysql -u root
```

Then run:
```sql
CREATE DATABASE IF NOT EXISTS school_management;
EXIT;
```

Update `.env` to have empty password (already configured):
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=school_management
DB_PORT=3306
```

---

## Option 2: MySQL with Password

If your root user has a password:

Update `.env` with your password:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password_here
DB_NAME=school_management
DB_PORT=3306
```

---

## Option 3: Using XAMPP/WAMP Stack

If using XAMPP or WAMP with default credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=school_management
DB_PORT=3306
```

Start the MySQL service from the control panel.

---

## Troubleshooting

### Check MySQL Service Status
```bash
Get-Service MySQL80 | Select-Object Status
```

### Check if MySQL is listening on port 3306
```bash
netstat -an | findstr :3306
```

### Test connection manually
```bash
mysql -h localhost -u root -p
```
(Leave password blank if no password, just press Enter)

---

## Create MySQL User (Alternative)

If you want to create a dedicated user:

```sql
CREATE USER 'school_admin'@'localhost' IDENTIFIED BY 'password123';
GRANT ALL PRIVILEGES ON school_management.* TO 'school_admin'@'localhost';
FLUSH PRIVILEGES;
```

Then update `.env`:
```env
DB_USER=school_admin
DB_PASSWORD=password123
```
