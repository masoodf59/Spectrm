import React, { useCallback, useEffect, useState } from "react";
import { FormSelect } from "@/components";
import { SelectOption } from "@/types";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { useGetTherapistLearnersListDataQuery } from "@/services/therapistServices";
import { format, formatDate } from "date-fns";
import { formattedTime } from "@/utils/helpers";

const SessionInfo = ({
  selectedLearner,
  setSelectedLearner,
  therapistSessions,
  setCurrentLearnerData,
}: any) => {
  const {
    data: LearnersList,
    isLoading,
    isError,
  } = useGetTherapistLearnersListDataQuery({
    status: "",
    search: "",
  });

  const learnerOptions = LearnersList?.payload?.map((val: any) => {
    return {
      label: val?.name,
      value: val?.id,
    };
  });

  const currentLearner = useCallback(
    LearnersList?.payload?.filter((val: any) => val?.id === selectedLearner) ??
      [],
    [LearnersList, selectedLearner],
  );

  useEffect(() => {
    if (LearnersList?.payload?.length && !selectedLearner) {
      setSelectedLearner(LearnersList?.payload[0]?.id);
    }
    if (currentLearner) {
      setCurrentLearnerData(currentLearner);
    }
  }, [LearnersList, selectedLearner, setSelectedLearner, currentLearner]);

  return (
    <div className="bg-white rounded-xl p-4 border border-border-primary box_shadow_primary mb-6">
      <h2 className="text-xl font-bold text-content-heading mb-4">
        Session Info
      </h2>

      {/* Learner Dropdown */}
      <div className="mb-3">
        <FormSelect
          name="learner"
          value={selectedLearner}
          onChange={(e: any) => setSelectedLearner(e.target.value)}
          options={learnerOptions}
          placeholder="Select Learner"
          className="w-full"
        />
        {therapistSessions?.payload !== null ? (
          <>
            <div className="flex justify-between items-center mt-3">
              <p className="font-semibold text-sm ">Start Time</p>
              <p className="font-medium text-sm">
                {therapistSessions?.payload
                  ? formattedTime({
                      isoTime: therapistSessions?.payload?.start_time,
                    })
                  : ""}
              </p>
            </div>
            <div className="flex justify-between items-center mt-3">
              <p className="font-semibold text-sm ">End Time</p>

              <p className="font-medium text-sm">
                {therapistSessions?.payload
                  ? formattedTime({
                      isoTime: therapistSessions?.payload?.end_time,
                    })
                  : ""}
              </p>
            </div>
          </>
        ) : (
          ""
        )}
      </div>

      {/* Learner Card */}
      <div className="border-border-primary border-t py-4 flex items-center gap-4">
        <img
          src={GetFullImageUrl(currentLearner[0]?.image, dummyUser)}
          alt={""}
          className="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0"
        />
        <div>
          <h3 className="text-sm font-semibold text-content-heading">
            {currentLearner[0]?.name}
          </h3>
          <p className="text-xs text-content-body-light">
            Age {currentLearner[0]?.age}
          </p>
        </div>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-3">
        <div className="bg-icon-septenary rounded-lg px-4 py-3 flex-1">
          <p className="text-xs font-medium text-pink-600 mb-1">Active Goals</p>
          <p className="text-xs font-normal text-content-heading">
            {currentLearner[0]?.active_goals}
          </p>
        </div>
        <div className="bg-blue-100 rounded-lg px-4 py-3 flex-1">
          <p className="text-xs font-medium text-blue-500 mb-1">Diagnosis</p>
          <p className="text-xs font-normal text-content-heading">
            {currentLearner[0]?.diagnosis}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SessionInfo;
