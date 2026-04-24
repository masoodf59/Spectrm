import { useState } from "react";
import { Trash2, CheckCircle, CircleCheck } from "lucide-react";
import Button from "../ui/Button";
export type NotificationType = {
  id: number;
  title: string;
  message: string;
  tag: string;
  priority: "Low" | "High";
  time: string;
  checked: boolean;
};
const notificationsData: NotificationType[] = [
  {
    id: 1,
    title: "Therapist Invitation Accepted",
    message:
      "Michael Anderson has accepted your invitation and completed profile setup",
    tag: "User",
    priority: "Low",
    time: "5m ago",
    checked: false,
  },
  {
    id: 2,
    title: "Insurance Claim Processed",
    message: "Insurance claim #CLM-1234 has been approved",
    tag: "Billing",
    priority: "High",
    time: "1d ago",
    checked: false,
  },
  {
    id: 3,
    title: "Policy Update",
    message: "Updated privacy policy requires your review",
    tag: "System",
    priority: "High",
    time: "1d ago",
    checked: false,
  },
];

export default function AllNotifications() {
  const [notifications, setNotifications] = useState(notificationsData);

  const isParentRoute = location.pathname.startsWith("/parent");
  const isTherapistRoute = location.pathname.startsWith("/therapist");

  const allChecked = notifications.every((n) => n.checked);

  const toggleAll = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, checked: !allChecked })),
    );
  };

  const toggleOne = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, checked: !n.checked } : n)),
    );
  };

  const deleteSelected = () => {
    setNotifications((prev) => prev.filter((n) => !n.checked));
  };

  const deleteOne = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <p className="text-xl font-semibold">All Notifications</p>
          <p className="text-sm text-gray-500">2 unread notifications</p>
        </div>
        <Button
          className={`${isParentRoute ? "!bg-parent-primary" : isTherapistRoute ? "!bg-therapist-primary" : "bg-primary"} rounded-lg font-medium font-dm`}
          leftIcon={CircleCheck}
        >
          Mark all as read
        </Button>
      </div>
      <div className="bg-white rounded-xl shadow-md p-5 w-full">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-gray-100 pb-3 mb-4 px-5">
          <label className="flex items-center gap-2 text-sm font-semibold ">
            <input
              type="checkbox"
              checked={allChecked}
              onChange={toggleAll}
              className="rounded border-gray-100 w-4.5 h-4.5 cursor-pointer"
            />
            Select All
          </label>

          <button
            onClick={deleteSelected}
            className="text-red-500 hover:text-red-600"
          >
            <Trash2 size={18} />
          </button>
        </div>

        {/* Notifications */}
        <div className="space-y-3">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`flex items-start justify-between gap-3 
            border border-gray-200 rounded-lg p-4 ${item?.checked === true ? "bg-blue-50" : ""}`}
            >
              {/* Left */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleOne(item.id)}
                  className=" lg:mt-1 rounded border-gray-100 cursor-pointer w-4.5 h-4.5"
                />

                <div>
                  <div className="flex items-center flex-wrap gap-2">
                    <h4 className="font-semibold text-sm">{item.title}</h4>

                    <span className="text-xs bg-gray-200 px-2 py-0.5 rounded-full">
                      {item.tag}
                    </span>

                    <span
                      className={`text-xs px-2 py-0.5 rounded-full
                    ${
                      item.priority === "High"
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                    >
                      {item.priority}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mt-1">{item.message}</p>

                  <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                </div>
              </div>

              {/* Right */}
              <div className="flex items-center gap-3">
                <CircleCheck
                  className={`${isParentRoute ? "text-purple-600" : isTherapistRoute ? "text-green-500" : "text-blue-500"} `}
                  size={18}
                />
                <button
                  onClick={() => deleteOne(item.id)}
                  className="text-red-500 hover:text-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
