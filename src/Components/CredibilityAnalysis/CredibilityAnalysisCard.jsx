/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle,
  ChevronDown,
  GitBranch,
  Search,
  User,
} from "lucide-react";
import { useState } from "react";

export default function CredibilityAnalysisCard({ candidate }) {
  const {
    name = "Albin Jaldevik",
    email = "albin@jaldevik.com",
    position = "Position not specified",
    status = "completed",
    credibilityScore = 85,
    areasOfConcern = [
      {
        type: "Consistency",
        severity: 3,
        description: "Minor discrepancies in job titles and company names between CV and LinkedIn.",
      },
      {
        type: "Verification",
        severity: 2,
        description: "LinkedIn profile lacks recommendations and has limited connections.",
      },
    ],
    suggestedQuestions = [
      "Can you clarify the discrepancies in your job titles between your CV and LinkedIn profile?",
      "Why do you think your LinkedIn profile has limited connections and no recommendations?",
    ],
    dataSources = { cv: 90, linkedin: 80, github: 95 },
    analyzedOn = "08/07/2025",
  } = candidate;

  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 max-w-3xl w-full mx-auto"
    >
      {/* Header: Stacks on mobile */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800 break-words">{name}</h1>
          <p className="text-sm text-gray-500 mt-1">{position}</p>
          <p className="text-sm text-blue-600 mt-1 truncate">{email}</p>
        </div>

        <div className="flex flex-wrap gap-2 justify-between sm:justify-start">
          {/* Status Badges: Wrap on mobile */}
          <div className="flex flex-wrap gap-1">
            {["CV", "LinkedIn", "GitHub"].map((source, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center gap-1 whitespace-nowrap"
              >
                <CheckCircle size={12} />
                {source}
              </span>
            ))}
          </div>

          {/* Status Badge */}
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap mt-1 sm:mt-0 ${
              status === "completed"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
      </div>

      {/* Credibility Analysis */}
      <div className="bg-green-50 rounded-xl p-4 sm:p-5 mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
            <h2 className="font-semibold text-gray-800">Credibility Analysis</h2>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-700">{credibilityScore}</div>
            <div className="text-xs text-gray-500">out of 100</div>
          </div>
        </div>

        {/* Score Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${credibilityScore}%` }}
          />
        </div>

        <div className="text-xs text-gray-600">
          The candidate’s profile shows a high level of credibility with some minor inconsistencies.
        </div>
      </div>

      {/* Toggle Section Header */}
      <div
        className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-gray-50 mb-4"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-2">
          <AlertTriangle size={16} className="text-orange-500 flex-shrink-0" />
          <span className="font-medium text-gray-700">
            Areas of Concern ({areasOfConcern.length} total)
          </span>
        </div>
        <ChevronDown
          size={16}
          className={`text-gray-500 transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* Collapsible Content */}
      {isExpanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="space-y-4 mb-5"
        >
          {areasOfConcern.map((concern, i) => (
            <div
              key={i}
              className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-start gap-3"
            >
              <div className="mt-0.5 flex-shrink-0">
                {concern.type === "Consistency" ? (
                  <BookOpen size={18} className="text-yellow-600" />
                ) : (
                  <Search size={18} className="text-yellow-600" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-yellow-800">{concern.type}</span>
                  <span className="text-xs text-yellow-600 whitespace-nowrap">
                    Severity: {concern.severity}/10
                  </span>
                </div>
                <p className="text-sm text-yellow-700 mt-1 break-words">
                  {concern.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Suggested Follow-up Questions */}
      <div className="bg-blue-50 rounded-xl p-4 sm:p-5 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-blue-600 flex-shrink-0"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 112 0v6.17a1 1 0 01-1 1H8a1 1 0 112 0V6.17z"
              clipRule="evenodd"
            />
            <path d="M8 8a1 1 0 011-1h2a1 1 0 011 1v6.17a1 1 0 01-1 1H8a1 1 0 01-2-2V8a1 1 0 011-1z" />
          </svg>
          <h3 className="font-medium text-gray-800">Suggested Follow-up Questions</h3>
        </div>
        <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 pl-2">
          {suggestedQuestions.map((q, i) => (
            <li key={i} className="break-words">{q}</li>
          ))}
        </ol>
      </div>

      {/* Data Sources Analyzed */}
      <div className="bg-gray-50 rounded-xl p-4 sm:p-5 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <GitBranch size={18} className="text-gray-500 flex-shrink-0" />
          <h3 className="font-medium text-gray-800">Data Sources Analyzed</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.entries(dataSources).map(([source, score], i) => (
            <span
              key={i}
              className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center gap-1 whitespace-nowrap"
            >
              <CheckCircle size={12} />
              {source.charAt(0).toUpperCase() + source.slice(1)} {score}/100
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-gray-500 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1">
          <User size={14} className="flex-shrink-0" />
          <span>Analyzed on {analyzedOn}</span>
        </div>
      </div>
    </motion.div>
  );
}