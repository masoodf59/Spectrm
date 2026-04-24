import { useState } from "react";
import {
  UserPlus,
  Crown,
  Calendar,
  MoreVertical,
  User,
  Shield,
  Lightbulb,
  X,
  Dot,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { UserAssignIcon } from "@/assets/svgIcons";

interface UserData {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isCurrentUser: boolean;
  addedDate: string;
  lastActive: string;
  roles: string[];
  status: "active" | "inactive";
  isProtected?: boolean;
}

export default function UsersTab() {
  const [showQuickTips, setShowQuickTips] = useState(true);
  const [users] = useState<UserData[]>([
    {
      id: "1",
      name: "Sarah Johnson",
      email: "admin@abaclinic.com",
      isCurrentUser: true,
      addedDate: "Jan 15, 2024",
      lastActive: "Nov 7, 2025",
      roles: ["Primary Admin"],
      status: "active",
      isProtected: true,
    },
    {
      id: "2",
      name: "Michael Anderson",
      email: "michael@abaclinic.com",
      isCurrentUser: true,
      addedDate: "Mar 20, 2024",
      lastActive: "Nov 7, 2025",
      roles: ["Admin"],
      status: "active",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      email: "emily@abaclinic.com",
      isCurrentUser: true,
      addedDate: "Apr 10, 2024",
      lastActive: "Nov 6, 2025",
      roles: ["Therapist"],
      status: "active",
    },
  ]);

  const stats = {
    administrators: users.filter((u) =>
      u.roles.some((r) => r.includes("Admin"))
    ).length,
    therapists: users.filter((u) => u.roles.includes("Therapist")).length,
    activeUsers: users.filter((u) => u.status === "active").length,
    pendingInvites: 0,
  };

  const getRoleBadgeColor = (role: string) => {
    if (role.includes("Primary Admin") || role.includes("Admin")) {
      return "bg-purple-100 text-purple-800 border-purple-200";
    }
    if (role === "Therapist") {
      return "bg-green-100 text-green-800 border-green-200";
    }
    return "bg-gray-100 text-gray-800 border-gray-200";
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-lg  font-semibold text-gray-900">
            User & Role Management
          </h1>
          <p className="text-sm text-gray-600">
            Manage user accounts and assign administrative roles
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<UserAssignIcon color="white" className="w-5 h-5" />}
          className="w-full sm:w-auto rounded-lg !bg-[#00A4FF] font-medium font-dm"
        >
          Add User
        </Button>
      </div>

      {/* Summary Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
          <h3 className="text-sm sm:text-base font-medium text-gray-600 mb-2">
            Administrators
          </h3>
          <p className="text-2xl sm:text-3xl font-semibold text-gray-900">
            {stats.administrators}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
          <h3 className="text-sm sm:text-base font-medium text-gray-600 mb-2">
            Therapists
          </h3>
          <p className="text-2xl sm:text-3xl font-semibold text-gray-900">
            {stats.therapists}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
          <h3 className="text-sm sm:text-base font-medium text-gray-600 mb-2">
            Active Users
          </h3>
          <p className="text-2xl sm:text-3xl font-semibold text-gray-900">
            {stats.activeUsers}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
          <h3 className="text-sm sm:text-base font-medium text-gray-600 mb-2">
            Pending Invites
          </h3>
          <p className="text-2xl sm:text-3xl font-semibold text-gray-900">
            {stats.pendingInvites}
          </p>
        </div>
      </div>

      {/* All Users Section */}
      <div className="usersList bg-white rounded-xl p-5">
        <div className="mb-4 sm:mb-6">
          <h2 className="text-xl font-semibold text-gray-900">All Users</h2>
          <p className="text-sm  text-gray-600">
            View and manage user accounts and their roles
          </p>
        </div>

        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-xl border border-gray-300 p-4 sm:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {/* Left Section: User Info */}
                <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
                  {/* Avatar */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-pink-600 flex items-center justify-center overflow-hidden">
                    <img
                      src={GetFullImageUrl("", dummyUser)}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* User Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-md font-semibold text-gray-900">
                        {user.name}
                      </h3>
                      {user.isCurrentUser && (
                        <Badge className="text-xs border border-gray-300 px-2 rounded-md">
                          You
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{user.email}</p>
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>Added {user.addedDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <p>
                          <Dot />
                        </p>
                        <span> Last active: {user.lastActive}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Section: Badges and Actions */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                  {/* Role/Status Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    {user.roles.map((role, index) => (
                      <span
                        key={index}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${getRoleBadgeColor(
                          role
                        )}`}
                      >
                        {role.includes("Admin") && (
                          <Crown size={12} className="flex-shrink-0" />
                        )}
                        {role === "Therapist" && (
                          <User size={12} className="flex-shrink-0" />
                        )}
                        {role}
                      </span>
                    ))}
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs border-blue-200 font-semibold bg-blue-100 text-blue-800">
                      {user.status.charAt(0).toUpperCase() +
                        user.status.slice(1)}
                    </span>
                    {user.isProtected && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-green-200 text-xs font-semibold bg-green-100 text-green-800">
                        Protected
                      </span>
                    )}
                  </div>

                  {user?.isProtected ? (
                    ""
                  ) : (
                    <button
                      type="button"
                      className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="More options"
                    >
                      <MoreVertical size={20} className="text-gray-500" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Tips Banner */}
      {showQuickTips && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 sm:p-6 relative">
          <button
            type="button"
            onClick={() => setShowQuickTips(false)}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2  border-[#00A4FF] hover:bg-blue-600 flex items-center justify-center transition-colors"
            aria-label="Close tips"
          >
            <X size={14} className="text-[#00A4FF]" />
          </button>
          <div className="flex items-start gap-3 sm:gap-4 pr-8 sm:pr-10">
            <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#00A4FF] flex items-center justify-center">
              <Lightbulb className="text-white w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
                Quick Tips
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                <li className="flex items-start gap-2 sm:gap-3">
                  <span className="flex-shrink-0 w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-[#00A4FF] mt-1.5 sm:mt-2"></span>
                  <p className="text-sm text-[#00A4FF]">
                    Keep your profile information up to date to ensure accurate
                    communication with parents and therapists.
                  </p>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00A4FF] mt-1.5 sm:mt-2"></span>
                  <p className="text-sm text-[#00A4FF]">
                    Enable two-factor authentication in the Security tab for
                    enhanced account protection.
                  </p>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00A4FF] mt-1.5 sm:mt-2"></span>
                  <p className="text-sm text-[#00A4FF]">
                    Customize notification preferences to stay informed without
                    being overwhelmed by alerts.
                  </p>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00A4FF] mt-1.5 sm:mt-2"></span>
                  <p className="text-sm text-[#00A4FF]">
                    Adjust the session timeout setting based on your clinic's
                    security requirements.
                  </p>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00A4FF]  sm:mt-2"></span>
                  <p className="text-sm text-[#00A4FF]">
                    Review active sessions regularly and sign out unused devices
                    for better security.
                  </p>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00A4FF] sm:mt-2"></span>
                  <p className="text-sm text-[#00A4FF]">
                    Admin users can enable or disable system modules in the
                    Modules tab to customize the platform for your clinic.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
