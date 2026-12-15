# Leave Management System

A full-stack web application designed to simplify employee leave management. Employees can apply for leave and track their leave requests, while managers can review, approve, or reject applications.

## Features

### Employee
- Employee registration and login.
- Apply for leave with leave type, dates, and reason.
- View leave application status.
- Track remaining leave balance.
- View dashboard statistics.

### Manager
- Manager registration and login.
- View pending employee leave requests.
- Approve or reject leave applications.
- Manage employee leave requests.
- Track leave-related information.

### Security
- JWT-based authentication.
- Password hashing.
- Role-based access control.
- Protected API routes.

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS

## Project Structure

```text
Leave-Management-System/
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd Leave-Management-System
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add any other environment variables required by your backend configuration.

Start the backend:

```bash
node index.js
```

Backend runs at:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd Frontend
npm install
```

Create a `.env` file if required:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Application Workflow

1. A manager registers an account.
2. An employee registers using the manager's ID.
3. The employee logs in and applies for leave.
4. The manager views pending leave requests.
5. The manager approves or rejects the request.
6. The employee can view the updated leave status and balance.

## Environment Variables

Keep sensitive credentials in environment files. Never commit `.env` files, database credentials, or JWT secrets to GitHub.

## Future Improvements

- Email notifications for leave status updates.
- Advanced leave analytics.
- Deployment and production optimizations.
- Additional employee and manager dashboard features.

## Author

**Dhanush Silla**

GitHub: [Silla-dhanush](https://github.com/Silla-dhanush)

---

*Built to simplify and streamline employee leave management.*
