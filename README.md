# Day 12 Backend

A simple Express + MongoDB authentication backend with user registration, login, and profile lookup using JWT cookies.

## Features

- Express server with JSON body parsing
- MongoDB connection through Mongoose
- User registration with duplicate email protection
- User login with password verification
- JWT-based authentication stored in an HTTP cookie
- Authenticated `get-me` endpoint to fetch the current user

## Tech Stack

- Node.js
- Express
- Mongoose
- jsonwebtoken
- cookie-parser
- dotenv
- crypto (built-in Node module)

## Project Structure

```text
Day12/
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── src/
    ├── app.js
    ├── config/
    │   └── database.js
    ├── models/
    │   └── user.model.js
    └── routes/
        └── auth.routes.js
```

## Environment Variables

Create a `.env` file in the Day12 root folder with these variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_TOKEN=your_jwt_secret
```

## Installation

```bash
npm install
```

If you want to make sure only the correct cookie package is installed, use:

```bash
npm uninstall cookieparser
npm install cookie-parser
```

## Running the Server

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

The server runs on port `3000`.

## API Endpoints

Base path: `/api/auth`

### `POST /register`

Registers a new user.

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

Behavior:

- Checks whether the email already exists
- Hashes the password with SHA-256
- Creates the user in MongoDB
- Generates a JWT token
- Stores the token in a `token` cookie

Success response:

```json
{
  "message": "User registered successfully",
  "user": {},
  "token": "jwt-token"
}
```

### `POST /login`

Logs in an existing user.

Request body:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

Behavior:

- Finds the user by email
- Compares the hashed password
- Generates a JWT token
- Stores the token in a `token` cookie

### `GET /get-me`

Returns the current user based on the JWT cookie.

Requirements:

- The request must include the `token` cookie set by register or login.

Success response:

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

## Notes

- Passwords are hashed with SHA-256 before being saved.
- The user model uses a unique index on `email`.
- `get-me` depends on a valid JWT cookie and the `JWT_TOKEN` secret.
- If `MONGO_URI` or `JWT_TOKEN` is missing, the server or auth flow will fail.

## Example Flow

1. Start MongoDB.
2. Add `MONGO_URI` and `JWT_TOKEN` to `.env`.
3. Run `npm install`.
4. Start the server with `npm run dev`.
5. Call `POST /api/auth/register` or `POST /api/auth/login`.
6. Use the returned cookie to call `GET /api/auth/get-me`.
