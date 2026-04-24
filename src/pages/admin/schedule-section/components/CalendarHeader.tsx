import React from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";
import type { CalendarView } from "../types/calendar.types";
import { DownloadIcon } from "@/assets/svgIcons";

interface CalendarHeaderProps {
  currentDate: Date;
  view: CalendarView;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewChange: (view: CalendarView) => void;
  onExportCSV: () => void;
  events: any;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  view,
  onPrev,
  onNext,
  onToday,
  onViewChange,
  onExportCSV,
  events,
}) => {
  const formatMonthYear = (date: Date): string => {
    return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  };

  const views: { key: CalendarView; label: string }[] = [
    { key: "timeGridDay", label: "Day" },
    { key: "timeGridWeek", label: "Week" },
    { key: "dayGridMonth", label: "Month" },
  ];

  return (
    <div className="flex flex-wrap sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 mb-4 sm:mb-6">
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={onPrev}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors bg-white  border border-gray-200"
          aria-label="Previous"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>
        <Button
          size="sm"
          onClick={onToday}
          className="px-3 sm:px-4 bg-white! border border-gray-200 rounded-lg text-sm font-medium font-dm text-[#1F1F1F]"
        >
          Today
        </Button>
        <button
          onClick={onNext}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors bg-white  border border-gray-200"
          aria-label="Next"
        >
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </button>
        <h2 className="text-sm sm:text-md lg:text-md text-[#1F1F1F] ml-2 sm:ml-4">
          {formatMonthYear(currentDate)}
        </h2>
      </div>

      {/* Right: View Toggles and Export */}
      <div className="flex items-center flex-wrap gap-3 sm:gap-4">
        {/* View Toggles */}
        <div className="flex items-center bg-gray-100 rounded-[8px] p-1">
          {views.map((viewOption) => (
            <button
              key={viewOption.key}
              onClick={() => onViewChange(viewOption.key)}
              className={cn(
                "px-6 py-1 text-sm font-medium rounded-md transition-all",
                view === viewOption.key
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900",
              )}
            >
              {viewOption.label}
            </button>
          ))}
        </div>

        {/* Export CSV Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={onExportCSV}
          disabled={events?.length === 0 ? true : false}
          leftIcon={<DownloadIcon fill="black" className="w-4 h-4" />}
          className={`${events?.length === 0 ? "cursor-not-allowed!" : "cursor-pointer"} px-3 sm:px-4 rounded-lg font-medium font-dm text-sm border border-black`}
        >
          <span className="hidden sm:inline">Export CSV</span>
          <span className="sm:hidden">Export</span>
        </Button>
      </div>
    </div>
  );
};

export default CalendarHeader;
