# Personal URL Shortener API

## Project Overview

This project is a Personal URL Shortener API developed using Node.js, Express.js, and MongoDB. The main purpose of this project is to convert long URLs into short and easy-to-share links. It also provides user authentication so that every user can manage only their own shortened URLs.

The application uses JWT (JSON Web Token) for secure login and authentication. After logging in, users can create short URLs, use custom short codes if needed, check how many times a link has been visited, generate QR codes for the shortened links, and set an expiration date for each URL.

MongoDB is used to store user information and URL details. Express.js is used to build the REST API, while Mongoose is used to interact with the database. The project also includes rate limiting to prevent too many requests and Docker support for easy deployment.

This project was developed to understand REST API development, authentication, database integration, and backend application development using Node.js.

---

## Main Features

- User Registration
- User Login using JWT Authentication
- Create Short URLs
- Generate Unique Short Codes
- Redirect Short URL to Original URL
- Custom Short Code Support
- URL Expiration
- Click Count Tracking
- QR Code Generation
- Rate Limiting
- Docker Support

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- NanoID
- QRCode
- Express Rate Limit
- Docker
- Postman
- Git and GitHub
# Installation Steps

## Prerequisites

Before running the project, make sure the following software is installed on your system:

- Node.js (v18 or above)
- MongoDB (Local or MongoDB Atlas)
- Git
- Docker (Optional)
- Postman (For API Testing)

---

## Clone the Repository

Clone the project from GitHub using the following command:

```bash
git clone https://github.com/your-username/url-shortener-api.git
```

Move into the project folder:

```bash
cd url-shortener-api
```

---

## Install Dependencies

Install all required packages by running:

```bash
npm install
```

---

## Configure Environment Variables

Create a file named **.env** in the project root directory.

Example:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/urlshortener

JWT_SECRET=your_secret_key

BASE_URL=http://localhost:5000
```

Replace the MongoDB URL and JWT secret with your own values if required.

---

## Run the Project

Start the development server using:

```bash
npm run dev
```

or

```bash
npm start
```

If everything is configured correctly, you should see:

```
MongoDB Connected Successfully
Server is running on port 5000
```

---

## Test the API

Open Postman and use the following base URL:

```
http://localhost:5000
```

You can now test all the API endpoints such as:

- Register
- Login
- Shorten URL
- Redirect URL
- Analytics
- QR Code
- My URLs

---

## Docker (Optional)

To run the project using Docker, execute:

```bash
docker-compose up --build
```

After the containers start successfully, the API will be available at:

```
http://localhost:5000
```
# Running the Project Locally

After installing all the required dependencies and configuring the environment variables, the project can be started on the local machine.

## Step 1: Start MongoDB

Make sure MongoDB is running.

If you are using MongoDB Compass, connect to your local database or MongoDB Atlas.

---

## Step 2: Start the Server

Open the project folder in Visual Studio Code and run the following command:

```bash
npm run dev
```

or

```bash
npm start
```

If the project starts successfully, the terminal will display messages similar to the following:

```text
MongoDB Connected Successfully
Server is running on port 5000
```

---

## Step 3: Verify the Server

Open your browser and visit:

```
http://localhost:5000
```

Expected Output:

```
🚀 URL Shortener API is Running Successfully!
```

This confirms that the server is running correctly.

---

## Step 4: Test Using Postman

Open Postman and use the following base URL:

```
http://localhost:5000
```

Test each API endpoint one by one.

Example:

### Register

```
POST /api/auth/register
```

### Login

```
POST /api/auth/login
```

### Create Short URL

```
POST /api/shorten
```

### Get Analytics

```
GET /api/analytics/:shortCode
```

### Generate QR Code

```
GET /api/qr/:shortCode
```

### Get My URLs

```
GET /api/myurls
```

### Redirect URL

```
GET /:shortCode
```

---

## Project Folder Structure

```
URL-Shortener-API
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
├── node_modules/
├── .env
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

---

## Expected Result

After completing all the setup steps, users should be able to:

- Register a new account.
- Log in using their credentials.
- Create short URLs.
- Redirect to the original website.
- View URL analytics.
- Generate QR codes.
- Set URL expiration.
- Access protected routes using JWT authentication.
# API Endpoints

The following APIs are available in the project.

---

## 1. Register User

**Method**

```
POST
```

**Endpoint**

```
/api/auth/register
```

**Description**

This API is used to create a new user account.

**Request Body**

```json
{
    "name": "Satvik",
    "email": "satvik@gmail.com",
    "password": "123456"
}
```

**Success Response**

```json
{
    "message": "User Registered Successfully",
    "user": {
        "_id": "...",
        "name": "Satvik",
        "email": "satvik@gmail.com"
    }
}
```

---

## 2. Login User

**Method**

```
POST
```

**Endpoint**

```
/api/auth/login
```

**Description**

This API authenticates the user and returns a JWT token.

**Request Body**

```json
{
    "email": "satvik@gmail.com",
    "password": "123456"
}
```

**Success Response**

```json
{
    "message": "Login Successful",
    "token": "JWT_TOKEN",
    "user": {
        "name": "Satvik",
        "email": "satvik@gmail.com"
    }
}
```

---

## 3. Create Short URL

**Method**

```
POST
```

**Endpoint**

```
/api/shorten
```

**Authorization**

```
Bearer Token Required
```

**Description**

Creates a new shortened URL for the logged-in user.

**Request Body**

```json
{
    "originalUrl": "https://google.com",
    "customCode": "google123",
    "expiration": 30
}
```

**Success Response**

```json
{
    "message": "Short URL Created Successfully",
    "data": {
        "originalUrl": "https://google.com",
        "shortCode": "google123",
        "clicks": 0,
        "expiresAt": "2026-08-14T18:12:58.050Z"
    }
}
```

---

## 4. Redirect URL

**Method**

```
GET
```

**Endpoint**

```
/:shortCode
```

**Description**

Redirects the user to the original URL using the generated short code.

**Example**

```
GET /google123
```

---

## 5. Get Analytics

**Method**

```
GET
```

**Endpoint**

```
/api/analytics/:shortCode
```

**Authorization**

```
Bearer Token Required
```

**Description**

Returns analytics information for a particular shortened URL.

**Success Response**

```json
{
    "originalUrl": "https://google.com",
    "shortCode": "google123",
    "clicks": 5,
    "createdAt": "2026-07-15T10:20:30.000Z"
}
```

---

## 6. Generate QR Code

**Method**

```
GET
```

**Endpoint**

```
/api/qr/:shortCode
```

**Authorization**

```
Bearer Token Required
```

**Description**

Generates a QR code for the shortened URL.

**Success Response**

```json
{
    "shortUrl": "http://localhost:5000/google123",
    "qrCode": "data:image/png;base64,..."
}
```

---

## 7. Get My URLs

**Method**

```
GET
```

**Endpoint**

```
/api/myurls
```

**Authorization**

```
Bearer Token Required
```

**Description**

Returns all shortened URLs created by the logged-in user.

**Success Response**

```json
[
    {
        "_id": "...",
        "originalUrl": "https://google.com",
        "shortCode": "google123",
        "clicks": 5,
        "expiresAt": "2026-08-14T18:12:58.050Z"
    }
]
```

---

# Common HTTP Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Request completed successfully |
| 201 | Resource created successfully |
| 400 | Invalid request or input |
| 401 | Unauthorized user |
| 404 | Resource not found |
| 410 | URL has expired |
| 429 | Too many requests |
| 500 | Internal server error |
# Database Design and Project Architecture
## Database Schema
## Database Design

This project uses MongoDB as the database to store user details and shortened URL information. Two collections are used in the application.

### 1. User Collection

The User collection stores the details of registered users.

| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Unique user ID |
| name | String | User name |
| email | String | User email address |
| password | String | Encrypted password |
| createdAt | Date | Account creation date |
| updatedAt | Date | Last updated date |

---

### 2. URL Collection

The URL collection stores all shortened URLs created by users.

| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Unique URL ID |
| originalUrl | String | Original long URL |
| shortCode | String | Generated short code |
| clicks | Number | Number of URL visits |
| expiresAt | Date | URL expiration date |
| user | ObjectId | Reference to User collection |
| createdAt | Date | URL creation date |
| updatedAt | Date | Last updated date |

## Database Schema

This project uses MongoDB with two collections:

### User Collection
- name
- email
- password
- createdAt

### URL Collection
- originalUrl
- shortCode
- clicks
- expiresAt
- user (Reference to User)
- createdAt
---

# Project Architecture

The application follows a layered architecture to separate different responsibilities. Each folder has a specific purpose.

```
URL-Shortener-API
│
├── config
│     └── Database connection
│
├── controllers
│     └── Business logic
│
├── middleware
│     └── JWT Authentication
│
├── models
│     └── MongoDB Schemas
│
├── routes
│     └── API Endpoints
│
├── utils
│     └── Helper Functions (if any)
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── README.md
└── server.js
```

---

# Working of the Application

The application works in the following steps:

1. A user registers a new account.
2. The user logs in using email and password.
3. The server verifies the credentials and generates a JWT token.
4. The JWT token is used to access protected APIs.
5. The user submits a long URL.
6. The server generates a unique short code using NanoID.
7. The URL details are stored in MongoDB.
8. A shortened URL is returned to the user.
9. When someone opens the short URL, the application searches for the matching short code.
10. If the URL has not expired, the user is redirected to the original website and the click count is increased.
11. Users can view analytics, generate QR codes, and manage their own URLs using protected APIs.

---

# Authentication Flow

1. User registers an account.
2. User logs in.
3. Server generates a JWT token.
4. Client sends the JWT token in the Authorization header.
5. Authentication middleware verifies the token.
6. If the token is valid, the request is processed.
7. If the token is invalid, the server returns an Unauthorized response.

---

# Advantages of the Project

- Simple and easy to use REST API.
- Secure user authentication using JWT.
- Custom short URL support.
- Automatic URL expiration.
- QR Code generation for quick access.
- Click analytics for every shortened URL.
- Rate limiting to prevent misuse.
- Docker support for easy deployment.
- Well-organized folder structure.
- Easy to extend with additional features in the future.
# Assumptions

The following assumptions were made during the development of this project:

- Each user must register before accessing protected APIs.
- Every shortened URL belongs to only one authenticated user.
- The generated short code is unique unless a custom short code is provided.
- Users are responsible for providing valid URLs.
- Expired URLs cannot be accessed after the expiration date.
- JWT tokens are required to access protected endpoints.
- MongoDB is available and connected before starting the server.

---

# Challenges Faced

During the development of this project, a few challenges were encountered:

- Implementing JWT authentication for protected routes.
- Preventing duplicate custom short codes.
- Generating unique short URLs using NanoID.
- Implementing URL expiration logic.
- Tracking click analytics correctly during redirection.
- Configuring Docker for the project.
- Handling invalid URLs and API error responses.
- Testing all APIs using Postman.

These challenges helped in improving backend development skills and understanding REST API design.

---

# Future Enhancements

The project can be improved further by adding more features such as:

- Password reset functionality.
- Email verification during registration.
- User profile management.
- Dashboard with graphical analytics.
- URL editing and deletion.
- Bulk URL shortening.
- Custom domain support.
- URL password protection.
- API documentation using Swagger.
- Deployment on cloud platforms such as Render, Railway, or AWS.

---

# Conclusion

This project demonstrates the implementation of a secure and scalable REST API using Node.js, Express.js, and MongoDB. It includes authentication, URL shortening, analytics, QR code generation, URL expiration, and rate limiting. The project helped in understanding backend development concepts such as routing, middleware, database integration, authentication, and API design.

Overall, the project successfully meets the required functional and technical requirements while following good coding practices.

---

# License

This project is developed for educational and internship evaluation purposes.

---

# Author

**Name:** Satvik G

**Course:** B.Tech – Computer Science and Engineering

**University:** JAIN (Deemed-to-be University), Bengaluru

---

# Acknowledgement

I would like to thank my faculty members and mentors for their valuable guidance and support throughout the development of this project. This project provided an opportunity to improve my practical knowledge of backend development, REST APIs, authentication, database management, and software development practices.

# Additional Questions
1. What is HTTP?

HTTP (HyperText Transfer Protocol) is the protocol used for communication between a web browser and a web server. It allows clients to send requests and receive responses over the internet.

2. Difference between GET and POST?

GET

Used to retrieve data from the server.
Sends data through the URL.
Should not be used for sensitive information.

POST

Used to send data to the server.
Sends data inside the request body.
Suitable for creating or updating resources.
3. What is JSON?

JSON (JavaScript Object Notation) is a lightweight data format used for exchanging information between clients and servers. It is easy to read and write.

Example:

{
  "name": "Satvik",
  "email": "satvik@gmail.com"
}
4. What is an API?

An API (Application Programming Interface) is a set of rules that allows different software applications to communicate with each other. In this project, the REST API allows users to register, log in, shorten URLs, and retrieve analytics.

5. What is a database?

A database is an organized collection of data used to store, retrieve, and manage information efficiently. This project uses MongoDB to store user accounts and shortened URLs.

6. SQL vs NoSQL?
SQL	NoSQL
Relational database	Non-relational database
Uses tables	Uses collections/documents
Fixed schema	Flexible schema
Example: MySQL	Example: MongoDB
7. What happens when you type google.com into your browser?
The browser checks if the IP address is cached.
If not, it performs a DNS lookup.
The browser connects to Google's server using TCP/IP.
An HTTP/HTTPS request is sent.
The server processes the request.
The server returns the webpage.
The browser renders the page for the user.
8. What is Git and why is it used?

Git is a distributed version control system used to track changes in source code. It allows developers to maintain version history, collaborate with others, and manage project updates efficiently.

9. What is the difference between authentication and authorization?

Authentication verifies the identity of a user (for example, logging in with an email and password).

Authorization determines what an authenticated user is allowed to access or perform within the application.

10. What is a REST API?

A REST API (Representational State Transfer API) is a web service that allows communication between clients and servers using standard HTTP methods such as GET, POST, PUT, and DELETE. It is widely used for building web applications.
Project documentation updated.