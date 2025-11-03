/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { ArrowLeft, Lock, Mail, User } from "lucide-react";
import { useContext, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
export default function SignUp() {
  const [isLogin, setIsLogin] = useState(false);

  const navigate = useNavigate();

  const toggleForm = () => setIsLogin(!isLogin);

  const {
    createUser,
    signIn,
    signInWithGoogle,
    setUser,
    user,
    updateUserName,
  } = useContext(AuthContext);

  const handleSignUp = (name, email, password) => {
    createUser(email, password)
      .then((result) => {
        const loggedUser = result.user;

        // console.log(loggedUser);
        if (loggedUser) {
          toast.success("Account created successfully!");
          navigate("/");
          updateUserName(name);
          setUser(...user, { displayName: name });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleSignInWithEmailAndPassword = (email, password) => {
    signIn(email, password)
      .then((result) => {
        const loggedUser = result.user;
        // console.log(loggedUser);
        if (loggedUser) {
          toast.success("Logged in successfully!");
          navigate("/");
        }
      })
      .catch((error) => {
        console.log(error);
        toast.error("Invalid email or password");
      });
  };

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then((result) => {
        const loggedUser = result.user;
        if (loggedUser) {
          toast.success("Login Successfully 🎉 ");
          navigate("/");
        }
        console.log(loggedUser);

        // onClose(); // Close the modal on successful login
      })
      .catch((error) => {
        console.log("Error during Google sign-in:", error);
      });
  };

  const nameref = useRef();
  const emailref = useRef();
  const passwordref = useRef();

  return (
    <div className="flex relative items-center justify-center min-h-screen bg-black">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 md:top-8 md:left-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
        aria-label="Go to Home"
      >
        <ArrowLeft size={18} />
        <span className="hidden sm:inline text-sm">Go Home</span>
      </button>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-[90%] max-w-md bg-neutral-900 p-8 rounded-2xl shadow-lg text-white"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Log in to Qwen" : "Sign up to Qwen"}
        </h2>

        {/* Form Fields */}
        <form className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                ref={nameref}
                type="text"
                placeholder="Enter Your Full Name"
                className="w-full pl-10 pr-3 py-2 bg-neutral-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              ref={emailref}
              type="email"
              placeholder="Enter Your Email"
              className="w-full pl-10 pr-3 py-2 bg-neutral-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              ref={passwordref}
              type="password"
              placeholder="Enter Your Password"
              className="w-full pl-10 pr-3 py-2 bg-neutral-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {!isLogin && (
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <input type="checkbox" id="agree" className="accent-blue-500" />
              <label htmlFor="agree">
                I agree with{" "}
                <a href="#" className="text-blue-400 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-blue-400 hover:underline">
                  Privacy Policy
                </a>
              </label>
            </div>
          )}

          <button
            type="submit"
            onClick={(e) => {
              e.preventDefault();
              if (!isLogin) {
                handleSignUp(
                  nameref.current.value,
                  emailref.current.value,
                  passwordref.current.value
                );
              } else {
                handleSignInWithEmailAndPassword(
                  emailref.current.value,
                  passwordref.current.value
                );
              }
            }}
            className="w-full py-2 bg-blue-600 rounded-md hover:bg-blue-700 transition-all"
          >
            {isLogin ? "Log In" : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center justify-center my-4">
          <span className="h-px w-20 bg-gray-700"></span>
          <span className="px-2 text-gray-400 text-sm">or</span>
          <span className="h-px w-20 bg-gray-700"></span>
        </div>

        {/* Google Button */}
        <button
          onClick={() => {
            handleGoogleLogin();
          }}
          className="flex items-center justify-center w-full py-2 bg-neutral-800 rounded-md hover:bg-neutral-700 transition-all"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5 mr-2"
          />
          Continue with Google
        </button>

        {/* Toggle Login/Signup */}
        <p className="text-center text-sm text-gray-400 mt-6">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <button
                onClick={toggleForm}
                className="text-blue-400 hover:underline"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={toggleForm}
                className="text-blue-400 hover:underline"
              >
                Log in
              </button>
            </>
          )}
        </p>
      </motion.div>
    </div>
  );
}
