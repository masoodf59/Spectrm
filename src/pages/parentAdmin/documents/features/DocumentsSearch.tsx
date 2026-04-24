import React from "react";
import { Search } from "lucide-react";

const DocumentsSearch = ({ value, handleSearch }: any) => {
  return (
    <div className="relative bg-white rounded-lg p-6">
      <Search
        size={20}
        className="absolute left-[3%] top-1/2 transform -translate-y-1/2 text-content-body-light"
      />
      <input
        type="text"
        placeholder="Search documents..."
        value={value}
        className="w-full pl-12 pr-4 py-3 bg-[#F3F3F5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#625AE8] focus:border-transparent"
        onChange={handleSearch}
      />
    </div>
  );
};

export default DocumentsSearch;
