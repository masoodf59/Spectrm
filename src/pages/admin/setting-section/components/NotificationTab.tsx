import { useEffect, useState } from "react";
import { Bell, Mail, Monitor, Smartphone } from "lucide-react";
import { Toggle } from "@/components/ui/Toggle";
import {
  MonitorLogo,
  NotificationCircleLogo,
  PhoneIcon,
} from "@/assets/svgIcons";
import {
  useGetUserNotificationsSettingQuery,
  useUpdateNotificationSettingsMutation,
} from "@/services";
import { Button, useToastContext } from "@/components";

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

export default function NotificationTab() {
  const [notifications, setNotifications] = useState<NotificationSetting[]>([
    {
      id: "session_reminders",
      title: "Session Reminders",
      description: "Get notified about upcoming sessions",
      enabled: true,
    },
    {
      id: "new_message_notifications",
      title: "New Message Notifications",
      description: "Get notified when you received notification",
      enabled: true,
    },
    {
      id: "progress_updates",
      title: "Progress Updates",
      description: "Weekly progress reports for your learners",
      enabled: true,
    },
    {
      id: "billing_reminders",
      title: "Billing Reminders",
      description: "Updates about invoices and payment",
      enabled: true,
    },
  ]);

  const [inAppNotifications, setInAppNotifications] = useState<
    NotificationSetting[]
  >([
    {
      id: "desktop_notifications",
      title: "Desktop Notifications",
      description: "Show desktop notifications",
      enabled: true,
    },
    {
      id: "sound_notifications",
      title: "Sound Notifications",
      description: "Play a sound when a notification appears",
      enabled: true,
    },
  ]);

  const [smsNotifications, setSmsNotifications] = useState<
    NotificationSetting[]
  >([
    {
      id: "sms_alerts",
      title: "SMS Alerts",
      description: "Receive SMS alerts for urgent situations",
      enabled: true,
    },
  ]);
  const toast = useToastContext();
  const [updateNotificationSettings] = useUpdateNotificationSettingsMutation();

  const { data, refetch } = useGetUserNotificationsSettingQuery();

  const allNotifications = [
    ...notifications,
    ...inAppNotifications,
    ...smsNotifications,
  ];
  const enabledCount = allNotifications.filter((n) => n.enabled).length;
  const totalCount = allNotifications.length;

  const handleToggle = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, enabled: !notification.enabled }
          : notification,
      ),
    );
  };

  const handleInAppToggle = (id: string) => {
    setInAppNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, enabled: !notification.enabled }
          : notification,
      ),
    );
  };

  const handleSmsToggle = (id: string) => {
    setSmsNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, enabled: !notification.enabled }
          : notification,
      ),
    );
  };

  const handleUpdateData = async () => {
    try {
      const payload = {
        ...Object.fromEntries(notifications.map((n) => [n.id, n.enabled])),
        ...Object.fromEntries(inAppNotifications.map((n) => [n.id, n.enabled])),
        ...Object.fromEntries(smsNotifications.map((n) => [n.id, n.enabled])),
      };

      console.log("Payload to send:", payload);
      const resp = await updateNotificationSettings({ data: payload }).unwrap();
      if (resp?.success === true) {
        toast.success("Notification setting update successfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
      console.error("Failed to update notification settings", error);
    }
  };

  useEffect(() => {
    if (!data?.payload) return;

    const apiSettings = data.payload;

    // Email notifications
    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        enabled: Boolean(apiSettings[item.id]),
      })),
    );

    // In-app notifications
    setInAppNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        enabled: Boolean(apiSettings[item.id]),
      })),
    );

    // SMS notifications
    setSmsNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        enabled: Boolean(apiSettings[item.id]),
      })),
    );
  }, [data]);

  return (
    <div className="space-y-6">
      {/* Notification Status Banner */}
      <div className="bg-[#FF611D0D] border border-[#FF611D66] rounded-xl p-4 sm:p-6 flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#FF611D33] flex items-center justify-center">
          <NotificationCircleLogo className=" w-6 h-6" fill="#FF611D" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm sm:text-base font-semibold text-gray-900">
            {enabledCount} of {totalCount} notifications enabled
          </p>
          <p className="text-sm  text-gray-600">
            You're currently receiving notifications for sessions, messages, and
            progress updates
          </p>
        </div>
      </div>

      {/* Main Container with All Notification Sections */}
      <div className="bg-white rounded-[16px] p-4 shadow-sm">
        {/* Email Notifications Section */}
        <div className="mb-6 sm:mb-8 border border-gray-300 rounded-[16px] p-4">
          <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="flex-shrink-0 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-[#DE15671A] flex items-center justify-center">
              <Mail className="text-pink-500 w-2.5 h-2.5 sm:w-4 sm:h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-md font-semibold text-gray-900">
                Email Notifications
              </h2>
              <p className="text-sm text-gray-600">
                Manage your email notification preferences
              </p>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-start justify-between gap-4  border-b-2 border-gray-100 last:border-b-0"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {notification.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {notification.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <Toggle
                    checked={notification.enabled}
                    onChange={() => handleToggle(notification.id)}
                    aria-label={`Toggle ${notification.title}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* In-App Notifications Section */}
        <div className="mb-6 border border-gray-300 rounded-[16px] p-4">
          <div className="flex items-start gap-3 sm:gap-4 mb-4">
            <div className="flex-shrink-0 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-[#9820A71A] flex items-center justify-center">
              <MonitorLogo className=" w-4 h-4" fill="#9820A7" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-md font-semibold text-gray-900">
                In-App Notifications
              </h2>
              <p className="text-sm text-gray-600">
                Manage your in-app notification preferences
              </p>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {inAppNotifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-start justify-between gap-4 border-b border-gray-100 last:border-b-0"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {notification.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {notification.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <Toggle
                    checked={notification.enabled}
                    onChange={() => handleInAppToggle(notification.id)}
                    aria-label={`Toggle ${notification.title}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SMS Notifications Section */}
        <div className="border border-gray-300 rounded-xl p-4 ">
          <div className="flex items-start gap-3 sm:gap-4 mb-4">
            <div className="flex-shrink-0 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-orange-100 flex items-center justify-center">
              <PhoneIcon className="w-4 h-4" fill="#f06f05" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-md font-semibold text-gray-900">
                SMS Notifications
              </h2>
              <p className="text-sm text-gray-600">
                Receive SMS notifications for important updates
              </p>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {smsNotifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-start justify-between gap-4  border-b border-gray-100 last:border-b-0"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {notification.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {notification.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <Toggle
                    checked={notification.enabled}
                    onChange={() => handleSmsToggle(notification.id)}
                    aria-label={`Toggle ${notification.title}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="text-end mt-4">
        <Button
          className="rounded-lg py-2 font-medium text-md font-dm"
          onClick={(e: any) => handleUpdateData(e)}
        >
          Submit
        </Button>
      </div>
    </div>
  );
}
