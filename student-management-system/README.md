# School Management API

A Node.js REST API for managing schools and finding nearby schools based on user location.

## Features

- ✅ Add schools to the database with location coordinates
- ✅ Retrieve all schools sorted by proximity to user location
- ✅ Input validation for all API endpoints
- ✅ Distance calculation using Haversine formula
- ✅ CORS enabled for frontend integration
- ✅ Comprehensive error handling

## Tech Stack

- **Backend**: Node.js with Express.js
- **Database**: MySQL
- **Distance Calculation**: Haversine formula
- **Testing**: Postman

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server (running)
- npm or yarn

## Installation

1. **Clone or extract the project**
   ```bash
   cd d:\reshma-assingment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure database connection**
   - Edit `.env` file with your MySQL credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=school_management
   DB_PORT=3306
   PORT=3000
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The server will automatically create the database and tables on first run.

## API Endpoints

### 1. Add School

**Endpoint**: `POST /api/schools/addSchool`

**Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Request Body**:
```json
{
  "name": "St. Mary School",
  "address": "123 Main Street, New York",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

**Success Response** (201 Created):
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "St. Mary School",
    "address": "123 Main Street, New York",
    "latitude": 40.7128,
    "longitude": -74.0060
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Name is required and must be a non-empty string",
    "Latitude must be between -90 and 90"
  ]
}
```

**Validation Rules**:
- `name`: Required, non-empty string
- `address`: Required, non-empty string
- `latitude`: Required, number between -90 and 90
- `longitude`: Required, number between -180 and 180

### 2. List Schools

**Endpoint**: `GET /api/schools/listSchools`

**Query Parameters**:
- `latitude` (required): User's latitude (-90 to 90)
- `longitude` (required): User's longitude (-180 to 180)

**Example URL**:
```
GET http://localhost:3000/api/schools/listSchools?latitude=40.7128&longitude=-74.0060
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "Schools retrieved and sorted by proximity",
  "userLocation": {
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "data": [
    {
      "id": 1,
      "name": "St. Mary School",
      "address": "123 Main Street, New York",
      "latitude": 40.7128,
      "longitude": -74.0060,
      "distance": 0.0
    },
    {
      "id": 2,
      "name": "Lincoln High School",
      "address": "456 Oak Avenue, New York",
      "latitude": 40.7580,
      "longitude": -73.9855,
      "distance": 5.23
    }
  ],
  "total": 2
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Latitude parameter is required",
    "Longitude must be between -180 and 180"
  ]
}
```

### 3. Health Check

**Endpoint**: `GET /api/health`

**Response**:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-03-23T10:30:00.000Z"
}
```

## Distance Calculation

The API uses the **Haversine formula** to calculate the great-circle distance between two points on Earth:

$$d = 2R \arcsin\left(\sqrt{\sin^2\left(\frac{\Delta\text{lat}}{2}\right) + \cos(\text{lat}_1)\cos(\text{lat}_2)\sin^2\left(\frac{\Delta\text{lon}}{2}\right)}\right)$$

Where:
- $R$ = Earth's radius (6,371 km)
- $\Delta\text{lat}$ = Difference in latitude
- $\Delta\text{lon}$ = Difference in longitude

Distance is returned in kilometers and sorted in ascending order (closest first).

## Postman Collection

A complete Postman collection is included: `School_Management_API.postman_collection.json`

**To import in Postman**:
1. Open Postman
2. Click "Import" button
3. Select the JSON file from the project
4. All endpoints and examples will be available for testing

**Collection includes**:
- Health check endpoint
- Add school examples
- Validation error examples
- List schools by proximity (multiple location examples)
- Invalid parameter examples

## Database Schema

```sql
CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Project Structure

```
school-management-api/
├── config/
│   ├── database.js          # Database connection pool
│   └── dbInit.js            # Database initialization and schema
├── routes/
│   ├── addSchool.js         # Add school endpoint
│   └── listSchools.js       # List schools endpoint
├── utils/
│   ├── validation.js        # Input validation functions
│   └── distance.js          # Distance calculation
├── server.js                # Main server file
├── package.json             # Dependencies
├── .env                     # Environment configuration
├── .gitignore               # Git ignore file
├── README.md                # This file
└── School_Management_API.postman_collection.json  # Postman collection
```

## Error Handling

All endpoints return standardized error responses:

**Format**:
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Specific error 1", "Specific error 2"]
}
```

**HTTP Status Codes**:
- `200`: Success
- `201`: Resource created
- `400`: Bad request / Validation failed
- `404`: Endpoint not found
- `500`: Internal server error

## Testing

### Using cURL

**Add School**:
```bash
curl -X POST http://localhost:3000/api/schools/addSchool \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test School",
    "address": "100 Test St",
    "latitude": 40.7128,
    "longitude": -74.0060
  }'
```

**List Schools**:
```bash
curl "http://localhost:3000/api/schools/listSchools?latitude=40.7128&longitude=-74.0060"
```

### Using Postman

1. Import the `School_Management_API.postman_collection.json`
2. Update the `localhost:3000` with your server address if deployed
3. Test each endpoint

## Deployment

### Local Development
```bash
npm install
npm start
```

### Production with PM2
```bash
npm install -g pm2
pm2 start server.js --name "school-api"
pm2 save
```

### Docker (Optional)
Create a `Dockerfile` and `docker-compose.yml` for containerization.

## Environment Variables

```env
DB_HOST=localhost              # MySQL host
DB_USER=root                   # MySQL user
DB_PASSWORD=                   # MySQL password
DB_NAME=school_management      # Database name
DB_PORT=3306                   # MySQL port
PORT=3000                      # Node.js server port
NODE_ENV=development           # Environment (development/production)
```

## Future Enhancements

- Authentication and authorization
- Update and delete school endpoints
- Search schools by name or address
- Batch import schools from CSV
- Caching for performance optimization
- Rate limiting
- API versioning
- Detailed API documentation with Swagger/OpenAPI

## License

ISC

## Support

For issues or questions, please contact the development team.
