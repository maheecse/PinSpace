# PinSpace – Secure Authentication Portal

🔗 **Live Project:** [Visit PinSpace](YOUR_LIVE_PROJECT_URL)

A beginner-friendly React single-page application demonstrating controlled forms, validation, Firebase Email/Password Authentication, protected routing, and session persistence.

## Features

- Registration with username, email, password, and terms agreement
- Login and forgot-password email flow
- Client-side validation with field-level error messages
- Firebase account creation and username profile update
- Authentication state tracking with `onAuthStateChanged`
- Protected dashboard and persistent login after refresh
- User profile, personalized welcome message, quote card, and logout
- Responsive glassmorphism UI inspired by the supplied forest reference

## Technology

- React + Vite (JavaScript / JSX)
- Tailwind CSS
- Firebase Authentication
- React Router DOM
- Lucide React

## Setup

1. Install Node.js (LTS).
2. Extract this project and open its folder in VS Code.
3. Open a terminal in the project folder and run:

   ```bash
   npm install
   ```

4. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).
5. In **Build → Authentication → Sign-in method**, enable **Email/Password**.
6. In Project settings, create or select a Web App and copy its Firebase config values.
7. Copy `.env.example` to a new file named `.env` and fill in the values:

   ```env
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

   Do not commit `.env`. It is ignored by Git.

8. Start the development server:

   ```bash
   npm run dev
   ```

9. For a production build:

   ```bash
   npm run build
   ```

## Firebase notes

Firebase web configuration values identify the Firebase project and are intended for client-side use; protect your project with Firebase Authentication settings and appropriate security rules. This app does not use Firestore or a custom backend. Usernames are stored in the Firebase Authentication profile using `updateProfile()`.

## Suggested GitHub commands

```bash
git init
git add .
git commit -m "Build PinSpace authentication portal"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace the remote URL with your own repository URL. Never upload `.env` or `node_modules`.
