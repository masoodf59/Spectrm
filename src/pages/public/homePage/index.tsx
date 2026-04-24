import React from "react";
import HeroSection from "./features/HeroSection";
import AboutSection from "./features/AboutSection";
import PowerfulFeatures from "./features/PowerfulFeatures";
import Pricing from "./features/PricingPlans";
import Testimonial from "./features/Testimonials";
import EveryRole from "./features/EveryRole";

const HomePage: React.FC = () => (
  <div className="w-full">
    <HeroSection />
    <PowerfulFeatures />
    <EveryRole />
    <Pricing />
    <Testimonial />
  </div>
);

export default HomePage;
