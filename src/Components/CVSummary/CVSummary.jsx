/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { FileText, User, BookOpen, Briefcase, ChevronUp, ChevronDown } from "lucide-react";

export default function CVSummary({ cvData }) {
  // Fallback if cvData is missing
  if (!cvData) return null;

  const {
    name = "John Doe",
    skills = [],
    experience = [],
    education = [],
  } = cvData;

  // State to control expand/collapse
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6 max-w-3xl mx-auto"
    >
      {/* Header with minimize toggle */}
      <div
        className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-gray-50"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-2">
          <FileText size={20} className="text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-800">CV</h3>
        </div>
        <div className="flex items-center gap-1">
          {isExpanded ? (
            <ChevronUp size={18} className="text-gray-500" />
          ) : (
            <ChevronDown size={18} className="text-gray-500" />
          )}
        </div>
      </div>

      {/* Content — only render if expanded */}
      {isExpanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="mt-4 pt-4 border-t border-gray-100"
        >
          {/* Skills */}
          {skills.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <User size={16} className="text-gray-500" />
                <span className="font-medium text-gray-700">
                  Skills ({skills.length} total)
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.slice(0, 8).map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-full"
                  >
                    {skill}
                  </span>
                ))}
                {skills.length > 8 && (
                  <span className="px-3 py-1.5 bg-gray-100 text-gray-500 text-sm rounded-full">
                    +{skills.length - 8} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Briefcase size={16} className="text-gray-500" />
                <span className="font-medium text-gray-700">
                  Experience ({experience.length} role{experience.length !== 1 ? "s" : ""})
                </span>
              </div>
              <div className="space-y-4">
                {experience.map((exp, i) => (
                  <div key={i} className="border-l-2 border-indigo-200 pl-4 py-1 relative">
                    <div className="absolute w-3 h-3 rounded-full bg-indigo-500 left-[-7px] top-2"></div>
                    <h4 className="font-semibold text-gray-800">{exp.title || "Role"}</h4>
                    <p className="text-sm text-gray-600">{exp.company || "Company"}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {exp.startDate} – {exp.isCurrent ? "Present" : exp.endDate}
                    </p>
                    {exp.description && (
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={16} className="text-gray-500" />
                <span className="font-medium text-gray-700">Education</span>
              </div>
              {education.map((edu, i) => (
                <div key={i} className="border-l-2 border-green-200 pl-4 py-1 relative">
                  <div className="absolute w-3 h-3 rounded-full bg-green-500 left-[-7px] top-2"></div>
                  <h4 className="font-semibold text-gray-800">{edu.degree || "Degree"}</h4>
                  <p className="text-sm text-gray-600">{edu.school || "University"}</p>
                  <p className="text-xs text-gray-500 mt-1">{edu.year || "Year"}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}

// Add this import at the top
import { useState } from "react";