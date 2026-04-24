import React from "react";
import QuickActions from "./components/QuickActions";
import TherapistDashboard from "./components/TherapistDashboard";
import SessionInProgress from "./components/SessionInProgress";
import MyLearners from "./components/MyLearners";
import TodaysSchedule from "./components/Today'sSchedule";
import PendingTasks from "./components/PendingTasks";

export default function TherapistHome() {
  return (
    <>
      <QuickActions />
      <TherapistDashboard />
      {/* <SessionInProgress /> */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5 justify-items-start">
        <MyLearners />
        <TodaysSchedule />
      </div>
      {/* <PendingTasks /> */}
    </>
  );
}
