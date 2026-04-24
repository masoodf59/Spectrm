import React, { memo, useEffect, useState } from "react";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { bgImage, heroImage, sprinkleImg } from "@/assets/images";
import AboutSection from "./AboutSection";

const HeroSection: React.FC = memo(() => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);
  return (
    <section id="home" className="w-full bg-white py-12 sm:py-16 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Trusted By Section */}
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="flex items-center justify-center">
              <div>
                <img src={sprinkleImg} className="w-[24px] h-[24px]" alt="" />
              </div>
            </div>
            <span className="text-sm text-[#364153]">
              TRUSTED BY 500+ ABA CLINICS WORLDWIDE
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="lg:text-6xl md:text-5xl text-4xl font-bold text-gray-900 font-dm leading-tight mb-4 max-w-4xl">
            Transform Your ABA Practice With Powerful Results
          </h1>

          {/* Description Paragraph */}
          <p className="text-xl text-gray-600 mb-8 sm:mb-10 lg:mb-12 max-w-3xl leading-relaxed">
            Complete clinic management platform designed specifically for ABA
            therapy providers. Streamline operations, enhance outcomes, and
            deliver exceptional care.
          </p>

          <div className="flex sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
            <Link
              to="/login"
              className="group relative px-[16px] py-[10px] rounded-full text-white text-sm sm:text-base lg:text-md font-dm font-medium bg-gradient-to-r from-[#8D11A0] to-[#DE1567] transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center gap-2 w-[40%] sm:w-auto justify-center"
            >
              <span className="group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
                Start Free Trial
              </span>
              <ArrowRight
                size={18}
                className="w-0 opacity-0 group-hover:w-5 group-hover:opacity-100 transition-all duration-300 ease-in-out"
              />
            </Link>

            <div className="relative inline-block w-[40%] rounded-full p-[1.5px] lg:p-[2px] md:p-[2px] bg-gradient-to-r from-[#8D11A0] to-[#DE1567] sm:w-auto">
              <button
                type="button"
                className="group relative w-full px-4 py-[5px] rounded-full text-sm sm:text-base lg:text-md font-semibold bg-white hover:bg-transparent transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-3 justify-center"
              >
                <span className="text-gray-800 group-hover:text-white transition-colors duration-300">
                  Watch Demo
                </span>
                <div className="flex items-center justify-center">
                  <div className="lg:w-[30px] lg:h-[30px] w-[28px] h-[28px] rounded-full bg-gradient-to-r from-[#8D11A0] to-[#DE1567] group-hover:border border-white transition-all duration-300 flex items-center justify-center">
                    <Play
                      size={14}
                      className="text-white group-hover:text-white transition-colors duration-300 ml-0.5 group-hover:fill-white"
                    />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="relative lg:mb-70 md:mb-170 mb-153">
        <div className="bg-hero-image mt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
            <div className=" min-h-[600px] sm:min-h-[700px] lg:min-h-[700px] flex flex-col pb-0">
              <div className="inset-0 w-full h-full flex items-center justify-center z-0">
                <div
                  className={`relative md:max-w-[83%] lg:max-w-6xl lg:px-0 md:px-0 px-3 transition-all duration-1000 ease-out ${
                    isLoaded
                      ? "translate-y-0 opacity-100"
                      : "translate-y-20 opacity-0"
                  }`}
                >
                  <img
                    src={heroImage}
                    alt="Hero"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <AboutSection />
      </div>
    </section>
  );
});

HeroSection.displayName = "HeroSection";

export default HeroSection;
