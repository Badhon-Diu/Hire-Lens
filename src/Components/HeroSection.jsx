// --- SVG Icons ---
// (No changes were needed for the SVG icons, so they are included here for completeness)
import { motion } from "motion/react";
import { useState } from "react";
import WishlistModal from "./Wishlist/WishlistModal";

const ArrowRightIcon = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
    />
  </svg>
);

const SheetsIcon = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M38 4H14C11.79 4 10 5.79 10 8V40C10 42.21 11.79 44 14 44H34C36.21 44 38 42.21 38 40V12L28 4H14"
      fill="#D32F2F"
    />
    <path d="M38 12H28V4L38 12Z" fill="#B71C1C" />
    <path
      d="M27.5 25C27.5 23.34 26.16 22 24.5 22H21V34H23V29H24.5C26.16 29 27.5 27.66 27.5 26V25Z"
      fill="white"
    />
    <path d="M17 22H19V34H17V22Z" fill="white" />
    <path d="M31 22H33V34H31V22Z" fill="white" />
  </svg>
);

const DocsIcon = () => (
  <motion.svg
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M38 4H14C11.79 4 10 5.79 10 8V40C10 42.21 11.79 44 14 44H34C36.21 44 38 42.21 38 40V12L28 4H14"
      fill="#4285F4"
    />
    <path d="M38 12H28V4L38 12Z" fill="#2A56C6" />
    <path d="M31 24H17V20H31V24Z" fill="white" />
    <path d="M31 30H17V26H31V30Z" fill="white" />
    <path d="M25 36H17V32H25V36Z" fill="white" />
  </motion.svg>
);

const LinkDinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    width="100"
    height="100"
    viewBox="0 0 48 48"
  >
    <path
      fill="#0288D1"
      d="M42,37c0,2.762-2.238,5-5,5H11c-2.761,0-5-2.238-5-5V11c0-2.762,2.239-5,5-5h26c2.762,0,5,2.238,5,5V37z"
    ></path>
    <path
      fill="#FFF"
      d="M12 19H17V36H12zM14.485 17h-.028C12.965 17 12 15.888 12 14.499 12 13.08 12.995 12 14.514 12c1.521 0 2.458 1.08 2.486 2.499C17 15.887 16.035 17 14.485 17zM36 36h-5v-9.099c0-2.198-1.225-3.698-3.192-3.698-1.501 0-2.313 1.012-2.707 1.99C24.957 25.543 25 26.511 25 27v9h-5V19h5v2.616C25.721 20.5 26.85 19 29.738 19c3.578 0 6.261 2.25 6.261 7.274L36 36 36 36z"
    ></path>
  </svg>
);
const CustomDocIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    width="100"
    height="100"
    viewBox="0 0 50 50"
  >
    <path d="M17.791,46.836C18.502,46.53,19,45.823,19,45v-5.4c0-0.197,0.016-0.402,0.041-0.61C19.027,38.994,19.014,38.997,19,39 c0,0-3,0-3.6,0c-1.5,0-2.8-0.6-3.4-1.8c-0.7-1.3-1-3.5-2.8-4.7C8.9,32.3,9.1,32,9.7,32c0.6,0.1,1.9,0.9,2.7,2c0.9,1.1,1.8,2,3.4,2 c2.487,0,3.82-0.125,4.622-0.555C21.356,34.056,22.649,33,24,33v-0.025c-5.668-0.182-9.289-2.066-10.975-4.975 c-3.665,0.042-6.856,0.405-8.677,0.707c-0.058-0.327-0.108-0.656-0.151-0.987c1.797-0.296,4.843-0.647,8.345-0.714 c-0.112-0.276-0.209-0.559-0.291-0.849c-3.511-0.178-6.541-0.039-8.187,0.097c-0.02-0.332-0.047-0.663-0.051-0.999 c1.649-0.135,4.597-0.27,8.018-0.111c-0.079-0.5-0.13-1.011-0.13-1.543c0-1.7,0.6-3.5,1.7-5c-0.5-1.7-1.2-5.3,0.2-6.6 c2.7,0,4.6,1.3,5.5,2.1C21,13.4,22.9,13,25,13s4,0.4,5.6,1.1c0.9-0.8,2.8-2.1,5.5-2.1c1.5,1.4,0.7,5,0.2,6.6c1.1,1.5,1.7,3.2,1.6,5 c0,0.484-0.045,0.951-0.11,1.409c3.499-0.172,6.527-0.034,8.204,0.102c-0.002,0.337-0.033,0.666-0.051,0.999 c-1.671-0.138-4.775-0.28-8.359-0.089c-0.089,0.336-0.197,0.663-0.325,0.98c3.546,0.046,6.665,0.389,8.548,0.689 c-0.043,0.332-0.093,0.661-0.151,0.987c-1.912-0.306-5.171-0.664-8.879-0.682C35.112,30.873,31.557,32.75,26,32.969V33 c2.6,0,5,3.9,5,6.6V45c0,0.823,0.498,1.53,1.209,1.836C41.37,43.804,48,35.164,48,25C48,12.318,37.683,2,25,2S2,12.318,2,25 C2,35.164,8.63,43.804,17.791,46.836z"></path>
  </svg>
);

// Reusable glass effect wrapper
const GlassIcon = ({ children, className, size = "md" }) => {
  const sizeClasses = {
    sm: "p-3",
    md: "p-4",
    lg: "p-10 md:p-16",
  };
  return (
    <motion.div
      initial={{ x: 0, y: 0 }}
      animate={{ x: [0, 10, 0], y: [0, -5, 0] }}
      transition={{
        duration: 2,
      }}
      className={`
        absolute
        ${sizeClasses[size]}
        bg-white/30 backdrop-blur-md
        rounded-2xl md:rounded-3xl
        shadow-lg border border-gray-400/20
        transform
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

// --- Main Component ---
export default function HeroSection() {
  console.log(motion);

  const [wishlistOpen, setWishlistOpen] = useState(false);

  return (
    // FIX 1: Changed fixed width `w-[470px]` to `w-full` to allow the container to be fluid.
    // Added `overflow-hidden` to the parent to contain the decorative background circles.

    <>
      <div className="relative w-full min-h-screen bg-white font-sans overflow-hidden">
        {/* Background circles */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-15%] w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-blue-300 rounded-full opacity-20 blur-3xl" />
          <div className="absolute top-[5%] right-[-10%] w-[200px] h-[200px] sm:w-[400px] sm:h-[400px] bg-yellow-200 rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-[15%] left-[5%] w-[150px] h-[150px] sm:w-[300px] sm:h-[300px] bg-red-200 rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-[-5%] right-[-5%] w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-purple-200 rounded-full opacity-20 blur-3xl" />
        </div>

        {/* Floating icons (hidden on small screens) */}
        <GlassIcon className="hidden lg:block absolute top-[20%] left-[5%] rotate-[-15deg]">
          <SheetsIcon />
        </GlassIcon>
        <GlassIcon className="hidden lg:block absolute top-[20%] right-[5%] rotate-15">
          <DocsIcon />
        </GlassIcon>
        <GlassIcon
          size="lg"
          className="hidden lg:block absolute bottom-[15%] -left-8 rotate-20"
        >
          <CustomDocIcon />
        </GlassIcon>

        <GlassIcon
          size="lg"
          className="hidden lg:block absolute bottom-[25%] right-8 rotate-[-20deg]"
        >
          <LinkDinIcon />
        </GlassIcon>

        {/* Main content */}
        {/* FIX 2: Adjusted vertical padding for better spacing on mobile. `pt-32` was too much for small screens. */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 sm:px-6 lg:px-8 pt-28 pb-20 sm:pt-32 sm:pb-24">
          <a
            href="#"
            className="px-4 mt-4 mb-6 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-full shadow-sm hover:bg-blue-100 transition-colors"
          >
            Intelligent Hiring Process Automation →
          </a>

          <div className="mt-6">
            {/* FIX 3: Adjusted heading sizes slightly for a better typographic scale on mobile. */}
            <h1 className="text-4xl satoshi sm:text-5xl md:text-6xl lg:text-6xl font-bold text-gray-900 tracking-tight max-w-4xl mx-auto">
              Trust Your Next Hire: AI-Powered Candidate Verification
            </h1>
            <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              HireLen's intelligent platform analyzes CVs, GitHub, and LinkedIn,
              plus runs automated reference calls—no more manual checks.
            </p>
          </div>

          {/* Social proof - This was already well-structured with flex-col and sm:flex-row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <div className="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1491528323818-fdd1faba62cc?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt=""
                className="inline-block size-10 rounded-full ring-2 ring-teal-400"
              />
              <img
                src="https://images.unsplash.com/photo-1550525811-e5869dd03032?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt=""
                className="inline-block size-10 rounded-full ring-2 ring-pink-400"
              />
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt=""
                className="inline-block size-10 rounded-full ring-2 ring-orange-500"
              />
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt=""
                className="inline-block size-10 rounded-full ring-2 ring-red-400"
              />
            </div>
            <span className="text-sm font-medium text-gray-600">
              Trusted already by 1.2k+
            </span>
          </div>

          {/* Buttons - This was also well-structured and is now centered properly within the fluid container. */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 w-full sm:w-auto">
            {/* stop */}
            {/* <button
              onClick={() => setWishlistOpen(true)}
              href="#"
              className="flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto bg-blue-600 text-white rounded-lg font-semibold shadow-md hover:bg-blue-700 transition-all transform hover:scale-105"
            >
              Request Demo
              <ArrowRightIcon className="w-5 h-5" />
            </button> */}
            {/* stop */}

            <button
              onClick={() => setWishlistOpen(true)}
              class="group relative satoshi font-semibold inline-flex h-12 items-center hover:scale-105 transition-all hover:bg-blue-700 transform  justify-center rounded-md  bg-blue-600 px-6  text-white"
            >
              <span>Request Demo</span>
              <div class="relative ml-1 h-5 w-5 overflow-hidden">
                <div class="absolute transition-all duration-800 group-hover:-translate-y-5 group-hover:translate-x-4">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
                  >
                    <path
                      d="M3.64645 11.3536C3.45118 11.1583 3.45118 10.8417 3.64645 10.6465L10.2929 4L6 4C5.72386 4 5.5 3.77614 5.5 3.5C5.5 3.22386 5.72386 3 6 3L11.5 3C11.6326 3 11.7598 3.05268 11.8536 3.14645C11.9473 3.24022 12 3.36739 12 3.5L12 9.00001C12 9.27615 11.7761 9.50001 11.5 9.50001C11.2239 9.50001 11 9.27615 11 9.00001V4.70711L4.35355 11.3536C4.15829 11.5488 3.84171 11.5488 3.64645 11.3536Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5 -translate-x-4"
                  >
                    <path
                      d="M3.64645 11.3536C3.45118 11.1583 3.45118 10.8417 3.64645 10.6465L10.2929 4L6 4C5.72386 4 5.5 3.77614 5.5 3.5C5.5 3.22386 5.72386 3 6 3L11.5 3C11.6326 3 11.7598 3.05268 11.8536 3.14645C11.9473 3.24022 12 3.36739 12 3.5L12 9.00001C12 9.27615 11.7761 9.50001 11.5 9.50001C11.2239 9.50001 11 9.27615 11 9.00001V4.70711L4.35355 11.3536C4.15829 11.5488 3.84171 11.5488 3.64645 11.3536Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </div>
              </div>
            </button>

            {/* <a
              href="#"
              className="flex items-center justify-center px-6 py-3 w-full sm:w-auto bg-white text-gray-900 rounded-lg font-semibold shadow-md border border-gray-300 hover:bg-gray-50 transition-all transform hover:scale-105"
            >
              Learn more
            </a> */}

            <button class="group relative satoshi font-semibold inline-flex h-12 border border-gray-400/30 items-center hover:scale-105 transition-all  bg-white text-black  transform  justify-center rounded-md   px-6  ">
              <span>Learn more</span>

              <div class="mr-0 w-0 -translate-x-full opacity-0 transition-all duration-200 group-hover:mr-1 group-hover:w-5 group-hover:translate-x-0 group-hover:opacity-100">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                >
                  <path
                    d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                    fill="currentColor"
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </div>
            </button>
          </div>

          {/* Second heading */}
          {/* FIX 4: Normalized the margin-top for a more consistent spacing flow across breakpoints. */}
          <div className="mt-20 sm:mt-24 md:mt-20">
            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold text-gray-900 tracking-tight max-w-3xl mx-auto">
              Why Traditional Hiring Processes Are Holding You Back
            </h2>
          </div>
        </div>
      </div>

      <WishlistModal
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
      />
    </>
  );
}
