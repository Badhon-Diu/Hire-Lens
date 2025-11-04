import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Download } from "lucide-react";

const InterviewSummarySkeleton = () => {
  const shimmer = {
    background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)",
    backgroundSize: "200% 100%",
    animation: "shimmer 1.5s infinite linear",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white rounded-2xl shadow-lg p-6 max-w-3xl mx-auto border border-gray-100"
    >
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse" />
          <div>
            <div className="h-6 w-32 bg-gray-200 rounded-md mb-2 animate-pulse" />
            <div className="h-4 w-28 bg-gray-200 rounded-md animate-pulse" />
          </div>
        </div>

        <div className="flex space-x-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="px-3 py-1.5 rounded-full bg-gray-100 flex items-center space-x-1 animate-pulse"
            >
              <div className="w-4 h-4 rounded-full bg-gray-300" />
              <div className="h-3 w-10 bg-gray-300 rounded" />
            </div>
          ))}
        </div>
      </div>

      {/* Conversation Summary */}
      <div className="bg-gray-50 rounded-xl p-5 mb-6">
        <div className="h-5 w-40 bg-gray-200 rounded-md mb-3 animate-pulse" />
        <div className="h-4 w-full bg-gray-200 rounded-md mb-1 animate-pulse" />
        <div className="h-4 w-3/4 bg-gray-200 rounded-md animate-pulse" />
      </div>

      {/* Live Insights */}
      <div className="mb-6">
        <div className="h-5 w-24 bg-gray-200 rounded-md mb-4 animate-pulse" />

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
          className="bg-yellow-50 border-l-4 border-yellow-400 rounded-xl p-4 relative overflow-hidden"
        >
          <div className="absolute inset-0" style={shimmer}></div>
          <div className="relative z-10 flex items-start space-x-3">
            <AlertTriangle size={20} className="text-yellow-600 mt-0.5" />
            <div>
              <div className="h-5 w-48 bg-yellow-200 rounded-md mb-2" />
              <div className="h-4 w-full bg-yellow-200 rounded-md mb-1" />
              <div className="h-4 w-3/4 bg-yellow-200 rounded-md" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action Items */}
      <div className="mb-6">
        <div className="h-5 w-28 bg-gray-200 rounded-md mb-4 animate-pulse" />

        <div className="bg-blue-50 rounded-xl p-4 mb-4">
          <div className="flex items-start space-x-3">
            <CheckCircle size={20} className="text-blue-500 mt-0.5" />
            <div>
              <div className="h-5 w-32 bg-blue-200 rounded-md mb-2" />
              <div className="h-4 w-full bg-blue-200 rounded-md mb-1" />
              <div className="h-4 w-2/3 bg-blue-200 rounded-md" />
            </div>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium flex items-center space-x-2 hover:from-emerald-600 hover:to-teal-600 transition-all duration-200"
        >
          <Download size={18} />
          <div className="h-5 w-24 bg-emerald-300 rounded-md animate-pulse" />
        </motion.button>

        <div className="text-xs text-gray-400">
          <div className="h-3 w-32 bg-gray-200 rounded-md animate-pulse" />
        </div>
      </div>

      {/* Add subtle shimmer animation globally */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default InterviewSummarySkeleton;
