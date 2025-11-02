/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { ArrowLeft, Lock, Mail } from "lucide-react";
import { useContext, useRef } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../provider/AuthProvider";

export default function SignIn() {
  const navigate = useNavigate();
  const { signIn, signInWithGoogle } = useContext(AuthContext);

  const location = useLocation();
  console.log(location.state);

  const emailRef = useRef();
  const passwordRef = useRef();

  const handleSignIn = (email, password) => {
    signIn(email, password)
      .then((result) => {
        const loggedUser = result.user;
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
          toast.success("Login Successfully 🎉");
          navigate("/");
        }
      })
      .catch((error) => {
        console.log("Error during Google sign-in:", error);
      });
  };

  return (
    <div className="flex relative items-center justify-center min-h-screen bg-black">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 md:top-8 md:left-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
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
        <h2 className="text-2xl font-bold text-center mb-6">Log in to Qwen</h2>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleSignIn(
              location?.state?.userEmail
                ? location?.state?.userEmail
                : emailRef.current.value,
              passwordRef.current.value
            );
          }}
        >
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              defaultValue={location?.state?.userEmail}
              ref={emailRef}
              type="email"
              placeholder="Enter Your Email"
              className="w-full pl-10 pr-3 py-2 bg-neutral-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              ref={passwordRef}
              type="password"
              placeholder="Enter Your Password"
              className="w-full pl-10 pr-3 py-2 bg-neutral-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 rounded-md hover:bg-blue-700 transition-all"
          >
            Log In
          </button>
        </form>

        <div className="flex items-center justify-center my-4">
          <span className="h-px w-20 bg-gray-700"></span>
          <span className="px-2 text-gray-400 text-sm">or</span>
          <span className="h-px w-20 bg-gray-700"></span>
        </div>

        <button
          onClick={handleGoogleLogin}
          className="flex items-center justify-center w-full py-2 bg-neutral-800 rounded-md hover:bg-neutral-700 transition-all"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5 mr-2"
          />
          Continue with Google
        </button>
      </motion.div>
    </div>
  );
}
