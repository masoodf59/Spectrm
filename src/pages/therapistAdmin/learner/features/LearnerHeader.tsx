import React from "react";
import { Button } from "@/components";
import { ExportIcon } from "@/assets/svgIcons";

const LearnerHeader: React.FC = () => {
  const handleExport = () => {
    // Handle export data logic here
    console.log("Export data");
  };

  return (
    <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
      <div>
        <h1 className="text-xl font-semibold text-content-heading">
          My Learners
        </h1>
        <p className="text-sm text-content-body-light mt-1">
          Manage your assigned learners and track their progress
        </p>
      </div>
      <Button
        className="bg-therapist-primary! text-white! rounded-lg text-sm font-semibold font-dm"
        leftIcon={<ExportIcon width="16" height="16" stroke="white" />}
        onClick={handleExport}
      >
        Export Data
      </Button>
    </div>
  );
};

export default LearnerHeader;
