import { motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  Download,
  Github,
  Linkedin,
  User,
} from "lucide-react";

// Simple button
const Button = ({ children, onClick, className = "" }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition ${className}`}
  >
    {children}
  </button>
);

export default function ConversationSummary() {
  // Sample credibility scores over time (e.g., every 30 seconds)
  const credibilityData = [4, 5, 6, 5, 3, 2]; // out of 10
  const maxScore = 10;

  // Generate SVG path for the trend line
  const points = credibilityData
    .map((score, i) => {
      const x = (i / (credibilityData.length - 1)) * 100;
      const y = 100 - (score / maxScore) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full bg-white border border-gray-200 rounded-xl shadow-sm p-4 sm:p-6 mx-auto"
      // Responsive max-width: full on mobile, constrained on larger screens
      style={{ maxWidth: "min(100%, 42rem)" }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
            JS
          </div>
          <div>
            <h1 className="font-bold text-gray-900 text-base sm:text-lg">
              Alex Jackson
            </h1>
            <p className="text-sm text-gray-500">Quantitative Developer</p>
          </div>
        </div>

        {/* Source Badges - Wrap on mobile */}
        <div className="flex flex-wrap gap-1.5 justify-end sm:justify-start">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full whitespace-nowrap">
            <User size={12} /> CV
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full whitespace-nowrap">
            <Linkedin size={12} /> LinkedIn
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full whitespace-nowrap">
            <Github size={12} /> GitHub
          </span>
        </div>
      </div>

      {/* Summary Banner */}
      <div className="mb-6 p-3 sm:p-4 bg-gray-50 rounded-lg">
        <h2 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">
          Conversation Summary
        </h2>
        <p className="text-gray-600 text-xs sm:text-sm">
          Interview progressing. 2 inconsistencies detected. Current
          credibility: 2/10. Recommend probing follow-up questions.
        </p>
      </div>

      {/* Live Insights */}
      <div className="mb-6">
        <h3 className="font-medium text-gray-800 text-sm sm:text-base mb-3">
          Live Insights
        </h3>
        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <strong className="text-yellow-800 text-sm sm:text-base">
                CONTRADICTION DETECTED:
              </strong>
              <p className="mt-1 text-gray-700 text-xs sm:text-sm">
                “I published multiple academic papers in top-tier journals” vs
                LinkedIn: 3 publications listed. GitHub: Only thesis-related
                repositories.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Items */}
      <div className="mb-6">
        <h3 className="font-medium text-gray-800 text-sm sm:text-base mb-3">
          Action Items
        </h3>
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <p className="font-medium text-gray-800 text-sm">
                Publication verification
              </p>
              <p className="text-blue-600 text-xs sm:text-sm italic mt-1">
                “I see 3 publications on LinkedIn but they appear to be theses.
                Which specific journals published your work?”
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Export & Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-gray-100">
        <span>
          <Button
            onClick={() => alert("Exporting PDF...")}
            className="bg-gradient-to-r from-teal-500 my-3 to-[#10d382] text-white px-4 py-2 rounded-lg shadow-sm hover:opacity-90 transition"
          >
            <Download size={14} /> Export Summary as PDF
          </Button>
        </span>
        <p className="text-xs md:4 md:mt-12 text-gray-500 text-center sm:text-left">
          Generated by HireLens AI • Updated 2 mins ago
        </p>
      </div>
    </motion.div>
  );
}
