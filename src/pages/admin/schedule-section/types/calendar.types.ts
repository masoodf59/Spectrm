export type AppointmentStatus =
  | "Confirmed"
  | "pending"
  | "Cancelled"
  | "completed";

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date | string;
  end?: Date | string;
  status: AppointmentStatus;
  patientName: string;
  practitionerName: string;
  location?: string;
  duration?: number; // in minutes
  allDay?: boolean;
  extendedProps?: {
    [key: string]: unknown;
  };
}

export type CalendarView = "dayGridMonth" | "timeGridWeek" | "timeGridDay";

export interface StatusLegendItem {
  status: AppointmentStatus;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
}
