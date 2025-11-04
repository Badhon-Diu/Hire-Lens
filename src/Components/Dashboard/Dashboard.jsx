// src/components/Dashboard.jsx
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart2,
  Calendar,
  CheckCircle,
  Clock,
  FileText,
  Home,
  LogOut,
  Phone,
  Plus,
  Settings,
  Shield,
  TrendingUp,
  Users,
} from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../provider/AuthProvider";
import hirelogo from "../../assets/hirelogo.svg";
const Dashboard = () => {
  const { newuser, logOut } = useContext(AuthContext);
  console.log(newuser);

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState({
    name: newuser?.displayName || "Alex Morgan",
    email: newuser?.email || "alex.morgan@techcorp.com",
    plan: "Professional", // Free, Professional, Enterprise
    avatar:
      "https://ui-avatars.com/api/?name=Alex+Morgan&background=0D8ABC&color=fff",
    workspace: "TechCorp HR",
    lastLogin: "Today, 10:34 AM",
  });

  const [stats, setStats] = useState({
    totalVerifications: 12,
    pending: 3,
    completed: 9,
    flagged: 1,
    referenceCalls: 5,
    avgTime: "18 min",
  });

  const [recentVerifications, setRecentVerifications] = useState([
    {
      id: 1,
      candidate: "Jamie Chen",
      role: "Senior Frontend Dev",
      status: "completed",
      date: "Oct 28, 2025",
      score: 92,
      source: "LinkedIn + GitHub",
    },
    {
      id: 2,
      candidate: "Raj Patel",
      role: "DevOps Engineer",
      status: "pending",
      date: "Oct 27, 2025",
      score: 0,
      source: "CV + Reference Call",
    },
    {
      id: 3,
      candidate: "Samira Khan",
      role: "Product Manager",
      status: "flagged",
      date: "Oct 26, 2025",
      score: 68,
      source: "CV + LinkedIn",
    },
  ]);

  const planFeatures = {
    Free: [
      "5 candidate verifications/month",
      "Basic CV + LinkedIn analysis",
      "1 user on your account",
      "1 workspace",
      "Email support (48h response)",
    ],
    Professional: [
      "50 candidate verifications/month",
      "Full CV + LinkedIn + GitHub analysis",
      "AI-powered reference calls (5/month)",
      "5 users on your account",
      "5 workspaces",
      "Priority email & chat support (24h)",
      "Exportable reports",
    ],
    Enterprise: [
      "Unlimited candidate verifications",
      "Full multi-source analysis + AI discrepancy detection",
      "Unlimited AI reference calls",
      "Unlimited users & workspaces",
      "Dedicated success manager",
      "SLA-backed phone & priority support (4h)",
      "Custom integrations (API, SSO, SCIM)",
      "Advanced analytics dashboard",
    ],
  };

  const getPlanColor = (plan) => {
    switch (plan) {
      case "Free":
        return "bg-blue-50 text-blue-800 border-blue-200";
      case "Professional":
        return "bg-purple-50 text-purple-800 border-purple-200";
      case "Enterprise":
        return "bg-green-50 text-green-800 border-green-200";
      default:
        return "bg-gray-50 text-gray-800 border-gray-200";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" /> Completed
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" /> Pending
          </span>
        );
      case "flagged":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <AlertTriangle className="w-3 h-3 mr-1" /> Flagged
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <Activity className="w-3 h-3 mr-1" /> Processing
          </span>
        );
    }
  };

  const sidebarItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "verifications", label: "Verifications", icon: FileText },
    { id: "references", label: "Reference Calls", icon: Phone },
    { id: "analytics", label: "Analytics", icon: BarChart2 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  useEffect(() => {
    if (newuser) {
      setUser({
        name: newuser.displayName || "Alex Morgan",
        email: newuser.email || "alex.morgan@techcorp.com",
        plan: "Professional",
        avatar:
          newuser.photoURL ||
          "https://ui-avatars.com/api/?name=Alex+Morgan&background=0D8ABC&color=fff",
        workspace: "TechCorp HR",
        lastLogin: "Today, 10:34 AM",
      });
    }
  }, [newuser]);

  if (!newuser) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        Loading user info...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar - Responsive */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", damping: 20 }}
        className={`fixed left-0 top-0 h-full bg-white shadow-lg z-50 transition-all duration-300 ${
          isSidebarOpen ? "w-64" : "w-16"
        } md:w-64 lg:w-64`}
      >
        <div className="p-4 flex items-center justify-between border-b">
          {isSidebarOpen && (
            <div className="flex items-center space-x-2">
             <span className="  px-2 py-1 rounded-full">
                           <img src={hirelogo} className="w-9 h-9" alt="" srcset="" />
                         </span>
              <h1 className="text-xl font-bold text-gray-800">HireLens</h1>
            </div>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ArrowRight
              className={`w-5 h-5 transition-transform ${
                isSidebarOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        <nav className="mt-6 px-4">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center w-full px-4 py-3 mb-2 rounded-lg transition-colors ${
                activeTab === item.id
                  ? "bg-indigo-100 text-indigo-700"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <item.icon
                className={`w-5 h-5 mr-3 ${
                  isSidebarOpen ? "block" : "mx-auto"
                }`}
              />
              {isSidebarOpen && <span className="truncate">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t">
          {isSidebarOpen && (
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={
                  newuser.photoURL
                    ? newuser.photoURL
                    : "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1143"
                }
                alt="Avatar"
                className="w-10 h-10 border-none rounded-full object-cover"
              />
              <div>
                <div className="font-medium text-sm truncate">{user.name}</div>
                <div className="text-xs text-gray-500 truncate">
                  {user.email}
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => {
              logOut();
            }}
            className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
          >
            <LogOut
              className={`w-5 h-5 mr-3 ${isSidebarOpen ? "block" : "mx-auto"}`}
            />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content - Responsive */}
      <main
        className={`flex-1 overflow-y-auto transition-all duration-300 ${
          isSidebarOpen ? "ml-64" : "ml-16"
        } md:ml-64 lg:ml-64`}
      >
        {/* Header - Responsive */}
        <header className="bg-white shadow-sm border-b p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {activeTab === "overview" && "Dashboard Overview"}
              {activeTab === "verifications" && "Candidate Verifications"}
              {activeTab === "references" && "Reference Calls"}
              {activeTab === "analytics" && "Analytics & Reports"}
              {activeTab === "settings" && "Account Settings"}
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <div
              className={`px-3 py-1 rounded-full text-sm font-medium ${getPlanColor(
                user.plan
              )} w-fit`}
            >
              {user.plan} Plan
            </div>
            <button
              onClick={() => {
                navigate("/demo");
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 w-full sm:w-auto"
            >
              <Plus className="w-4 h-4" />
              <span>New Verification</span>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-6">
          {/* Stats Cards - Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Total Verifications
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-gray-800">
                    {stats.totalVerifications}
                  </p>
                </div>
                <TrendingUp className="w-8 sm:w-10 h-8 sm:h-10 text-indigo-500" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-500">Pending</p>
                  <p className="text-xl sm:text-2xl font-bold text-yellow-600">
                    {stats.pending}
                  </p>
                </div>
                <Clock className="w-8 sm:w-10 h-8 sm:h-10 text-yellow-500" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-500">Completed</p>
                  <p className="text-xl sm:text-2xl font-bold text-green-600">
                    {stats.completed}
                  </p>
                </div>
                <CheckCircle className="w-8 sm:w-10 h-8 sm:h-10 text-green-500" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-500">Flagged</p>
                  <p className="text-xl sm:text-2xl font-bold text-red-600">
                    {stats.flagged}
                  </p>
                </div>
                <AlertTriangle className="w-8 sm:w-10 h-8 sm:h-10 text-red-500" />
              </div>
            </motion.div>
          </div>

          {/* User Profile Card - Responsive */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-xl shadow-md border border-gray-100 p-4 sm:p-6 mb-8"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <img
                src={user.avatar}
                alt="User Avatar"
                className="w-16 h-16 rounded-full"
              />
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-2">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {user.name}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getPlanColor(
                      user.plan
                    )}`}
                  >
                    {user.plan} Plan
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{user.email}</p>
                <p className="text-sm text-gray-500 mb-4">
                  Workspace: {user.workspace}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Last Login: {user.lastLogin}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>Team Size: 5</span>
                  </div>
                </div>
              </div>
              <button className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-100 w-full sm:w-auto">
                Edit Profile
              </button>
            </div>
          </motion.div>

          {/* Recent Verifications - Responsive */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-xl shadow-md border border-gray-100 p-4 sm:p-6"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
              <h3 className="text-lg font-semibold text-gray-800">
                Recent Verifications
              </h3>
              <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                View All →
              </button>
            </div>

            <div className="space-y-4">
              {recentVerifications.map((verification) => (
                <motion.div
                  key={verification.id}
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center p-3 sm:p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1 mb-3 sm:mb-0">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                        {verification.candidate.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">
                          {verification.candidate}
                        </div>
                        <div className="text-sm text-gray-500">
                          {verification.role}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
                    <div className="text-sm text-gray-500">
                      {verification.date}
                    </div>
                    {verification.score > 0 && (
                      <div className="flex items-center space-x-1">
                        <span className="text-sm font-medium text-gray-700">
                          Score:
                        </span>
                        <span
                          className={`text-sm font-bold ${
                            verification.score >= 80
                              ? "text-green-600"
                              : verification.score >= 60
                              ? "text-yellow-600"
                              : "text-red-600"
                          }`}
                        >
                          {verification.score}%
                        </span>
                      </div>
                    )}
                    <div className="text-sm text-gray-500">
                      {verification.source}
                    </div>
                    {getStatusBadge(verification.status)}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Plan Features Section - Responsive */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-xl shadow-md border border-gray-100 p-4 sm:p-6 mt-8"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Your Plan Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {planFeatures[user.plan].map((feature, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
