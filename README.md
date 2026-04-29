# Orlando High School Management System

A full-stack school portal for Orlando High School with React, Node.js, Express, PostgreSQL, and Prisma.

## Setup

### Backend
1. Open terminal in `backend`
2. Copy `.env` from `.env.example` and update `DATABASE_URL` and `JWT_SECRET`
3. Run:
   ```bash
   npm install
   npx prisma db push
   npm run dev
   ```

### Frontend
1. Open terminal in `frontend`
2. Run:
   ```bash
   npm install
   npm run dev
   ```

## Features
- JWT authentication
- Role-based dashboards for student, staff, and admin
- Unique portal number generation
- Result management with grade calculation
- Responsive React UI with Tailwind CSS

## API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `POST /api/results`
- `GET /api/results/student/:id`
- `PUT /api/results/:id`
- `DELETE /api/results/:id`
- `GET /api/results/download/:id`
# Orlando High School - Full Stack Application

A production-ready web application for Orlando High School with secure authentication, role-based dashboards, and result management.

## 🎯 Project Overview

This is a comprehensive school management system built with:
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + PostgreSQL
- **Authentication**: JWT with bcrypt password hashing
- **Database**: PostgreSQL with Prisma ORM

## 📁 Project Structure

```
Orlando High/
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── context/        # Auth context & state management
│   │   ├── hooks/          # Custom React hooks
│   │   └── App.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── backend/                # Node.js application
    ├── server/
    │   ├── controllers/    # Business logic
    │   ├── routes/         # API endpoints
    │   ├── models/         # Data models
    │   ├── middleware/     # Auth & validation
    │   ├── utils/          # Helper functions
    │   ├── config/         # Configuration
    │   └── server.js
    ├── prisma/
    │   └── schema.prisma
    ├── package.json
    └── .env
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- PostgreSQL (v12+)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
npm install
```

2. Configure environment variables in `.env`:
```
DATABASE_URL="postgresql://user:password@localhost:5432/orlando_high_db"
JWT_SECRET="your_super_secret_jwt_key_here"
PORT=5000
```

3. Initialize Prisma & database:
```bash
npx prisma migrate dev --name init
```

4. Start the server:
```bash
npm run dev
```

Server runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
npm install
npm install tailwindcss autoprefixer postcss
```

2. Start development server:
```bash
npm run dev
```

App runs on `http://localhost:5173`

## 🔐 Key Features

### Authentication
- User registration & login
- JWT token-based authentication
- Bcrypt password hashing
- Automatic portal number generation

### Role-Based Access Control
- **Student**: View personal results, download reports
- **Staff**: Upload results, manage students
- **Admin**: Full system control, user management

### Portal Number Generation
Format: `ORL-{YEAR}-{ROLE}-{INCREMENTAL}`
Example: `ORL-2026-STU-0001`

### Result Management
- Score entry with auto-grade calculation
- PDF report generation
- Term/session filtering
- Student performance tracking

## 📊 Grade Calculation

- A: 70-100
- B: 60-69
- C: 50-59
- D: 45-49
- F: Below 45

## 🛠 API Endpoints

### Auth
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (requires token)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Results
- `POST /api/results` - Create result (staff/admin)
- `GET /api/results/student/:id` - Get student results
- `PUT /api/results/:id` - Update result (staff/admin)
- `DELETE /api/results/:id` - Delete result (staff/admin)
- `GET /api/results/download/:id` - Download PDF report

## 🎨 Frontend Pages

- **Home** - Landing page with leadership & activities
- **About** - School history, mission, vision
- **Login** - User authentication
- **Register** - New user signup
- **Dashboard** - Role-based dashboard

## 🔒 Security Best Practices

- ✅ Password hashing with bcryptjs
- ✅ JWT authentication with expiration
- ✅ Role-based middleware
- ✅ Rate limiting on API calls
- ✅ CORS configuration
- ✅ Environment variable protection
- ✅ Input validation with Joi

## 📦 Dependencies

### Frontend
- react@^18.2.0
- react-router-dom@^6.8.0
- axios@^1.3.0
- tailwindcss@^3.2.0
- vite@^4.3.0

### Backend
- express@^4.18.2
- @prisma/client@^5.7.1
- bcryptjs@^2.4.3
- jsonwebtoken@^9.0.2
- pg@^8.11.3
- joi@^17.11.0
- cors@^2.8.5
- helmet@^7.1.0

## 🚀 Deployment

### Frontend (Vercel)
```bash
npm run build
vercel deploy
```

### Backend (Render/Railway)
```bash
git push to connected repository
```

### Database (PostgreSQL)
- Host on Supabase, Neon, or AWS RDS

## 🧪 Testing

### Run backend tests:
```bash
npm run test
```

### Run frontend tests:
```bash
npm run test
```

## 📝 License

MIT License - Available for educational purposes

## 📧 Support

For issues or questions, please contact the development team.

---

**Built with ❤️ for Orlando High School**