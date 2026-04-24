import React from "react";
import { cn } from "@/utils/cn";
import { ArrowUp } from "lucide-react";

interface SummaryCardProps {
  icon: any;
  title: string;
  amount: string;
  subtitle: string;
  iconBgColor: string;
  status: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  icon,
  title,
  amount,
  subtitle,
  iconBgColor,
  status,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <div className="">
        <div
          className={cn("p-3 rounded-full flex-shrink-0 w-fit", iconBgColor)}
        >
          <img src={icon} alt="" />
        </div>
        <div className="flex-1 min-w-0 mt-2">
          <h3 className="text-md font-medium text-[#1F1F1F] mb-1">{title}</h3>
          <p className="text-2xl font-bold text-[#1F1F1F] mb-1">{amount}</p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <span className="text-green-400 flex">
              <ArrowUp className="text-green-400 w-5 h-5" />
              {status}
            </span>{" "}
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
