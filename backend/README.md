# Digital Contact Backend

Node.js + Express backend with MongoDB for the mobile app.

## What is already set up

- Express server
- CORS + JSON middleware
- MongoDB database connection via Mongoose
- User registration, login, and profile APIs
- Simple root route for testing: `GET /`
- Health route: `GET /api/health`

## Quick start

1. Open the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create env file:
   ```bash
   copy .env.example .env
   ```
4. Start backend:
   ```bash
   npm start
   ```

Default server:

```text
http://localhost:5005
```

## Database setup

This project now uses MongoDB with Mongoose.

1. Make sure MongoDB is running locally
2. Keep this in `.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/digital-contact
```

3. Start backend:

```bash
npm start
```

## API routes

### Test route

```http
GET /
```

Response:

```text
API Running
```

### Health route

```http
GET /api/health
```

### Register

Works with both of these routes:

```http
POST /api/register
POST /api/auth/register
Content-Type: application/json

{
  "name": "Jane Doe",
  "contactNumber": "9876543210",
  "email": "jane@example.com",
  "password": "secret123"
}
```

### Login

Works with both of these routes:

```http
POST /api/login
POST /api/auth/login
Content-Type: application/json

{
  "identifier": "jane@example.com",
  "password": "secret123"
}
```

### Profile

```http
GET /api/auth/profile
Authorization: Bearer <token>
```

## Frontend connection

For a real phone, use your LAN IP in the frontend API URL instead of `localhost`.

Example:

```js
const API_URL = "http://192.168.1.100:5005/api/register";
```
