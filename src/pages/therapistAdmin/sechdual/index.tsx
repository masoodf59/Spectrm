import React from "react";
import ScheduleHeader from "./features/ScheduleHeader";
import ScheduleStats from "./features/ScheduleStats";
import SessionsList from "./features/SessionsList";

const SechdualPage = () => {
  return (
    <div className="space-y-6">
      <ScheduleHeader />
      <ScheduleStats />
      <SessionsList />
    </div>
  );
};

export default SechdualPage;
