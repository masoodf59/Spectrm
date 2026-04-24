import StatusBadge from "@/components/ui/StatusBadge";
import { formatDate } from "@/utils/dateUtils";
import { formatInTimeZone } from "date-fns-tz";

export type Schedule = {
  id: number;
  name: string;
  date: string;
  duration: string;
  room: string;
  status: "Confirmed";
};
function WeekSchedule({ ScheduleList }: any) {
  const getStatusChipStyles = (status: any) => {
    const styles = {
      confirmed: "bg-green-100 text-green-800 border border-green-300 text-sm",
      pending:
        "bg-yellow-100 text-yellow-800 border border-yellow-300 text-sm ",
      cancelled: "bg-red-100 text-red-800 border border-red-300 text-sm",
      completed: "bg-blue-100 text-blue-800 border border-blue-300 text-sm",
    };
    return styles[status];
  };

  console.log(ScheduleList, "jkfdghklfhjgfkljhlgkjh");
  const formatTime = (date: Date | string): string => {
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };
  return (
    <div className="space-y-3">
      {ScheduleList?.length === 0 && (
        <div className="items-center h-[30vh] flex justify-center ">
          <p className="text-md text-gray-500">No week's schedule</p>
        </div>
      )}
      {ScheduleList?.map((item: any, ind: number) => (
        <div
          key={item.id}
          className="bg-white border border-gray-300 rounded-xl p-4 flex justify-between items-center"
        >
          <div>
            <h3 className="font-semibold text-sm">{item?.child?.kid_name}</h3>
            <p className="text-xs text-gray-500">
              {formatInTimeZone(item?.start_date, "UTC", "yyyy/MM/dd")} at{" "}
              {formatInTimeZone(item?.start_date, "UTC", "hh:mm a")}
            </p>
            <p className="text-xs text-gray-400">
              {item.duration} {"minutes session"} • {item.location}
            </p>
          </div>
          <p
            className={`${getStatusChipStyles(item?.status?.toLowerCase())} px-2 rounded-full pb-1`}
          >
            {item?.status?.toLowerCase()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default WeekSchedule;
