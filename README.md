# GameHub — Indie & Popular Game Directory

**GameHub** is a responsive, modern React web application designed for discovering, exploring, and tracking top-rated games. Built with React, Tailwind CSS, DaisyUI, React Router, and Firebase Authentication, it features protected routes, user profile management, dynamic game details, and curated rankings.

---

## Live Demo
> Add your live deployment URL here (e.g., `https://your-gamehub-app.web.app` or `https://your-gamehub-app.vercel.app`)

---

## Key Features

- **User Authentication & Security (Firebase)**
  - Email/Password registration with strict password validation (at least 6 characters, 1 uppercase letter, and 1 lowercase letter).
  - One-click **Continue with Google** authentication.
  - Conditional **Forgot Password** flow that enables after a failed login attempt, pre-fills the user's email, sends a Firebase password reset link, and redirects to Gmail.
  - Real-time toast notifications via `react-toastify` for login, registration, profile updates, and error feedback.
- **Protected Routing (`PrivateRoute`)**
  - Public routes accessible without login: **Home** (`/`), **All Games** (`/games`), **Login** (`/login`), **Register** (`/sign-up`), and **Forgot Password** (`/forgot-password`).
  - Authenticated-only routes: **Top Rated** (`/top-rated`), **My Profile** (`/profile`), **Update Profile** (`/update-profile`), and **Game Details** (`/game/:id`).
  - Dynamic Navbar that displays the user's profile avatar (linking to `/profile`) and a **Logout** button when signed in.
- **Game Discovery & Rankings**
  - **Home Page**: Interactive hero banner slider, **Popular Games** section sorted automatically by highest ratings, **Affiliated Studios & Partners** showcase, and an interactive **Newsletter** subscription section.
  - **All Games Page**: Standalone header banner and full responsive grid of all games loaded from `public/games.json`.
  - **Top Rated Hall of Fame**: Ranked leaderboard sorted by rating with instant genre/category filtering.
  - **Game Details Page**: Detailed breakdown of cover artwork, ratings, developer, category, description, and download link.
- **Profile Management**
  - Read-only **My Profile** dashboard displaying name, email, and photo URL.
  - Dedicated **Update Profile** route allowing users to update their display name and profile picture in Firebase.
- **Custom 404 Page**
  - Clean fallback page handling unknown or mistyped URLs.

---

## Tech Stack

- **Frontend:** React (Vite)
- **Routing:** React Router (`react-router`)
- **Styling:** Tailwind CSS & DaisyUI
- **Authentication:** Firebase Authentication
- **Notifications:** React Toastify (`react-toastify`)

---

## Project Structure

```text
src/
├── assets/                 # Logo and banner images
├── component/              # Reusable UI sections (Navbar, Footer, Slider, PopularSection, etc.)
├── firebase/
│   └── firebase.config.js  # Firebase app & auth initialization
├── pages/
│   ├── ForgotPassword.jsx
│   ├── GameDetails.jsx
│   ├── Games.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── NotFound.jsx
│   ├── Profile.jsx
│   ├── Register.jsx
│   ├── TopRated.jsx
│   └── UpdateProfile.jsx
├── Provider/
│   ├── AuthProvider.jsx    # Global authentication context & Firebase methods
│   └── PrivateRoute.jsx    # Route guard for authenticated pages
├── root/
│   └── RootLayout.jsx      # Shared Navbar, Outlet, and Footer layout
└── router/
    └── router.jsx          # Application route definitions