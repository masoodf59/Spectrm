import React from "react";
import { Pencil, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components";
import CompleteSessionModal from "./CompleteSessionModal";
import { Folder2Icon } from "@/assets/svgIcons";

type PendingTask = {
  id: number;
  title: string;
  subtitle: string;
  variant: "purple" | "orange";
  actionLabel: "Complete" | "Update";
  actionIcon: React.ReactNode;
};

const tasks: PendingTask[] = [
  {
    id: 1,
    title: "Complete session note for Alex Williams",
    subtitle: "Session from Nov 6, 2025",
    variant: "purple",
    actionLabel: "Complete",
    actionIcon: <Pencil size={15} />,
  },
  {
    id: 2,
    title: "Complete session note for Alex Williams",
    subtitle: "Session from Nov 6, 2025",
    variant: "orange",
    actionLabel: "Update",
    actionIcon: <ArrowRight size={16} />,
  },
];

const styles = {
  purple: {
    row: "bg-icon-senary border-icon-senary",
    iconWrap: "bg-parent-primary ",
    iconBorder: "border-icon-senary",
  },
  orange: {
    row: "bg-icon-quinary border-icon-quinary",
    iconWrap: "bg-orange-500 text-orange-500",
    iconBorder: "border-icon-quinary",
  },
} as const;

export default function PendingTasks() {
  const [isCompleteOpen, setIsCompleteOpen] = React.useState(false);

  return (
    <div className="mt-5 bg-white rounded-2xl shadow p-5 w-full font-dm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-content-heading">
          Pending Tasks
        </h2>
        <span className="inline-flex items-center px-3 py-1 bg-orange-50 border border-orange-500 text-orange-500 rounded-full text-xs font-semibold ">
          Pending
        </span>
      </div>

      {/* Tasks */}
      <div className="space-y-3">
        {tasks.map((task) => {
          const s = styles[task.variant];
          return (
            <div
              key={task.id}
              className={`flex items-center justify-between gap-4 rounded-xl border p-4 ${s.row}`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 ${s.iconWrap} ${s.iconBorder}`}
                >
                  <Folder2Icon width="16" height="16" className="" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-content-heading truncate">
                    {task.title}
                  </p>
                  <p className="text-xs text-content-body">{task.subtitle}</p>
                </div>
              </div>

              <Button
                onClick={() => {
                  if (task.actionLabel === "Complete") setIsCompleteOpen(true);
                }}
                className={`flex items-center gap-2 !bg-white ${task?.actionLabel === "Update" ? "border" : ""}  border-gray-600 rounded-md px-4 py-1.5 text-sm font-semibold font-dm text-black shadow-none`}
              >
                {task.actionIcon}
                {task.actionLabel}
              </Button>
            </div>
          );
        })}
      </div>

      <CompleteSessionModal
        isOpen={isCompleteOpen}
        onClose={() => setIsCompleteOpen(false)}
      />
    </div>
  );
}
