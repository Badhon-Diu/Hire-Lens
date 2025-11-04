/* eslint-disable no-unused-vars */

import { motion } from "framer-motion";
import {
  Calendar,
  ChevronDown,
  GitFork,
  GitBranch,
  Star,
  User,
} from "lucide-react";
import { useState } from "react";

export default function GitHubProfileSummary({ githubData }) {
  const {
    username = "albinjal",
    name = "Albin Jaldevik",
    avatarUrl = "https://via.placeholder.com/40",
    publicRepos = 32,
    followers = 18,
    totalStars = 23,
    streak = "1 days",
    topLanguages = [
      { name: "Python", percentage: 52.7 },
      { name: "Jupyter Notebook", percentage: 39.9 },
      { name: "Java", percentage: 4.0 },
      { name: "TypeScript", percentage: 3.1 },
      { name: "Ada", percentage: 0.2 },
    ],
    notableRepos = [
      {
        name: "gemini-lg-mcp",
        description:
          "AI-powered research assistant that performs comprehensive web research using Google's...",
        language: "Python",
        stars: 2,
        forks: 2,
      },
      {
        name: "multi-agent-debate-mcp",
        description: "Model Context Protocol Server agent debates",
        language: "JavaScript",
        stars: 1,
        forks: 1,
      },
      {
        name: "GeneralAlphaZero",
        description: "General Tree Evaluation for AlphaZero - MSc Thesis",
        language: "Jupyter Notebook",
        stars: 4,
        forks: 1,
      },
      {
        name: "tre_i_rad",
        description: "three in a row win checker",
        language: "Python",
        stars: 1,
        forks: 0,
      },
    ],
  } = githubData;

  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-xl shadow-sm border mt-4 border-gray-200 p-4 sm:p-6 max-w-3xl w-full mx-auto"
    >
      {/* Header */}
      <div
        className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-gray-50 mb-4"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <img
            src={avatarUrl}
            alt="GitHub Avatar"
            className="w-8 h-8 rounded-full border border-gray-200"
          />
          <div>
            <h2 className="font-bold text-gray-800">GitHub</h2>
            <p className="text-sm text-gray-500">@{username}</p>
          </div>
        </div>

        <ChevronDown
          size={16}
          className={`text-gray-500 transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* Content — only render if expanded */}
      {isExpanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="space-y-5"
        >
          {/* Activity Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <GitBranch size={16} className="text-gray-500" />
                <span className="text-xs font-medium text-gray-700">
                  Public Repos
                </span>
              </div>
              <div className="text-lg font-semibold text-gray-800">
                {publicRepos}
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <User size={16} className="text-gray-500" />
                <span className="text-xs font-medium text-gray-700">
                  Followers
                </span>
              </div>
              <div className="text-lg font-semibold text-gray-800">
                {followers}
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Star size={16} className="text-yellow-500" />
                <span className="text-xs font-medium text-gray-700">
                  Total Stars
                </span>
              </div>
              <div className="text-lg font-semibold text-gray-800">
                {totalStars}
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Calendar size={16} className="text-blue-500" />
                <span className="text-xs font-medium text-gray-700">
                  Streak
                </span>
              </div>
              <div className="text-lg font-semibold text-gray-800">
                {streak}
              </div>
            </div>
          </div>

          {/* Top Languages */}
          <div className="bg-gray-50 p-4 rounded-lg mb-5">
            <div className="flex items-center gap-2 mb-3">
              <GitBranch size={18} className="text-gray-500" />
              <h3 className="font-medium text-gray-800">Top Languages</h3>
            </div>
            <div className="space-y-2">
              {topLanguages.map((lang, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-sm text-gray-700 min-w-[100px]">
                    {lang.name}
                  </span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-500 h-2 rounded-full"
                      style={{ width: `${lang.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">
                    {lang.percentage.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Notable Repositories */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <GitBranch size={18} className="text-gray-500" />
              <h3 className="font-medium text-gray-800">
                Notable Repositories
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {notableRepos.map((repo, i) => (
                <div
                  key={i}
                  className="bg-purple-50 border border-purple-200 rounded-lg p-4 hover:bg-purple-100 transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {repo.name}
                      </h4>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                        {repo.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 ml-2">
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Star size={14} className="text-yellow-500" />{" "}
                        {repo.stars}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <GitFork size={14} /> {repo.forks}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="px-2 py-1 bg-white text-xs font-medium rounded-full text-purple-700 border border-purple-200">
                      {repo.language}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
