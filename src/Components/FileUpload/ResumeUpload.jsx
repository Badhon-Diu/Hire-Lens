/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { FileText, X } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { AuthContext } from "../../provider/AuthProvider";

export default function ResumeUpload({ label, icon, color = "blue", text }) {
  const { allfiels, setAllfiels } = useContext(AuthContext);

  const [file, setFile] = useState(null); // 🟢 1️⃣ Changed from 'files' (array) to 'file' (single object)
  
  useEffect(() => {
  if (file !== null) {
    setAllfiels((prevFiles) => [...prevFiles, file]);
  }
}, [file]); // ✅ Now it runs whenever 'file' changes

  console.log(file);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false, // 🟢 2️⃣ This line makes sure only ONE file can be uploaded
    maxSize: 5 * 1024 * 1024, // 🟢 ❶ ADDED — limit file size to 5 MB (5 * 1024 * 1024 bytes)

    onDrop: (acceptedFiles, fileRejections) => {
      if (fileRejections.length > 0) {
        toast.error(" File is too large! Maximum size allowed is 5 MB.");

        return;
      }
      const uploadedFile = acceptedFiles[0];
      if (uploadedFile) {
        setFile(
          Object.assign(uploadedFile, {
            preview: URL.createObjectURL(uploadedFile),
          })
        );
      }
    },
  });

  const removeFile = () => setFile(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-6"
    >
      {label && (
        <label className="block text-sm font-medium mb-2 text-gray-600">
          {label}
        </label>
      )}

      <div
        {...getRootProps()}
        className={`group relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 ${
          isDragActive
            ? `border-${color}-500 bg-${color}-50`
            : "border-gray-300"
        } hover:border-${color}-500 hover:bg-${color}-50`}
      >
        <div className="flex flex-col items-center text-gray-400">
          {icon}
          <p className="text-sm text-gray-600">
            <span className={`font-semibold text-${color}-600`}>
              {isDragActive ? "Drop file here" : "Click to upload"}
            </span>{" "}
            or drag and drop
          </p>
          <p className="text-xs text-gray-500 mt-1">{text}</p>
        </div>

        <input
          {...getInputProps()}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>

      {/* Show Uploaded File */}
      {file && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mt-4 flex items-center justify-between bg-gray-50 border border-gray-200 p-3 rounded-lg"
        >
          <div className="flex items-center gap-2">
            <FileText className={`text-${color}-500`} size={18} />
            <span className="text-sm text-gray-700">{file.name}</span>
          </div>
          <button
            onClick={removeFile}
            className="text-gray-400 hover:text-red-500 transition"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
