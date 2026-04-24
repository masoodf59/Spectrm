import React, { useEffect, useState } from "react";
import { FormSelect, useToastContext } from "@/components";
import { SelectOption } from "@/types";
import { CheckIcon, X } from "lucide-react";
import { useAddTherapistLearnerSessionDataMutation } from "@/services/therapistServices";

interface Target {
  id: string;
  description: string;
  trials: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  comment?: string;
}

interface TargetWithState extends Target {
  goal_correct: number;
  goal_incorrect: number;
  comment?: string;
}

interface TargetDataCollectionProps {
  newData: Target[];
  session: any;
  fetchAgainSession: any;
  learnerData?: any;
}

const TargetDataCollection: React.FC<TargetDataCollectionProps> = ({
  newData,
  session,
  fetchAgainSession,
  learnerData,
}) => {
  console.log("cjkhgkfdhklgjklfh", newData);
  const toast = useToastContext();
  const [addTherapistLearnerSessionData] =
    useAddTherapistLearnerSessionDataMutation();
  const [targetsState, setTargetsState] = useState<any>([]);

  const handleCorrect = async (targetId: string) => {
    setTargetsState((prev: any) =>
      prev.map((t: any) => {
        if (t.id === targetId) {
          const updatedCorrect = t.goal_correct + 1;
          sendGoalData(
            targetId,
            t.description,
            updatedCorrect,
            t.goal_incorrect,
            t.trials,
            t.comment,
            "passed",
          );
          return { ...t, goal_correct: updatedCorrect };
        }
        return t;
      }),
    );
  };

  const handleIncorrect = async (targetId: string) => {
    setTargetsState((prev: any) =>
      prev.map((t: any) => {
        if (t.id === targetId) {
          const updatedIncorrect = t.goal_incorrect + 1 || 0;
          sendGoalData(
            targetId,
            t.description,
            t.goal_correct,
            updatedIncorrect,
            t.trials,
            t.comment,
            "failed",
          );
          return { ...t, goal_incorrect: updatedIncorrect };
        }
        return t;
      }),
    );
  };

  const handleCommentChange = (targetId: string, comment: string) => {
    setTargetsState((prev: any) =>
      prev.map((t: any) => (t.id === targetId ? { ...t, comment } : t)),
    );
  };

  const sendGoalData = async (
    goalId: string,
    goalName: string,
    goal_correct: number,
    goal_incorrect: number,
    trials: number,
    goal_comment: string,
    goal_status: "passed" | "failed",
  ) => {
    const accuracy =
      goal_correct + goal_incorrect > 0
        ? Math.round((goal_correct / (goal_correct + goal_incorrect)) * 100)
        : 0;

    const payload = {
      session_notes: "",
      session_behavior_observed: "",
      goals_data: [
        {
          goal_id: goalId,
          goal_name: goalName,
          goal_comment: !goal_comment ? "" : goal_comment,
          goal_trials: trials,
          goal_correct: goal_correct,
          goal_incorrect: goal_incorrect,
          goal_accuracy: accuracy,
          goal_status: goal_status,
        },
      ],
    };

    try {
      const resp = await addTherapistLearnerSessionData({
        id: session?.id,
        data: payload,
      }).unwrap();
      if (resp?.success) {
        toast.success(`Goal "${goalName}" updated successfully`);
        fetchAgainSession();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message || "Error!";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (newData && newData.length > 0) {
      const updatedTargets: TargetWithState[] = newData?.map((t) => ({
        ...t,
        goal_correct: t.correct ?? 0,
        goal_incorrect: t.incorrect ?? 0,
        comment: t?.comment,
      }));
      setTargetsState(updatedTargets);
    } else {
      setTargetsState([]);
    }
  }, [newData]);

  return (
    <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary max-h-[calc(100vh-150px)] overflow-y-auto scrollbar-hide">
      <h2 className="text-xl font-bold text-content-heading mb-6">
        Target Data Collection
      </h2>

      {targetsState.length === 0 ? (
        <div className="flex flex-col justify-center items-center h-[60vh]">
          <p className="text-lg font-medium text-gray-400">
            No target data found
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {targetsState.map((target: any) => {
            const isTrialsEqual = !newData
              ? true
              : target?.correct + target?.incorrect === target?.trials
                ? true
                : false;
            return (
              <>
                <div
                  key={target.id}
                  className="border-border-primary border box_shadow_primary rounded-xl p-4 pb-6"
                >
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-content-heading">
                      {target.description}
                    </p>
                    <p
                      className={`${session?.status?.toLowerCase() === "completed" ? "bg-green-100 text-green-600" : "bg-blue-50 text-blue-600"} px-3 rounded-full text-sm`}
                    >
                      {session?.status?.toLowerCase() === "in_progress"
                        ? "In progress"
                        : session?.status?.toLowerCase()}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
                    <div className="bg-parent-primary-50 rounded-lg p-3">
                      <p className="text-xs text-parent-primary font-medium mb-1">
                        Trials
                      </p>
                      <p className="text-base font-semibold text-content-heading">
                        {target.trials}
                      </p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-xs text-blue-500 font-medium mb-1">
                        Correct
                      </p>
                      <p className="text-base font-semibold text-content-heading">
                        {target?.goal_correct}
                      </p>
                    </div>
                    <div className="bg-[#FF00041A] rounded-lg p-3">
                      <p className="text-xs text-red-500 font-medium mb-1">
                        Incorrect
                      </p>
                      <p className="text-base font-semibold text-content-heading">
                        {target?.goal_incorrect}
                      </p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-3">
                      <p className="text-xs text-orange-500 font-medium mb-1">
                        Accuracy
                      </p>
                      <p className="text-base font-semibold text-content-heading">
                        {target.goal_correct + target.goal_incorrect > 0
                          ? Math.round(
                              (target.goal_correct /
                                (target.goal_correct + target.goal_incorrect)) *
                                100,
                            )
                          : 0}
                        %
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mb-4">
                    <button
                      onClick={() => handleCorrect(target.id)}
                      disabled={
                        session?.status === "COMPLETED" ||
                        session?.status === "PENDING" ||
                        isTrialsEqual === true
                          ? true
                          : false
                      }
                      className={`flex-1 ${
                        session?.status === "COMPLETED" ||
                        isTrialsEqual === true
                          ? " opacity-50 bg-therapist-primary text-white hover:bg-therapist-primary-dark cursor-not-allowed!"
                          : "bg-therapist-primary hover:bg-therapist-primary-dark text-white"
                      }     rounded-lg px-4 py-2.5 font-semibold flex items-center justify-center gap-2 transition-colors`}
                    >
                      <CheckIcon
                        width={16}
                        height={16}
                        className="text-white"
                      />
                      Correct
                    </button>
                    <button
                      onClick={() => handleIncorrect(target.id)}
                      disabled={
                        session?.status === "COMPLETED" ||
                        session?.status === "PENDING" ||
                        isTrialsEqual === true
                          ? true
                          : false
                      }
                      className={`flex-1 border-2 ${
                        session?.status === "COMPLETED" ||
                        isTrialsEqual === true
                          ? "border-[#E84648] text-[#E84648] opacity-30 cursor-not-allowed!"
                          : "border-[#E84648] text-[#E84648] hover:bg-red-50 "
                      }    rounded-lg px-4 py-2.5 font-semibold flex items-center justify-center gap-2 transition-colors`}
                    >
                      <X size={18} />
                      Incorrect
                    </button>
                  </div>

                  {/* Comments */}
                  <div>
                    <label className="block text-sm font-medium text-content-heading mb-2">
                      Comments
                    </label>
                    <textarea
                      placeholder="Add notes about this target"
                      disabled={
                        session?.status === "COMPLETED" || isTrialsEqual
                          ? true
                          : false
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 placeholder:text-content-body-light focus:outline-none focus:ring-2 focus:ring-[#00A687] focus:border-transparent resize-none"
                      rows={2}
                      value={target.comment}
                      onChange={(e) =>
                        handleCommentChange(target.id, e.target.value)
                      }
                    />
                  </div>
                </div>
              </>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TargetDataCollection;
