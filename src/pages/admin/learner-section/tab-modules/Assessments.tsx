import React from "react";
import { FileText, CheckCircle, Clipboard, Eye, Download } from "lucide-react"; // Import icons from lucide-react
import { DownloadIcon, OverviewIcon } from "@/assets/svgIcons";

type Assessment = {
  title: string;
  date: string;
  description: string;
  conductedBy: string;
  icon: React.ReactNode; // Adding icon to the type
};

const assessments: Assessment[] = [
  {
    title: "VB-MAPP",
    date: "Oct 2025",
    description:
      "Initial assessment showing strengths in receptive language and areas for improvement in social skills .",
    conductedBy: "Dr. Sarah Johnson",
    icon: <OverviewIcon className="w-4 h-4" />, // File icon for VB-MAPP
  },
  {
    title: "ABLLS-R",
    date: "Sep 2025",
    description:
      "Baseline assessment completed. Identified 24 target goals across 6 skill areas.",
    conductedBy: "Emily Roberts, BCBA",
    icon: <OverviewIcon className="w-4 h-4" />,
  },
];

export default function Assessments() {
  return (
    <div className="space-y-4">
      {assessments.map((assessment, index) => (
        <div
          key={index}
          className="flex lg:items-center md:items-center items-start p-4 border border-gray-300 rounded-lg  hover:bg-gray-50"
        >
          <div className="flex-shrink-0 text-pink-500 w-9 h-9 justify-center items-center flex bg-[#FF19861A] rounded-full">
            {assessment.icon}
          </div>
          <div className="ml-4 w-full">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-md font-medium">{assessment.title}</h3>
                <p className="text-xs text-gray-600 px-2 border border-gray-400 rounded-md">
                  {assessment.date}
                </p>
              </div>
              <div className="flex items-center justify-end gap-3">
                <Eye className="w-4 h-4" />
                <DownloadIcon className="w-4 h-4" fill="black" />
              </div>
            </div>
            <p className=" text-gray-700 text-sm">{assessment.description}</p>
            <p className="mt-1 text-sm text-gray-500">
              Conducted by: {assessment.conductedBy}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
