/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Github, Linkedin, Menu, Plus, UploadCloud, X } from "lucide-react";
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import hirelogo from "../assets/hirelogo.svg";
import CredibilityAnalysisCard from "../Components/CredibilityAnalysis/CredibilityAnalysisCard";
import CVSummary from "../Components/CVSummary/CVSummary";
import LinkdinUpload from "../Components/FileUpload/LinkdinUpload";
import ResumeUpload from "../Components/FileUpload/ResumeUpload";
import GitHubProfileSummary from "../Components/GitHubProfileSummary/GitHubProfileSummary";
import InterviewSummarySkeleton from "../Components/Skeleton/InterviewSummarySkeleton";
import TranscriptSummarySkeleton from "../Components/Skeleton/TranscriptSummarySkeleton";
import { AuthContext } from "../provider/AuthProvider";
export default function ApplicantUploadPage() {
  const { allfiels, setAllfiels } = useContext(AuthContext);
  const gitref = useRef();
  const navigate = useNavigate();

  const mockCVData = {
    name: "Alex Morgan",
    skills: [
      "React",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "Figma",
      "Tailwind CSS",
      "AWS",
      "GraphQL",
      "Jest",
      "Docker",
    ],
    experience: [
      {
        title: "Senior Frontend Engineer",
        company: "TechCorp Inc.",
        startDate: "2022",
        isCurrent: true,
        description:
          "Led UI development for AI hiring platform using React, Framer Motion, and Tailwind.",
      },
      {
        title: "Full Stack Developer",
        company: "StartupXYZ",
        startDate: "2020",
        endDate: "2022",
        description:
          "Built and maintained internal HR tools with Node.js and MongoDB.",
      },
    ],
    education: [
      {
        degree: "BSc Computer Science",
        school: "University of California",
        year: "2020",
      },
    ],
  };

  const candidateData = {
    name: "Sienna Morales",
    email: "sienna.morales@devmail.com",
    position: "Senior Frontend Engineer",
    status: "completed",
    credibilityScore: 92,
    areasOfConcern: [
      {
        type: "Experience Timeline",
        severity: 2,
        description:
          "6-month gap in employment history between Project Nova and previous role at TechFlow Inc.",
      },
      {
        type: "Skill Depth",
        severity: 1,
        description:
          "Claims expertise in WebAssembly and SSR optimization, but GitHub shows limited recent activity in these areas.",
      },
    ],
    suggestedQuestions: [
      "Can you walk us through what you worked on during the 6-month gap in your employment timeline?",
      "You mentioned deep experience with SSR and WebAssembly — could you share a recent project where you applied these?",
      "How do you keep your React and performance optimization skills up to date?",
    ],
    dataSources: {
      cv: 95,
      linkedin: 88,
      github: 90,
    },
    analyzedOn: "11/03/2025",
  };

  const githubProfile = {
    username: "siennadev",
    name: "Sienna Morales",
    avatarUrl: "https://avatars.githubusercontent.com/u/88904567?v=4", // Realistic placeholder
    publicRepos: 42,
    followers: 138,
    totalStars: 312,
    streak: "8 days",
    topLanguages: [
      { name: "TypeScript", percentage: 51.3 },
      { name: "JavaScript", percentage: 24.7 },
      { name: "CSS", percentage: 12.8 },
      { name: "HTML", percentage: 7.2 },
      { name: "SCSS", percentage: 4.0 },
    ],
    notableRepos: [
      {
        name: "nextjs-ecommerce-platform",
        description:
          "Full-featured e-commerce platform with Stripe, cart persistence, SSR, and admin dashboard.",
        language: "TypeScript",
        stars: 187,
        forks: 42,
      },
      {
        name: "react-performance-toolkit",
        description:
          "Utilities to measure and optimize React rendering, bundle size, and hydration performance.",
        language: "TypeScript",
        stars: 94,
        forks: 18,
      },
      {
        name: "accessible-ui-components",
        description:
          "WAI-ARIA compliant, keyboard-navigable UI components built with React and Tailwind CSS.",
        language: "TypeScript",
        stars: 215,
        forks: 37,
      },
      {
        name: "portfolio-3d",
        description:
          "3D interactive developer portfolio using Three.js, Framer Motion, and GSAP.",
        language: "JavaScript",
        stars: 76,
        forks: 14,
      },
    ],
  };

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  // 📝 No longer needed — removed unused state
  // const [trascript, setTranscript] = useState("");

  const [showReferenceForm, setShowReferenceForm] = useState(false);
  const [referenceData, setReferenceData] = useState({
    name: "",
    phone: "",
    company: "",
    position: "",
    workDuration: "",
  });

  const [references, setReferences] = useState([]);

  // ✅ NEW: Track which reference is currently being called (for loading state)
  const [loadingReferenceId, setLoadingReferenceId] = useState(null);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [applicants, setApplicants] = useState([
    { name: "Liam Jaldevik" },
    { name: "Sofia Linton" },
  ]);

  const handleAddApplicant = () => {
    const newName = prompt("Enter new applicant name:");
    if (newName) {
      setApplicants([...applicants, { name: newName }]);
    }
  };

  const UploadSection = ({ label, icon, color, text }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-6"
    >
      <label className="block text-sm font-medium mb-2 text-gray-600">
        {label}
      </label>
      <div
        className={`group relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-${color}-500 hover:bg-${color}-50 transition-all duration-300`}
      >
        <div className="flex flex-col items-center text-gray-400">
          {icon}
          <p className="text-sm text-gray-600">
            <span className={`font-semibold text-${color}-600`}>
              Click to upload
            </span>{" "}
            or drag and drop
          </p>
          <p className="text-xs text-gray-500 mt-1">{text}</p>
        </div>
        <input
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </motion.div>
  );

  const GithubInput = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <label
        htmlFor="github-url"
        className="block text-sm font-medium mb-2 text-gray-600"
      >
        GitHub Profile
      </label>
      <div className="relative">
        <Github
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          ref={gitref}
          id="github-url"
          type="text"
          placeholder="https://github.com/username    "
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
        />
      </div>
    </motion.div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-2xl border-r 
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        sm:translate-x-0 sm:static sm:shadow-xl sm:w-64 sm:flex sm:flex-col`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <h1 className="text-xl font-bold text-black flex items-center gap-2">
            <img
              src={hirelogo}
              className="w-9 h-9  "
              alt=""
              srcset=""
            />

            <span className="ml-1">HireLense</span>
          </h1>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 sm:hidden"
          >
            <X size={22} className="text-gray-600" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <h2 className="font-semibold text-gray-700 mb-2">Applicants</h2>
          {applicants.map((applicant, index) => (
            <div
              key={index}
              className="bg-green-100 hover:bg-green-200 transition-all cursor-pointer px-4 py-3 rounded-xl font-medium text-gray-800 shadow-sm"
            >
              {applicant.name}
            </div>
          ))}
          <button
            onClick={handleAddApplicant}
            className="w-full bg-linear-to-r from-teal-500 to-[#10d382] text-white py-3 rounded-xl mt-4 font-medium hover:opacity-90 transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Add New Applicant
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 md:mt-1 p-4 sm:p-8 overflow-y-auto">
        <div className="sm:hidden mb-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu size={24} className="text-gray-600" />
          </button>
        </div>

        <div className="mb-5 lg:ml-28">
          <button
            onClick={() => navigate("/")}
            className="group relative z-0 h-10 overflow-hidden rounded-md bg-linear-to-r from-teal-500 to-[#10d382] px-5 py-2 text-neutral-50"
          >
            <span className="relative z-10">← Home</span>
            <span className="absolute inset-0 overflow-hidden rounded-md">
              <span className="absolute left-0 aspect-square w-full origin-center translate-x-full rounded-full bg-indigo-500/90 transition-all duration-500 group-hover:translate-x-0 group-hover:scale-150"></span>
            </span>
          </button>
        </div>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black bg-opacity-50 sm:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        {!isLoading && !result && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
              <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
                Submit Your Application
              </h1>

              <ResumeUpload
                label="CV / Resume *"
                icon={<UploadCloud size={40} />}
                color="blue"
                text="PDF, DOCX (max. 5MB)"
              />
              <LinkdinUpload
                label="LinkedIn Profile"
                icon={<Linkedin size={40} />}
                color="cyan"
                text="PDF of your profile"
              />
              <GithubInput />

              <motion.button
                onClick={async () => {
                  const githubLink = gitref.current?.value || "";
                  setIsLoading(true);
                  setAllfiels([...allfiels, { githublink: githubLink }]);

                  await new Promise((resolve) => setTimeout(resolve, 6000));

                  setResult({
                    message:
                      "Your application has been processed successfully!",
                    github: githubLink,
                    files: allfiels,
                  });
                  setIsLoading(false);
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-linear-to-r from-teal-400 to-[#58ca82] text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300"
              >
                Start Analysis
              </motion.button>
            </div>
          </motion.div>
        )}

        {isLoading && <InterviewSummarySkeleton />}

        {result && (
          <>
            <div>
              <CredibilityAnalysisCard candidate={candidateData} />
              <CVSummary cvData={mockCVData} />
              <GitHubProfileSummary githubData={githubProfile} />

              <div className="w-full mt-2 max-w-3xl p-1 sm:p-2 mx-auto">
                <button
                  onClick={() => setShowReferenceForm(true)}
                  className="bg-green-100 font-semibold text-green-700 border border-green-300 px-4 py-2 rounded-lg hover:bg-green-200 transition"
                >
                  Add Reference +
                </button>

                {showReferenceForm && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-white p-6 rounded-xl shadow-md border border-gray-200 mt-6 max-w-2xl mx-auto"
                  >
                    <h3 className="text-lg font-semibold mb-4">
                      Add Reference
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      {["name", "phone", "company", "position"].map((field) => (
                        <input
                          key={field}
                          type="text"
                          placeholder={
                            field.charAt(0).toUpperCase() + field.slice(1)
                          }
                          value={referenceData[field]}
                          onChange={(e) =>
                            setReferenceData({
                              ...referenceData,
                              [field]: e.target.value,
                            })
                          }
                          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ))}
                    </div>

                    <input
                      type="text"
                      placeholder="Work Duration"
                      value={referenceData.workDuration}
                      onChange={(e) =>
                        setReferenceData({
                          ...referenceData,
                          workDuration: e.target.value,
                        })
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowReferenceForm(false)}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          if (
                            !referenceData.name ||
                            !referenceData.phone ||
                            !referenceData.company ||
                            !referenceData.position ||
                            !referenceData.workDuration
                          ) {
                            alert("Please fill all fields");
                            return;
                          }

                          setReferences([
                            ...references,
                            {
                              ...referenceData,
                              id: Date.now(),
                              addedDate: new Date().toLocaleDateString(),
                              called: false,
                              transcript: null,
                              showTranscript: false, // 👈 start hidden
                            },
                          ]);
                          setReferenceData({
                            name: "",
                            phone: "",
                            company: "",
                            position: "",
                            workDuration: "",
                          });
                          setShowReferenceForm(false);
                        }}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                      >
                        Confirm
                      </button>
                    </div>
                  </motion.div>
                )}

                {references.length > 0 && (
                  <div className="mt-6 space-y-4">
                    <h3 className="font-semibold text-gray-700">References</h3>
                    {references.map((ref) => (
                      <div
                        key={ref.id}
                        className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex flex-col gap-4"
                      >
                        {/* Info + Buttons */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{ref.name}</span>
                              <span className="text-sm text-gray-500">|</span>
                              <span className="text-sm text-gray-500">
                                {ref.phone}
                              </span>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">
                              {ref.company} | {ref.position}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">
                              Added: {ref.addedDate}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {/* 🔘 CALL REFERENCE BUTTON */}
                            <button
                              onClick={async () => {
                                // 🟡 Step 1: Mark this reference as loading
                                setLoadingReferenceId(ref.id);

                                // 🟡 Step 2: Simulate 2-second API call (e.g., phone call or backend process)
                                await new Promise((resolve) =>
                                  setTimeout(resolve, 2000)
                                );

                                // 🟡 Step 3: After delay, generate transcript
                                const sampleTranscript = `Summary of call with ${ref.name}:
- Confirmed ${ref.position} role at ${ref.company}.
- Worked together for ${ref.workDuration}.
- Described candidate as "reliable and skilled."
- Recommended for hiring.`;

                                // 🟡 Step 4: Update reference — transcript ready, but NOT auto-shown
                                setReferences((prev) =>
                                  prev.map((r) =>
                                    r.id === ref.id
                                      ? {
                                          ...r,
                                          called: true,
                                          transcript: sampleTranscript,
                                          showTranscript: false, // 👈 User must click "View"
                                        }
                                      : r
                                  )
                                );

                                // 🟡 Step 5: Stop loading
                                setLoadingReferenceId(null);
                              }}
                              disabled={
                                ref.called || loadingReferenceId === ref.id
                              }
                              className={`px-3 py-1 rounded text-sm transition ${
                                ref.called
                                  ? "bg-red-600 text-white cursor-not-allowed"
                                  : loadingReferenceId === ref.id
                                  ? "bg-gray-400 text-white cursor-not-allowed"
                                  : "bg-green-600 text-white hover:bg-green-700"
                              }`}
                            >
                              {loadingReferenceId === ref.id
                                ? "Calling..." // 👈 Shows during 2s delay
                                : ref.called
                                ? "Reference Called"
                                : "Call Reference"}
                            </button>

                            {/* 🔘 VIEW / HIDE TRANSCRIPT BUTTON */}
                            {ref.called && (
                              <button
                                onClick={() => {
                                  // Toggle visibility of transcript
                                  setReferences((prev) =>
                                    prev.map((r) =>
                                      r.id === ref.id
                                        ? {
                                            ...r,
                                            showTranscript: !r.showTranscript,
                                          }
                                        : r
                                    )
                                  );
                                }}
                                className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                              >
                                {ref.showTranscript
                                  ? "Hide Transcript"
                                  : "View Transcript"}
                              </button>
                            )}
                          </div>
                        </div>

                        {/* 📄 TRANSCRIPT DISPLAY AREA */}
                        {/* Only render if user clicked "View Transcript" */}
                        {ref.showTranscript && (
                          <>
                            {/* If transcript exists → show real content */}
                            {ref.transcript ? (
                              <div className="mt-3 w-full p-4 bg-white border border-gray-300 rounded-lg shadow-sm text-sm text-gray-700 max-w-2xl sm:max-w-3xl mx-auto">
                                <strong>Call Transcript Summary:</strong>
                                <p className="mt-2 whitespace-pre-line leading-relaxed">
                                  {ref.transcript}
                                </p>
                              </div>
                            ) : (
                              /* If no transcript (shouldn't happen here), show skeleton */
                              <TranscriptSummarySkeleton />
                            )}
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="w-full mt-6 max-w-2xl p-1 flex justify-center items-center sm:p-2 mx-auto">
                <button
                  onClick={() => {
                    window.location.href = "https://meet.google.com/new"; // 👈 opens in same tab
                  }}
                  className="w-full sm:w-auto sm:min-w-[280px] md:min-w-[360px] lg:min-w-[420px] bg-linear-to-r from-teal-500 to-[#10d382] text-white px-6 py-3 rounded-4xl shadow-sm hover:opacity-90 transition"
                >
                  Start Interview
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
