import React, { useEffect, useMemo, useState } from "react";
import { Clock } from "lucide-react";
import { cn } from "@/utils/cn";
import { Button, useToastContext } from "@/components";
import { useUpdateClinicHoursMutation } from "@/services";
import { parseISO } from "date-fns";
import { format } from "date-fns";
import { toZonedTime, fromZonedTime } from "date-fns-tz";

interface OperatingHours {
  day_of_week: string;
  is_open: boolean;
  start_time: string;
  end_time: string;
  id?: number;
}

const convertTo24Hour = (time12h: string): string => {
  if (!time12h) return "";
  const [time, modifier] = time12h.split(" ");
  let [hours, minutes] = time.split(":");

  if (hours === "12") hours = "00";
  if (modifier === "PM") hours = String(Number(hours) + 12);

  return `${hours.padStart(2, "0")}:${minutes}`;
};

const convertTo12Hour = (time24h: string): string => {
  if (!time24h) return "";
  const [hours, minutes] = time24h.split(":");
  const h = Number(hours);
  const modifier = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;
  return `${hour12}:${minutes} ${modifier}`;
};

const time12hToISO = (time12h: string, timeZone: string): string => {
  if (!time12h) return "";

  const [time, modifier] = time12h.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

  if (modifier === "PM" && hours !== 12) hours += 12;
  if (modifier === "AM" && hours === 12) hours = 0;

  const localDate = new Date(1970, 0, 1, hours, minutes, 0);

  // ✅ Converts time in given TZ → UTC
  const utcDate = fromZonedTime(localDate, timeZone);

  return utcDate.toISOString();
};

/* -------------------- Component -------------------- */

const WorkingHoursTab: React.FC<{ data: any; refetch: () => void }> = ({
  data,
  refetch,
}) => {
  const toast = useToastContext();
  const [updateClinicHours, { isLoading }] = useUpdateClinicHoursMutation();
  const timeZone = data?.time_zone || "UTC";

  /* -------- Transform API → UI (Timezone aware) -------- */

  const initialOperatingHours: OperatingHours[] = useMemo(() => {
    return (
      data?.clinicAvailibilities?.map((val: any) => {
        const startUtc = parseISO(val.start_time);
        const endUtc = parseISO(val.end_time);

        const zonedStart = toZonedTime(startUtc, timeZone);
        const zonedEnd = toZonedTime(endUtc, timeZone);

        return {
          day_of_week:
            val.day_of_week === 1
              ? "Monday"
              : val.day_of_week === 2
                ? "Tuesday"
                : val.day_of_week === 3
                  ? "Wednesday"
                  : val.day_of_week === 4
                    ? "Thursday"
                    : val.day_of_week === 5
                      ? "Friday"
                      : val.day_of_week === 6
                        ? "Saturday"
                        : "Sunday",
          is_open: val.is_open,
          id: val.id,
          start_time: format(zonedStart, "h:mm a"),
          end_time: format(zonedEnd, "h:mm a"),
        };
      }) ?? []
    );
  }, [data, timeZone]);

  const [operatingHours, setOperatingHours] = useState<OperatingHours[]>([]);

  useEffect(() => {
    setOperatingHours(initialOperatingHours);
  }, [initialOperatingHours]);

  /* -------------------- Handlers -------------------- */

  const handleToggleDay = (index: number) => {
    const updated = [...operatingHours];
    updated[index].is_open = !updated[index].is_open;

    if (!updated[index].is_open) {
      updated[index].start_time = "";
      updated[index].end_time = "";
    } else {
      updated[index].start_time = "8:00 AM";
      updated[index].end_time = "9:00 PM";
    }

    setOperatingHours(updated);
  };

  const handleTimeChange = (
    index: number,
    field: "start_time" | "end_time",
    value: string,
  ) => {
    const updated = [...operatingHours];
    updated[index][field] = convertTo12Hour(value);
    setOperatingHours(updated);
  };

  const handleSubmit = async () => {
    try {
      const dayMap: Record<string, number> = {
        Monday: 1,
        Tuesday: 2,
        Wednesday: 3,
        Thursday: 4,
        Friday: 5,
        Saturday: 6,
        Sunday: 7,
      };

      const payload = {
        availabilities: operatingHours.map((item) => ({
          id: item.id,
          is_open: item.is_open,
          day_of_week: dayMap[item.day_of_week],
          start_time: time12hToISO(item.start_time, timeZone),
          end_time: time12hToISO(item.end_time, timeZone),
        })),
      };

      const resp = await updateClinicHours({
        id: data?.id,
        data: payload,
      }).unwrap();

      if (resp?.success) {
        toast.success("Working hours updated successfully");
        refetch();
      }
    } catch (error: any) {
      toast.error(
        error?.message || error?.data?.message || "Something went wrong",
      );
    }
  };

  /* -------------------- UI -------------------- */

  return (
    <div className="space-y-5 rounded-xl bg-white p-5 shadow mt-5">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 bg-pink-100 rounded-full flex items-center justify-center">
          <Clock className="w-5 h-5 text-pink-700" />
        </div>
        <div>
          <h2 className="font-semibold">Operating Hours</h2>
          <p className="text-sm text-gray-600">
            Set your clinic working hour's for each day of the week
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {operatingHours.map((hours, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-[14px] p-4 flex flex-wrap items-center gap-4"
          >
            <input
              type="checkbox"
              checked={hours.is_open}
              onChange={() => handleToggleDay(index)}
              className="h-5 w-5"
            />

            <span className="font-medium w-24">{hours.day_of_week}</span>

            {hours.is_open && (
              <>
                <input
                  type="time"
                  value={convertTo24Hour(hours.start_time)}
                  onChange={(e) =>
                    handleTimeChange(index, "start_time", e.target.value)
                  }
                  className=" rounded-lg px-4 py-1.5 bg-[#F3F3F5]"
                />

                <span>to</span>

                <input
                  type="time"
                  value={convertTo24Hour(hours.end_time)}
                  onChange={(e) =>
                    handleTimeChange(index, "end_time", e.target.value)
                  }
                  className="rounded-lg px-4 py-1.5 bg-[#F3F3F5]"
                />
              </>
            )}

            <span
              className={cn(
                " text-xs px-3 py-1 rounded-full",
                hours.is_open
                  ? "bg-green-100 text-green-800 border border-green-500"
                  : "bg-red-100 text-red-800 border border-red-500",
              )}
            >
              {hours.is_open ? "Open" : "Closed"}
            </span>
          </div>
        ))}
      </div>

      <div className="text-right ">
        <Button
          loading={isLoading}
          className="rounded-lg font-medium font-dm"
          disabled={isLoading}
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </div>
    </div>
  );
};

export default WorkingHoursTab;
