# ✦ PinSpace – Secure Authentication Portal

<div align="center">

![PinSpace Logo](https://img.shields.io/badge/✦-PINSPACE-6D42C7?style=for-the-badge&labelColor=171329)

**A Modern & Secure Authentication Experience**

A beginner-friendly React Single Page Application featuring Firebase Authentication, form validation, protected routes, and persistent user sessions.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_PinSpace-6D42C7?style=for-the-badge&logo=vercel&logoColor=white)](https://pin-space-phi.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/maheecse/PinSpace)

</div>

---

## ✨ Features

- **User Registration:** Create an account using username, email, and password with terms agreement.
- **Secure Login:** Authenticate using Firebase Email/Password.
- **Google Sign-In:** Quick authentication using a Google account.
- **Forgot Password:** Reset passwords through email verification links.
- **Form Validation:** Client-side validation with field-level error messages.
- **Firebase Integration:** Create accounts and update user profiles using Firebase Authentication.
- **Authentication State:** Track login status using `onAuthStateChanged`.
- **Protected Dashboard:** Restrict dashboard access to authenticated users.
- **Session Persistence:** Maintain login sessions even after refreshing the page.
- **User Profile:** Display user information and personalized welcome messages.
- **Logout:** Securely sign out from the application.
- **Responsive UI:** Modern glassmorphism design inspired by a forest-themed background.

## 🛠️ Technologies Used

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_React-F67373?style=for-the-badge&logo=lucide&logoColor=white)

</div>

- **Frontend:** React + Vite (JavaScript / JSX)
- **Styling:** Tailwind CSS
- **Authentication:** Firebase Authentication
- **Routing:** React Router DOM
- **Icons:** Lucide React
- **Deployment:** Vercel

## 🚀 Getting Started

Follow these steps to run PinSpace locally.

### 1. Clone the Repository

```bash
git clone https://github.com/maheecse/PinSpace.git
```

### 2. Navigate to the Project Folder

```bash
cd PinSpace
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Firebase

- Create a Firebase project from the [Firebase Console](https://console.firebase.google.com/).
- Go to **Build → Authentication → Sign-in method**.
- Enable **Email/Password** authentication.
- Enable **Google** authentication if you want to use Google Sign-In.
- Open **Project Settings → General**.
- Create or select a Web App and copy the Firebase configuration values.

### 5. Setup Environment Variables

Create a `.env` file in the root directory of the project and add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Important:** Never upload your `.env` file to GitHub. It is ignored by Git.

### 6. Run the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 7. Build for Production

```bash
npm run build
```

## 🔥 Firebase Notes

- Firebase Authentication handles user registration, login, Google Sign-In, and password reset.
- Usernames are stored in the Firebase Authentication profile using `updateProfile()`.
- Authentication state is monitored using `onAuthStateChanged()`.
- This project does not use Firestore or a custom backend.
- Firebase Web Configuration values are used by the client-side application. Never expose Firebase Admin SDK credentials or service account private keys.

## 📁 Environment Variables on Vercel

To deploy the application with Firebase:

1. Open your project in the Vercel Dashboard.
2. Navigate to **Settings → Environment Variables**.
3. Add all six Firebase environment variables.
4. Select the required deployment environments.
5. Redeploy the application.

## 📌 Useful Links

| Resource             | Link                                                      |
| -------------------- | --------------------------------------------------------- |
| 🌐 Live Project      | [Visit PinSpace](https://pin-space-phi.vercel.app/)       |
| 💻 GitHub Repository | [maheecse/PinSpace](https://github.com/maheecse/PinSpace) |
| 🔥 Firebase Console  | [Open Firebase](https://console.firebase.google.com/)     |
| ▲ Vercel             | [Open Vercel](https://vercel.com/)                        |

## 📤 GitHub Commands

If you want to upload the project to your own GitHub repository:

```bash
git init
git add .
git commit -m "Build PinSpace authentication portal"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

For future updates:

```bash
git add .
git commit -m "Update PinSpace"
git push
```

**Remember:** Never upload `.env`, `node_modules`, or private credentials to GitHub.

---

<div align="center">

### ✦ PinSpace

**Create. Connect. Explore.**

_Built with React, Vite & Firebase._

[![Live Project](https://img.shields.io/badge/Explore_PinSpace-6D42C7?style=for-the-badge&logo=vercel&logoColor=white)](https://pin-space-phi.vercel.app/)

</div>
