import { dummyUser } from "@/assets/icons";
import { ProfileDeleteIcon } from "@/assets/svgIcons";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";

const LearnerCardSkeleton = () => {
  return (
    <div className="border border-gray-200 rounded-xl p-4 mt-5 flex gap-4 items-start animate-pulse bg-white">
      {/* Checkbox */}
      <div className="pt-1">
        <div className="w-5 h-5 rounded border border-gray-300 bg-gray-200" />
      </div>

      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-gray-300" />

      {/* Info */}
      <div className="flex-1 space-y-2">
        <div className="h-4 w-32 bg-gray-300 rounded" />
        <div className="h-3 w-40 bg-gray-200 rounded" />
        <div className="h-3 w-64 bg-gray-200 rounded" />
      </div>
    </div>
  );
};
function ActiveLearners({ LearnersList, handleSubmit, isLoading }: any) {
  const progressColors = ["bg-green-500", "bg-purple-500", "bg-pink-500"];
  return (
    <div className="space-y-4">
      {LearnersList?.length === 0 && isLoading === false && (
        <div className="items-center h-[30vh] flex justify-center">
          <p className="text-md  text-gray-500">Not active learners</p>
        </div>
      )}
      {isLoading === true ? (
        <>
          {Array.from({ length: 5 }).map((_, index) => (
            <LearnerCardSkeleton key={index} />
          ))}
        </>
      ) : (
        ""
      )}
      {LearnersList?.map((learner: any, ind: number) => (
        <div
          key={learner.id}
          className="bg-white rounded-xl border border-gray-300 p-4 space-y-3"
        >
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <img
                src={GetFullImageUrl(learner?.image, dummyUser)}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h3 className="font-semibold text-sm">{learner?.kid_name}</h3>
                <p className="text-sm text-gray-500">{learner?.daigonsis}</p>
                <p className="text-sm text-gray-400 mt-1">
                  {learner.sessions?.length} Sessions • {learner?.goals || 0}{" "}
                  Active Goals
                </p>
              </div>
            </div>

            <button
              className="text-[#FF4D4F] text-sm flex items-center gap-1"
              onClick={() => handleSubmit(learner?.id)}
            >
              <ProfileDeleteIcon fill="#FF4D4F" className="w-4 h-4" /> Remove
            </button>
          </div>
          <div className="w-[90%] mx-13">
            <div className="flex justify-between text-sm text-gray-500">
              <span className="text-sm">Utilization</span>
              <span>{learner?.progress || 0}%</span>
            </div>

            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${
                  progressColors[ind % progressColors.length]
                }`}
                style={{ width: `${learner?.progress || 0}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ActiveLearners;
