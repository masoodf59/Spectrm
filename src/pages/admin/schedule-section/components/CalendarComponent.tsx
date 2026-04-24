import React, { useRef, useEffect, useCallback, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import type {
  EventInput,
  DateSelectArg,
  EventClickArg,
} from "@fullcalendar/core";
import { cn } from "@/utils/cn";
import type {
  CalendarEvent,
  CalendarView,
  AppointmentStatus,
} from "../types/calendar.types";
import { Modal, useToastContext } from "@/components";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { Bell, dummyUser } from "@/assets/icons";
import { SquarePen, StickyNote } from "lucide-react";
import EditSession from "../../forms/EditSession";
import {
  useGetSingleSessionDetailQuery,
  useSendSessionReminderMutation,
} from "@/services";
import { formattedTime } from "@/utils/helpers";

interface CalendarComponentProps {
  events: CalendarEvent[];
  view: CalendarView;
  currentDate: Date;
  onDateChange: (date: Date) => void;
  onViewChange: (view: CalendarView) => void;
  onEventClick?: (event: CalendarEvent) => void;
  onDateSelect?: (start: Date, end: Date) => void;
  refetchAllSessions?: any;
}

const CalendarComponent: React.FC<CalendarComponentProps> = ({
  events,
  view,
  currentDate,
  onDateChange,
  onViewChange,
  onEventClick,
  onDateSelect,
  refetchAllSessions,
}) => {
  const [eventData, setEventData] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const calendarRef = useRef<FullCalendar>(null);
  const [openEditSession, setOpenEditSession] = useState(false);
  const toast = useToastContext();

  const { data: eventDataDetail } = useGetSingleSessionDetailQuery(
    {
      id: Number(eventData?.id),
    },
    {
      skip: !eventData?.id,
    },
  );
  const [sendSessionReminder] = useSendSessionReminderMutation();

  const convertToFullCalendarEvents = (
    events: CalendarEvent[],
  ): EventInput[] => {
    return events?.map((event) => {
      return {
        id: event.id,
        title:
          event.title || `${event.patientName} with ${event.practitionerName}`,
        start: event?.start,
        end: event.end,
        allDay: event.allDay || false,
        backgroundColor: getStatusColor(event?.status)?.bgColor,
        borderColor: getStatusColor(event?.status)?.borderColor,
        textColor: getStatusColor(event?.status)?.textColor,
        extendedProps: {
          ...event.extendedProps,
          status: event.status,
          patientName: event.patientName,
          practitionerName: event.practitionerName,
          location: event.location,
          duration: event.duration,
        },
      };
    });
  };

  const getStatusColor = (status: AppointmentStatus) => {
    const colors = {
      Confirmed: {
        bgColor: "#dcfce7",
        borderColor: "#22c55e",
        textColor: "#166534",
      },
      InProgress: {
        bgColor: "#dcdcfc",
        borderColor: "#2225c5",
        textColor: "#161e65",
      },

      pending: {
        bgColor: "#fef9c3",
        borderColor: "#eab308",
        textColor: "#854d0e",
      },
      Cancelled: {
        bgColor: "#fee2e2",
        borderColor: "#ef4444",
        textColor: "#991b1b",
      },
      completed: {
        bgColor: "#dbeafe",
        borderColor: "#3b82f6",
        textColor: "#1e40af",
      },
    };
    return colors[status];
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    const event = events?.find((e) => e.id === clickInfo.event.id);
    setEventData(event);
    setOpen(true);
  };

  const handleDateSelect = (selectInfo: DateSelectArg) => {
    if (onDateSelect) {
      onDateSelect(selectInfo.start, selectInfo.end);
    }
    selectInfo.view.calendar.unselect();
  };

  const handleDatesSet = useCallback(() => {
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      const currentView = calendarApi.view.type as CalendarView;
      if (currentView !== view) {
        onViewChange(currentView);
      }
      const currentDateObj = calendarApi.getDate();
      onDateChange(currentDateObj);
    }
  }, []);

  const getStatusChipStyles = (status: AppointmentStatus) => {
    const styles = {
      Confirmed: "bg-green-100 text-green-800 border border-green-300 text-sm",
      pending:
        "bg-yellow-100 text-yellow-800 border border-yellow-300 text-sm ",
      Cancelled: "bg-red-100 text-red-800 border border-red-300 text-sm",
      completed: "bg-blue-100 text-blue-600 border border-blue-300 text-sm",
    };
    return styles[status];
  };

  const handleEdit = () => {
    setOpen(false);
    setOpenEditSession(true);
  };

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

  useEffect(() => {
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      calendarApi.changeView(view);
      calendarApi.gotoDate(currentDate);
    }
  }, [view]);

  return (
    <div className="w-full">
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
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView={view}
        initialDate={currentDate}
        events={convertToFullCalendarEvents(events)}
        headerToolbar={false}
        height="auto"
        eventClick={handleEventClick}
        selectable={true}
        select={handleDateSelect}
        datesSet={handleDatesSet}
        dayMaxEvents={3}
        moreLinkClick="popover"
        eventDisplay="block"
        eventTimeFormat={{
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }}
        slotMinTime="08:00:00"
        slotMaxTime="23:59:00"
        timeZone="UTC"
        slotDuration="00:30:00"
        allDaySlot={false}
        weekends={true}
        firstDay={0}
        dayHeaderFormat={{ weekday: "short" }}
        classNames={{
          root: "calendar-root",
          view: "calendar-view",
          header: "calendar-header",
          dayGrid: "calendar-day-grid",
          timeGrid: "calendar-time-grid",
        }}
        eventContent={(eventInfo) => {
          const status = eventInfo.event.extendedProps
            .status as AppointmentStatus;
          const patientName = eventInfo.event.extendedProps
            .patientName as string;
          const time = eventInfo.timeText;

          return (
            <div
              className={cn(
                "px-2 py-1 rounded text-xs font-medium border-l-2",
                status === "Confirmed" &&
                  "bg-green-50 border-green-500 text-green-900",
                status === "pending" &&
                  "bg-yellow-50 border-yellow-500 text-yellow-900",
                status === "Cancelled" &&
                  "bg-red-50 border-red-500 text-red-900",
                status === "completed" &&
                  "bg-blue-50 border-blue-500 text-blue-900",
              )}
            >
              <div className="font-semibold">{time}</div>
              <div className="truncate">{patientName}</div>
            </div>
          );
        }}
      />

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
                eventData?.status === "in_progress"
                  ? "InProgress"
                  : eventData?.status,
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
            className="text-md font-medium text-red-600 cursor-pointer"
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

export default CalendarComponent;
