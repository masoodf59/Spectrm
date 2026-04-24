import React from "react";
import { AlertCircle } from "lucide-react";

const ScheduleHeader: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* Header Section */}
      <div>
        <h1 className="text-xl font-semibold text-content-heading">Session Schedule</h1>
        <p className="text-sm text-content-body-light mt-1">
          View upcoming and past therapy sessions for Alex Williams
        </p>
      </div>

      {/* Warning Box */}
      <div className="bg-orange-50 border border-orange-200 rounded-[10px] p-4 flex items-start gap-4">
        {/* Icon */}
        <div className="mt-1">
          <AlertCircle size={24} className="text-orange-600" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-base font-semibold text-content-heading mb-1">
            View-Only Schedule
          </h3>
          <p className="text-sm text-content-body-light">
            This is a read-only view of Alex Williams's therapy sessions. Sessions
            are scheduled by your care team. If you need to request changes, please
            contact your therapist or clinic administrator through the Messages
            section.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScheduleHeader;

