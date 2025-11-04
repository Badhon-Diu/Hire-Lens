/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { FileText, User, BookOpen, Briefcase, ChevronDown } from "lucide-react";

export default function CVSummarySkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6 max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText size={20} className="text-gray-500" />
          <h3 className="text-lg font-semibold text-gray-800">CV Summary</h3>
        </div>
        <button className="p-1 rounded-full hover:bg-gray-100">
          <ChevronDown size={18} className="text-gray-400" />
        </button>
      </div>

      {/* Skills Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <User size={16} className="text-gray-500" />
          <span className="font-medium text-gray-700">Skills (22 total)</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="h-8 w-20 bg-gray-200 rounded-full animate-pulse"
            ></div>
          ))}
          <div className="h-8 w-16 bg-gray-200 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Experience Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Briefcase size={16} className="text-gray-500" />
          <span className="font-medium text-gray-700">Experience (7 roles)</span>
        </div>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="border-l-2 border-gray-300 pl-4 py-2">
              <div className="h-4 w-48 bg-gray-200 rounded animate-pulse mb-1"></div>
              <div className="h-3 w-24 bg-gray-200 rounded animate-pulse mb-1"></div>
              <div className="h-3 w-32 bg-gray-200 rounded animate-pulse"></div>
            </div>
          ))}
          <div className="h-4 w-28 bg-gray-200 rounded animate-pulse mt-2"></div>
        </div>
      </div>

      {/* Education Section */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <BookOpen size={16} className="text-gray-500" />
          <span className="font-medium text-gray-700">Education</span>
        </div>
        <div className="border-l-2 border-gray-300 pl-4 py-2">
          <div className="h-4 w-64 bg-gray-200 rounded animate-pulse mb-1"></div>
          <div className="h-3 w-32 bg-gray-200 rounded animate-pulse mb-1"></div>
          <div className="h-3 w-20 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>

      {/* Add subtle shimmer effect */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-pulse {
          animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </motion.div>
  );
}