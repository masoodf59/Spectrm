import React from "react";
import { cn } from "@/utils/cn";

interface SummaryCardProps {
  icon: any;
  title: string;
  amount: string;
  subtitle: string;
  iconBgColor: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  icon,
  title,
  amount,
  subtitle,
  iconBgColor,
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
          <h3 className="text-md font-medium text-gray-800 mb-1">{title}</h3>
          <p className="text-2xl font-bold text-gray-900 mb-1">{amount}</p>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
