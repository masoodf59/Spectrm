import React, { memo, useEffect, useState } from "react";
import { Sparkles, CheckCircle, Check } from "lucide-react";
import { aboutImage, bgImage, heroImage, star } from "@/assets/images";

const AboutSection: React.FC = memo(() => {
  return (
    <section
      id="solutions"
      className="w-full overflow-visible z-10 absolute pt-10 lg:top-102 md:top-90 top-40 bg-white pb-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-stretch lg:w-[75%] md:w-[80%] w-[90%] mx-auto">
        <div className="h-full flex items-start">
          <img
            src={aboutImage}
            alt="About Spectrm"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="flex flex-col justify-start h-full">
          <div className="flex items-center justify-center lg:justify-start  gap-2 mb-4 sm:mb-6">
            <div>
              <div>
                <img src={star} className="w-[24px] h-[24px]" alt="" />
              </div>
            </div>
            <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">
              ABOUT SPECTRM
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="lg:text-[42px] md:text-[37px] sm:text-[28px] text-[20px] font-bold text-gray-900 mb-6 sm:mb-5 font-dm">
            What is Spectrm?
          </h2>

          {/* Descriptive Paragraphs */}
          <div className="space-y-2 sm:space-y-2 mb-8 sm:mb-2">
            <p className="text-md text-gray-700 leading-relaxed">
              Spectrm was created for ABA therapy professionals who are great at
              their work but don't have time to juggle dozens of administrative
              tasks every week. Our platform combines experience in clinical
              practice, technology innovation, and family engagement to remove
              the repetitive, manual parts of clinic management.
            </p>
            <p className="text-md text-gray-700 leading-relaxed">
              Instead of managing multiple spreadsheets, tracking progress on
              paper, and rewriting the same session notes again and again,
              Spectrm keeps everything in one place so you can focus on what
              matters most—delivering exceptional ABA therapy.
            </p>
          </div>

          <div className="mt-5 sm:mt-5">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-4 font-dm">
              Our Mission & Aims:
            </h3>

            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-5 h-5 rounded-full bg-green-400 flex items-center justify-center">
                    <Check size={16} className="text-white " />
                  </div>
                </div>
                <p className="text-md text-gray-700 leading-relaxed flex-1">
                  Spectrm uses cutting-edge technology and intelligent
                  automation to streamline clinic operations, giving therapists
                  more time with learners and less time on paperwork.
                </p>
              </div>

              {/* Aim 2 */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-5 h-5 rounded-full bg-green-400 flex items-center justify-center">
                    <Check size={16} className="text-white " />
                  </div>
                </div>
                <p className="text-md text-gray-700 leading-relaxed flex-1">
                  Help clinics deliver better outcomes by providing real-time
                  data collection, comprehensive analytics, and family
                  engagement tools that create transparency and build trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

AboutSection.displayName = "AboutSection";

export default AboutSection;
