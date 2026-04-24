import React from "react";

const ScheduleHeader: React.FC = () => {
  return (
    <div className="mb-6">
      <h1 className="text-xl font-semibold text-content-heading">
        My Schedule
      </h1>
      <p className="text-sm text-content-body-light mt-1">
        Manage your therapy sessions and appointments
      </p>
    </div>
  );
};

export default ScheduleHeader;

