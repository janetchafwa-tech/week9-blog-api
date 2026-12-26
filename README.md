
# Week 9 Blog API

## Project Overview

The Week 9 Blog API is a RESTful backend application for user authentication and blog article management. Users can register and log in, while authenticated users can create, retrieve, search, update and delete articles.

The backend is built with Node.js, Express.js and MongoDB. It uses JSON Web Tokens (JWT) for authentication, Mongoose for database operations and Joi for request validation. The repository also includes **InkWell**, a separate frontend built with Vanilla JavaScript and Vite.

## Project Objectives

- Develop a RESTful API for managing blog articles.
- Implement user registration and login.
- Protect article endpoints using JWT authentication.
- Validate incoming article data.
- Store and retrieve users and articles using MongoDB.
- Apply a modular MVC-style project structure.
- Manage application configuration securely through environment variables.
- Deploy the API to Render.

## Features

- User registration and login.
- JWT-based authentication and protected article routes.
- Role-based access control for authors, editors and administrators.
- Article creation, retrieval, search, full updates and partial updates.
- Article ownership checks.
- Input validation using Joi.
- MongoDB integration using Mongoose.
- Article pagination.
- Environment-variable validation before server startup.
- Reusable JWT generation and verification utilities.
- InkWell frontend for interacting with the API.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- Bcrypt
- Joi
- Vanilla JavaScript, HTML and CSS
- Vite
- Postman
- Render

## System Architecture

The backend uses a modular MVC-style architecture. Responsibilities are separated so that routes, controllers, models, middleware and configuration are maintained in their own modules.

### Project Structure

```text
week9-blog-api/
│
├── client/                         # InkWell frontend
│   └── src/
│
├── src/                            # Backend source code
│   ├── config/
│   │   ├── checkEnv.js             # Validates required environment variables
│   │   └── connectDB.js             # Connects to MongoDB
│   │
│   ├── controllers/
│   │   ├── article.controller.js   # Article request/business logic
│   │   └── auth.controller.js      # Signup and login logic
│   │
│   ├── middleware/
│   │   ├── errorHandler.js         # Global error handling
│   │   ├── logger.js               # Request logging
│   │   └── requireAuth.js          # JWT authentication and role checks
│   │
│   ├── models/
│   │   ├── article.model.js        # Article schema
│   │   └── user.model.js           # User schema
│   │
│   ├── routes/
│   │   ├── article.routes.js       # Article endpoints
│   │   └── auth.routes.js          # Authentication endpoints
│   │
│   ├── utils/
│   │   └── jwt.js                  # Reusable JWT functions
│   │
│   └── app.js                      # Express app configuration
│
├── .env.example                    # Example environment variables
├── .gitignore                      # Excludes private/local files
├── index.js                        # Server entry point
├── package.json
└── README.md
```

> The actual `.env` file is created locally and is not committed to GitHub. An optional `services/` folder can be added when the application needs separate service-layer modules; Git does not display empty folders.

### Main Components

**1. Configuration (`src/config`)**

- `checkEnv.js` checks that the required environment variables are available before the application starts.
- `connectDB.js` establishes the MongoDB connection.

**2. Controllers (`src/controllers`)**

Controllers handle request processing and application logic for authentication and article operations.

**3. Models (`src/models`)**

Mongoose models define the data structures used for users and articles.

**4. Routes (`src/routes`)**

Route files map API URLs and HTTP methods to their controller functions. Authentication routes handle signup and login; article routes handle article operations.

**5. Middleware (`src/middleware`)**

Middleware handles JWT authentication, role-based authorization, request logging and centralised error handling.

**6. Utilities (`src/utils`)**

`jwt.js` contains reusable functions for generating and verifying JWTs. This keeps token-related code separate from the authentication controller and middleware.

**7. Express application (`src/app.js`)**

`app.js` configures Express, registers middleware and mounts the application routes. It exports the configured application without starting the server.

**8. Server entry point (`index.js`)**

The root `index.js` loads environment variables, runs the environment check, connects to MongoDB and starts the HTTP server after the database connection succeeds.

## Environment Configuration and Security

Application configuration is stored in environment variables rather than being hard-coded into source files.

The application uses these variables:

| Variable | Purpose | Required |
|---|---|---|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret used to sign and verify JWTs | Yes |
| `PORT` | Port used by the server; defaults to `3007` if omitted | No |

Create a local `.env` file in the project root and provide your own values. The `.env.example` file documents the variable names and uses placeholders only. Never commit the real `.env` file or publish database credentials and JWT secrets.

The `checkEnv.js` configuration module checks for `MONGODB_URI` and `JWT_SECRET` before startup. If either required value is missing, the application displays an error and exits rather than starting with incomplete configuration.

## Installation and Setup

### Prerequisites

Before installing the project, ensure you have:

- Node.js and npm installed.
- Git installed.
- A MongoDB Atlas account or a local MongoDB database.
- Postman (recommended) for API testing.

### 1. Clone the Repository

```bash
git clone https://github.com/janetchafwa-tech/week9-blog-api.git
```

### 2. Navigate to the Project Directory

```bash
cd week9-blog-api
```

### 3. Install Backend Dependencies

Run this command from the root `week9-blog-api` directory:

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root. Use `.env.example` as a guide and replace the placeholders with your own values:

```env
PORT=3007
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

`MONGODB_URI` and `JWT_SECRET` are required. `PORT` is optional because the application uses port `3007` when no port is supplied. Keep the `.env` file private and do not commit it to GitHub.

### 5. Start the Backend Application

For development with automatic restarts using Nodemon:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

At startup, the application validates the required environment variables, connects to MongoDB and then starts the Express server. By default, the local API is available at:

```text
http://localhost:3007
```

### 6. Environment Validation

The application checks that `MONGODB_URI` and `JWT_SECRET` are set before attempting to start. If a required variable is missing, startup stops and the missing variable is identified in the terminal output.

### 7. Run the InkWell Frontend (Optional)

The frontend is maintained separately in the `client` directory. Open a second terminal and run:

```bash
cd client
npm install
npm run dev
```

Open the local address shown by Vite. It is usually:

```text
http://localhost:5173/
```

## API Deployment

The API is deployed on Render:

[https://week9-blog-api-xx0n.onrender.com/](https://week9-blog-api-xx0n.onrender.com/)

## API Base URLs

**Local development**

- API: `http://localhost:3007`
- Authentication: `http://localhost:3007/auth`
- Articles: `http://localhost:3007/api/articles`

**Deployed API**

- API: `https://week9-blog-api-xx0n.onrender.com/`
- Authentication: `https://week9-blog-api-xx0n.onrender.com/auth`
- Articles: `https://week9-blog-api-xx0n.onrender.com/api/articles`

## Authentication API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Log in an existing user and receive a JWT |

After a successful login, include the returned JWT as a Bearer token when calling protected article endpoints.

Example authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Article API Endpoints

All article routes require a valid JWT Bearer token.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/articles` | Retrieve articles (supports pagination) |
| POST | `/api/articles` | Create a new article |
| GET | `/api/articles/search` | Search for articles |
| GET | `/api/articles/:id` | Retrieve one article by ID |
| PUT | `/api/articles/:id` | Fully update an article |
| PATCH | `/api/articles/:id` | Partially update an article |
| DELETE | `/api/articles/:id` | Delete an article |

## Role-Based Access Control (RBAC)

The API supports three user roles:

### Author

- Create articles.
- View and search articles.
- Update their own articles.
- Delete their own articles.
- Cannot update or delete articles belonging to other authors.

### Editor

- Create articles.
- View and search articles.
- Update articles belonging to any author.
- Delete articles belonging to any author.

### Admin

- Create articles.
- View and search articles.
- Update articles belonging to any author.
- Delete articles belonging to any author.

### Security Implementation

- JWT authentication verifies user identity.
- User roles are retrieved from the database.
- Authorization middleware checks permissions.
- Article ownership checks prevent authors from modifying or deleting another author's articles.
- Public registration assigns the Author role to new users by default.

### RBAC Testing Results

| Test | Expected Result | Result |
|---|---|---|
| Author updates own article | 200 OK | Passed |
| Author deletes own article | 200 OK | Passed |
| Author updates another author's article | 403 Forbidden | Passed |
| Author deletes another author's article | 403 Forbidden | Passed |
| Editor updates another author's article | 200 OK | Passed |
| Admin updates another author's article | 200 OK | Passed |

## API Testing with Postman

The API can be tested locally or against the deployed Render URL using Postman.

### Recommended Testing Procedure

1. Register a user using `POST /auth/signup`.
2. Log in using `POST /auth/login`.
3. Copy the JWT returned by the login endpoint.
4. Select **Bearer Token** in Postman's Authorization tab and paste the token.
5. Create an article using `POST /api/articles`.
6. Retrieve articles using `GET /api/articles`.
7. Test a full update using `PUT /api/articles/:id`.
8. Test a partial update using `PATCH /api/articles/:id`.
9. Delete a test article using `DELETE /api/articles/:id`.
10. Verify that an author cannot update or delete another author's article.

### HTTP Status Codes Observed During Testing

| HTTP Status | Meaning | Testing Outcome |
|---|---|---|
| 200 OK | Request completed successfully | Passed |
| 201 Created | Resource created successfully | Passed |
| 401 Unauthorized | Missing, invalid or expired authentication token | Verified |
| 403 Forbidden | User does not have permission to perform the operation | Passed |
| 404 Not Found | Requested article does not exist | Verified |

## API Testing Screenshots

The following screenshots document selected Postman tests.

### 1. User Login

<<<<<<< HEAD
![User Login](./screenshots/User%20login.png)

=======
![User Login – Postman API Test](./screenshots/User%20login.png)
>>>>>>> 7887658f22a03d58a56fef3d0c477059a7a42e04
### 2. Article Creation

![Article Creation](./screenshots/created%20article.png)

### 3. Article Retrieval

![Article Retrieval](./screenshots/article%20retrieval.png)

### 4. Article Update (PUT)

![Article Update](./screenshots/update%20article.png)

### 5. PATCH Request – Partial Article Update

![PATCH Test](./screenshots/patch%20test.png)

### 6. Verification of Partial Article Update

![Partial Article Update Verification](./screenshots/partial%20article%20update%20check.png)

### 7. Unauthorized PATCH Attempt

![Unauthorized PATCH Attempt](./screenshots/patch%20attempt%20by%20author%201%20for%20author%202%20article.png)

### 8. Delete Other User's Article

This test demonstrates that an author cannot delete an article belonging to another author.

![Delete Other User's Article](./screenshots/Delete%20other%20users%20article%20.png)

## Frontend – InkWell

InkWell is a responsive blog application frontend developed using Vanilla HTML, CSS and JavaScript with Vite. It provides an interface for users to access and manage blog articles through the Blog API.

### Frontend Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Vite
- REST API integration
- JWT authentication

### Frontend Features

- User registration and login.
- Authentication using JWT tokens.
- Browse and explore articles.
- View individual articles.
- Create and publish articles.
- Edit and update existing articles.
- Delete articles.
- Search for articles.
- View personal articles through the My Articles dashboard.
- Pagination for browsing articles.
- Responsive user interface.

### Running the Frontend Locally

1. Open a new terminal.
2. Navigate to the client directory:

   ```bash
   cd client
   ```

3. Install frontend dependencies:

   ```bash
   npm install
   ```

4. Start the Vite development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal, usually `http://localhost:5173/`.

The frontend communicates with the Blog API to perform authentication and article-management operations.

### InkWell Homepage Screenshots

The following screenshots demonstrate the InkWell frontend interface.

**Homepage – View 1**

![InkWell Homepage](./screenshots/InkWell%20Homepage.png.png)

**Homepage – View 2**

![InkWell Homepage 2](./screenshots/InkWell%20Homepage%202.png.png)

## Future Improvements

- Add automated unit and integration tests.
- Document the API using Swagger or OpenAPI.
- Add rate limiting and further security controls.
- Extend article search and filtering capabilities.

## Author

Backend API Development Project
