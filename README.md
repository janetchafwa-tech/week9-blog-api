
# Week 9 Blog API

## Project Overview

The Week 9 Blog API is a backend application that provides services for managing blog articles. It allows users to register, log in, and perform article management operations through REST API endpoints.

The project uses Node.js, Express.js, and MongoDB to provide a structured backend service.

## Problem Statement

Many blogging platforms require a reliable backend system to manage users, authenticate access, and organise articles. This project addresses this need by providing a RESTful API that enables users to securely register, log in, and manage blog articles through authenticated endpoints.
The system uses JWT-based authentication to protect article management operations and MongoDB to store application data securely and efficiently.

## Project Objectives

The main objectives of this project are to:

- Develop a RESTful API for managing blog articles.
- Implement secure user registration and login.
- Protect endpoints using JSON Web Token (JWT) authentication.
- Validate incoming data to maintain data quality.
- Store and retrieve blog information using MongoDB.
- Support article retrieval, searching, updating, and deletion.
- Deploy the API to a cloud hosting platform.


## Features

- User registration and login.
- JWT-based authentication.
- Protected article routes.
- Create, retrieve, update, and delete articles.
- Input validation using Joi.
- MongoDB database integration using Mongoose.
- Article pagination.
- Environment-based configuration.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- Joi
- Postman
- Render

## Project Installation

### 1. Clone the repository

```bash
git clone https://github.com/janetchafwa-tech/week9-blog-api.git
```

### 2. Enter the project folder

```bash
cd week9-blog-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory and add:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=3007
```

Replace the example values with your own configuration. Never publish your real database connection string or JWT secret.

### 5. Start the application

```bash
npm start
```

## API Deployment

The API is deployed on Render:

https://week9-blog-api-xx0n.onrender.com/

## Main API Routes

| Route | Description |
|---|---|
| `/` | Welcome message |
| `/auth` | Authentication routes |
| `/api/articles` | Article management routes |

Article routes require authentication.

## Testing

The API can be tested using Postman by sending HTTP requests to the deployed API URL.

## Future Improvements

- Role-based access control.
- Automated testing.
- API documentation using Swagger.
- Rate limiting and additional security features.
- Improved article search and filtering.

## Author

Backend API Development Project

## System Architecture

![Blog API Architecture](blog-api-architecture.png)

The Blog API follows a modular backend architecture built with Node.js and Express.js.

The application is organised into the following components:

### 1. Application Entry Point
The `index.js` file is the main entry point. It configures Express, registers middleware, connects the database, and mounts the application routes.

### 2. Routes
- `auth.routes.js`: Handles user registration and login.
- `article.routes.js`: Handles blog article operations.

### 3. Models
- `user.models.js`: Defines the user data structure.
- `article.models.js`: Defines the article data structure.

### 4. Database
The `connectDB.js` file establishes the connection between the application and MongoDB.

### 5. Middleware
- `requireAuth.js`: Protects routes using JWT authentication.
- `logger.js`: Records incoming API requests.
- `errorHandler.js`: Handles application errors.

These components work together to provide a modular, maintainable, and secure backend API.


## Article API Endpoints

All article endpoints require JWT authentication.

Base URL:

`https://week9-blog-api-xx0n.onrender.com/api/articles`


| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all articles |
| POST | `/` | Create a new article |
| GET | `/search` | Search for articles |
| GET | `/:id` | Retrieve an article by ID |
| PUT | `/:id` | Update an existing article |
| PATCH | `/:id` | Partially update an article |
| DELETE | `/:id` | Delete an article |


### Authentication

Users must first register and log in through the authentication routes.

After successful login, the API returns a JWT token. This token must be included in the Authorization header when accessing protected article endpoints.

Example:

`Authorization: Bearer YOUR_JWT_TOKEN`


## Authentication API Endpoints

Base URL:

`https://week9-blog-api-xx0n.onrender.com/auth`

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/signup` | Register a new user |
| POST | `/login` | Log in an existing user |

### User Authentication Process

1. A new user creates an account using the signup endpoint.
2. The registered user logs in using their email and password.
3. The API generates a JSON Web Token (JWT) after successful login.
4. The user includes the JWT in the Authorization header when accessing protected article endpoints.

Example Authorization header:

`Authorization: Bearer YOUR_JWT_TOKEN`


## API Testing with Postman

The Blog API can be tested using Postman.

The following testing sequence is recommended:

1. Register a new user using `POST /auth/signup`.
2. Log in using `POST /auth/login`.
3. Copy the JWT token returned after successful login.
4. Add the token to the Authorization header as a Bearer Token.
5. Create an article using `POST /api/articles`.
6. Retrieve articles using `GET /api/articles`.
7. Update an existing article using `PUT /api/articles/:id`.
8. Delete an article using `DELETE /api/articles/:id`.

Protected endpoints should reject requests that do not contain a valid authentication token.

## Role-Based Access Control (RBAC)

The API implements role-based access control to manage user permissions and protect article operations.

The system supports three user roles:

### 1. Author
- Create articles.
- View and search articles.
- Update their own articles.
- Delete their own articles.
- Cannot modify or delete articles belonging to other authors.

### 2. Editor
- Create articles.
- View and search articles.
- Update articles belonging to any author.
- Delete articles belonging to any author.

### 3. Admin
- Create articles.
- View and search articles.
- Update articles belonging to any author.
- Delete articles belonging to any author.

### Security Implementation

- JWT authentication verifies user identity.
- User roles are retrieved from the database.
- Middleware checks permissions before allowing protected operations.
- Article ownership checks prevent unauthorized modifications and deletions.
- Public registration automatically assigns the Author role to new users.

### RBAC Testing Results

| Test | Expected Result | Result |
|---|---|---|
| Author updates own article | 200 OK | Passed |
| Author deletes own article | 200 OK | Passed |
| Author updates another author's article | 403 Forbidden | Passed |
| Author deletes another author's article | 403 Forbidden | Passed |
| Editor updates another author's article | 200 OK | Passed |
| Admin updates another author's article | 200 OK | Passed |


## Postman API Testing

The Blog API was tested using Postman to verify endpoint functionality, authentication, authorization, input validation, and article ownership restrictions.

### Testing Procedures

1. Register a user using the `/auth/signup` endpoint.
2. Log in using `/auth/login` to obtain a JWT authentication token.
3. Include the JWT token as a Bearer Token when accessing protected article endpoints.
4. Test article creation using `POST /api/articles`.
5. Retrieve articles using `GET /api/articles`.
6. Test article updates using `PUT /api/articles/:id`.
7. Test article deletion using `DELETE /api/articles/:id`.
8. Verify that users cannot update or delete articles belonging to other authors.

### Security Test Results

| HTTP Status | Meaning | Testing Outcome |
|---|---|---|
| 200 OK | Successful request | Passed |
| 201 Created | Resource successfully created | Passed |
| 403 Forbidden | Unauthorized role or ownership access | Passed |
| 404 Not Found | Requested article does not exist | Verified |

### Authentication

Protected article endpoints require a valid JWT token supplied through the Authorization header using the Bearer Token scheme.

### Testing Environment

- API testing tool: Postman
- Backend deployment: Render
- Database: MongoDB Atlas
- Authentication: JSON Web Tokens (JWT)


## Installation and Setup

Follow these steps to install and run the Blog API locally.

### Prerequisites

Before installing the project, ensure you have:

- Node.js and npm installed.
- Git installed.
- A MongoDB Atlas account or a local MongoDB database.
- Postman for API testing.

### 1. Clone the Repository

```bash
git clone https://github.com/janetchafwa-tech/week9-blog-api.git
```

### 2. Navigate to the Project Directory

```bash
cd week9-blog-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory and configure the following variables:

```env
PORT=3007
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your actual MongoDB connection string and a secure JWT secret.

**Important:** Never commit your `.env` file or expose your database credentials and JWT secret publicly.

### 5. Start the Application

For normal execution:

```bash
npm start
```

For development with automatic server restarts:

```bash
npm run dev
```

### 6. Access the API

Once the server starts successfully, access the API using:

```text
http://localhost:3007
```

The API can then be tested using Postman.


## API Testing Screenshots
### 1. User Login

![User Login – Postman API Test](./screenshots/User%20login.png)
### 2. Article Creation

![Article Creation](screenshots/created%20article.png)
### 3. Article Retrieval

![Article Retrieval](screenshots/article%20retrieval.png)
### 4. Article Update (PUT)

![Article Update](screenshots/update%20article.png)

### 5. PATCH Request – Partial Article Update

![PATCH Test](screenshots/patch%20test.png)
### 6. Verification of Partial Article Update

![Partial Article Update Verification](screenshots/partial%20article%20update%20check.png)
### 7. Unauthorized PATCH Attempt

![Unauthorized PATCH Attempt](screenshots/patch%20attempt%20by%20author%201%20for%20author%202%20article.png)

### 8. Delete Other User's Article

This test verifies that an author cannot delete an article belonging to another author, demonstrating that ownership-based access control is working correctly.

![Delete Other User's Article](screenshots/Delete%20other%20users%20article%20.png)

## Frontend – InkWell

InkWell is a responsive blog application frontend developed using Vanilla HTML, CSS, and JavaScript with Vite. It provides users with an interactive interface for accessing and managing blog articles through the Blog API.

### Technologies Used
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Vite
- REST API integration
- JWT authentication

### Frontend Features
- User registration and login.
- Secure authentication using JWT tokens.
- Browse and explore published articles.
- View individual articles.
- Create and publish articles.
- Edit and update existing articles.
- Delete articles.
- Search for articles.
- View personal articles through the My Articles dashboard.
- Pagination for browsing articles.
- Responsive and user-friendly interface.

### Running the Frontend Locally

1. Navigate to the client directory:

   ```bash
   cd client
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Vite development server:

   ```bash
   npm run dev
   ```

4. Open the local URL displayed in the terminal, usually:

   ```text
   http://localhost:5173/
   ```

### Frontend Application

The frontend communicates with the deployed Blog API to perform authentication and article management operations.

### InkWell Homepage Screenshots

The following screenshots demonstrate the InkWell frontend interface.

### InkWell Homepage Screenshots

The following screenshots demonstrate the InkWell frontend interface.

**Homepage – View 1**

![InkWell Homepage](./screenshots/InkWell%20Homepage.png.png)

**Homepage – View 2**

![InkWell Homepage 2](./screenshots/InkWell%20Homepage%202.png.png)

