// src/PrivateRoute/PrivateRoute.jsx
import { useContext, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import AuthLoadingSpinner from "./AuthLoadingSpinner";

export const PrivateRoutes = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const warnedRef = useRef(false);

  useEffect(() => {
    if (!loading && !user && !warnedRef.current) {
      toast.error("Please log in first .");
      warnedRef.current = true;
    }
  }, [loading, user]);

  if (loading) return <AuthLoadingSpinner></AuthLoadingSpinner>;
  if (user) return children;

  return <Navigate to="/" replace />;
};
