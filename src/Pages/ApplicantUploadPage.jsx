/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Menu,
  Plus,
  UploadCloud,
  Users,
  X,
} from "lucide-react";
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import LinkdinUpload from "../Components/FileUpload/LinkdinUpload";
import ResumeUpload from "../Components/FileUpload/ResumeUpload";
import { AuthContext } from "../provider/AuthProvider";

export default function ApplicantUploadPage() {
  const { allfiels, setAllfiels } = useContext(AuthContext);
  const gitref = useRef();
  const navigate = useNavigate();

  // Set isSidebarOpen to false by default for mobile-first approach
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [applicants, setApplicants] = useState([
    { name: "Albin Jaldevik" },
    { name: "Sofia Linton" },
    { name: "Marcus Blom" },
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
          placeholder="https://github.com/username  "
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
          <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
            <Users size={22} className="text-indigo-500" />
            <span>HireLense</span>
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
            className="w-full bg-linear-to-r from-green-400 to-blue-500 text-white py-3 rounded-xl mt-4 font-medium hover:opacity-90 transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Add New Applicant
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 md:mt-1 p-4 sm:p-8 overflow-y-auto">
        {/* Hamburger menu (mobile only) */}
        <div className="sm:hidden mb-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu size={24} className="text-gray-600" />
          </button>
        </div>

        {/* ✅ HOME BUTTON — Top-left of main content */}
        <div className="mb-5 lg:ml-28">
          <button
            onClick={() => {
              navigate("/");
            }}
            class="group relative z-0 h-12 overflow-hidden overflow-x-hidden rounded-md bg-green-500 px-8 py-2 text-neutral-50"
          >
            <span class="relative z-10">← Home</span>
            <span class="absolute inset-0 overflow-hidden rounded-md">
              <span class="absolute left-0 aspect-square w-full origin-center translate-x-full rounded-full bg-indigo-500/90 transition-all duration-500 group-hover:translate-x-0 group-hover:scale-150"></span>
            </span>
          </button>
        </div>

        {/* Mobile Sidebar Backdrop */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black bg-opacity-50 sm:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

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
            ></ResumeUpload>

            <LinkdinUpload
              label="LinkedIn Profile"
              icon={<Linkedin size={40} />}
              color="cyan"
              text="PDF of your profile"
            ></LinkdinUpload>
            {/* <FileUploader
              label="CV / Resume *"
              icon={<UploadCloud size={40} />}
              color="blue"
              text="PDF, DOCX (max. 5MB)"
            ></FileUploader> */}
            {/* <UploadSection
              label="CV / Resume *"
              icon={<UploadCloud size={40} />}
              color="blue"
              text="PDF, DOCX (max. 5MB)"
            /> */}

            {/* <FileUploader
              label="LinkedIn Profile"
              icon={<Linkedin size={40} />}
              color="cyan"
              text="PDF of your profile"
            /> */}

            <GithubInput />

            <motion.button
              onClick={() => {
                setAllfiels([
                  ...allfiels,
                  { githublink: gitref.current.value },
                ]);
              }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
              }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-linear-to-r from-indigo-600 to-[#B862FE] text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-400"
            >
              Unmask
            </motion.button>
          </div>
        </motion.div>


        
      </main>


      
    </div>
  );
}
