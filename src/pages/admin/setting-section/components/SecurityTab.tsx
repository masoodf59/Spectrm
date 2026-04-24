import { useEffect, useState } from "react";
import { Shield, Heart, ShieldAlert } from "lucide-react";
import { FormInput, useToastContext } from "@/components";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { SafetyIcon, SecurityUserIcon } from "@/assets/svgIcons";
import {
  useGetProfileQuery,
  useUpdate2FASecuritySettingsMutation,
  useUpdateSecuritySettingsMutation,
} from "@/services";

export default function SecurityTab() {
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [updateSecuritySettings] = useUpdateSecuritySettingsMutation();
  const [update2FASecuritySettings] = useUpdate2FASecuritySettingsMutation();
  const { data, refetch } = useGetProfileQuery();
  const [smsEnabled, setSmsEnabled] = useState(true);
  const toast = useToastContext();

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordSubmit = async (e: any) => {
    try {
      e.preventDefault();
      if (passwordData?.newPassword !== passwordData?.confirmPassword) {
        toast.error("New password and confirm password does not match");
        return;
      }
      const payload = {
        old_password: passwordData?.currentPassword,
        new_password: passwordData?.newPassword,
      };
      const resp = await updateSecuritySettings({ data: payload }).unwrap();
      if (resp?.success === true) {
        toast.success("Security settings update successfully");
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const handleCancel = () => {
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleSmsToggle = async (value: boolean) => {
    try {
      setSmsEnabled(value); // optimistic UI update

      const payload = {
        two_factor_sms: value,
      };

      const resp = await update2FASecuritySettings({ data: payload }).unwrap();

      if (resp?.success) {
        toast.success("Two-factor authentication updated successfully");
        refetch();
      }
    } catch (error: any) {
      setSmsEnabled((prev) => !prev);

      const errorMessage =
        error?.message || error?.data?.message || "Update failed";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    setSmsEnabled(data?.payload?.two_factor_sms);
  }, [data]);

  return (
    <div className="space-y-6">
      {/* Change Password Section */}
      <div className="bg-white rounded-xl p-5 shadow-sm">
        <div className="mb-6">
          <p className="text-md  text-lg font-semibold text-[#1F1F1F] ">
            Change Password
          </p>
          <p className="text-sm text-gray-600">
            Update your password to keep your account secure
          </p>
        </div>

        <form
          onSubmit={handlePasswordSubmit}
          className="space-y-4 sm:space-y-6"
        >
          <FormInput
            label="Current Password"
            name="currentPassword"
            type="password"
            value={passwordData.currentPassword}
            onChange={handlePasswordChange}
            placeholder="Enter your current password"
          />

          <FormInput
            label="New Password"
            name="newPassword"
            type="password"
            value={passwordData.newPassword}
            onChange={handlePasswordChange}
            placeholder="Enter your new password"
          />

          <FormInput
            label="Confirm New Password"
            name="confirmPassword"
            type="password"
            value={passwordData.confirmPassword}
            onChange={handlePasswordChange}
            placeholder="Confirm your new password"
          />

          <div className="flex justify-end gap-1 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 sm:px-6 py-2 text-md  font-medium text-[#FF4D4F] hover:text-red-700 transition-colors"
            >
              Cancel
            </button>
            <Button
              type="submit"
              variant="primary"
              className="px-4 sm:px-6 py-2 text-sm sm:text-base rounded-lg font-medium font-dm"
            >
              Update Password
            </Button>
          </div>
        </form>
      </div>

      {/* Two-Factor Authentication Section */}
      <div className="bg-white rounded-xl p-4  shadow-sm">
        <div className="mb-6">
          <h2 className="text-md font-semibold text-gray-900 ">
            Two-Factor Authentication
          </h2>
          <p className="text-sm text-gray-600">
            Add an extra layer of security to your account
          </p>
        </div>

        <div className="flex items-start justify-between gap-4 sm:py-4">
          <div className="flex items-start gap-3 sm:gap-4 flex-1">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-200 flex items-center justify-center relative">
              <SafetyIcon className="w-4 h-4" fill="#DE1567" />
              {/* <Heart
                className="absolute text-white w-1.5 h-1.5 sm:w-2 sm:h-2"
                fill="currentColor"
                style={{
                  transform: "translate(-50%, -50%)",
                  top: "50%",
                  left: "50%",
                }}
              /> */}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1">
                SMS Notifications
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Receive SMS notifications for important updates
              </p>
            </div>
          </div>
          <div className="flex-shrink-0">
            <Toggle
              checked={smsEnabled}
              onChange={handleSmsToggle}
              aria-label="Toggle SMS Notifications"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
