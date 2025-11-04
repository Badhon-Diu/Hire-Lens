import { motion } from "framer-motion";

const TranscriptSummarySkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mt-3 w-full p-4 bg-white border border-gray-200 rounded-lg shadow-sm text-sm text-gray-700 max-w-2xl sm:max-w-3xl mx-auto"
    >
      {/* Title Skeleton */}
      <div className="h-5 w-48 bg-gradient-to-r from-gray-200 to-gray-300 rounded-md mb-3 animate-pulse" />

      {/* Paragraph Lines */}
      <div className="space-y-3">
        <div className="h-4 w-full bg-gradient-to-r from-gray-100 to-gray-200 rounded animate-pulse" />
        <div className="h-4 w-5/6 bg-gradient-to-r from-gray-100 to-gray-200 rounded animate-pulse" />
        <div className="h-4 w-4/5 bg-gradient-to-r from-gray-100 to-gray-200 rounded animate-pulse" />
        <div className="h-4 w-3/4 bg-gradient-to-r from-gray-100 to-gray-200 rounded animate-pulse" />
      </div>

      {/* Optional: Add subtle shimmer effect on top of pulse */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        .animate-pulse {
          animation: pulse 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </motion.div>
  );
};

export default TranscriptSummarySkeleton;
