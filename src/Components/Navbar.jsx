import { Menu, X } from "lucide-react"; // npm install lucide-react
import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import hirelogo from "../assets/hirelogo.svg";
import { AuthContext } from "../provider/AuthProvider";
import LoginForm from "./LoginForm";
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginvisible, setLoginvisible] = useState(false);

  const { user, logOut } = useContext(AuthContext);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close profile dropdown on outside click or Escape
  useEffect(() => {
    const onDocClick = (e) => {
      if (!profileRef.current) return;
      if (!profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setProfileOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const initials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] || "";
    const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return (first + last).toUpperCase() || "U";
  };

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300
        ${
          isScrolled
            ? "md:w-[45%] sm:w-[70%] w-[92%] py-2 bg-white/16 backdrop-blur-sm  shadow-lg"
            : "md:w-[90%] sm:w-[95%] w-[92%] py-4 shadow-md"
        }
        rounded-full`}
      >
        <div className="flex justify-between items-center px-6">
          {/* Logo */}
          <div className="flex items-center gap-2 font-semibold text-lg text-black">
            <span className="  px-2 py-1 rounded-full">
              <img src={hirelogo} className="w-9 h-9" alt="" srcset="" />
            </span>
            HireLens
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex   items-center gap-8 text-gray-800 font-medium">
            <a
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                document
                  .querySelector("#how")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              href="#how"
              className={` ${isScrolled && "hidden"} hover:text-black `}
            >
              How it works
            </a>
            <Link
              to="/demo"
              className={` ${isScrolled && "hidden"} hover:text-black `}
            >
              Demo
            </Link>
            <a
              onClick={(e) => {
                e.preventDefault();

                document
                  .querySelector("#testimonials")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              href="#testimonials"
              className={` ${isScrolled && "hidden"} hover:text-black `}
            >
              Testimonials
            </a>
            {!user && (
              <button
                type="button"
                onClick={() => setLoginvisible(true)}
                className="hover:text-black"
              >
                Sign In
              </button>
            )}
            {!user && (
              <Link
                to="/signup"
                className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition"
              >
                Try HireLens →
              </Link>
            )}

            {user && (
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((v) => !v)}
                  className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-black/10 bg-white text-black shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black/20"
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                >
                  {user.photoURL ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.photoURL}
                      alt="avatar"
                      className="h-10 w-10 border-none rounded-full object-cover"
                    />
                  ) : (
                    <img
                      src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1143"
                      alt="avatar"
                      className="h-10  w-10 border-none rounded-full object-cover"
                    />
                  )}
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-3 w-56 rounded-xl border border-gray-200 bg-white/95 backdrop-blur shadow-lg p-2 text-sm text-gray-800"
                  >
                    <div className="px-3 py-2 border-b border-gray-200">
                      <p className="font-medium truncate">
                        {user.displayName || "User"}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user.email}
                      </p>
                    </div>
                    <Link
                      to="/profile"
                      className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Profile
                    </Link>
                    <Link
                      to="/settings"
                      className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Settings
                    </Link>
                    <Link
                      to="/demo"
                      className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Demo
                    </Link>
                    {user && (
                      <Link
                        to="/dashboard"
                        className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                        onClick={() => setProfileOpen(false)}
                      >
                        Dashboard
                      </Link>
                    )}
                  </div>
                )}
              </div>
            )}

            {user && (
              <button
                onClick={logOut}
                to="/signup"
                className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition"
              >
                Sign Out →
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-black"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div
          className={`absolute top-full left-0 w-full overflow-hidden rounded-3xl transition-all duration-300 ease-in-out bg-white/90 backdrop-blur-lg shadow-md border border-gray-200
          ${menuOpen ? "max-h-80 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"}`}
        >
          <div className="flex flex-col  items-center py-6 gap-5 text-gray-800 font-medium">
            <a
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                document
                  .querySelector("#how")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              href="#how"
              className="hover:text-black"
            >
              How it works
            </a>
            <Link
              to="/demo"
              className="hover:text-black"
              onClick={() => setMenuOpen(false)}
            >
              Demo
            </Link>
            {user && (
              <Link
                to="/dashboard"
                className="hover:text-black"
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </Link>
            )}
            {user && (
              <Link
                to="/profile"
                className="hover:text-black"
                onClick={() => setMenuOpen(false)}
              >
                Profile
              </Link>
            )}
            <a
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                document
                  .querySelector("#testimonials")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              href="#testimonials"
              className="hover:text-black"
            >
              Testimonials
            </a>
            {!user && (
              <button
                type="button"
                onClick={() => setLoginvisible(true)}
                className="hover:text-black"
              >
                Sign In
              </button>
            )}

            {!user && (
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition"
              >
                Try HireLens →
              </Link>
            )}

            {user && (
              <Link
                onClick={() => {
                  setMenuOpen(false);
                  logOut();
                }}
                className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition"
              >
                Sign Out →
              </Link>
            )}
          </div>
        </div>
      </nav>

      <LoginForm open={loginvisible} onClose={() => setLoginvisible(false)} />
    </>
  );
}
