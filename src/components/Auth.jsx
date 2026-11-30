import { useState } from "react";
import {
  Mail,
  Lock,
  UserRound,
  X,
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { auth, hasFirebaseConfig } from "../firebase";

// Checks whether the email format is valid
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Converts Firebase error codes into readable messages
function firebaseMessage(error) {
  const messages = {
    "auth/email-already-in-use":
      "This email is already registered. Please log in.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Password should contain at least 6 characters.",
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/network-request-failed":
      "Network error. Check your internet connection.",
    "auth/popup-closed-by-user": "Google login was cancelled.",
    "auth/popup-blocked":
      "Popup was blocked by your browser. Please allow popups.",
    "auth/account-exists-with-different-credential":
      "This email already has an account with another login method. Please log in using that method first.",
  };

  return (
    messages[error.code] ||
    error.message ||
    "Something went wrong. Please try again."
  );
}

// Reusable input component
function Field({
  icon: Icon,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  right,
}) {
  return (
    <div>
      <div className="relative flex items-center">
        <input
          className="glass-input w-full py-4 pl-4 pr-11 text-[15px]"
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={type === "password" ? "current-password" : "on"}
        />

        {right || <Icon className="absolute right-4 text-white/70" size={19} />}
      </div>

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-300">{error}</p>
      )}
    </div>
  );
}

export default function Auth({
  initialMode = "register",
  onClose,
  onAuthenticated,
}) {
  // Form states
  const [mode, setMode] = useState(initialMode);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  // Validates form fields
  function validate() {
    const next = {};

    if (mode === "register" && !username.trim()) {
      next.username = "Username is required.";
    }

    if (!email.trim()) {
      next.email = "Email is required.";
    } else if (!emailPattern.test(email)) {
      next.email = "Enter a valid email address.";
    }

    if (mode === "register" && password.length < 6) {
      next.password = "Password must be at least 6 characters.";
    }

    if (mode === "login" && !password) {
      next.password = "Password is required.";
    }

    if (mode === "register" && !terms) {
      next.terms = "Please agree to the terms and conditions.";
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  }

  // Handles Email and Password Login / Registration
  async function handleSubmit(event) {
    event.preventDefault();
    setNotice("");

    if (!validate()) return;

    if (!hasFirebaseConfig || !auth) {
      setNotice(
        "Firebase is not configured yet. Add your Firebase values to the .env file.",
      );
      return;
    }

    setLoading(true);

    try {
      if (mode === "register") {
        // Creates a new account
        const result = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );

        // Updates username
        await updateProfile(result.user, {
          displayName: username.trim(),
        });

        setNotice("Account created successfully!");

        // Sends user data to parent component
        onAuthenticated(result.user);
      } else {
        // Logs in existing user
        const result = await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );

        onAuthenticated(result.user);
      }
    } catch (error) {
      setNotice(firebaseMessage(error));
    } finally {
      setLoading(false);
    }
  }

  // Handles Google Login / Registration
  async function handleGoogleLogin() {
    setNotice("");
    setErrors({});

    if (!hasFirebaseConfig || !auth) {
      setNotice("Firebase is not configured yet.");
      return;
    }

    setLoading(true);

    try {
      // Creates Google authentication provider
      const provider = new GoogleAuthProvider();

      // Shows Google account selection popup
      provider.setCustomParameters({
        prompt: "select_account",
      });

      // Signs in with Google
      const result = await signInWithPopup(auth, provider);
      setNotice("Google login successful!");

      // Sends authenticated user to parent component
      onAuthenticated(result.user);
    } catch (error) {
      setNotice(firebaseMessage(error));
    } finally {
      setLoading(false);
    }
  }

  // Sends password reset email
  async function forgotPassword() {
    setNotice("");

    if (!emailPattern.test(email.trim())) {
      setErrors({
        email: "Enter your email first to reset your password.",
      });
      return;
    }

    if (!auth) {
      setNotice("Configure Firebase in .env before using password reset.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setNotice("Password reset email sent. Please check your inbox.");
    } catch (error) {
      setNotice(firebaseMessage(error));
    }
  }

  // Switches between Login and Register
  function switchMode(nextMode) {
    setMode(nextMode);
    setErrors({});
    setNotice("");
    setPassword("");
  }

  return (
    <section className="relative z-10 w-full max-w-[410px] px-4 sm:px-0">
      <div className="glass-card relative rounded-[28px] px-7 pb-8 pt-10 sm:px-10">
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close authentication"
            className="glass-close absolute right-4 top-4 rounded-full p-2 text-white"
          >
            <X size={19} />
          </button>
        )}

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg">
            <Lock size={25} className="text-white" />
          </div>

          <p className="mt-2 text-xs font-bold tracking-wider text-[#B9E6FF]">
            PinSpace by Maheecse
          </p>

          <h1 className="text-[29px] font-extrabold tracking-tight text-white">
            {mode === "register" ? "Create Account" : "Welcome Back"}
          </h1>

          <p className="mt-2 text-sm text-white/65">
            {mode === "register"
              ? "Join PinSpace and share your creativity."
              : "Login to continue your creative journey."}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Username field */}
          {mode === "register" && (
            <Field
              icon={UserRound}
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              error={errors.username}
            />
          )}

          {/* Email field */}
          <Field
            icon={Mail}
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          {/* Password field */}
          <Field
            icon={Lock}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            right={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-white/70 transition hover:text-white"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            }
          />

          {/* Terms and conditions */}
          {mode === "register" && (
            <div>
              <label className="flex cursor-pointer items-start gap-2 text-[13px] text-white/80">
                <input
                  type="checkbox"
                  checked={terms}
                  onChange={(e) => setTerms(e.target.checked)}
                  className="mt-0.5 accent-purple-400"
                />

                <span>
                  I agree to the{" "}
                  <a
                    href="#terms"
                    className="font-semibold text-white underline"
                  >
                    terms &amp; conditions
                  </a>
                </span>
              </label>

              {errors.terms && (
                <p className="mt-1 text-xs font-medium text-red-300">
                  {errors.terms}
                </p>
              )}
            </div>
          )}

          {/* Forgot password */}
          {mode === "login" && (
            <div className="text-right">
              <button
                type="button"
                onClick={forgotPassword}
                className="text-xs font-semibold text-white/80 underline transition hover:text-white"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {/* Success and error messages */}
          {notice && (
            <p
              role="status"
              className={`rounded-xl border px-3 py-3 text-xs font-medium ${
                notice.includes("successfully") || notice.includes("sent")
                  ? "border-emerald-300/30 bg-emerald-400/15 text-emerald-100"
                  : "border-red-300/30 bg-red-400/15 text-red-100"
              }`}
            >
              {notice}
            </p>
          )}

          {/* Submit button */}
          <button
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0B2545] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#193e58] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading && <LoaderCircle size={17} className="animate-spin" />}

            {loading
              ? "Please wait..."
              : mode === "register"
                ? "Create Account"
                : "Login"}
          </button>
        </form>

        {/* OR divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/20" />
          <span className="text-xs text-white/50">OR</span>
          <div className="h-px flex-1 bg-white/20" />
        </div>

        {/* Google Login Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-base font-extrabold text-[#4285F4]">
            G
          </span>
          Continue with Google
        </button>

        {/* Login / Register switch */}
        <p className="mt-6 text-center text-[13px] text-white/75">
          {mode === "register"
            ? "Already have an account?"
            : "Don't have an account?"}{" "}
          <button
            type="button"
            onClick={() =>
              switchMode(mode === "register" ? "login" : "register")
            }
            className="font-bold text-[#0B2545] underline decoration-[#173B5E] underline-offset-4 transition hover:text-[#173B5E]"
          >
            {mode === "register" ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </section>
  );
}
