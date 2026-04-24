import { useState } from "react";
import SettingsTabs, { TabKey } from "./components/SettingTabs";
import ProfileTab from "./components/ProfileTab";
import ClinicTabs from "./components/ClinicTab";
import NotificationTab from "./components/NotificationTab";
import SecurityTab from "./components/SecurityTab";
import ModulesTab from "./components/ModulesTab";
import PermissionTab from "./components/PermissionTab";
import AdminSettings from "./components/AdminSettings";

export default function SettingIndex() {
  const [activeTab, setActiveTab] = useState<TabKey>("profile");

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <div className="mb-4">
        <h1 className="text-xl font-semibold">Settings</h1>
        <p className="text-gray-500 text-sm">
          Manage your account, preferences, and system configuration
        </p>
      </div>
      <SettingsTabs activeTab={activeTab} onChange={setActiveTab} />

      <div className="mt-6 overflow-y-scroll scrollbar-hide h-[65vh]">
        {activeTab === "profile" && <ProfileTab />}
        {activeTab === "clinic" && <ClinicTabs />}
        {activeTab === "notification" && <NotificationTab />}
        {activeTab === "security" && <SecurityTab />}
        {activeTab === "admin_settings" && <AdminSettings />}
        {activeTab === "modules" && <ModulesTab />}
        {activeTab === "permission" && <PermissionTab />}
      </div>
    </div>
  );
}
