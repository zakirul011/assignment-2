# EventHive – Assignment 2

EventHive is an event management and booking platform backend built with **Node.js, Express.js, TypeScript, and PostgreSQL**. It provides RESTful APIs for user authentication, event management, and event bookings.

The project follows a modular and organized architecture to ensure maintainability, scalability, and clean separation of concerns.

## Assignment Links

- **GitHub Repository (Public):** [https://github.com/zakirul011/assignment-2.git](https://github.com/zakirul011/assignment-2.git)
- **Live Deployment (Public):** [https://express-assignment-2-sigma.vercel.app/](https://express-assignment-2-sigma.vercel.app/)
- **Interview Video (Public):** Add Interview Video URL

## Features

### Authentication & Authorization

- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Protected routes using authentication middleware.
- Token-based authorization.

### Event Management

- Create and manage events.
- Retrieve event information.
- Update event details.
- Delete events.
- Structured event-related API endpoints.

### Booking Management

- Create event bookings.
- Retrieve booking information.
- Manage bookings.
- Dedicated booking service and controller architecture.

### Additional Features

- Centralized error handling.
- Reusable response utilities.
- Environment-based configuration.
- PostgreSQL database integration.
- TypeScript for type safety.
- Modular architecture following separation of concerns.

## Technologies Used

| Technology | Purpose                         |
| ---------- | ------------------------------- |
| Node.js    | JavaScript runtime              |
| Express.js | Backend framework               |
| TypeScript | Type safety                     |
| PostgreSQL | SQL database                    |
| JWT        | Authentication                  |
| bcrypt     | Password hashing                |
| dotenv     | Environment variable management |

## Project Structure

text

```text
EventHive/
│
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
├── .env.example
│
└── src/
    ├── app.ts
    ├── server.ts
    │
    ├── config/
    │   ├── db.ts
    │   └── env.ts
    │
    ├── middleware/
    │   ├── auth.middleware.ts
    │   └── error.middleware.ts
    │
    ├── types/
    │   ├── express.d.ts
    │   └── index.ts
    │
    ├── utils/
    │   ├── appError.ts
    │   ├── jwtHelpter.ts
    │   ├── passwordHelpers.ts
    │   └── sendResponse.ts
    │
    └── modules/
        ├── auth/
        │   ├── auth.controller.ts
        │   ├── auth.interface.ts
        │   ├── auth.routes.ts
        │   └── auth.service.ts
        │
        ├── events/
        │   ├── event.controller.ts
        │   ├── event.interface.ts
        │   ├── event.routes.ts
        │   └── event.service.ts
        │
        └── bookings/
            ├── booking.controller.ts
            ├── booking.interface.ts
            ├── booking.routes.ts
            └── booking.service.ts
```

## Installation & Setup

Follow these steps to run the project locally.

### 1\. Clone the Repository

bash

```bash
git clone https://github.com/zakirul011/assignment-2.git
```

### 3\. Install Dependencies

bash

```bash
npm install
```

### 4\. Configure Environment Variables

Create a `.env` file in the root directory and configure the required environment variables.

Use `.env.example` as a reference.

env

```env
PORT=5000
DATABASE_URL=your_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### 5\. Run the Application

For development:

bash

```bash
npm run dev
```

For production build:

bash

```bash
npm run build
```

Start the production server:

bash

```bash
npm start
```

_The commands above assume the corresponding scripts are configured in**`package.json`**._

## Architecture Overview

EventHive follows a modular architecture with clear separation of responsibilities.

### 1\. Config

Contains database connection and environment configuration.

### 2\. Middleware

Handles authentication, authorization, and centralized error handling.

### 3\. Types

Contains shared TypeScript interfaces and Express type declarations.

### 4\. Utils

Provides reusable helper functions for:

- JWT token management.
- Password hashing and comparison.
- Application error handling.
- Standardized API responses.

### 5\. Modules

Each module follows a controller-service-route pattern.

| Layer      | Responsibility                         |
| ---------- | -------------------------------------- |
| Routes     | Defines API endpoints                  |
| Controller | Handles HTTP requests and responses    |
| Service    | Contains business logic                |
| Interface  | Defines TypeScript types and contracts |

## Security

The application uses several security practices:

- Password hashing to protect user credentials.
- JWT-based authentication.
- Authentication middleware for protected endpoints.
- Environment variables for sensitive configuration.
- Centralized error handling.

## API Modules

The application provides REST API endpoints organized into three main modules:

| Module   | Description                 |
| -------- | --------------------------- |
| Auth     | User registration and login |
| Events   | Event management            |
| Bookings | Event booking management    |

**Base API URL:**

text

```text
/api/v1/
```

Refer to the application routes for the complete list of available endpoints.
