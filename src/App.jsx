import "./App.css";
import BentoGrid from "./Components/BentoGrid";
import Faq from "./Components/Faq";
import FeaturesSection from "./Components/FeaturesSection";
import Footer from "./Components/Footer";
import HeroSection from "./Components/HeroSection";
import ConversationSummary from "./Components/howitisworkImage/ConversationSummary";
import New from "./Components/howitisworkImage/New";
import Navbar from "./Components/Navbar";
import PricingPlans from "./Components/PricingPlans";
import { Testimonial } from "./Components/Testimonial";
import ReferenceCard from "./Components/howitisworkImage/ReferenceCard";
import { ReactLenis, useLenis } from "lenis/react";

function App() {
  useLenis(() => {
    // hook available if you want to react on scroll each frame
  });
  return (
    <>
      <ReactLenis
        root
        options={{
          // lower lerp or higher duration => smoother but more laggy; tune to taste
          duration: 0.6,
          // a gentle ease-out curve similar to CSS ease-out
          easing: (t) => 1 - Math.pow(1 - t, 3),
          smoothWheel: true,
          smoothTouch: false,
          wheelMultiplier: 0.9,
          touchMultiplier: 1.2,
          syncTouch: true,
          infinite: false,
        }}
      >
        <Navbar></Navbar>

        <HeroSection></HeroSection>
        <BentoGrid></BentoGrid>
        <FeaturesSection></FeaturesSection>
        <Testimonial></Testimonial>
        <PricingPlans></PricingPlans>
        <Faq></Faq>
        {/* <ConversationSummary></ConversationSummary> */}

        {/* <ReferenceCard></ReferenceCard> */}
        <Footer></Footer>
      </ReactLenis>
    </>
  );
}

export default App;
