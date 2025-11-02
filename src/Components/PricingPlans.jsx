/* eslint-disable no-unused-vars */
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";
import arr from "./../assets/arr.svg";
// An array to hold the pricing data for easy management.
const pricingPlans = [
  {
    name: "Free",
    description: "Everything to start",
    price: {
      monthly: 0,
      annually: 0,
    },
    features: [
      "5 candidate verifications/month",
      "Basic CV + LinkedIn analysis",
      "1 user on your account",
      "1 workspace",
      "Email support (48h response)",
    ],
    isHighlighted: false,
    buttonText: "SIGN UP FREE",
  },
  {
    name: "Professional",
    description: "Perfect for growing teams",
    price: {
      monthly: 49,
      annually: 39 * 12, // $468/year → saves $120 vs. monthly
    },
    features: [
      "50 candidate verifications/month",
      "Full CV + LinkedIn + GitHub analysis",
      "AI-powered reference calls (5/month)",
      "5 users on your account",
      "5 workspaces",
      "Priority email & chat support (24h)",
      "Exportable reports",
    ],
    isHighlighted: true,
    buttonText: "GET PROFESSIONAL",
  },
  {
    name: "Enterprise",
    description: "Built for scaling HR & recruiting teams",
    price: {
      monthly: 499,
      annually: 399 * 12, // $4,788/year → saves $1,200 vs. monthly
    },
    features: [
      "Unlimited candidate verifications",
      "Full multi-source analysis + AI discrepancy detection",
      "Unlimited AI reference calls",
      "Unlimited users & workspaces",
      "Dedicated success manager",
      "SLA-backed phone & priority support (4h)",
      "Custom integrations (API, SSO, SCIM)",
      "Advanced analytics dashboard",
      "Onboarding & training sessions",
    ],
    isHighlighted: false,
    buttonText: "TALK TO SALES",
  },
];

// Main Pricing Plans Component
const PricingPlans = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <div className="bg-white py-12  md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
            Pricing plans
          </h2>
          <p className="mt-4 text-lg text-black max-w-2xl mx-auto">
            Trusted by <span className="text-indigo-400 font-bold">500+</span>{" "}
            teams to catch resume fraud, validate skills, and hire with
            confidence — starting at $0
          </p>
        </div>

        {/* Monthly/Annual Toggle Switch */}
        <div className="mt-10 flex justify-center">
          <div className="relative bg-gray-200 p-1  rounded-full w-64 flex items-center">
            {/* Sliding background for the toggle */}
            <motion.div
              className="absolute inset-0 bg-black rounded-full"
              layout
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              initial={false}
              animate={{ x: isAnnual ? "100%" : "0%" }}
              style={{ width: "50%" }}
            />
            {/* Monthly Button */}
            <button
              onClick={() => setIsAnnual(false)}
              className="relative w-1/2 py-2 text-sm font-semibold rounded-full z-10 transition-colors duration-300"
            >
              <span className={!isAnnual ? "text-white" : "text-gray-900"}>
                Monthly
              </span>
            </button>
            {/* Annual Button */}
            <button
              onClick={() => setIsAnnual(true)}
              className="relative w-1/2 py-2 text-sm font-semibold rounded-full z-10 transition-colors duration-300"
            >
              <span className={isAnnual ? "text-white" : "text-gray-900"}>
                Annual
              </span>
              {/* "Save $59" Badge */}
              <div className="hidden md:block absolute -right-19 -top-3 select-none">
                <img src={arr} alt="Save more arrow" className="w-20 h-auto" />
              </div>
              <div className="hidden md:block absolute -right-[90px] top-11 select-none">
                <span className="inline-block bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-md shadow-sm">
                  Save 1200$
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:gap-8">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative border rounded-2xl p-8 flex flex-col ${
                plan.isHighlighted
                  ? "border-indigo-500 bg-white"
                  : "border-gray-200 bg-white"
              }`}
              style={{
                boxShadow: plan.isHighlighted
                  ? "0 10px 30px -5px rgba(79, 70, 229, 0.2)"
                  : "0 4px 15px rgba(0,0,0,0.05)",
              }}
            >
              {plan.isHighlighted && (
                <motion.span
                  className="absolute -top-3 right-3 flex items-center rounded-full bg-linear-to-r from-indigo-600/80 to-blue-600/80 px-3 py-1 text-[11px] font-semibold text-white shadow-lg"
                  initial={{ scale: 0, y: -20, opacity: 0 }}
                  animate={{
                    scale: [1, 1.05, 1], // Creates the gentle pulse
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    // Entrance animation
                    y: {
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: 0.5,
                    },
                    opacity: { duration: 0.3, delay: 0.5 },

                    // Looping pulse animation
                    scale: {
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                >
                  <span role="img" aria-label="Party Popper" className="mr-1.5">
                    🎉
                  </span>
                  Most Popular
                </motion.span>
              )}
              {/* Plan Name and Description */}
              <h3 className="text-lg font-semibold text-gray-900">
                {plan.name}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{plan.description}</p>

              {/* Price Display */}
              <div className="mt-6 flex items-baseline text-gray-900">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={isAnnual ? "annual" : "monthly"}
                    className="text-5xl font-extrabold tracking-tight"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    ${isAnnual ? plan.price.annually : plan.price.monthly}
                  </motion.span>
                </AnimatePresence>
                <span className="ml-1 text-xl font-semibold text-gray-500">
                  /month
                </span>
              </div>

              {/* Features List */}
              <ul className="mt-8 space-y-4 grow">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <div className="shrink-0">
                      <Check
                        className="h-6 w-6 text-green-500"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="ml-3 text-base text-gray-700">{feature}</p>
                  </li>
                ))}
              </ul>

              {/* Sign Up Button */}
              <button
                className={`mt-8 block w-full py-3 px-6 border border-transparent rounded-md text-center font-medium transition-transform transform hover:scale-105 ${
                  plan.isHighlighted
                    ? "bg-indigo-500 text-white hover:bg-indigo-600"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPlans;
