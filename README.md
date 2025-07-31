# Hanie Studio - Beauty Salon Booking System

This is a [Next.js](https://nextjs.org) project for Hanie Studio, a beauty salon booking system with authentication and appointment management.

## Features

- **Authentication System**: Secure login/register with JWT tokens
- **Booking System**: Multi-step booking process for beauty services
- **User Management**: User profiles and booking history
- **Admin Panel**: Admin interface for managing appointments and services
- **Multi-language Support**: English and Vietnamese
- **Responsive Design**: Mobile-friendly interface

## Authentication Flow

The application implements a secure authentication system with the following features:

- **Protected Routes**: Booking pages require authentication
- **Redirect After Login**: Users are redirected back to their original page after login
- **Session Management**: JWT tokens with automatic refresh
- **User Data Pre-fill**: Booking forms are pre-filled with user information

### Authentication Components

- `ProtectedRoute`: Wraps pages that require authentication
- `AuthRedirect`: Prevents authenticated users from accessing login/register pages
- `useAuth`: Custom hook for authentication state management

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## API Routes

The application includes the following API routes:

- `/api/auth/login` - User login
- `/api/auth/register` - User registration
- `/api/auth/logout` - User logout
- `/api/auth/me` - Get current user info
- `/api/booking/create` - Create new booking

## Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── ProtectedRoute.tsx    # Authentication protection
│   │   └── AuthRedirect.tsx      # Redirect authenticated users
│   └── ...
├── hooks/
│   ├── useAuth.ts               # Authentication hooks
│   └── useMe.ts                 # User data hook
├── stores/
│   ├── authStore.ts             # Authentication state
│   └── useStore.ts              # Global state
└── pages/
    ├── booking/                 # Booking system
    ├── login.tsx               # Login page
    └── register.tsx            # Registration page
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
