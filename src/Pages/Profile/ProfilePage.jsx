// src/components/ProfilePage.jsx
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  Building,
  Calendar,
  CreditCard,
  Globe,
  Home,
  Mail,
  Shield,
  Smartphone,
  User,
  Users,
} from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom"; // Optional: use <a> if not using React Router
import { AuthContext } from "../../provider/AuthProvider";

const ProfilePage = () => {
  const { newuser } = useContext(AuthContext);
  const user = {
    name: newuser?.displayName ? newuser.displayName : "Siol Kali",
    email: newuser?.email ? newuser.email : "sample@gmail.com",
    role: "HR Manager",
    company: "TechCorp Inc.",
    workspace: "TechCorp HR",
    plan: "Professional Plan",
    lastLogin: "Today, 10:34 AM",
    teamSize: 5,
    location: "San Francisco, CA",
    phone: "+1 (555) 123-4567",
    timezone: "PST (UTC-8)",
    memberSince: "January 2024",
    avatar:
      "https://ui-avatars.com/api/?name=Siol+Kali&background=0D8ABC&color=fff",
  };

  const planFeatures = [
    "50 candidate verifications/month",
    "Full CV + LinkedIn + GitHub analysis",
    "AI-powered reference calls (5/month)",
    "5 team members",
    "Priority support",
    "Exportable reports",
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6">
      {/* Homepage Button - Top Left */}
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium text-sm transition-colors"
        >
          <Home className="w-4 h-4 mr-1.5" />
          Homepage
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-linear-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center">
              <User className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-indigo-100">
                {user.role} • {user.company}
              </p>
              <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-sm">
                <Shield className="w-4 h-4 mr-1" />
                {user.plan}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {/* Contact & Basics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <Mail className="w-5 h-5 mr-2 text-indigo-600" />
                Contact
              </h2>
              <div className="space-y-3 text-sm">
                <p className="flex items-start">
                  <Mail className="w-4 h-4 mt-0.5 mr-2 text-gray-500 shrink-0" />
                  <span className="text-gray-700">{user.email}</span>
                </p>
                <p className="flex items-start">
                  <Smartphone className="w-4 h-4 mt-0.5 mr-2 text-gray-500 shrink-0" />
                  <span className="text-gray-700">{user.phone}</span>
                </p>
                <p className="flex items-start">
                  <Globe className="w-4 h-4 mt-0.5 mr-2 text-gray-500 shrink-0" />
                  <span className="text-gray-700">
                    {user.location} • {user.timezone}
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <Building className="w-5 h-5 mr-2 text-indigo-600" />
                Organization
              </h2>
              <div className="space-y-3 text-sm">
                <p className="flex items-start">
                  <Building className="w-4 h-4 mt-0.5 mr-2 text-gray-500 shrink-0" />
                  <span className="text-gray-700">Company: {user.company}</span>
                </p>
                <p className="flex items-start">
                  <Users className="w-4 h-4 mt-0.5 mr-2 text-gray-500 shrink-0" />
                  <span className="text-gray-700">
                    Workspace: {user.workspace}
                  </span>
                </p>
                <p className="flex items-start">
                  <Users className="w-4 h-4 mt-0.5 mr-2 text-gray-500 shrink-0" />
                  <span className="text-gray-700">
                    Team Size: {user.teamSize} members
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Plan & Membership */}
          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <CreditCard className="w-5 h-5 mr-2 text-indigo-600" />
              Plan & Membership
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <p className="font-medium text-purple-800">{user.plan}</p>
                  <p className="text-sm text-purple-600 mt-1">
                    Active • Auto-renews on Dec 3, 2025
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Member since: {user.memberSince}
                </p>
                <p className="text-sm text-gray-600">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Last login: {user.lastLogin}
                </p>
              </div>
            </div>
          </div>

          {/* Plan Features */}
          <div className="mt-6">
            <h3 className="font-medium text-gray-700 mb-3">
              Included Features
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {planFeatures.map((feature, i) => (
                <li key={i} className="flex items-start text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 mr-2 shrink-0"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Button */}
          <div className="mt-8 flex justify-end">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors">
              Edit Profile
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
