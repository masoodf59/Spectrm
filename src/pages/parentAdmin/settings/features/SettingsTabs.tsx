import React from "react";
import { User, Bell, Shield } from "lucide-react";

type TabType = "profile" | "notification" | "security";

interface SettingsTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const SettingsTabs: React.FC<SettingsTabsProps> = ({ activeTab, onTabChange }) => {
  const tabs: { key: TabType; label: string; icon: React.ReactNode }[] = [
    { key: "profile", label: "Profile", icon: <User size={16} /> },
    { key: "notification", label: "Notification", icon: <Bell size={16} /> },
    { key: "security", label: "Security", icon: <Shield size={16} /> },
  ];

  return (
    <div className="flex gap-2 bg-[#ECECF0] p-2 rounded-md overflow-x-auto md:w-fit">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={`flex items-center gap-2 px-4 py-2 min-w-[140px] justify-center text-center rounded-md text-sm font-medium transition ${activeTab === tab.key
            ? "bg-white shadow text-content-heading"
            : "text-content-body-light hover:text-content-heading"
            }`}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default SettingsTabs;

