import React, { useState, useCallback, useEffect } from "react";
import CalendarHeader from "./components/CalendarHeader";
import StatusLegend from "./components/StatusLegend";
import CalendarComponent from "./components/CalendarComponent";
import DayViewList from "./components/DayViewList";
import type { CalendarEvent, CalendarView } from "./types/calendar.types";
import { Button, Modal } from "@/components";
import { Plus } from "lucide-react";
import AddSession from "../forms/AddSession";
import { useGetAllSessionsQuery } from "@/services";
import { formatDate } from "@/utils/dateUtils";
import { useSelector } from "react-redux";

export default function ScheduleIndex() {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [view, setView] = useState<CalendarView>("timeGridDay");
  const [events, setEvents] = useState<any>([]);
  const [openSession, setOpenSession] = useState(false);
  const limit = 100;
  const page = 1;

  const { data, refetch: refetchAllSessions } = useGetAllSessionsQuery({
    limit,
    page,
    dateFilters:
      view === "timeGridDay"
        ? "day"
        : view === "timeGridWeek"
          ? "week"
          : "month",
  });

  const handlePrev = useCallback(() => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      if (view === "dayGridMonth") {
        newDate.setMonth(newDate.getMonth() - 1);
      } else if (view === "timeGridWeek") {
        newDate.setDate(newDate.getDate() - 7);
      } else {
        newDate.setDate(newDate.getDate() - 1);
      }
      return newDate;
    });
  }, [view]);

  const handleNext = useCallback(() => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      if (view === "dayGridMonth") {
        newDate.setMonth(newDate.getMonth() + 1);
      } else if (view === "timeGridWeek") {
        newDate.setDate(newDate.getDate() + 7);
      } else {
        newDate.setDate(newDate.getDate() + 1);
      }
      return newDate;
    });
  }, [view]);

  const handleToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  const handleViewChange = useCallback((newView: CalendarView) => {
    setView(newView);
  }, []);

  const handleDateChange = useCallback((date: Date) => {
    setCurrentDate(date);
  }, []);

  const handleExportCSV = useCallback(() => {
    const headers = [
      "Date",
      "Time",
      "Patient",
      "Practitioner",
      "Location",
      "Status",
      "Duration",
    ];
    const rows = events.map((event: any) => {
      const getDateAndTime = (isoString?: string) => {
        if (!isoString) return { date: "", time: "" };

        try {
          const dateObj = new Date(isoString);

          if (isNaN(dateObj.getTime())) return { date: "", time: "" };

          const year = dateObj.getUTCFullYear();
          const month = String(dateObj.getUTCMonth() + 1).padStart(2, "0");
          const day = String(dateObj.getUTCDate()).padStart(2, "0");

          const hours = String(dateObj.getUTCHours()).padStart(2, "0");
          const minutes = String(dateObj.getUTCMinutes()).padStart(2, "0");

          return {
            date: `${year}-${month}-${day}`,
            time: `${hours}:${minutes}`,
          };
        } catch (error) {
          console.error("Date parse error:", error);
          return { date: "", time: "" };
        }
      };
      const { date, time } = getDateAndTime(event.start);

      return [
        date,
        time,
        event.patientName,
        event.practitionerName,
        event.location || "",
        event.status,
        event.duration ? `${event.duration} min` : "",
      ];
    });

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell: any) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `schedule-${new Date().toISOString().split("T")[0]}.csv`,
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [events]);

  const handleDateSelect = useCallback((start: Date, end: Date) => {
    console.log("Date selected:", start, end);
  }, []);

  useEffect(() => {
    const newData =
      data?.payload?.records?.map((val: any) => {
        return {
          id: String(val?.id),
          title: val?.child?.kid_name,
          start: val?.start_time,
          status:
            val?.status?.toLowerCase() === "accepted"
              ? "Confirmed"
              : val?.status?.toLowerCase() === "rejected"
                ? "Cancelled"
                : val?.status?.toLowerCase() === "in_progress"
                  ? "In Progress"
                  : val?.status?.toLowerCase() || "",
          patientName: val?.child?.kid_name,
          practitionerName: val?.therapist?.name,
          location: val?.location
            ?.replace(/-/g, " ")
            .replace(/\b\w/g, (c: any) => c.toUpperCase()),
          duration: val?.duration,
        };
      }) ?? [];

    setEvents(newData);
  }, [view, data]);

  return (
    <>
      <Modal
        isOpen={openSession}
        onClose={() => setOpenSession(false)}
        size="xl"
        title="Create New Session"
        description="Schedule a new therapy session"
      >
        <AddSession
          setOpen={setOpenSession}
          refetchAllSessions={refetchAllSessions}
        />
      </Modal>
      <div className="flex items-center flex-wrap gap-3 justify-between mb-5">
        <div>
          <p className="text-xl text-[#1F1F1F] font-semibold">Schedule</p>
          <p className="text-[#8A8A8A] text-sm">
            Manage sessions and appointments
          </p>
        </div>
        <Button
          className="rounded-lg font-medium font-dm text-sm"
          leftIcon={Plus}
          onClick={() => setOpenSession(true)}
        >
          Create Session
        </Button>
      </div>
      <div className="w-[calc(100%-.4rem)] h-[calc(100vh-13rem)] flex flex-col bg-white p-6 rounded-[14px] !mx-auto ">
        <div className="max-w-7xl mx-auto w-full flex flex-col h-full overflow-hidden ">
          <div className="flex-shrink-0 bg-white z-10">
            <CalendarHeader
              currentDate={currentDate}
              view={view}
              onPrev={handlePrev}
              onNext={handleNext}
              onToday={handleToday}
              onViewChange={handleViewChange}
              onExportCSV={handleExportCSV}
              events={events}
            />
            <StatusLegend />
          </div>

          <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4 sm:pb-6 lg:pb-8">
            {view === "timeGridDay" ? (
              <DayViewList
                events={events}
                selectedDate={currentDate}
                refetchAllSessions={refetchAllSessions}
              />
            ) : (
              <CalendarComponent
                events={events}
                view={view}
                currentDate={currentDate}
                onDateChange={handleDateChange}
                onViewChange={handleViewChange}
                onDateSelect={handleDateSelect}
                refetchAllSessions={refetchAllSessions}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
