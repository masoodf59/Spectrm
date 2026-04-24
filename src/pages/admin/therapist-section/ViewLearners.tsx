// Dashboard.tsx
import { useState } from "react";
import ActiveLearners from "./ActiveLearners";
import WeekSchedule from "./WeekSchedule";
import { useRemoveChildTherapistMutation } from "@/services";
import { useToastContext } from "@/components";

export default function ViewLearners({
  AllData,
  AllSessions,
  setOpenViewLearner,
  refetch,
  setTherapistId,
  isLoading,
}: any) {
  const [tab, setTab] = useState<"learners" | "schedule">("learners");
  const toast = useToastContext();
  const [removeChildTherapist] = useRemoveChildTherapistMutation();

  const handleSubmit = async (id: any) => {
    try {
      const payload = {
        child_id: id,
        therapist_id: AllData?.id,
      };

      const resp = await removeChildTherapist(payload).unwrap();
      if (resp?.success === true) {
        toast.success("Learner remove from therapist successfully");
        setOpenViewLearner(false);
        setTherapistId("");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };
  return (
    <div className="w-full space-y-4 h-[45vh] lg:h-[40vh] overflow-y-scroll scrollbar-hide">
      <div className="flex max-w-sm bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setTab("learners")}
          className={`flex-1 py-2 rounded-md text-sm font-medium ${
            tab === "learners" ? "bg-white shadow" : "text-gray-500"
          }`}
        >
          Active Learners
        </button>
        <button
          onClick={() => setTab("schedule")}
          className={`flex-1 py-2 rounded-md text-sm font-medium ${
            tab === "schedule" ? "bg-white shadow" : "text-gray-500"
          }`}
        >
          This Week’s Schedule
        </button>
      </div>

      {/* Content */}
      {tab === "learners" ? (
        <ActiveLearners
          LearnersList={AllData?.child?.length > 0 ? AllData?.child : []}
          handleSubmit={handleSubmit}
          isLoading={isLoading}
        />
      ) : (
        <WeekSchedule ScheduleList={AllSessions || []} />
      )}
    </div>
  );
}
