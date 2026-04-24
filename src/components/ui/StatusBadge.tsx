import React from "react";

interface StatusBadgeProps {
  text: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ text }) => {
  // const safeText = String(text ?? "");
  const value = text?.toLowerCase();

  const styles: Record<string, string> = {
    // Roles
    therapist: "bg-green-50 text-green-600 border border-green-200",
    parent: "bg-blue-50 text-blue-600 border border-blue-200",

    // Status
    approved: "bg-green-100 text-green-700 border border-green-300",
    pending: "bg-[#FFF7E9] text-[#FFB020] border border-[#FFE7BA]",
    rejected: "bg-red-50 text-red-600 border border-red-300",
    completed: "bg-blue-50 text-blue-600 border border-blue-300",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-[2px] rounded-full 
        text-xs font-medium capitalize
        ${styles[value] || "bg-gray-100 text-gray-600 border border-gray-300"}
      `}
    >
      {text}
    </span>
  );
};

export default StatusBadge;
