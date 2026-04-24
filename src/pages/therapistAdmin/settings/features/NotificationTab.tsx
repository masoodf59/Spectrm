import React, { useEffect, useState } from "react";
import { Mail, Monitor, Smartphone, Bell } from "lucide-react";
import { NotificationCircleIcon, SmsNotificationIcon } from "@/assets/svgIcons";
import {
  useGetParentNotificationSettingsQuery,
  useUpdateParentNotificationSettingsMutation,
} from "@/services";
import { useToastContext } from "@/components";

interface NotificationOption {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

interface NotificationSection {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconColor: string;
  options: NotificationOption[];
}

const NotificationTab: React.FC = () => {
  const toast = useToastContext();
  const [sections, setSections] = useState<NotificationSection[]>([
    {
      id: "email",
      title: "Email Notifications",
      description: "Manage your email notification preferences.",
      icon: <SmsNotificationIcon width="20" height="20" />,
      iconColor: "text-therapist-primary bg-therapist-primary-50",
      options: [
        {
          id: "session_reminders",
          label: "Session Reminders",
          description: "Get notified about upcoming sessions.",
          enabled: true,
        },
        {
          id: "new_message_notifications",
          label: "New Message Notifications",
          description: "Get notified when you received notification.",
          enabled: true,
        },
        {
          id: "progress_updates",
          label: "Progress Updates",
          description: "Weekly progress reports for your learners.",
          enabled: true,
        },
        {
          id: "billing_reminders",
          label: "Billing Reminders",
          description: "Updates about invoices and payment.",
          enabled: true,
        },
      ],
    },
    {
      id: "inApp",
      title: "In-App Notifications",
      description: "Manage your in-app notification preferences.",
      icon: <Monitor size={20} />,
      iconColor: "text-therapist-primary bg-therapist-primary-50",
      options: [
        {
          id: "desktop_notifications",
          label: "Desktop Notifications",
          description: "Show desktop notifications.",
          enabled: true,
        },
        {
          id: "sound_notifications",
          label: "Sound Notifications",
          description: "Play a sound when a notification appears.",
          enabled: true,
        },
      ],
    },
    {
      id: "sms",
      title: "SMS Notifications",
      description: "Receive SMS notifications for important updates.",
      icon: <Smartphone size={20} />,
      iconColor: "text-orange-600 bg-orange-50",
      options: [
        {
          id: "sms_alerts",
          label: "SMS Alerts",
          description: "Receive SMS alerts for urgent situations.",
          enabled: true,
        },
      ],
    },
  ]);

  const { data, refetch } = useGetParentNotificationSettingsQuery();
  const [updateParentNotificationSettings] =
    useUpdateParentNotificationSettingsMutation();

  const buildPayload = (sections: NotificationSection[]) => {
    const payload: Record<string, boolean> = {};

    sections.forEach((section) => {
      section.options.forEach((option) => {
        payload[option.id] = option.enabled;
      });
    });

    return payload;
  };

  const toggleNotification = async (sectionId: string, optionId: string) => {
    const updatedSections = sections.map((section) => {
      if (section.id !== sectionId) return section;

      return {
        ...section,
        options: section.options.map((option) =>
          option.id === optionId
            ? { ...option, enabled: !option.enabled }
            : option,
        ),
      };
    });

    setSections(updatedSections);
    const payload = buildPayload(updatedSections);

    try {
      const resp = await updateParentNotificationSettings(payload).unwrap();
      if (resp?.success === true) {
        toast.success("Notification setting update successfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const totalNotifications = sections.reduce(
    (sum, section) => sum + section.options.length,
    0,
  );
  const enabledNotifications = sections.reduce(
    (sum, section) => sum + section.options.filter((opt) => opt.enabled).length,
    0,
  );

  useEffect(() => {
    if (!data?.payload) return;

    setSections((prevSections) =>
      prevSections.map((section) => ({
        ...section,
        options: section.options.map((option) => ({
          ...option,
          enabled: Boolean(data.payload[option.id]),
        })),
      })),
    );
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="bg-[#FF611D0D] border border-[#FF611D66] rounded-xl p-6 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-[#FF611D33] flex items-center justify-center shrink-0">
          <NotificationCircleIcon className="text-orange-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-content-heading">
            {enabledNotifications} of {totalNotifications} notifications enabled
          </p>
          <p className="text-xs text-gray-600 mt-1">
            You're currently receiving notifications for sessions, messages, and
            progress updates.
          </p>
        </div>
      </div>

      {/* Notification Sections */}
      {sections.map((section) => (
        <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary space-y-8">
          <div key={section.id} className="space-y-4">
            {/* Section Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-border-primary">
              <div
                className={`${section.iconColor} w-9 h-9 rounded-full flex items-center justify-center`}
              >
                {section.icon}
              </div>
              <div>
                <h3 className="text-base font-semibold text-content-heading">
                  {section.title}
                </h3>
                <p className="text-sm text-content-body-light">
                  {section.description}
                </p>
              </div>
            </div>

            {/* Notification Options */}
            <div className="space-y-4">
              {section.options.map((option) => (
                <div
                  key={option.id}
                  className="flex items-center justify-between py-3 border-b border-border-primary"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-content-heading">
                      {option.label}
                    </p>
                    <p className="text-xs text-content-body-light mt-1">
                      {option.description}
                    </p>
                  </div>
                  {/* Toggle Switch */}
                  <button
                    onClick={() => toggleNotification(section.id, option.id)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      option.enabled
                        ? "bg-therapist-primary"
                        : "bg-border-primary"
                    }`}
                    role="switch"
                    aria-checked={option.enabled}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-bg transition-transform ${
                        option.enabled ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotificationTab;

// import React, { useState } from "react";
// import { Mail, Monitor, Smartphone, Bell } from "lucide-react";
// import { NotificationCircleIcon, SmsNotificationIcon } from "@/assets/svgIcons";

// interface NotificationOption {
//   id: string;
//   label: string;
//   description: string;
//   enabled: boolean;
// }

// interface NotificationSection {
//   id: string;
//   title: string;
//   description: string;
//   icon: React.ReactNode;
//   iconColor: string;
//   options: NotificationOption[];
// }

// const NotificationTab: React.FC = () => {
//   const [sections, setSections] = useState<NotificationSection[]>([
//     {
//       id: "email",
//       title: "Email Notifications",
//       description: "Manage your email notification preferences.",
//       icon: <SmsNotificationIcon width="20" height="20" />,
//       iconColor: "text-therapist-primary bg-therapist-primary-50",
//       options: [
//         {
//           id: "sessionReminders",
//           label: "Session Reminders",
//           description: "Get notified about upcoming sessions.",
//           enabled: true,
//         },
//         {
//           id: "newMessages",
//           label: "New Message Notifications",
//           description: "Get notified when you received notification.",
//           enabled: true,
//         },
//         {
//           id: "progressUpdates",
//           label: "Progress Updates",
//           description: "Weekly progress reports for your learners.",
//           enabled: true,
//         },
//         {
//           id: "billingReminders",
//           label: "Billing Reminders",
//           description: "Updates about invoices and payment.",
//           enabled: true,
//         },
//       ],
//     },
//     {
//       id: "inApp",
//       title: "In-App Notifications",
//       description: "Manage your in-app notification preferences.",
//       icon: <Monitor size={20} />,
//       iconColor: "text-therapist-primary bg-therapist-primary-50",
//       options: [
//         {
//           id: "desktopNotifications",
//           label: "Desktop Notifications",
//           description: "Show desktop notifications.",
//           enabled: true,
//         },
//         {
//           id: "soundNotifications",
//           label: "Sound Notifications",
//           description: "Play a sound when a notification appears.",
//           enabled: true,
//         },
//       ],
//     },
//     {
//       id: "sms",
//       title: "SMS Notifications",
//       description: "Receive SMS notifications for important updates.",
//       icon: <Smartphone size={20} />,
//       iconColor: "text-orange-600 bg-orange-50",
//       options: [
//         {
//           id: "smsAlerts",
//           label: "SMS Alerts",
//           description: "Receive SMS alerts for urgent situations.",
//           enabled: true,
//         },
//       ],
//     },
//   ]);

//   const toggleNotification = (sectionId: string, optionId: string) => {
//     setSections((prev) =>
//       prev.map((section) => {
//         if (section.id === sectionId) {
//           return {
//             ...section,
//             options: section.options.map((option) =>
//               option.id === optionId
//                 ? { ...option, enabled: !option.enabled }
//                 : option
//             ),
//           };
//         }
//         return section;
//       })
//     );
//   };

//   // Calculate enabled notifications count
//   const totalNotifications = sections.reduce(
//     (sum, section) => sum + section.options.length,
//     0
//   );
//   const enabledNotifications = sections.reduce(
//     (sum, section) =>
//       sum + section.options.filter((opt) => opt.enabled).length,
//     0
//   );

//   return (
//     <div className="space-y-6">
//       {/* Notification Summary Banner */}
//       <div className="bg-[#FF611D0D] border border-[#FF611D66] rounded-xl p-6 flex items-center gap-4">
//         <div className="w-10 h-10 rounded-full bg-[#FF611D33] flex items-center justify-center shrink-0">
//           <NotificationCircleIcon className="text-orange-600" />
//         </div>
//         <div className="flex-1">
//           <p className="text-sm font-semibold text-content-heading">
//             {enabledNotifications} of {totalNotifications} notifications enabled
//           </p>
//           <p className="text-xs text-gray-600 mt-1">
//             You're currently receiving notifications for sessions, messages, and
//             progress updates.
//           </p>
//         </div>
//       </div>

//       {/* Notification Sections */}
//       {sections.map((section) => (
//         <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary space-y-8">
//           <div key={section.id} className="space-y-4">
//             {/* Section Header */}
//             <div className="flex items-center gap-3 pb-4 border-b border-border-primary">
//               <div className={`${section.iconColor} w-9 h-9 rounded-full flex items-center justify-center`}>{section.icon}</div>
//               <div>
//                 <h3 className="text-base font-semibold text-content-heading">
//                   {section.title}
//                 </h3>
//                 <p className="text-sm text-content-body-light">{section.description}</p>
//               </div>
//             </div>

//             {/* Notification Options */}
//             <div className="space-y-4">
//               {section.options.map((option) => (
//                 <div
//                   key={option.id}
//                   className="flex items-center justify-between py-3 border-b border-border-primary"
//                 >
//                   <div className="flex-1">
//                     <p className="text-sm font-medium text-content-heading">
//                       {option.label}
//                     </p>
//                     <p className="text-xs text-content-body-light mt-1">
//                       {option.description}
//                     </p>
//                   </div>
//                   {/* Toggle Switch */}
//                   <button
//                     onClick={() => toggleNotification(section.id, option.id)}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${option.enabled
//                       ? "bg-therapist-primary"
//                       : "bg-border-primary"
//                       }`}
//                     role="switch"
//                     aria-checked={option.enabled}
//                   >
//                     <span
//                       className={`inline-block h-4 w-4 transform rounded-full bg-bg transition-transform ${option.enabled ? "translate-x-6" : "translate-x-1"
//                         }`}
//                     />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default NotificationTab;
