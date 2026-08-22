## Backend API

A production-ready Node.js + Express + TypeScript backend with JWT authentication, role-based authorization, request validation, centralized error handling, and a modular architecture.

### Features
---

* Node.js + Express.js
* TypeScript
* JWT Authentication
* Access & Refresh Tokens
* HTTP-only Cookie Authentication
* Bearer Token Support
* Role-Based Authorization
* Request Validation
* Centralized Error Handling
* Custom `AppError`
* Modular `/Route/Controller/Service` architecture
* Environment-based configuration

### Tech Stack
---

* Node.js
* Express.js
* TypeScript
* JWT
* Zod / Request Validation
* Cookie-based Authentication

### Authentication
---

The application uses JWT-based authentication.

Authentication supports tokens from:

- HTTP-only cookies
- Authorization: `Bearer <token>` header

### Role-Based Authorization
---

- API access can be restricted based on user roles.
- Only users with the specified roles can access the endpoint.


### Environment Variables

- Create a `.env` file in the project root.
- Use `.env.sample` as a reference.

```env
PORT=5000

JWT_ACCESS_EXPIRY="1d"
JWT_ACCESS_SECRET="your_access_token_secret"

JWT_REFRESH_EXPIRY="7d"
JWT_REFRESH_SECRET="your_refresh_token_secret"

ENVIRONMENT="development"
```

### Installation
---

- Clone the repository:

```bash
git clone https://github.com/bhuppyzcode/basic-node-app
```

- Go to the project directory:

```bash
cd <project-directory>
```

- Install dependencies:

```bash
npm install
```

- Create your environment file:

```bash
cp .env.sample .env
```

- Update the environment variables in `.env`.


### Running the Application
---

- Development:

```bash
npm run dev
```

- Production build:

```bash
npm run build
```

- Start production server:

```bash
npm start
```

### Security
---

The authentication system follows these practices:

- JWT-based authentication
- HTTP-only cookies for access tokens
- Secure cookies in production
- Role-based API authorization
- Centralized error handling
- Environment-based secrets
- Request validation

### License
---

#### This project is for development and learning purposes.

- Bhupendra Verma
- Emial : bhuppyzcode@gmail.com
- LinkedIn : [Bhupendra Verma](https://www.linkedin.com/in/bhupendraverma/)