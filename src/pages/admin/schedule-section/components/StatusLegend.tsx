import React from "react";
import { cn } from "@/utils/cn";
import type { AppointmentStatus } from "../types/calendar.types";

interface StatusLegendProps {
  className?: string;
}

const statusConfig: Record<
  AppointmentStatus,
  { label: string; color: string }
> = {
  Confirmed: { label: "Confirmed", color: "bg-green-500" },
  pending: { label: "Pending", color: "bg-yellow-500" },
  Cancelled: { label: "Cancelled", color: "bg-red-600" },
  completed: { label: "Completed", color: "bg-blue-500" },
};

const StatusLegend: React.FC<StatusLegendProps> = ({ className }) => {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-10 mb-4 sm:mb-6",
        className,
      )}
    >
      {Object.entries(statusConfig).map(([status, config]) => (
        <div key={status} className="flex items-center gap-2">
          <div className={cn("w-3 h-3 rounded-full", config.color)} />
          <span className="text-sm text-gray-700">{config.label}</span>
        </div>
      ))}
    </div>
  );
};

export default StatusLegend;
