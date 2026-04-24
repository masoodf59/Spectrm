import React, { useState } from "react";
import SettingsHeader from "./features/SettingsHeader";
import SettingsTabs from "./features/SettingsTabs";
import ProfileTab from "./features/ProfileTab";
import NotificationTab from "./features/NotificationTab";
import SecurityTab from "./features/SecurityTab";

type TabType = "profile" | "notification" | "security";

const TherapistSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("profile");

  return (
    <div className="space-y-4">
      <SettingsHeader />
      <SettingsTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <div>
        {activeTab === "profile" && <ProfileTab />}
        {activeTab === "notification" && <NotificationTab />}
        {activeTab === "security" && <SecurityTab />}
      </div>
    </div>
  );
};

export default TherapistSettings;

