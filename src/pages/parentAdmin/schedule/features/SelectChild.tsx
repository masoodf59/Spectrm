import React, { useState } from "react";

interface Child {
  id: string;
  name: string;
  age: number;
  progress: number;
}

const SelectChild = ({
  childrenData,
  selectedChild,
  setSelectedChild,
}: any) => {
  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-content-heading">
          Select Child
        </h1>
        <p className="text-sm text-content-body-light mt-1">
          You have {childrenData?.length} children enrolled in ABA therapy
        </p>
      </div>
      {childrenData?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-[#ECECF0] rounded-[14px] p-2">
          {childrenData?.map((child: any) => {
            const isSelected = selectedChild === child.id;
            const initials = getInitials(child.name);

            return (
              <div
                key={child.id}
                onClick={() => setSelectedChild(child)}
                className={`
                rounded-[14px] p-5 cursor-pointer transition-all
                ${
                  isSelected
                    ? "bg-parent-primary text-white"
                    : "bg-white text-content-heading border border-border-primary"
                }
              `}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`
                    w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sm shrink-0
                    ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-bg-light text-content-body-light"
                    }
                  `}
                  >
                    {initials}
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-base font-semibold ${
                        isSelected ? "text-white" : "text-content-heading"
                      }`}
                    >
                      {child.name}
                    </h3>
                    <p
                      className={`text-sm ${
                        isSelected ? "text-white" : "text-content-body-light"
                      }`}
                    >
                      Age {child.age}
                    </p>
                  </div>
                </div>
                <div className={`mt-4 `}>
                  <p
                    className={`text-xl font-medium ${
                      isSelected ? "text-white" : "text-content-heading"
                    }`}
                  >
                    Progress: {child.progress}%
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center">
          <p className="text-md text-gray-500">Child not found</p>
        </div>
      )}
    </div>
  );
};

export default SelectChild;
