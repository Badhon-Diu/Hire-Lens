/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Check, FileText } from "lucide-react";

export default function ReferenceCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative max-w-3xl mx-auto bg-white/80 backdrop-blur-md border ml-10 border-gray-200 rounded-xl shadow-lg p-6 overflow-hidden"
    >
      {/* Floating gradient blur blob */}
      <div className="absolute top-[-10%] left-[-15%] w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-linear-to-br from-blue-300 to-indigo-300 rounded-full opacity-20 blur-3xl" />

      {/* Header */}
      <div className="flex items-start justify-between ">
        <div>
          <h2 className="font-bold text-gray-900 text-lg">Amber Stevens</h2>
          <p className="text-gray-600 text-sm mt-1">+447900654</p>
          <p className="text-gray-500 text-sm mt-1">Jane Street | VP</p>
          <p className="text-gray-400 text-xs mt-1">Added: 1/07/2025</p>
        </div>
        <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
          Reference
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <button className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-md text-sm font-medium hover:bg-green-100">
          <Check size={16} /> Called
        </button>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50">
          <FileText size={16} /> View Transcript
        </button>
      </div>

      {/* Summary */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <h3 className="font-medium text-green-800 mb-2">Summary:</h3>
        <p className="text-gray-800 leading-relaxed">
          Positive feedback highlighting diligence and strong performance, with
          a{" "}
          <span className="text-orange-600 font-medium">
            minor concern regarding punctuation
          </span>
          ; would recommend the candidate.
        </p>
      </div>

      {/* Add Reference Button */}
      <button className="w-full py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
        + Add Reference
      </button>
    </motion.div>
  );
}
