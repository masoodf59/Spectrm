import {
  CommandIcon,
  HospitalIcon,
  NotificationIcon,
  SafetyIcon,
  SecurityUserIcon,
  UserIcon,
  UsersProfileIcon,
  WalletIcon,
} from "@/assets/svgIcons";
import {
  User,
  Building2,
  Bell,
  Shield,
  Users,
  Boxes,
  Key,
  CreditCard,
  UserRoundCog,
} from "lucide-react";

export type TabKey =
  | "profile"
  | "clinic"
  | "notification"
  | "security"
  | "users"
  | "admin_settings"
  | "modules"
  | "permission"
  | "subscription";

interface Tab {
  key: TabKey;
  label: string;
  icon: React.ReactNode;
}

const tabs: Tab[] = [
  { key: "profile", label: "Profile", icon: <UserIcon className="w-4 h-4" /> },
  {
    key: "clinic",
    label: "Clinic",
    icon: <HospitalIcon className="w-4 h-4" fill="#1F1F1F" />,
  },
  {
    key: "notification",
    label: "Notification",
    icon: <NotificationIcon className="w-4 h-4" />,
  },
  {
    key: "security",
    label: "Security",
    icon: <SafetyIcon className="w-4 h-4" fill="#1F1F1F" />,
  },
  {
    key: "admin_settings",
    label: "Admin Settings",
    icon: <UserRoundCog className="w-4.5 h-4.5 text-gray-500" />,
  },
  {
    key: "modules",
    label: "Modules",
    icon: <CommandIcon className="w-4 h-4" fill="#1F1F1F" />,
  },
  {
    key: "permission",
    label: "Permission",
    icon: <SecurityUserIcon className="w-4 h-4" fill="#1F1F1F" />,
  },
  // {
  //   key: "subscription",
  //   label: "Subscription",
  //   icon: <WalletIcon className="w-4 h-4" fill="#1F1F1F" />,
  // },
];

interface Props {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}

export default function SettingsTabs({ activeTab, onChange }: Props) {
  return (
    <div className="flex gap-2 justify-between overflow-x-scroll scrollbar-hide bg-gray-100 p-1 rounded-lg overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`flex items-center gap-2 px-6 py-1.5 rounded-[8px] whitespace-nowrap text-md font-medium transition
            ${
              activeTab === tab.key
                ? "bg-white shadow text-gray-900"
                : "text-gray-500 hover:text-gray-800"
            }`}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
