# Asha Kiran - EHR Companion App for ASHA Workers
  
## Core Features Implemented:
1.Multi-language Support (English, Hindi, Kannada, Tamil, Bengali)
2.User Authentication & Role-based Access (ASHA, PHC Staff, Admin)
3.Patient Management - Add, search, view, and edit patient records
4.Visit Recording - Comprehensive visit forms with symptoms, vitals, diagnosis, treatment, medications, and referrals
5.Schedule Management - Create and manage appointments and activities
6.Offline Support - Basic offline functionality with sync capabilities
7.Responsive Design - Works on mobile and desktop devices

## Key Components:
Dashboard - Overview with quick stats and actions
Patient List - Search and filter patients by village
Visit Management - Record detailed visit information
Schedule View - Manage appointments and activities
Profile Setup - User onboarding with role selection

## Technical Implementation:
Frontend: React + TypeScript + Tailwind CSS
Backend: Convex with real-time updates
Authentication: Convex Auth with username/password
Database: Comprehensive schema with proper indexing
Offline: Local storage with sync queue
  
## Project structure
  
The frontend code is in the `app` directory and is built with [Vite](https://vitejs.dev/).
  
The backend code is in the `convex` directory.
  
`npm run dev` will start the frontend and backend servers.

## Developing and deploying your app

Check out the [Convex docs](https://docs.convex.dev/) for more information on how to develop with Convex.
* If you're new to Convex, the [Overview](https://docs.convex.dev/understanding/) is a good place to start
* Check out the [Hosting and Deployment](https://docs.convex.dev/production/) docs for how to deploy your app
* Read the [Best Practices](https://docs.convex.dev/understanding/best-practices/) guide for tips on how to improve you app further

## HTTP API

User-defined http routes are defined in the `convex/router.ts` file. We split these routes into a separate file from `convex/http.ts` to allow us to prevent the LLM from modifying the authentication routes.
