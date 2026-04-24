import React, { memo, useState } from "react";
import { Check } from "lucide-react";
import {
  heartHand,
  heroImage,
  parentDashboardPic,
  therapistDashboardPic,
} from "@/assets/images";

type Role = "administrator" | "therapist" | "parent";

interface RoleContent {
  title: string;
  description: string;
  features: string[];
  buttonText: string;
  image: string;
}

const EveryRole: React.FC = memo(() => {
  const [activeRole, setActiveRole] = useState<Role>("administrator");

  const roleContent: Record<Role, RoleContent> = {
    administrator: {
      title: "Powerful Admin Tools",
      description:
        "Manage your entire clinic with comprehensive tools for oversight, analytics, and operations.",
      features: [
        "Manage clinic operations and staff",
        "Track therapist utilization and performance",
        "Generate comprehensive financial reports",
        "Monitor all learner progress across the clinic",
        "Automated billing and invoice generation",
        "Real-time clinic analytics dashboard",
      ],
      buttonText: "Explore Admin Dashboard",
      image: heroImage,
    },
    therapist: {
      title: "Powerful Therapist Tools",
      description:
        "Streamline your therapy sessions with intuitive tools designed for efficient data collection and progress tracking.",
      features: [
        "Real-time session data collection",
        "Quick trial recording with prompt levels",
        "Behavior tracking with ABC data",
        "Progress visualization for each learner",
        "Generate professional session reports",
        "Mobile-optimized for on-the-go access",
      ],
      buttonText: "Explore Therapist Dashboard",
      image: therapistDashboardPic,
    },
    parent: {
      title: "Parent Portal",
      description:
        "Stay connected with your child's progress through an intuitive portal designed for transparency and engagement.",
      features: [
        "View your child's progress in real-time",
        "Track goal achievement and milestones",
        "Access session notes and reports",
        "Secure messaging with therapists",
        "View upcoming session schedules",
        "Easy online payment processing",
      ],
      buttonText: "Access Parent Portal",
      image: parentDashboardPic,
    },
  };

  const currentContent = roleContent[activeRole];

  const getTabStyles = (role: Role) => {
    const baseStyles =
      "px-[7px] py-[7px] h-[34px] w-[121px] rounded-full text-sm  font-semibold transition-all duration-300 shadow-sm hover:shadow-lg";
    if (activeRole === role) {
      if (role === "therapist") {
        return `${baseStyles} bg-gradient-to-r from-[#00C853] to-[#00BD7B] text-white`;
      } else if (role === "parent") {
        return `${baseStyles} bg-gradient-to-r from-[#95129B] to-[#D4156E] text-white`;
      } else {
        return `${baseStyles} bg-gradient-to-r from-[#02B4DC] to-[#2885FC] text-white`;
      }
    } else {
      return `${baseStyles} bg-white text-gray-700 border border-gray-200`;
    }
  };

  const getButtonStyles = () => {
    if (activeRole === "therapist") {
      return "bg-gradient-to-r from-[#00C853] to-[#00BD7B] hover:from-green-600 hover:to-green-500";
    } else if (activeRole === "parent") {
      return "bg-gradient-to-r from-[#95129B] to-[#D4156E] hover:from-[#7A0E8F] hover:to-[#C4125A]";
    } else {
      return "bg-gradient-to-r from-[#02B4DC] to-[#2885FC] hover:from-blue-600 hover:to-blue-500";
    }
  };

  return (
    <section className="w-full bg-white bg-image py-12 sm:py-16 lg:py-25">
      <div className="lg:max-w-7xl w-full mx-auto px-2 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-6 lg:mb-7">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center justify-center">
              <img src={heartHand} className="w-[24px] h-[24px]" alt="" />
            </div>
            <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">
              BUILT FOR EVERYONE
            </span>
          </div>

          {/* Main Title */}
          <h2 className="text-3xl lg:text-5xl  font-medium text-gray-900 mb-3 sm:mb-3 font-dm">
            Tailored Experiences for{" "}
            <span className="bg-gradient-to-r from-[#FE9D73] to-[#FE611D] font-bold bg-clip-text text-transparent">
              Every Role
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl ">
            Specialized dashboards and features designed for administrators,
            therapists, and parents.
          </p>
        </div>

        <div className="flex items-center justify-center gap-5 lg:gap-4 lg:mb-7 mb-6 ">
          <button
            onClick={() => setActiveRole("administrator")}
            className={getTabStyles("administrator")}
          >
            Administrator
          </button>
          <button
            onClick={() => setActiveRole("therapist")}
            className={getTabStyles("therapist")}
          >
            Therapist
          </button>
          <button
            onClick={() => setActiveRole("parent")}
            className={getTabStyles("parent")}
          >
            Parent
          </button>
        </div>

        <div className="lg:max-w-6xl w-full mx-auto">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-[45%_50%] gap-5 lg:gap-12 items-center">
              <div className="flex flex-col">
                <p className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 mb-4 sm:mb-6 font-dm">
                  {currentContent.title}
                </p>

                <p className="text-md text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  {currentContent.description}
                </p>

                <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                  {currentContent.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-5 h-5 rounded-full bg-green-400 flex items-center justify-center">
                          <Check size={16} className="text-white" />
                        </div>
                      </div>
                      <span className="text-sm sm:text-base text-gray-700 leading-relaxed flex-1">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`group relative px-[16px] py-[10px] sm:px-5 sm:py-2 rounded-full !w-fit text-white text-sm font-semibold ${getButtonStyles()} transition-all duration-300 shadow-md hover:shadow-lg gap-2  sm:w-auto`}
                >
                  <span className="group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
                    {currentContent.buttonText}
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-center">
                <img
                  src={currentContent?.image}
                  alt={currentContent.title}
                  className="w-[680px]  object-contain rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

EveryRole.displayName = "EveryRole";

export default EveryRole;
