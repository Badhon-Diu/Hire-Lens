import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

// The data for the FAQ items
const faqs = [
 {
  question: "What is HireLens?",
  answer:
    "HireLens is an AI-powered hiring verification platform that helps teams validate candidate authenticity by analyzing CVs, LinkedIn profiles, GitHub activity, and conducting AI-driven reference calls — all in one place.",
},
{
  question: "How does HireLens verify candidates?",
  answer:
    "HireLens cross-references data from multiple sources: it extracts claims from resumes, validates them against LinkedIn and GitHub activity, flags inconsistencies, and even conducts natural-sounding AI phone calls with references to confirm employment history and skills.",
},
{
  question: "Is my candidate data secure?",
  answer:
    "Yes. HireLens encrypts all data in transit and at rest, complies with GDPR and CCPA standards, and never shares your candidate information with third parties. Enterprise plans include SOC 2 compliance and audit logs.",
},
{
  question: "Can I use HireLens for non-technical roles?",
  answer:
    "Absolutely. While GitHub analysis is available for technical roles, HireLens adapts to any position — using LinkedIn, resume parsing, work history validation, and reference calls to assess authenticity across marketing, sales, operations, and more.",
},
{
  question: "Do reference calls feel robotic?",
  answer:
    "Not at all. Powered by ElevenLabs’ conversational AI, our reference calls sound natural, ask contextual follow-ups, and adapt to responses in real time — many references think they’re speaking to a human recruiter.",
},
{
  question: "What happens if a candidate doesn’t have a GitHub or LinkedIn?",
  answer:
    "No problem. HireLens focuses on the sources available. If only a resume and references are provided, we’ll verify through document analysis and AI reference interviews — and clearly indicate confidence levels in the report.",
},
{
  question: "Can I export verification reports?",
  answer:
    "Yes. Every candidate review generates a downloadable PDF report with credibility scores, red flags, source comparisons, and interview transcripts — perfect for sharing with hiring committees or compliance teams.",
},
{
  question: "Do you offer custom integrations?",
  answer:
    "Enterprise customers get access to REST APIs, SSO (Okta, Google Workspace), and native integrations with Greenhouse, Lever, and Ashby. Let us know your stack — we’ll help you connect seamlessly.",
}
];

// This is the component for a single FAQ item (question and answer)
const FaqItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onClick}
        className="flex justify-between items-center w-full py-5 text-left"
      >
        <span className="text-lg font-semibold text-gray-800">{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="h-6 w-6 text-gray-500" />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: "0px" }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-gray-600">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// This is the main FAQ component
const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative w-full py-16 md:py-24 bg-white overflow-hidden">
      {/* Decorative background shapes */}
      <div aria-hidden="true" className="absolute inset-0 w-full h-full">
        <div className="absolute top-[-10%] right-[5%] w-72 h-72 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob"></div>
        <div className="absolute top-[20%] left-[-5%] w-72 h-72 bg-purple-300/30 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[5%] right-[20%] w-72 h-72 bg-pink-300/10 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
            Find answers to common questions about our services and features.
          </p>
        </div>

        {/* Glassmorphic Container for the FAQs */}
        <div className="rounded-2xl border border-white/20 bg-white/40 p-6 md:p-8 shadow-2xl backdrop-blur-lg">
          <div className="divide-y divide-white/10">
            {faqs.map((faq, index) => (
              <FaqItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
