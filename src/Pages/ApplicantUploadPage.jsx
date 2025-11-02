import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  ChevronDown,
  CircleHelp,
  Github,
  Linkedin,
  Menu,
  UploadCloud,
  X,
} from "lucide-react";
import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
// --- Reusable Components for Navbar ---
const NavLink = ({ children, href = "#" }) => (
  <motion.a
    href={href}
    whileHover={{ y: -2 }}
    className="block px-4 py-2 text-gray-300 hover:text-white transition-colors"
  >
    {children}
  </motion.a>
);

// --- Main ApplicantUploadPage Component ---
const ApplicantUploadPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isParentDark, setIsParentDark] = useState(false);
  const navRef = useRef(null);
  const { logOut } = useContext(AuthContext);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    // Walk up to find the first non-transparent background color
    let node = el.parentElement;
    let bg = "";
    while (node && node !== document.body) {
      const style = window.getComputedStyle(node);
      const color = style.backgroundColor;
      if (color && color !== "rgba(0, 0, 0, 0)" && color !== "transparent") {
        bg = color;
        break;
      }
      node = node.parentElement;
    }
    if (!bg)
      bg =
        window.getComputedStyle(document.body).backgroundColor ||
        "rgb(255,255,255)";
    // Parse rgb/rgba
    const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (match) {
      const r = parseInt(match[1], 10),
        g = parseInt(match[2], 10),
        b = parseInt(match[3], 10);
      // relative luminance
      const toLin = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      const L = 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
      setIsParentDark(L < 0.5);
    }
  }, []);

  return (
    <div className="min-h-screen   bg-gray-50 text-gray-800 font-sans">
      {/* === Navigation Bar === */}
      <motion.nav
        ref={navRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`${
          isParentDark
            ? "bg-neutral-900/90 text-white"
            : "bg-white/90 text-neutral-900"
        } backdrop-blur supports-[backdrop-filter]:bg-opacity-90 sticky top-0 z-50 border-b ${
          isParentDark ? "border-neutral-800" : "border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Brand */}
            <div className="flex items-center gap-2">
              <Bot
                size={22}
                className={isParentDark ? "text-white" : "text-neutral-900"}
              />
              <span className="text-sm sm:text-base font-semibold tracking-tight">
                HireLense
              </span>
              <ChevronDown
                size={16}
                clssName={isParentDark ? "text-white/70" : "text-neutral-500"}
              />
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={logOut}
                to="/signup"
                className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition"
              >
                Sign Out →
              </button>

              <Link
                to="/"
                aria-label="Help"
                className={`ml-1 inline-flex items-center justify-center h-9 w-9 rounded-full transition-colors ${
                  isParentDark
                    ? "border border-white/25 text-white hover:bg-white/10"
                    : "border border-neutral-300 text-neutral-800 hover:bg-neutral-100"
                }`}
              >
                <CircleHelp size={18} />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X
                    size={24}
                    className={isParentDark ? "text-white" : "text-neutral-900"}
                  />
                ) : (
                  <Menu
                    size={24}
                    className={isParentDark ? "text-white" : "text-neutral-900"}
                  />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden ${
                isParentDark ? "bg-neutral-900/95" : "bg-white/95"
              } backdrop-blur`}
            >
              <div className="px-3 pt-2 pb-3 space-y-2">
                <AnimatedButton
                  primary
                  darkMode={isParentDark}
                  className="w-full"
                >
                  Sign out
                </AnimatedButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* === Main Content === */}
      <div className="grid md:grid-cols-[280px_1fr]">
        <aside className="hidden md:block border-r border-gray-200 bg-white p-6 h-full sticky top-16">
          <h2 className="text-xl font-bold mb-6 text-gray-700">Applicants</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-[#B862FE]/70 to-indigo-500 text-white py-2.5 px-4 rounded-lg font-semibold shadow-md hover:shadow-lg hover:opacity-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            + Add New Applicant
          </motion.button>
        </aside>

        <main className="p-4 sm:p-8  overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white  p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
              <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
                Submit Your Application
              </h1>

              {/* CV Upload */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-6"
              >
                <label className="block text-sm font-medium mb-2 text-gray-600">
                  CV / Resume *
                </label>
                <div className="group relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-300">
                  <div className="flex flex-col items-center text-gray-400 group-hover:text-blue-600 transition-colors">
                    <UploadCloud className="mx-auto mb-3" size={40} />
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold text-blue-600">
                        Click to upload
                      </span>{" "}
                      or drag and drop
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      PDF, DOCX (max. 5MB)
                    </p>
                  </div>
                  <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    aria-label="Upload CV"
                  />
                </div>
              </motion.div>

              {/* LinkedIn Upload */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-6"
              >
                <label className="block text-sm font-medium mb-2 text-gray-600">
                  LinkedIn Profile
                </label>
                <div className="group relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-cyan-500 hover:bg-cyan-50 transition-all duration-300">
                  <div className="flex flex-col items-center text-gray-400 group-hover:text-cyan-600 transition-colors">
                    <Linkedin className="mx-auto mb-3" size={40} />
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold text-cyan-600">
                        Click to upload
                      </span>{" "}
                      or drag and drop
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      PDF of your profile
                    </p>
                  </div>
                  <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    aria-label="Upload LinkedIn Profile"
                  />
                </div>
              </motion.div>

              {/* GitHub Input */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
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
                    id="github-url"
                    type="text"
                    placeholder="https://github.com/username"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </motion.div>

              {/* Unmask Button */}
              <motion.button
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-indigo-600 to-[#B862FE] text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-400"
              >
                Unmask
              </motion.button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default ApplicantUploadPage;
