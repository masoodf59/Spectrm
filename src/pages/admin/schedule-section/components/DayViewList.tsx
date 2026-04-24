import React, { useState } from "react";
import {
  Bell,
  CircleCheck,
  Clock,
  MapPin,
  SquarePen,
  StickyNote,
  User,
} from "lucide-react";
import { cn } from "@/utils/cn";
import type { CalendarEvent, AppointmentStatus } from "../types/calendar.types";
import { Button, FormSelect, Modal, useToastContext } from "@/components";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { GpsIcon } from "@/assets/svgIcons";
import { formatDate } from "@/utils/dateUtils";
import StatusBadge from "@/components/ui/StatusBadge";
import EditSession from "../../forms/EditSession";
import {
  useGetSingleSessionDetailQuery,
  useSendSessionReminderMutation,
} from "@/services";
import { convertLocalTimeToTimezone, formattedTime } from "@/utils/helpers";
import { useSelector } from "react-redux";
import { format } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";

interface DayViewListProps {
  events: CalendarEvent[];
  selectedDate: Date;
  refetchAllSessions?: any;
}

const DayViewList: React.FC<DayViewListProps> = ({
  events,
  selectedDate,
  refetchAllSessions,
}) => {
  const [open, setOpen] = useState(false);
  const [openEditSession, setOpenEditSession] = useState(false);
  const [eventData, setEventData] = useState<any>(null);
  const [sendSessionReminder] = useSendSessionReminderMutation();
  const toast = useToastContext();

  const { data: eventDataDetail } = useGetSingleSessionDetailQuery(
    {
      id: Number(eventData?.id),
    },
    {
      skip: !eventData?.id,
    },
  );

  const formatDuration = (duration?: number): string => {
    if (!duration) return "";
    return `(${duration?.toFixed(0)} min)`;
  };

  const getStatusChipStyles = (status: AppointmentStatus) => {
    const styles = {
      Confirmed: "bg-green-100 text-[#00A687] border border-[#00A687] text-sm",
      pending: "bg-[#FFF7E9] text-[#FFB020] border border-[#FFE7BA] text-sm ",
      Cancelled: "bg-red-100 text-red-800 border border-red-300 text-sm",
      completed: "bg-blue-100 text-blue-600 border border-blue-300 text-sm",
      "In Progress":
        "bg-green-50 text-green-400 border border-green-300 text-sm",
    };
    return styles[status];
  };

  const getStatusBorderColor = (status: AppointmentStatus): string => {
    const colors = {
      Confirmed: "border-l-6 border-l-green-500 border-green-300",
      pending: "border-l-6 border-l-yellow-500 border-yellow-300",
      Cancelled: "border-l-6 border-l-red-500 border-red-300",
      completed: "border-l-6 border-l-blue-500 border-blue-300",
      "In Progress": "border-l-6 border-l-green-200 border-green-300",
    };
    return colors[status];
  };

  const filteredEvents = events?.filter((event) => {
    const eventDate = new Date(event.start);
    const selected = new Date(selectedDate);

    return (
      eventDate.getUTCDate() === selected.getUTCDate() &&
      eventDate.getUTCMonth() === selected.getUTCMonth() &&
      eventDate.getUTCFullYear() === selected.getUTCFullYear()
    );
  });

  if (filteredEvents?.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <p>No appointments scheduled for this day</p>
      </div>
    );
  }
  const handleSendReminder = async () => {
    try {
      const resp = await sendSessionReminder({ id: eventData?.id });
      if (resp) {
        toast.success("Reminder send successfully");
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message
        ? error?.data?.message
        : error?.message;
      toast.error(errorMessage);
    }
  };
  const handleViewDay = (val: any) => {
    setEventData(val);
    setOpen(true);
  };

  const handleEdit = () => {
    setOpen(false);
    setOpenEditSession(true);
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      <Modal
        isOpen={openEditSession}
        onClose={() => setOpenEditSession(false)}
        size="xl"
        title="Edit Session"
        description="Update the schedule"
      >
        <EditSession
          setOpen={setOpenEditSession}
          eventData={eventDataDetail?.payload}
          refetchAllSessions={refetchAllSessions}
        />
      </Modal>
      {filteredEvents?.map((event: any) => {
        const formattedTimeValue = formattedTime({ isoTime: event?.start });
        const duration = formatDuration(event.duration);

        return (
          <div
            key={event.id}
            onClick={() => handleViewDay(event)}
            className={cn(
              "bg-white rounded-xl border shadow-sm hover:shadow-md transition-shadow cursor-pointer p-4 sm:p-5",
              getStatusBorderColor(event.status),
            )}
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-3 flex-wrap">
                  {formattedTimeValue && (
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-[#B5B5B5]" />
                      <span className="text-sm font-semibold text-[#1F1F1F]">
                        {formattedTimeValue} {duration}
                      </span>
                    </div>
                  )}
                  <span
                    className={cn(
                      "inline-flex items-center px-2 py-[2.5px] rounded-full text-xs font-medium",
                      getStatusChipStyles(event.status),
                    )}
                  >
                    {event.status.charAt(0).toUpperCase() +
                      event.status.slice(1)}
                  </span>
                </div>

                {/* Patient and Practitioner */}
                <div className="flex items-center gap-2 text-gray-900">
                  <User className="w-4 h-4 text-[#B5B5B5] flex-shrink-0" />
                  <span className="text-sm font-medium">
                    {event.patientName}{" "}
                    <span className="!text-[#B5B5B5]">
                      with {event.practitionerName}
                    </span>
                  </span>
                </div>

                {/* Location */}
                {event.location && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <GpsIcon
                      className="w-4 h-4  flex-shrink-0"
                      fill="#B5B5B5"
                    />
                    <span className="text-sm">{event.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        isClosIconShow={false}
      >
        <div className="flex items-center justify-between bg-gray-50 py-3 px-2 rounded-lg">
          <div className="flex items-center justify-between w-full">
            <p className="text-gray-600 text-md">Current Status</p>
            <p
              className={`${getStatusChipStyles(
                eventData?.status,
              )} mt-1 text-center rounded-full font-semibold w-fit px-3 pb-[3px]`}
            >
              {eventData?.status}
            </p>
          </div>
        </div>
        <div className="flex justify-center mt-5 gap-4">
          <div className="p-5 border border-pink-700 rounded-2xl bg-pink-100  w-[45%]">
            <p className="text-lg font-semibold">Learner</p>
            <div className="flex items-center gap-3 mt-5">
              <img
                src={GetFullImageUrl("", dummyUser)}
                style={{ width: 40, height: 40, borderRadius: "50%" }}
                alt=""
              />
              <div>
                <p className="text-md font-semibold">
                  {eventData?.patientName}
                </p>
                <p className="text-sm text-gray-600">Austin spectrm disorder</p>
              </div>
            </div>
          </div>
          <div className="p-5 border border-green-400 rounded-2xl bg-green-50 w-[45%]">
            <p className="text-lg font-semibold">Therapist</p>
            <div className="flex items-center gap-3 mt-5">
              <img
                src={GetFullImageUrl("", dummyUser)}
                style={{ width: 40, height: 40, borderRadius: "50%" }}
                alt=""
              />
              <div>
                <p className="text-md font-semibold">
                  {eventData?.practitionerName}
                </p>
                <p className="text-sm text-gray-600">BCBA</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between mt-5 px-5">
          <div>
            <p className="text-gray-500 font-medium text-md">Time</p>
            <p className="text-gray-900 font-medium text-md">
              {formattedTime({ isoTime: eventData?.start })}
            </p>
          </div>
          <div>
            <p className="text-gray-500 font-medium text-md">Duration</p>
            <p className="text-gray-900 font-medium text-md">
              {eventData?.duration?.toFixed(0)} minutes
            </p>
          </div>
          <div>
            <p className="text-gray-500 font-medium text-md">Location</p>
            <p className="text-gray-900 font-medium text-md">
              {eventData?.location}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 justify-center mt-5">
          <button
            className="px-5 w-[45%] py-2 flex items-center gap-2 justify-center rounded-lg border border-gray-300 text-md "
            onClick={handleSendReminder}
          >
            <Bell className="w-5 h-5" /> Send Reminder
          </button>
          <button className="px-5 w-[45%] py-2 flex items-center gap-2 justify-center rounded-lg border border-gray-300 text-md ">
            <StickyNote className="w-5 h-5" /> View Progress Notes{" "}
          </button>
        </div>
        <div className="flex items-center gap-3 justify-end mt-5">
          <p
            className="text-md font-medium text-red-500 cursor-pointer"
            onClick={() => setOpen(false)}
          >
            Cancel
          </p>
          {eventData?.status === "pending" && (
            <button
              className="border rounded-md flex items-center justify-center gap-3 font-medium px-5 py-2"
              onClick={handleEdit}
            >
              {" "}
              <SquarePen className="w-5 h-5" />
              Edit
            </button>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default DayViewList;
