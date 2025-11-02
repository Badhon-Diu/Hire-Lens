/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Heart, X } from "lucide-react";
import { useEffect, useState } from "react";
import Confetti from "react-confetti";

const WishlistModal = ({ open, onClose }) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [viewport, setViewport] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () =>
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!open && !showConfetti) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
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
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
            className="inline-block mb-3"
          >
            <Heart
              className="text-red-500 mx-auto"
              size={32}
              fill="currentColor"
            />
          </motion.div>
          <h2 className="text-xl font-semibold mb-2">Save for Later</h2>
          <p className="text-gray-400 text-sm">
            Enter your email to get notified when this role opens or to keep it
            in your wishlist.
          </p>
        </div>

        {/* Email Input */}
        <div className="mb-5">
          <input
            type="email"
            placeholder="your.email@example.com"
            className="w-full bg-white/5 text-white placeholder-gray-400 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/20 border border-white/10"
          />
        </div>

        {/* Animated Add to Wishlist Button */}
        <motion.button
          onClick={() => {
            setShowConfetti(true);
            setTimeout(() => {
              onClose();
              setShowConfetti(false);
            }, 1200);
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-linear-to-r from-red-500 to-pink-600 text-white font-medium py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg"
        >
          <Heart size={18} />
          <span>Add to Wishlist</span>
        </motion.button>

        {showConfetti && (
          <Confetti
            width={viewport.width}
            height={viewport.height}
            recycle={false}
            numberOfPieces={1200}
            gravity={2}
            initialVelocityY={15}
          />
        )}
      </motion.div>
    </div>
  );
};

export default WishlistModal;
