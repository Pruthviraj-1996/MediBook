# MedCore HMS Frontend

A React + JavaScript + CSS frontend prototype for the MedCore HMS assignment.

## Stack
- React
- JavaScript / JSX
- Vite
- React Router
- Plain CSS
- Mock frontend data (no backend required)

## Run
1. Open a terminal in this folder.
2. Run `npm install`
3. Run `npm run dev`
4. Open the local URL shown by Vite.

## Routes
- `/` Dashboard
- `/appointments` Appointments
- `/patients` Patients
- `/doctors` Doctors
- `/laboratory` Laboratory
- `/pharmacy` Pharmacy
- `/billing` Billing
- `/settings` Settings
- `/login` Demo login

## Demo behavior
This version uses mock data only. Add/edit actions work in local React state for demonstration, but there is no PostgreSQL, NestJS API, authentication server, payment gateway, WebSocket server, or external email/SMS integration.

## Assignment alignment
The frontend covers the core UI areas from the supplied MedCore HMS PRD: role-oriented dashboard layout, appointments, patients, doctors, laboratory, pharmacy, billing, analytics-style dashboard widgets, responsive UI, and reusable React components.

The PRD's approved production stack is Next.js 15, React 19, TypeScript, Tailwind, and related libraries; this prototype intentionally uses React + JavaScript + CSS as a beginner-friendly frontend first pass.
