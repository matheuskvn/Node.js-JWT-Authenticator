# Node.js JWT Authentication API

A simple authentication API built with Node.js and Express, using JWT (JSON Web Token) for secure access to protected routes.

## Features

- Login route that returns a JWT token for valid credentials
- Middleware to protect routes using JWT
- Environment variable for secret key (`JWT_SECRET`)
- Example of a protected route

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository and navigate to the project folder:
   ```bash
   git clone https://github.com/your-username/nodejs-jwt-authentication.git
   cd nodejs-jwt-authentication
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root with:
   ```
   JWT_SECRET=your_secret_key_here
   ```

### Usage

1. Start the server:
   ```bash
   npm start
   ```
   or
   ```bash
   node index.js
   ```

2. **Login to get a token:**
   - Send a POST request to `/login` with JSON body:
     ```json
     {
       "username": "admin",
       "password": "123"
     }
     ```
   - The response will contain a JWT token.

3. **Access a protected route:**
   - Send a GET request to `/protected` with the header:
     ```
     Authorization: Bearer <your_token_here>
     ```
   - If the token is valid, you will access the protected content.

## Notes

- For demonstration, credentials are hardcoded as `admin` / `123`.

## License

ISC
```
