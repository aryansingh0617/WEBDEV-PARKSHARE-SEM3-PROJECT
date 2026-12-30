# PARKSHARE
https://parkshare-gilt.vercel.app/

A beginner-friendly full-stack peer-to-peer parking platform built with vanilla HTML/CSS/JavaScript, Express, and MongoDB.

## Run locally

1. Make sure MongoDB Community Server is running locally.
2. In this project folder, copy `.env.example` to `.env` and choose a strong `SESSION_SECRET`.
3. Install packages and start the app:

```powershell
npm install
npm run seed
npm start
```

4. Open [http://localhost:5000](http://localhost:5000).

The seed script creates five parking spaces and this owner account:

`owner@parkshare.local` / `owner123`

Register a separate account with the **Driver** role to test booking. The server blocks booking your own listing and detects overlapping confirmed bookings server-side.

## Key routes

- `/api/auth`: registration, login, logout, current user
- `/api/parking`: public search plus owner-only CRUD
- `/api/bookings`: driver booking/cancellation and driver/owner views

Passwords are bcrypt hashed; browser sessions are stored in MongoDB. Never commit `.env`.
