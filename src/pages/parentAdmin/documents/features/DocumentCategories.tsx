import React, { useState } from "react";

type Category =
  | "all"
  | "progressReports"
  | "iep"
  | "sessionNotes"
  | "insurance";

interface CategoryData {
  key: Category;
  label: string;
  count: number;
  badgeColor: string;
}

const DocumentCategories = ({ documentsCount }: any) => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const categories: CategoryData[] = [
    {
      key: "all",
      label: "All Documents",
      count: documentsCount?.ALL || 0,
      badgeColor: "bg-parent-primary-50 text-parent-primary",
    },
    {
      key: "progressReports",
      label: "Progress Reports",
      count: documentsCount?.PROGRESS_REPORT || 0,
      badgeColor: "bg-orange-50 text-orange-500 border",
    },
    {
      key: "iep",
      label: "IEP",
      count: documentsCount?.IEP || 0,
      badgeColor: "bg-green-50 text-green-500 ",
    },
    {
      key: "sessionNotes",
      label: "Session Notes",
      count: documentsCount?.SESSION_NOTE || 0,
      badgeColor: "bg-blue-50 text-blue-500",
    },
    {
      key: "insurance",
      label: "Insurance",
      count: documentsCount?.INSURANCE || 0,
      badgeColor: "bg-pink-50 text-pink-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 pb-2">
      {categories.map((category) => (
        <div
          key={category.key}
          onClick={() => setActiveCategory(category.key)}
          className={`
            bg-white rounded-xl p-4 border border-border-primary box_shadow_primary cursor-pointer transition-all shrink-0
            
          `}
        >
          <div className="flex flex-col items-center text-center">
            <div
              className={`w-10 h-10 rounded-full ${category.badgeColor} flex items-center justify-center mb-2`}
            >
              <span className=" text-xl font-bold">{category.count}</span>
            </div>
            <p className="text-sm font-semibold text-content-heading">
              {category.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DocumentCategories;
