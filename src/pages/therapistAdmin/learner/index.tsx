import React from "react";
import LearnerHeader from "./features/LearnerHeader";
import LearnerStats from "./features/LearnerStats";
import LearnersList from "./features/LearnersList";

const LearnerPage = () => {
  return (
    <div className="space-y-6">
      <LearnerHeader />
      <LearnerStats />
      <LearnersList />
    </div>
  );
};

export default LearnerPage;
