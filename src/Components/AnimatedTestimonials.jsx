import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// 1. Data for the testimonials
const testimonials = [
  {
    quote: "Can not believe this is free. If this was $5,000 a month, it would be worth every penny. I plan to name my next child after X.",
    name: "Devin R.",
    title: "Growth Marketing Lead @ OpenAI",
    // Image from https://unsplash.com/
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80",
  },
  {
    quote: "I feel like I've learned as much from X as I did completing my masters. It's the first thing I read every morning.",
    name: "Jenn F.",
    title: "Marketing Director @ Square",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80",
  },
  {
    quote: "My boss thinks I know what I'm doing. Honestly, I just read this newsletter.",
    name: "Adrian Y.",
    title: "Product Marketing @ Meta",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80",
  },
  {
    quote: "This is the best product I've used in a long, long time. I can't imagine my workflow without it now.",
    name: "Sarah L.",
    title: "UX Designer @ Google",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80",
  },
];

const AnimatedTestimonials = () => {
  // 2. State to track the active testimonial index
  const [activeIndex, setActiveIndex] = useState(0);

  // 3. useEffect to cycle through testimonials automatically
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Change testimonial every 5 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [testimonials.length]);

  // 4. Defines the animation properties for each card's position
  const cardPositions = {
    // Front card
    0: { y: 0, x: 0, scale: 1, rotate: 0, zIndex: 3, opacity: 1, filter: 'blur(0px)' },
    // Middle card (to the right)
    1: { y: 20, x: 40, scale: 0.9, rotate: 5, zIndex: 2, opacity: 0.7, filter: 'blur(1px)' },
    // Back card (to the right)
    2: { y: 40, x: 80, scale: 0.8, rotate: 10, zIndex: 1, opacity: 0.4, filter: 'blur(2px)' },
  };

  return (
    <section className="relative flex items-center justify-center w-full min-h-screen bg-[#0A071E] overflow-hidden">
      <div className="relative w-full max-w-lg h-96">
        {testimonials.map((testimonial, i) => {
          // Calculate the position of each card in the stack
          const positionIndex = (i - activeIndex + testimonials.length) % testimonials.length;
          
          // Determine the animation state based on the card's position
          const animateState = cardPositions[positionIndex] || { 
              y: 60, x: 120, scale: 0.7, rotate: 15, zIndex: 0, opacity: 0, filter: 'blur(4px)'
          };

          return (
            <motion.div
              key={testimonial.name}
              className="absolute w-full max-w-lg p-8 text-white rounded-2xl shadow-2xl cursor-pointer"
              style={{
                // Glassmorphism effect
                background: 'rgba(23, 29, 53, 0.5)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)', // For Safari
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
              initial={false} // Prevents animation on initial render
              animate={animateState} // Animate to the new state
              transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }} // Smooth transition
            >
              <div className="flex flex-col items-center text-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="object-cover w-24 h-24 mb-6 rounded-full border-2 border-white/30" 
                />
                <blockquote className="mb-6 text-lg italic leading-relaxed text-gray-300">
                  <p>"{testimonial.quote}"</p>
                </blockquote>
                <div className="mt-auto">
                  <p className="font-semibold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                    {testimonial.name} – {testimonial.title}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default AnimatedTestimonials;