// SelectableLearners.tsx
import { dummyUser } from "@/assets/icons";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { useGetAllLearnersQuery, useGetAllTherapistsQuery } from "@/services";
import { useCallback, useEffect, useState } from "react";

const LearnerCardSkeleton = () => {
  return (
    <div className="border border-gray-200 rounded-xl p-4 flex gap-4 items-start animate-pulse bg-white">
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

// export default LearnerCardSkeleton;

export default function AssignLearners({
  setSelectLearner,
  selectedLearner,
  therapistId,
}: any) {
  const {
    data,
    refetch,
    isLoading: learnerLoading,
  } = useGetAllLearnersQuery({
    limit: 100,
    page: 1,
    status: "",
    name: "",
  });
  const limit = 100;
  const {
    data: allTherapists,
    isLoading,
    refetch: refetchAllTherapists,
  } = useGetAllTherapistsQuery(
    {
      page: 1,
      limit,
      status: "",
      name: "",
    },
    {
      skip: !therapistId,
    },
  );
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const AllLearnersList = data?.payload?.records || [];
  const AllTherapistsData = allTherapists?.payload?.records;

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setSelectLearner((prev: any) =>
      prev.includes(id)
        ? prev.filter((item: any) => item !== id)
        : [...prev, id],
    );
  };

  const getTherapistNames = (assignedIds: number[]) => {
    if (!assignedIds?.length || !AllTherapistsData?.length) return [];

    return AllTherapistsData.filter((therapist: any) =>
      assignedIds.includes(therapist.id),
    ).map((therapist: any) => therapist.name);
  };

  const getChildArray = useCallback(() => {
    if (therapistId) {
      const result = AllTherapistsData?.filter(
        (val: any) => val?.id === therapistId,
      )?.map((val: any) => val?.child);

      return result;
    }
  }, [therapistId, AllTherapistsData]);

  useEffect(() => {
    if (!therapistId) return;
    const childArray = getChildArray();
    if (!childArray?.length) return;

    const childIds = childArray[0]?.map((child: any) => child.id);
    const matchedLearnerIds = AllLearnersList.filter((learner: any) =>
      childIds?.includes(learner.id),
    ).map((learner: any) => learner.id);

    setSelectedIds(matchedLearnerIds);

    setSelectLearner(matchedLearnerIds);
  }, [therapistId, AllLearnersList]);

  useEffect(() => {
    refetch();
    refetchAllTherapists();
  }, [therapistId]);

  return (
    <>
      {AllLearnersList?.length > 0 || learnerLoading === false ? (
        <div className="max-w-xl mx-auto space-y-3 h-[50vh] overflow-y-scroll scrollbar-hide">
          {AllLearnersList?.map((learner: any) => {
            const isSelected = selectedIds.includes(learner.id);

            return (
              <div
                key={learner.id}
                onClick={() => toggleSelect(learner.id)}
                className={`cursor-pointer border rounded-xl p-4 flex gap-4 items-start transition
                ${
                  isSelected
                    ? "border-blue-400 bg-blue-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                {/* Checkbox */}
                <div className="pt-1">
                  <div
                    className={`w-5 h-5 rounded flex items-center justify-center border
                    ${
                      isSelected
                        ? "bg-blue-500 border-blue-500"
                        : "border-gray-300"
                    }`}
                  >
                    {isSelected && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Avatar */}
                <img
                  src={GetFullImageUrl(learner?.learner?.image, dummyUser)}
                  className="w-10 h-10 rounded-full"
                  alt={learner?.name}
                />

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-sm font-semibold">{learner?.kid_name}</h3>
                  <p className="text-sm text-gray-500">{learner.daigonsis}</p>

                  <p className="text-sm text-gray-500 mt-1">
                    {learner.goals || 0} active goals
                    <span className="mx-2">•</span>
                    Currently with:{" "}
                    {getTherapistNames(learner?.assigned_therapist)?.length
                      ? getTherapistNames(learner?.assigned_therapist)?.join(
                          ", ",
                        )
                      : "Not assigned"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : learnerLoading === true ? (
        <>
          <div className="max-w-xl mx-auto space-y-3">
            <div className="max-w-xl mx-auto space-y-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <LearnerCardSkeleton key={index} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col justify-center items-center h-[20vh]">
          <p className="text-lg text-gray-400 font-medium">Learner not found</p>
        </div>
      )}
    </>
  );
}
