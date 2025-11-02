/* eslint-disable no-unused-vars */
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

// --- Testimonial Data ---
// You can replace this with your own data or fetch it from an API.
const testimonials = [
  {
    quote:
      "HireLens caught a candidate who faked 3 years of experience at a FAANG company. This tool just saved us from a disastrous hire.",
    name: "Marcus T.",
    title: "Engineering Manager @ Stripe",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80",
  },
  {
    quote:
      "I used to spend hours verifying resumes. Now HireLens does it in minutes—with better accuracy than I ever could.",
    name: "Priya K.",
    title: "Head of Talent @ Notion",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80",
  },
  {
    quote:
      "The AI reference calls sounded so human, the candidate didn’t even realize it wasn’t me on the phone. HireLens is next-level.",
    name: "Jamal R.",
    title: "CTO @ Ramp",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80",
  },
  {
    quote:
      "Our hiring bias dropped by 40% since we started using HireLens. It focuses on proof—not promises.",
    name: "Elena M.",
    title: "People Ops Lead @ Figma",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80",
  },
];

const InteractiveTestimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // --- Handlers for Next/Previous ---
  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  // --- Drag End Handler ---
  // This function is triggered when a user stops dragging the card.
  const handleDragEnd = (event, info) => {
    const swipeThreshold = 100; // Min distance for a swipe to register
    const swipeVelocityThreshold = 500; // Min velocity for a swipe to register

    if (
      info.offset.x < -swipeThreshold ||
      info.velocity.x < -swipeVelocityThreshold
    ) {
      handleNext();
    } else if (
      info.offset.x > swipeThreshold ||
      info.velocity.x > swipeVelocityThreshold
    ) {
      handlePrev();
    }
  };

  // --- Card position definitions ---
  const cardPositions = {
    // Front card (active)
    0: {
      y: 0,
      x: 0,
      scale: 1,
      rotate: 0,
      zIndex: 3,
      opacity: 1,
      filter: "blur(0px)",
    },
    // Middle card
    1: {
      y: 20,
      x: 40,
      scale: 0.9,
      rotate: 5,
      zIndex: 2,
      opacity: 0.6,
      filter: "blur(1px)",
    },
    // Back card
    2: {
      y: 40,
      x: 80,
      scale: 0.8,
      rotate: 10,
      zIndex: 1,
      opacity: 0.3,
      filter: "blur(2px)",
    },
  };

  return (
    <section className="relative flex items-center justify-center w-full min-h-[600px] overflow-hidden py-20">
      <div className="relative w-full max-w-lg h-96">
        <AnimatePresence>
          {testimonials.map((testimonial, i) => {
            const positionIndex =
              (i - activeIndex + testimonials.length) % testimonials.length;
            const animateState = cardPositions[positionIndex] || {
              y: 60,
              x: 120,
              scale: 0.7,
              rotate: 15,
              zIndex: 0,
              opacity: 0,
              filter: "blur(4px)",
            };

            // Only the top card is draggable
            const isDraggable = positionIndex === 0;

            return (
              <motion.div
                key={testimonial.name}
                className="absolute w-full max-w-lg p-8 rounded-2xl shadow-xl cursor-pointer"
                style={{
                  // Updated "Frosted Glass" effect for a light background
                  background: "rgba(255, 255, 255, 0.6)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)", // For Safari
                  border: "1px solid rgba(0, 0, 0, 0.1)",
                }}
                initial={false}
                animate={animateState}
                transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                // --- Drag properties added here ---
                drag={isDraggable ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
              >
                <div className="flex flex-col items-center text-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="object-cover w-24 h-24 mb-6 rounded-full border-2 border-white/50 shadow-md"
                  />
                  <blockquote className="mb-6 text-lg italic leading-relaxed text-zinc-700">
                    <p>"{testimonial.quote}"</p>
                  </blockquote>
                  <div className="mt-auto">
                    {/* Text colors are updated for readability on a light background */}
                    <p className="font-semibold bg-linear-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
                      {testimonial.name} – {testimonial.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default InteractiveTestimonials;
