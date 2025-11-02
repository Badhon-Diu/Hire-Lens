import InteractiveTestimonials from "./InteractiveTestimonials";

export const Testimonial = () => {
  return (
    <div id="testimonials" class="flex flex-col mt-8 lg:flex-row items-center justify-center min-h-screen bg-gray-100 p-5 sm:p-6 md:p-12">
      <div class="lg:w-1/2 p-4 md:p-8 flex flex-col justify-center">
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 text-center lg:text-left">
          LOVED BY
          <br />
          <span class="text-blue-500">CREATORS.</span>
          <br />
          LOVED BY
          <br />
          <span class="text-purple-500">BUSINESS OWNERS.</span>
        </h2>
      </div>
      <div class="w-full lg:w-1/2 mt-8 lg:mt-0">
        <InteractiveTestimonials />
      </div>
    </div>
  );
};
