// import { useGetTherapistLearnersQuery } from "@/services/therapistServices";
import { dummyUser } from "@/assets/icons";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { useGetTherapistLearnersListDataQuery } from "@/services/therapistServices";
import { EyeIcon } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

type Learner = {
  id: number;
  name: string;
  age: number;
  activeGoals: number;
  completedGoals: number;
  progress: number;
  color: string;
  avatar: string;
};

const MyLearners: React.FC = () => {
  const navigate = useNavigate();
  const {
    data: LearnersList,
    isLoading,
    isError,
  } = useGetTherapistLearnersListDataQuery({
    status: "",
    search: "",
  });

  const newData = LearnersList?.payload
    ?.slice(0, 4)
    ?.map((val: any, index: number) => {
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
        activeGoals: val?.active_goals,
        completedGoals: val?.completed_goals,
        progress: val?.progress,
        color: colors[index % colors.length],
        avatar: val?.image,
      };
    });

  return (
    <div className="bg-white rounded-2xl shadow p-5 w-full font-dm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-content-heading">
          My Learners
        </h2>

        {newData?.length > 0 && (
          <button
            className="flex items-center gap-2 bg-therapist-primary text-white text-sm font-semibold px-4 py-2 rounded-lg"
            onClick={() => navigate("/therapist/learners")}
          >
            <EyeIcon width="16" height="16" className="text-white" />
            View All
          </button>
        )}
      </div>

      {newData?.length > 0 ? (
        <div className="space-y-4">
          {newData?.map((learner: Learner) => (
            <div
              key={learner.id}
              className="border border-border-primary box_shadow_primary rounded-xl p-4"
            >
              {/* Top Section */}
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <img
                    src={GetFullImageUrl(learner.avatar, dummyUser)}
                    alt={learner.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />

                  <div className="w-full">
                    <p className="text-sm font-semibold text-content-heading">
                      {learner.name}
                    </p>
                    <p className="text-sm text-content-body">
                      Age {learner.age}
                    </p>
                    <p className="text-sm text-content-body-light mt-1">
                      {learner.activeGoals || 0} Active Goals •{" "}
                      {learner.completedGoals || 0} Completed
                    </p>
                  </div>
                </div>

                <button
                  className="flex items-center gap-1 border text-xs font-semibold rounded-lg px-3 py-1.5"
                  onClick={() => navigate("/therapist/learners")}
                >
                  <EyeIcon width="16" height="16" className="" />
                  View
                </button>
              </div>
              {/* Progress */}
              <div className="mt-4 ml-13">
                <div className="flex justify-between text-xs text-content-body-light mb-1">
                  <span>Progress</span>
                  <span>{learner.progress || 0}%</span>
                </div>

                <div className="w-full h-2 bg-border-primary rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${learner.color}`}
                    style={{ width: `${learner.progress || 0}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[58vh]">
          <p className="text-gray-400 font-medium text-lg">
            Learners not found
          </p>
        </div>
      )}
    </div>
  );
};

export default MyLearners;
