import React, { memo } from "react";
import { Zap } from "lucide-react";
import {
  bill,
  Cabledata,
  calender,
  chart,
  docText,
  message2,
  multiusers,
  securitySafe,
} from "@/assets/icons";

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: any;
  gradientFrom: string;
  gradientTo: string;
}

const PowerfulFeatures: React.FC = memo(() => {
  const features: Feature[] = [
    {
      id: "data-collection",
      title: "Data Collection",
      description:
        "Real-time trial data recording with accuracy tracking and prompt level documentation",
      icon: Cabledata,
      gradientFrom: "#05DF72",
      gradientTo: "#00BC7D",
    },
    {
      id: "learner-management",
      title: "Learner Management",
      description:
        "Comprehensive profiles, progress tracking, and goal management for every learner",
      icon: multiusers,
      gradientFrom: "#2B7FFF",
      gradientTo: "#00D3F2",
    },
    {
      id: "smart-scheduling",
      title: "Smart Scheduling",
      description:
        "Intelligent session scheduling with conflict detection and automated reminders",
      icon: calender,
      gradientFrom: "#AD46FF",
      gradientTo: "#F6339A",
    },
    {
      id: "analytics-reports",
      title: "Analytics & Reports",
      description:
        "Visual progress charts, performance metrics, and exportable session reports",
      icon: chart,
      gradientFrom: "#FF8904",
      gradientTo: "#FB2C36",
    },
    {
      id: "billing-invoicing",
      title: "Billing & Invoicing",
      description:
        "Automated invoice generation, payment tracking, and financial reporting",
      icon: bill,
      gradientFrom: "#FDC700",
      gradientTo: "#FF6900",
    },
    {
      id: "hipaa-messaging",
      title: "HIPAA-Compliant Messaging",
      description:
        "Secure communication between therapists, parents, and administrators",
      icon: message2,
      gradientFrom: "#615FFF",
      gradientTo: "#AD46FF",
    },
    {
      id: "document-management",
      title: "Document Management",
      description:
        "Centralized storage for treatment plans, assessments, and progress notes",
      icon: docText,
      gradientFrom: "#00D5BE",
      gradientTo: "#00B8DB",
    },
    {
      id: "hipaa-compliant",
      title: "HIPAA Compliant",
      description:
        "Enterprise-grade security with encrypted data storage and access controls",
      icon: securitySafe,
      gradientFrom: "#F6339A",
      gradientTo: "#FF2056",
    },
  ];

  return (
    <section id="features" className="w-full bg-white py-2 sm:pt-45 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12 lg:mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center justify-center">
              <div className="">
                <Zap size={24} className="text-[#D6146C]" />
              </div>
            </div>
            <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">
              POWERFUL FEATURES
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-gray-900 mb-4 sm:mb-6 font-dm">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-[#8D11A0] to-[#DE1567] font-bold bg-clip-text text-transparent">
              Excel
            </span>
          </h2>

          {/* Subheading */}
          <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
            Comprehensive tools designed specifically for ABA therapy providers,
            streamlining every aspect of clinic management.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => {
            return (
              <div
                key={feature.id}
                className="bg-white rounded-[16px] p-[16px] shadow border border-gray-100 hover:shadow-md transition-shadow duration-300"
              >
                {/* Icon with Gradient Background */}
                <div
                  className="w-14 h-14 rounded-[16px] flex items-center justify-center mb-4"
                  style={{
                    background: `linear-gradient(135deg, ${feature.gradientFrom}, ${feature.gradientTo})`,
                  }}
                >
                  <img
                    src={feature?.icon}
                    className="h-[28px] w-[28px]"
                    alt=""
                  />
                </div>

                {/* Feature Title */}
                <h3 className="text-lg font-medium text-gray-900 mb-2 font-dm">
                  {feature.title}
                </h3>

                {/* Feature Description */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

PowerfulFeatures.displayName = "PowerfulFeatures";

export default PowerfulFeatures;
