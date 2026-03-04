# Quiz Platform Frontend

React + Vite + Tailwind CSS frontend for the AI-powered Quiz Platform.

## Setup

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm build`

## Features

- Modern blue-white theme
- Responsive design (mobile, tablet, desktop)
- Real-time quiz timer and progress tracking
- Document upload with AI question generation
- User authentication and authorization
- Leaderboard system
- Analytics dashboard
- Admin panel for question management

## Environment

The frontend connects to backend at `http://localhost:5000/api` by default.
Configure via `vite.config.js` proxy settings.

## Project Structure

```
src/
  ├── pages/       # Page components
  ├── components/  # Reusable UI components
  ├── context/     # React context for auth
  ├── utils/       # API and utility functions
  ├── App.jsx      # Main app component
  ├── main.jsx     # Entry point
  └── index.css    # Tailwind styles
```
