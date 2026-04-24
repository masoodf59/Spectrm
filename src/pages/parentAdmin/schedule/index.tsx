import React, { useEffect, useState } from "react";
import ScheduleHeader from "./features/ScheduleHeader";
import SelectChild from "./features/SelectChild";
import ScheduleQuickStats from "./features/ScheduleQuickStats";
import ScheduleList from "./features/ScheduleList";
import {
  useGetAllChildrenOfParentQuery,
  useGetParentChildDetailQuery,
} from "@/services";
import { formatInTimeZone } from "date-fns-tz";
import { format } from "date-fns";

const ParentSchedule: React.FC = () => {
  const [selectedChild, setSelectedChild] = useState<any>(null);

  const { data: getAllChildren } = useGetAllChildrenOfParentQuery();
  const childData = getAllChildren?.payload;
  const { data: childDetail } = useGetParentChildDetailQuery(
    {
      id: selectedChild?.id,
    },
    { skip: !selectedChild?.id },
  );

  const sessionList = childDetail?.payload?.schedule?.map((val: any) => {
    console.log(val, "jkdfhkghklfhkljfgkl");
    return {
      id: val?.id,
      date: formatInTimeZone(val?.start_date, "UTC", "EEEE, MMMM d, yyyy"),
      day: format(val?.start_date, "EEEE"),
      time: format(val?.start_date, "hh:mm a"),
      duration: Math.round(val?.duration) + "minutes",
      therapist: val?.therapist?.name,
      child_name: selectedChild?.name,
      location: val?.location,
      status:
        val?.status?.toLowerCase() === "rejected"
          ? "Cancelled"
          : val?.status?.toLowerCase() === "accepted"
            ? "Confirmed"
            : val?.status?.toLowerCase(),
      sessionType: val?.session_type,
    };
  });

  useEffect(() => {
    if (childData?.length > 0) {
      setSelectedChild(childData[0]);
    }
  }, [childData]);
  return (
    <div className="space-y-4">
      <ScheduleHeader />
      <SelectChild
        childrenData={childData}
        selectedChild={selectedChild}
        setSelectedChild={setSelectedChild}
      />
      <ScheduleQuickStats statsList={childDetail?.payload?.stats} />
      <ScheduleList scheduleDataList={sessionList} />
    </div>
  );
};

export default ParentSchedule;
