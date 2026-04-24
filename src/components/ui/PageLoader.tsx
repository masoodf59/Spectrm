import React from "react";

const PageLoader: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-13 h-13 border-4 border-gray-200 border-t-[#00a4ff] rounded-full animate-spin"></div>
        </div>
        <p className="text-sm text-gray-600">Loading...</p>
      </div>
    </div>
  );
};

export default PageLoader;
