import React from "react";

const SettingsHeader: React.FC = () => {
  return (
    <div>
      <h1 className="text-xl font-semibold text-content-heading">Settings</h1>
      <p className="text-sm text-content-body-light mt-1">
        Manage your account, preferences, and system configuration
      </p>
    </div>
  );
};

export default SettingsHeader;

