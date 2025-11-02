/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useContext, useRef } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";

// You can create a separate component for the Google icon or use an SVG directly
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 48 48">
    <path
      fill="#FFC107"
      d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.802 9.84C34.553 6.186 29.65 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
    ></path>
    <path
      fill="#FF3D00"
      d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.841-5.841C34.553 6.186 29.65 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"
    ></path>
    <path
      fill="#4CAF50"
      d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.222 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
    ></path>
    <path
      fill="#1976D2"
      d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C44.438 36.333 48 31 48 24c0-1.341-.138-2.65-.389-3.917z"
    ></path>
  </svg>
);

const LoginForm = ({ open, onClose }) => {
  const { signInWithGoogle } = useContext(AuthContext);

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then((result) => {
        const loggedUser = result.user;
        if (loggedUser) {
          toast.success("Login Successfully 🎉 ");
        }
        console.log(loggedUser);
        onClose();
        // onClose(); // Close the modal on successful login
      })
      .catch((error) => {
        console.log("Error during Google sign-in:", error);
      });
  };

  const navigate = useNavigate();

  const emailref = useRef();

  const goToSignIn = (email) => {
    navigate("/signin", {
      state: { userEmail: email, fromPage: "/" },
    });
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: -16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative w-full max-w-md bg-[#111213]/80 text-white rounded-2xl p-8 shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 inline-flex items-center justify-center rounded-full p-1.5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold mb-2">Log in or sign up</h1>
          <p className="text-gray-400 text-sm">
            You'll get smarter responses and can upload files, images, and more.
          </p>
        </div>

        {/* Continue with Google Button */}
        <button
          onClick={() => {
            handleGoogleLogin();
          }}
          className="w-full flex items-center justify-center gap-3 bg-white text-black hover:bg-gray-100 font-medium py-3 px-4 rounded-xl transition-colors mb-6"
        >
          <GoogleIcon />
          Continue with Google
        </button>

        {/* OR Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-gray-400 text-xs tracking-wide">OR</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        {/* Email Input */}
        <div className="mb-4">
          <input
            ref={emailref}
            type="email"
            placeholder="Email address"
            className="w-full bg-white/5 text-white placeholder-gray-400 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/20 border border-white/10"
          />
        </div>

        {/* Continue Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            const email = emailref.current.value;
            goToSignIn(email);
          }}
          className="w-full bg-[#3b82f6] text-white font-medium py-3 px-4 rounded-xl hover:bg-[#2563eb] transition-colors"
        >
          Continue
        </button>
      </motion.div>
    </div>
  );
};

export default LoginForm;
