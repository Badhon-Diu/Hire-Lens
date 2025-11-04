import { motion } from "framer-motion";
import {
  Bot,
  ChevronDown,
  CircleHelp,
  Github,
  Linkedin,
  Menu,
  UploadCloud,
  User,
} from "lucide-react";
import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";




displayName
: 
"Noniry L."


{
    "uid": "BnN8reOXzLhikK5qH45JDim5uNA3",
    "email": "perfectplus144@gmail.com",
    "emailVerified": true,
    "displayName": "Noniry L.",
    "isAnonymous": false,
    "photoURL": "https://lh3.googleusercontent.com/a/ACg8ocJ19frqkTSicGmoTX1dYT131iINH0I5IKK3i7ak7WXESOpmqQ=s96-c",
    "providerData": [
        {
            "providerId": "google.com",
            "uid": "100475229281329173526",
            "displayName": "Noniry L.",
            "email": "perfectplus144@gmail.com",
            "phoneNumber": null,
            "photoURL": "https://lh3.googleusercontent.com/a/ACg8ocJ19frqkTSicGmoTX1dYT131iINH0I5IKK3i7ak7WXESOpmqQ=s96-c"
        }
    ],
    "stsTokenManager": {
        "refreshToken": "AMf-vBxJ-7iVA87jcTC2eboZk_7yNiYcOfsT1h93co9D3eYrb6dLjC2ucBGNcSO2iJz4ewMrbCUBYcwn0V_gIny0z-D2ev5CDfX3YiMt8nFbF3XOQaoRaSv3jlcHdWYB1aCXV1OEpMxNtkbGWzJQ6BLMm7JZP-4fjpCgIork2a3gi6TWxJaim5Uz7_nY788dawrS6FbdDq6rdFjABnzpuqLO8-9GgauVyqbfmUmrAkOV01WQzDvvyIsOQBS9WbOIxPnmrrL7CJHagoywodV6L8t9AYEKqTGKC5s7s2v2f9Qqsp1608fwlo11ZacjheiUcuzQFjJAwCCD4wnKWvyY7vToE8GoXy78FNWCc08xU7-5-mgNhPCm_Mc77ZWajHSjtohTPNTJWqc5TljQLp0FgEaP5Ahz8e85mP2XgiG9GP9iKA564YMzB-Y",
        "accessToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjU0NTEzMjA5OWFkNmJmNjEzODJiNmI0Y2RlOWEyZGZlZDhjYjMwZjAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiTm9uaXJ5IEwuIiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FDZzhvY0oxOWZycWtUU2ljR21vVFgxZFlUMTMxaUlOSDBJNUlLSzNpN2FrN1dYRVNPcG1xUT1zOTYtYyIsImlzcyI6Imh0dHBzOi8vc2VjdXJldG9rZW4uZ29vZ2xlLmNvbS9oaXJlbGVucy1iZTk3MyIsImF1ZCI6ImhpcmVsZW5zLWJlOTczIiwiYXV0aF90aW1lIjoxNzYyMTgwOTEyLCJ1c2VyX2lkIjoiQm5OOHJlT1h6TGhpa0s1cUg0NUpEaW01dU5BMyIsInN1YiI6IkJuTjhyZU9YekxoaWtLNXFINDVKRGltNXVOQTMiLCJpYXQiOjE3NjIxODA5MTIsImV4cCI6MTc2MjE4NDUxMiwiZW1haWwiOiJwZXJmZWN0cGx1czE0NEBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiZmlyZWJhc2UiOnsiaWRlbnRpdGllcyI6eyJnb29nbGUuY29tIjpbIjEwMDQ3NTIyOTI4MTMyOTE3MzUyNiJdLCJlbWFpbCI6WyJwZXJmZWN0cGx1czE0NEBnbWFpbC5jb20iXX0sInNpZ25faW5fcHJvdmlkZXIiOiJnb29nbGUuY29tIn19.mavadpTFXHpN1Ec6Vg9W2YtD-VIIz5FDB8NnbON_ck0G4sYBcnUqHm1YLwTU2KA2mzXHOE3WiuLoBmosozT1jgKwvuZwzS9uU28xJA4EhuvGjPbhmPR_YFKJTEXsBw7x3weiTBemJ0Zen8TbfDr4XbSPKNY-BcRrmbREo18EzYqJ08jKgEBdJkoBqJFB0bPPYkDUi5hYRqfawQ6a-bkfzM--OFAvI0jE3isg-tv1bPnszMoNAbl_ytA4cFgqSJJtJ6ojKoKgNHL-I_jGVN59x8MMIrfSAfakk3wbCDy8WqF4KGxw4FATptbehbY0AWCJyRClF-9fq3gArRDwJv1sKg",
        "expirationTime": 1762184513925
    },
    "createdAt": "1762001145744",
    "lastLoginAt": "1762180912027",
    "apiKey": "AIzaSyC3Nnd2zPKAEX2FA9OF7wM9rFpwd2Z5oA4",
    "appName": "[DEFAULT]"
}
















const ApplicantUploadPage = () => {
  const [isParentDark, setIsParentDark] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navRef = useRef(null);
  const { logOut } = useContext(AuthContext);

  // Dummy candidate history
  const viewedCandidates = [
    { name: "John Doe", time: "10:30 AM" },
    { name: "Jane Smith", time: "11:15 AM" },
    { name: "Michael Brown", time: "1:45 PM" },
    { name: "Sarah Johnson", time: "2:10 PM" },
  ];

  // Detect background brightness
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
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
    const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (match) {
      const r = parseInt(match[1], 10),
        g = parseInt(match[2], 10),
        b = parseInt(match[3], 10);
      const toLin = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      const L = 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
      setIsParentDark(L < 0.5);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col">
      {/* === Navbar === */}
      <motion.nav
        ref={navRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`sticky top-0 z-50 backdrop-blur border-b ${
          isParentDark
            ? "bg-neutral-900/90 text-white border-neutral-800"
            : "bg-white/90 text-neutral-900 border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Left Section */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="mr-2 p-2 rounded-md hover:bg-gray-100 transition md:hidden"
              >
                <Menu size={22} />
              </button>

              <Bot
                size={22}
                className={isParentDark ? "text-white" : "text-neutral-900"}
              />
              <span className="text-sm sm:text-base font-semibold tracking-tight">
                HireLense
              </span>
              <ChevronDown size={16} className="text-neutral-500" />
            </div>

            {/* Right Section */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={logOut}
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
          </div>
        </div>
      </motion.nav>

      <div className="flex flex-1 relative">
        {/* === Sidebar === */}
        <motion.aside
          initial={{ x: -280 }}
          animate={{ x: isSidebarOpen ? 0 : -280 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className={`absolute md:relative top-0 left-0 z-40 md:z-10 h-[calc(100vh-3.5rem)] md:h-auto w-64 bg-[#fafafa] border-r border-gray-200 shadow-md md:shadow-none p-5 overflow-y-auto md:rounded-none rounded-r-2xl md:block ${
            isSidebarOpen ? "block" : "hidden md:block"
          }`}
        >
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2 mb-4">
              <User className="text-indigo-500" size={22} />
              Viewed Candidates
            </h2>

            <ul className="space-y-3">
              {viewedCandidates.map((candidate, index) => (
                <motion.li
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="relative flex items-center gap-4 px-2 py-1 rounded-xl border border-gray-200/30 bg-gradient-to-br from-white to-gray-50 shadow-sm hover:shadow-md hover:border-indigo-200/20 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-indigo-100 text-indigo-600 font-semibold shadow-sm">
                    {candidate.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1">
                    <p className="font-medium text-gray-800">
                      {candidate.name}
                    </p>
                    <p className="text-sm text-gray-500">{candidate.time}</p>
                  </div>

                  <div className="absolute right-4 top-4 h-2 w-2 rounded-full bg-green-400"></div>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.aside>

        {/* === Main Content === */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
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

              <UploadSection
                label="CV / Resume *"
                icon={<UploadCloud size={40} />}
                color="blue"
                text="PDF, DOCX (max. 5MB)"
              />

              <UploadSection
                label="LinkedIn Profile"
                icon={<Linkedin size={40} />}
                color="cyan"
                text="PDF of your profile"
              />

              <GithubInput />

              <motion.button
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-indigo-600 to-[#B862FE] text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-400"
              >
                Hirelens
              </motion.button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

// --- Components ---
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
        id="github-url"
        type="text"
        placeholder="https://github.com/username"
        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
      />
    </div>
  </motion.div>
);

export default ApplicantUploadPage;
