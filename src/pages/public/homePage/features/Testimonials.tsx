import { quotes, testi } from "@/assets/images";
import React from "react";
// import qoutes from "../../../assets/icons/qoutes.svg";
// import testi from "../../../assets/icons/testi.svg";

const testimonials = [
  {
    text: `The real-time data collection during sessions is a game-changer. I can focus on my learners while the system handles all the documentation. Truly revolutionary.`,
    name: "Michael Chen (BCBA)",
    role: "Horizon Therapy Center",
    img: testi, // Place image in public folder or use URL
  },
  {
    text: `Spectrm ABA has transformed how we manage our clinic. The data collection tools are intuitive, and the reporting features save us hours every week. Our therapists love it!`,
    name: "Dr. Sarah Johnson (Clinical Director)",
    role: "Bright Futures ABA",
    img: testi,
  },
  {
    text: `Being able to see my son's progress in real-time gives me peace of mind. The communication with therapists is seamless and secure. Best decision we made!`,
    name: "Jennifer Martinez",
    role: "Parent of Alex",
    img: testi,
  },
];

const Testimonial: React.FC = () => {
  return (
    <section id="testimonials" className="lg:py-16 py-8 bg-white">
      <div className="max-w-7xl mx-auto lg:px-6 px-5 text-center">
        <div className="flex items-center justify-center mb-4 gap-2 text-sm text-[#1C1C1C] uppercase">
          <HeartIcon className="w-5 h-5" color="#00D979" />
          <span className="text-sm text-[#1C1C1C]">LOVED BY THOUSANDS</span>
        </div>

        <h2 className="lg:text-5xl text-4xl px-1 font-medium mb-2 text-gray-900">
          What Our Users Say{" "}
          <span className=" font-bold bg-gradient-to-r bg-clip-text text-transparent from-[#00DE7C] to-[#008D4F]">
            About Us
          </span>
        </h2>

        {/* Subtitle */}
        <p className="max-w-xl text-xl mx-auto text-[#4A5565] mb-12">
          See what clinic directors, therapists, and parents are saying about
          Spectrm ABA.
        </p>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(({ text, name, role, img }, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-left flex flex-col"
            >
              <img src={quotes} className="w-8 h-8 mb-4 text-gray-200" />

              <p className="flex-grow text-gray-800 mb-6">{`"${text}"`}</p>

              <hr className="border-gray-200 mb-3" />

              <div className="flex items-center gap-4">
                <img
                  src={img}
                  alt={name}
                  className="w-12 h-12 rounded-md object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">
                    {name.length > 30 ? name.slice(0, 30) + "..." : name}
                  </p>
                  <p className="text-gray-500 text-sm">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

// Heart icon svg component
const HeartIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    viewBox="0 0 24 24"
    {...props}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.72-7.72 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
    />
  </svg>
);

// Quote icon svg component
const QuoteIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    fill="none"
    stroke="#d1d5db"
    strokeWidth={2}
    viewBox="0 0 24 24"
    {...props}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 17h6M9 12h6M7 8h2v2H7zM15 8h2v2h-2z"
    />
  </svg>
);
