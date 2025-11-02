// src/PrivateRoute/PrivateRoute.jsx
import { useContext, useEffect, useRef } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-hot-toast";

export const PrivateRoutes = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const warnedRef = useRef(false);

  useEffect(() => {
    if (!loading && !user && !warnedRef.current) {
      toast.error("Please log in first .");
      warnedRef.current = true;
    }
  }, [loading, user]);

  if (loading) return <p>Loading.......</p>;
  if (user) return children;

  return <Navigate to="/" replace />;
};