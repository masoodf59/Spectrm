import React, { useState } from "react";
import { Search } from "lucide-react";
import { FormSelect } from "@/components";
import { SelectOption } from "@/types";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import LearnerDetails from "./LearnerDetails";
import { useGetTherapistLearnersListDataQuery } from "@/services/therapistServices";
import { useDebouncedCallback } from "use-debounce";

interface Learner {
  id: string;
  name: string;
  age: number;
  progress: number;
  color: string;
  image?: string;
}

const LearnersList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedLearner, setSelectedLearner] = useState<Learner | null>(null);
  const { data: LearnersList } = useGetTherapistLearnersListDataQuery(
    {
      status: selectedStatus,
      search: searchQuery,
    },
    { skip: !selectedStatus },
  );

  const newData = LearnersList?.payload?.map((val: any, index: number) => {
    const colors = [
      "bg-blue-500",
      "bg-orange-500",
      "bg-purple-500",
      "bg-pink-500",
    ];
    return {
      id: val?.id,
      name: val?.name,
      age: val?.age,
      progress: val?.progress,
      color: colors[index % colors.length],
      avatar: val?.image,
    };
  });

  const debouncedOnChange = useDebouncedCallback((value) => {
    setSearchQuery(value);
  }, 500);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedOnChange(e.target.value);
  };

  const statusOptions: SelectOption[] = [
    { value: "All", label: "All" },
    { value: "Active", label: "Active" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Panel - Learners List */}
      <div className="lg:col-span-1 bg-white rounded-xl border border-border-primary box_shadow_primary flex flex-col h-[600px]">
        {/* Header with Search and Filter */}
        <div className="p-4 border-b border-border-primary space-y-3">
          {/* Search Input */}
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
              size={20}
            />
            <input
              type="text"
              placeholder="Search learner by name..."
              onChange={(e) => handleSearch(e)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A687] focus:border-transparent bg-gray-50"
            />
          </div>

          {/* Status Filter */}
          <FormSelect
            name="status"
            value={selectedStatus}
            onChange={(e: any) => setSelectedStatus(e.target.value)}
            options={statusOptions}
            placeholder="All Status"
            className="w-full"
          />
        </div>

        {/* Learners List */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-xl font-semibold text-content-heading mb-4">
            Learners ({newData?.length})
          </h3>
          <div className="space-y-3">
            {newData?.map((learner: Learner) => (
              <div
                key={learner.id}
                onClick={() => setSelectedLearner(learner)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedLearner?.id === learner.id
                    ? "border-[#00A687] bg-[#00A687]/5"
                    : "border-border-primary hover:border-gray-300 bg-white"
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Profile Picture */}
                  <img
                    src={GetFullImageUrl(learner.image, dummyUser)}
                    alt={learner.name}
                    className="w-6 h-6 rounded-full object-cover border border-gray-200 flex-shrink-0"
                  />

                  {/* Learner Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-content-heading">
                      {learner.name}
                    </p>
                    <p className="text-xs text-content-body-light mb-2">
                      Age {learner.age}
                    </p>
                    <p className="text-xs font-medium text-content-heading mb-1">
                      Progress
                    </p>
                    <div className="flex gap-3 items-center">
                      <div className="relative w-full h-2 bg-gray-200 rounded-full">
                        <div
                          className={`absolute left-0 top-0 h-2 ${learner?.color} rounded-full`}
                          style={{
                            width: `${learner.progress}%`,
                          }}
                        ></div>
                      </div>
                      <p className="text-sm font-medium text-content-heading whitespace-nowrap">
                        {learner.progress}%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Details View */}
      <div className="lg:col-span-2 bg-white rounded-xl border border-border-primary box_shadow_primary h-[600px] overflow-hidden">
        {selectedLearner ? (
          <div className="h-full p-6 overflow-y-auto">
            <LearnerDetails learner={selectedLearner} />
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center p-8">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <svg
                  className="w-16 h-16 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <p className="text-lg font-medium text-content-heading mb-2">
                Select a learner to view details
              </p>
              <p className="text-sm text-content-body-light">
                Choose from your assigned learners on the left
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LearnersList;
