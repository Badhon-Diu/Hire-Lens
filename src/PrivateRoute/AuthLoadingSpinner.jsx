// src/components/AuthLoadingSpinner.jsx
import { motion } from "framer-motion";
import { useMemo } from "react";

export default function AuthLoadingSpinner({
  fullScreen = true,
  message = "Authenticating...",
}) {
  // Unique gradient IDs to avoid collisions
  const gradOuterId = useMemo(
    () => "gradOuter-" + Math.random().toString(36).slice(2),
    []
  );
  const gradMidId = useMemo(
    () => "gradMid-" + Math.random().toString(36).slice(2),
    []
  );
  const gradInnerId = useMemo(
    () => "gradInner-" + Math.random().toString(36).slice(2),
    []
  );
  const lockGradId = useMemo(
    () => "lockGrad-" + Math.random().toString(36).slice(2),
    []
  );

  const containerStyle = fullScreen
    ? {
        position: "fixed",
        inset: 0,
        display: "grid",
        placeItems: "center",
        background:
          "radial-gradient(1000px 600px at 10% 0%, rgba(168,85,247,0.07), transparent 60%), radial-gradient(900px 540px at 100% 100%, rgba(236,72,153,0.06), transparent 60%), #0b1020",
        overflow: "hidden",
        zIndex: 9999,
      }
    : {
        position: "relative",
        width: "100%",
        minHeight: 260,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        background:
          "radial-gradient(600px 360px at 10% 0%, rgba(168,85,247,0.07), transparent 60%), radial-gradient(540px 360px at 100% 100%, rgba(236,72,153,0.06), transparent 60%), transparent",
        borderRadius: 16,
      };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      style={containerStyle}
    >
      {/* Aurora blobs */}
      <motion.div
        aria-hidden
        style={{
          position: "absolute",
          width: 420,
          height: 420,
          top: -80,
          left: -80,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 30% 30%, rgba(99,102,241,0.5), rgba(99,102,241,0) 60%)",
          filter: "blur(60px)",
          opacity: 0.4,
          pointerEvents: "none",
        }}
        animate={{
          x: [0, 30, -10, 0],
          y: [0, -20, 10, 0],
          rotate: [0, 12, -8, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        style={{
          position: "absolute",
          width: 480,
          height: 480,
          bottom: -140,
          right: -100,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 70% 70%, rgba(236,72,153,0.45), rgba(236,72,153,0) 60%)",
          filter: "blur(70px)",
          opacity: 0.35,
          pointerEvents: "none",
        }}
        animate={{
          x: [0, -25, 5, 0],
          y: [0, 15, -10, 0],
          rotate: [0, -10, 8, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        style={{
          position: "absolute",
          width: 360,
          height: 360,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 50% 50%, rgba(20,184,166,0.35), rgba(20,184,166,0) 55%)",
          filter: "blur(50px)",
          opacity: 0.3,
          pointerEvents: "none",
        }}
        animate={{ scale: [1, 1.15, 1], rotate: [0, 25, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Spinner core */}
      <div
        style={{
          position: "relative",
          width: 220,
          height: 220,
          display: "grid",
          placeItems: "center",
        }}
      >
        {/* Outer rotating ring */}
        <motion.svg
          width="220"
          height="220"
          viewBox="0 0 220 220"
          style={{
            position: "absolute",
            overflow: "visible",
            filter:
              "drop-shadow(0 0 12px rgba(139,92,246,0.45)) drop-shadow(0 0 26px rgba(236,72,153,0.35))",
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        >
          <defs>
            <linearGradient id={gradOuterId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <circle
            cx="110"
            cy="110"
            r="90"
            fill="none"
            stroke={`url(#${gradOuterId})`}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="430 90"
          />
        </motion.svg>

        {/* Middle ring - dashed, reverse rotation */}
        <motion.svg
          width="180"
          height="180"
          viewBox="0 0 180 180"
          style={{
            position: "absolute",
            filter: "drop-shadow(0 0 14px rgba(34,211,238,0.4))",
          }}
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 7.5, ease: "linear" }}
        >
          <defs>
            <linearGradient id={gradMidId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <circle
            cx="90"
            cy="90"
            r="70"
            fill="none"
            stroke={`url(#${gradMidId})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="16 18"
            opacity="0.9"
          />
        </motion.svg>

        {/* Inner ring - soft pulse */}
        <motion.svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          style={{
            position: "absolute",
            filter: "drop-shadow(0 0 18px rgba(168,85,247,0.4))",
          }}
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <defs>
            <linearGradient id={gradInnerId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <circle
            cx="70"
            cy="70"
            r="52"
            fill="none"
            stroke={`url(#${gradInnerId})`}
            strokeWidth="4"
            opacity="0.9"
          />
        </motion.svg>

        {/* Orbiting glow dots */}
        <motion.div
          style={{
            position: "absolute",
            width: 180,
            height: 180,
            borderRadius: "50%",
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6.5, ease: "linear" }}
        >
          <div
            style={{
              position: "absolute",
              top: -6,
              left: "50%",
              transform: "translateX(-50%)",
              width: 12,
              height: 12,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, #22D3EE 0%, rgba(34,211,238,0.2) 70%)",
              boxShadow: "0 0 16px 6px rgba(34,211,238,0.5)",
            }}
          />
        </motion.div>

        <motion.div
          style={{
            position: "absolute",
            width: 140,
            height: 140,
            borderRadius: "50%",
          }}
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 5.5, ease: "linear" }}
        >
          <div
            style={{
              position: "absolute",
              top: -5,
              left: "50%",
              transform: "translateX(-50%)",
              width: 10,
              height: 10,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, #A78BFA 0%, rgba(167,139,250,0.2) 70%)",
              boxShadow: "0 0 16px 6px rgba(167,139,250,0.45)",
            }}
          />
        </motion.div>

        {/* Center lock icon */}
        <motion.svg
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke={`url(#${lockGradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: "relative" }}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: [0.85, 1, 0.98, 1], opacity: 1, y: [0, -1, 0] }}
          transition={{
            duration: 1.1,
            ease: "easeOut",
            y: {
              repeat: Infinity,
              repeatType: "mirror",
              duration: 1.6,
              ease: "easeInOut",
            },
          }}
        >
          <defs>
            <linearGradient id={lockGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
          </defs>
          <path d="M16.5 10.5V6a4.5 4.5 0 10-9 0v4.5" />
          <path d="M5.25 10.5h13.5A2.25 2.25 0 0121 12.75v6A2.25 2.25 0 0118.75 21h-13.5A2.25 2.25 0 013 18.75v-6A2.25 2.25 0 015.25 10.5z" />
        </motion.svg>
      </div>

      {/* Message */}
      {message && (
        <div style={{ marginTop: 28, textAlign: "center" }}>
          <div
            style={{
              fontSize: 16,
              letterSpacing: 0.2,
              color: "#E5E7EB",
              opacity: 0.9,
            }}
          >
            {message}
          </div>
          <motion.div
            aria-hidden
            style={{ marginTop: 8, fontSize: 12, color: "#94A3B8" }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            Verifying your credentials
          </motion.div>
        </div>
      )}
    </div>
  );
}
