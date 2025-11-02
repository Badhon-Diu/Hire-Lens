import { motion } from "framer-motion";
import { AlertTriangle, Lightbulb } from "lucide-react";

// Simple button component
const Button = ({ children, onClick, className = "" }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${className}`}
  >
    {children}
  </button>
);

const feedbackExamples = [
  {
    id: 1,
    transcript:
      "I led a team of 5 engineers to build a scalable backend system that handled over 1 million requests per day.",
    insightType: "inconsistency",
    insightMessage: "Earlier you mentioned a team of 3 — clarify team size.",
    suggestedQuestion: "Can you clarify your team size?",
  },
];

const insightConfig = {
  inconsistency: {
    icon: AlertTriangle,
    label: "Inconsistency Detected",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-300",
    iconColor: "text-yellow-700",
  },
  suggestion: {
    icon: Lightbulb,
    label: "Suggested Follow-up",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-300",
    iconColor: "text-blue-600",
  },
};

function FeedbackCard({
  transcript,
  insightType,
  insightMessage,
  suggestedQuestion,
}) {
  const config = insightConfig[insightType];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-indigo-50 rounded-lg border border-gray-300/50 p-5 space-y-4"
    >
      <div className="bg-gray-50 rounded-lg p-4">
        <p className="text-gray-700">{transcript}</p>
      </div>

      <div
        className={`${config.bgColor} ${config.borderColor} rounded-lg p-4 border flex items-start gap-3`}
      >
        <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${config.iconColor}`} />
        <div>
          <p className="font-medium text-gray-900">{config.label}</p>
          <p className="text-gray-700 text-sm">{insightMessage}</p>
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          onClick={() => console.log("Ask:", suggestedQuestion)}
          className="bg-blue-50 text-blue-600 hover:bg-blue-100"
        >
          Ask: {suggestedQuestion}
        </Button>
      </div>
    </motion.div>
  );
}

export default function New() {
  return (
    <div className="mt-2">
      <div className="max-w-xl mx-auto">
        <div className="rounded-xl bg-indigo-50 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-900">
              Live Interview Feedback
            </h1>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span>Live • 2:14 min</span>
            </div>
          </div>

          <p className="text-gray-600 mb-8">
            Get real-time prompts and live transcripts during calls. HireLens
            highlights inconsistencies and suggests questions on the spot.
          </p>

          <div className="space-y-6">
            {feedbackExamples.map((item) => (
              <FeedbackCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
