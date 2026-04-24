import { useEffect, useState } from "react";
import {
  Crown,
  Diamond,
  Layers,
  Shield,
  Lock,
  Settings,
  Zap,
  CheckCircle2,
  User,
  Lightbulb,
  X,
} from "lucide-react";
import { Toggle } from "@/components/ui/Toggle";
import {
  therapistSections,
  type PermissionSection,
  type Permission,
} from "./permission-data/therapistPermissions";
import {
  useGetRoleBasePermissionsQuery,
  useUpdateRolePermissionsMutation,
} from "@/services";
import { useToastContext } from "@/components";

type RoleTab = "secondary-admin" | "therapist";

export default function PermissionTab() {
  const [activeRoleTab, setActiveRoleTab] =
    useState<RoleTab>("secondary-admin");
  const toast = useToastContext();
  const [updateRolePermissions] = useUpdateRolePermissionsMutation();
  const { data, refetch } = useGetRoleBasePermissionsQuery(
    {
      id: activeRoleTab === "secondary-admin" ? 1 : 2,
    },
    {
      skip: !activeRoleTab,
    },
  );
  const [showQuickTips, setShowQuickTips] = useState(true);

  const [
    showSecondaryAdminSecurityCompliance,
    setShowSecondaryAdminSecurityCompliance,
  ] = useState(true);

  const [showTherapistSecurityCompliance, setShowTherapistSecurityCompliance] =
    useState(true);

  const [therapistPermissions, setTherapistPermissions] =
    useState<PermissionSection[]>(therapistSections);

  const secondaryAdminSections: PermissionSection[] = [
    {
      id: "core-management",
      title: "Core Management",
      icon: <Layers className="w-4 h-4 sm:w-5 sm:h-5" />,
      iconBgColor: "bg-purple-100",
      iconColor: "text-purple-500",
      permissions: [
        {
          id: "manage_learners",
          title: "Manage Learners",
          description: "Add, edit, and remove learner profiles",
          enabled: false,
        },
        {
          id: "manage_therapists",
          title: "Manage Therapists",
          description: "Add, edit, and remove therapist accounts",
          enabled: true,
        },
        {
          id: "manage_users",
          title: "Manage Users",
          description: "Create and manage user accounts",
          enabled: true,
        },
        {
          id: "manage_schedule",
          title: "Manage Schedule",
          description: "Create, edit, and cancel sessions",
          enabled: true,
        },
      ],
    },
    {
      id: "data-access",
      title: "Data Access",
      icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5" />,
      iconBgColor: "bg-green-100",
      iconColor: "text-green-500",
      permissions: [
        {
          id: "access_reports",
          title: "Access Reports",
          description: "View and export analytics reports",
          enabled: true,
        },
        {
          id: "export_data",
          title: "Export Data",
          description: "Export data to CSV/PDF formats",
          enabled: true,
        },
        {
          id: "access_messages",
          title: "Access Messages",
          description: "View all messages and communications",
          enabled: true,
        },
        {
          id: "view_audit_logs",
          title: "View Audit Logs",
          description: "Access HIPAA compliance audit logs",
          enabled: true,
        },
      ],
    },
    {
      id: "financial",
      title: "Financial",
      icon: <Lock className="w-4 h-4 sm:w-5 sm:h-5" />,
      iconBgColor: "bg-pink-100",
      iconColor: "text-pink-500",
      permissions: [
        {
          id: "access_billing",
          title: "Access Billing",
          description: "View and manage invoices and payments",
          enabled: true,
        },
        {
          id: "manage_subscription",
          title: "Manage Subscription",
          description: "Modify subscription and payment settings",
          enabled: true,
          isPrimaryOnly: true,
        },
      ],
    },
    {
      id: "security-settings",
      title: "Security & Settings",
      icon: <Settings className="w-4 h-4 sm:w-5 sm:h-5" />,
      iconBgColor: "bg-orange-100",
      iconColor: "text-orange-500",
      permissions: [
        {
          id: "edit_org_settings",
          title: "Edit Organization Settings",
          description: "Modify clinic information and settings",
          enabled: true,
        },
        {
          id: "manage_permissions",
          title: "Manage Permissions",
          description: "Assign roles and modify permissions",
          enabled: true,
        },
        {
          id: "delete_primary_admin",
          title: "Delete Primary Admin",
          description: "Remove the primary administrator account",
          enabled: false,
          isPrimaryOnly: true,
        },
      ],
    },

    {
      id: "security-compliance",
      title: "Security & Compliance",
      icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5" />,
      iconBgColor: "bg-blue-100",
      iconColor: "text-blue-500",
      permissions: [],
    },
  ];

  const [adminPermissions, setAdminPermissions] = useState<PermissionSection[]>(
    secondaryAdminSections,
  );

  const buildPermissionPayload = (
    sections: PermissionSection[],
    roleId: number,
  ) => {
    const permissionsObject = sections.reduce<Record<string, boolean>>(
      (acc, section) => {
        section.permissions.forEach((permission) => {
          acc[permission.id] = permission.enabled;
        });
        return acc;
      },
      {},
    );

    return {
      role_id: roleId,
      ...permissionsObject,
    };
  };

  const handleToggle = async (sectionId: string, permissionId: string) => {
    const updatedPermissions = adminPermissions.map((section) =>
      section.id === sectionId
        ? {
            ...section,
            permissions: section.permissions.map((permission) =>
              permission.id === permissionId
                ? { ...permission, enabled: !permission.enabled }
                : permission,
            ),
          }
        : section,
    );

    setAdminPermissions(updatedPermissions);

    const payload = buildPermissionPayload(updatedPermissions, 1);

    try {
      const resp = await updateRolePermissions({
        id: 1,
        data: payload,
      }).unwrap();

      if (resp?.success) {
        refetch();
        toast.success("Admin permission updated successfully");
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  const handleTherapistToggle = async (
    sectionId: string,
    permissionId: string,
  ) => {
    const updatedPermissions = therapistPermissions.map((section) =>
      section.id === sectionId
        ? {
            ...section,
            permissions: section.permissions.map((permission) =>
              permission.id === permissionId
                ? { ...permission, enabled: !permission.enabled }
                : permission,
            ),
          }
        : section,
    );
    setTherapistPermissions(updatedPermissions);

    const payload = buildPermissionPayload(updatedPermissions, 1);

    try {
      const resp = await updateRolePermissions({
        id: 2,
        data: payload,
      }).unwrap();
      if (resp?.success === true) {
        refetch();
        toast.success("Therapist permission update successfully");
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };
  const getTherapistTotalPermissions = () => {
    return therapistPermissions.reduce(
      (total, section) => total + section.permissions.length,
      0,
    );
  };

  const getEnabledCount = (permissions: Permission[]) => {
    return permissions.filter((p) => p.enabled).length;
  };

  const extractPermissionFlags = (
    permissions: Record<string, any>,
  ): Record<string, boolean> => {
    const ignoredKeys = ["id", "role_id", "created_at", "updated_at"];

    return Object.keys(permissions).reduce<Record<string, boolean>>(
      (acc, key) => {
        if (!ignoredKeys.includes(key)) {
          acc[key] = Boolean(permissions[key]);
        }
        return acc;
      },
      {},
    );
  };

  const applyApiPermissionsToSections = (
    baseSections: PermissionSection[],
    apiPermissions: Record<string, any>,
  ): PermissionSection[] => {
    const permissionFlags = extractPermissionFlags(apiPermissions);

    return baseSections.map((section) => ({
      ...section,
      permissions: section.permissions.map((permission) => ({
        ...permission,
        enabled: permissionFlags[permission.id] ?? false,
      })),
    }));
  };

  console.log(data, "fjkdglfhjfgkljhklg");

  useEffect(() => {
    if (!data) return;
    if (activeRoleTab === "secondary-admin") {
      setAdminPermissions(
        applyApiPermissionsToSections(
          secondaryAdminSections,
          data.payload?.permissions,
        ),
      );
    } else {
      setTherapistPermissions(
        applyApiPermissionsToSections(
          therapistSections,
          data?.payload?.permissions,
        ),
      );
    }
  }, [data, activeRoleTab]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-lg  font-semibold text-gray-900 mb-1">
          Role & Permission Management
        </h1>
        <p className="text-sm text-gray-600">
          Configure access controls for different user roles
        </p>
      </div>

      {/* Primary Administrator Card */}
      <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 sm:p-6">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="flex-shrink-0">
            <Crown className="text-orange-500 w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="flex-1">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
              Primary Administrator
            </h2>
            <p className="text-xs sm:text-sm text-gray-700">
              You have full control over all permissions and can assign
              Secondary Admins. Some critical permissions (like subscription
              management) are restricted to Primary Admins only.
            </p>
          </div>
        </div>
      </div>

      {/* Role Tabs */}
      <div className="bg-gray-100 rounded-lg p-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveRoleTab("secondary-admin")}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeRoleTab === "secondary-admin"
                ? "bg-white shadow-sm text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Crown
              className={`w-4 h-4 ${
                activeRoleTab === "secondary-admin"
                  ? "text-gray-900"
                  : "text-gray-500"
              }`}
            />
            Secondary Admin
          </button>
          <button
            type="button"
            onClick={() => setActiveRoleTab("therapist")}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeRoleTab === "therapist"
                ? "bg-white shadow-sm text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <User
              className={`w-4 h-4 ${
                activeRoleTab === "therapist"
                  ? "text-gray-900"
                  : "text-gray-500"
              }`}
            />
            Therapist
          </button>
        </div>
      </div>

      {/* Secondary Admin Content */}
      {activeRoleTab === "secondary-admin" && (
        <div className="space-y-6">
          {/* Secondary Admin Header */}
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Diamond className="text-blue-500 w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Secondary Admin
                </h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  Managers with administrative access (restrictions apply)
                </p>
              </div>
              <div className="flex-shrink-0">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                  11 permissions
                </span>
              </div>
            </div>
          </div>

          {/* Permission Sections - Each in separate div */}
          {adminPermissions
            .filter((section) => section.permissions.length > 0)
            .map((section) => {
              const enabledCount = getEnabledCount(section.permissions);
              const totalCount = section.permissions.length;

              return (
                <div
                  key={section.id}
                  className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200"
                >
                  {/* Section Header */}
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div
                      className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full ${section.iconBgColor} flex items-center justify-center`}
                    >
                      <div className={section.iconColor}>{section.icon}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                        {section.title}
                      </h3>
                      {totalCount > 0 && (
                        <p className="text-xs sm:text-sm text-gray-600">
                          {enabledCount} of {totalCount} enabled
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Permissions List */}
                  <div className="space-y-3 sm:space-y-4">
                    {section.permissions.map((permission) => (
                      <div
                        key={permission.id}
                        className={`flex items-start justify-between gap-4 p-3 sm:p-4 rounded-lg border ${
                          permission.enabled
                            ? "bg-white border-gray-200"
                            : "bg-gray-100 border-gray-200"
                        }`}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm sm:text-base font-semibold text-gray-900">
                              {permission.title}
                            </h4>
                            {permission.isPrimaryOnly && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-yellow-100 text-orange-600">
                                Primary Only
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-gray-600">
                            {permission.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {permission.enabled && (
                            <CheckCircle2 className="text-green-500 w-5 h-5 flex-shrink-0" />
                          )}
                          <Toggle
                            checked={permission.enabled}
                            onChange={() =>
                              handleToggle(section.id, permission.id)
                            }
                            aria-label={`Toggle ${permission.title}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

          {/* Security & Compliance Section - Separate div at the end */}
          {showSecondaryAdminSecurityCompliance && (
            <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 sm:p-5 relative">
                <button
                  type="button"
                  onClick={() => setShowSecondaryAdminSecurityCompliance(false)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-purple-500 hover:bg-purple-100 flex items-center justify-center transition-colors"
                  aria-label="Close Security & Compliance"
                >
                  <X size={14} className="text-purple-500" />
                </button>
                {/* Section Header inside purple div */}
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Zap className="text-blue-500 w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                      Security & Compliance
                    </h3>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex-1">
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2 sm:gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                        <span>
                          All permission changes are logged in the audit trail
                        </span>
                      </li>
                      <li className="flex items-start gap-2 sm:gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                        <span>
                          Email notifications sent to Primary Admin for role
                          elevations
                        </span>
                      </li>
                      <li className="flex items-start gap-2 sm:gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                        <span>
                          MFA confirmation required for assigning admin roles
                        </span>
                      </li>
                      <li className="flex items-start gap-2 sm:gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                        <span>
                          HIPAA compliance maintained with access controls
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Therapist Content */}
      {activeRoleTab === "therapist" && (
        <div className="space-y-6">
          {/* Therapist Header */}
          <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-100 flex items-center justify-center">
                <User className="text-green-500 w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Therapist
                </h2>
                <p className="text-xs sm:text-sm text-gray-600">
                  Therapy providers with session management access
                </p>
              </div>
              <div className="flex-shrink-0">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                  {getTherapistTotalPermissions()} permissions
                </span>
              </div>
            </div>
          </div>

          {/* Permission Sections - Each in separate div */}
          {therapistPermissions
            .filter((section) => section.permissions.length > 0)
            .map((section) => {
              const enabledCount = getEnabledCount(section.permissions);
              const totalCount = section.permissions.length;

              return (
                <div
                  key={section.id}
                  className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200"
                >
                  {/* Section Header */}
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div
                      className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full ${section.iconBgColor} flex items-center justify-center`}
                    >
                      <div className={section.iconColor}>{section.icon}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                        {section.title}
                      </h3>
                      {totalCount > 0 && (
                        <p className="text-xs sm:text-sm text-gray-600">
                          {enabledCount} of {totalCount} enabled
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Permissions List */}
                  <div className="space-y-3 sm:space-y-4">
                    {section.permissions.map((permission) => (
                      <div
                        key={permission.id}
                        className={`flex items-start justify-between gap-4 p-3 sm:p-4 rounded-lg border ${
                          permission.enabled
                            ? "bg-white border-gray-200"
                            : "bg-gray-100 border-gray-200"
                        }`}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm sm:text-base font-semibold text-gray-900">
                              {permission.title}
                            </h4>
                            {permission.isPrimaryOnly && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-yellow-100 text-orange-600">
                                Primary Only
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-gray-600">
                            {permission.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {permission.enabled && (
                            <CheckCircle2 className="text-green-500 w-5 h-5 flex-shrink-0" />
                          )}
                          <Toggle
                            checked={permission.enabled}
                            onChange={() =>
                              handleTherapistToggle(section.id, permission.id)
                            }
                            aria-label={`Toggle ${permission.title}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

          {/* Security & Compliance Section - Separate div at the end */}
          {showTherapistSecurityCompliance && (
            <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-5 relative">
                <button
                  type="button"
                  onClick={() => setShowTherapistSecurityCompliance(false)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-blue-500 hover:bg-blue-100 flex items-center justify-center transition-colors"
                  aria-label="Close Security & Compliance"
                >
                  <X size={14} className="text-blue-500" />
                </button>
                {/* Section Header inside blue div */}
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Zap className="text-blue-500 w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                      Security & Compliance
                    </h3>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex-1">
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2 sm:gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                        <span>
                          All permission changes are logged in the audit trail
                        </span>
                      </li>
                      <li className="flex items-start gap-2 sm:gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                        <span>
                          Email notifications sent to Primary Admin for role
                          elevations
                        </span>
                      </li>
                      <li className="flex items-start gap-2 sm:gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                        <span>
                          MFA confirmation required for assigning admin roles
                        </span>
                      </li>
                      <li className="flex items-start gap-2 sm:gap-3">
                        <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                        <span>
                          HIPAA compliance maintained with access controls
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Quick Tips Banner - Only for Secondary Admin */}
      {showQuickTips && activeRoleTab === "secondary-admin" && (
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-purple-200">
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 sm:p-6 relative">
            <button
              type="button"
              onClick={() => setShowQuickTips(false)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 rounded-full border-2 border-purple-500 hover:bg-purple-100 flex items-center justify-center transition-colors"
              aria-label="Close tips"
            >
              <X size={14} className="text-purple-500" />
            </button>
            <div className="flex items-start gap-3 sm:gap-4 pr-8 sm:pr-10">
              <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-purple-500 flex items-center justify-center">
                <Lightbulb className="text-white w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
                  Quick Tips
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-gray-700">
                      Keep your profile information up to date to ensure
                      accurate communication with parents and therapists.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-gray-700">
                      Enable two-factor authentication in the Security tab for
                      enhanced account protection.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-gray-700">
                      Customize notification preferences to stay informed
                      without being overwhelmed by alerts.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-gray-700">
                      Adjust the session timeout setting based on your clinic's
                      security requirements.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-gray-700">
                      Review active sessions regularly and sign out unused
                      devices for better security.
                    </p>
                  </li>
                  <li className="flex items-start gap-2 sm:gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-500 mt-1.5 sm:mt-2"></span>
                    <p className="text-xs sm:text-sm text-gray-700">
                      Admin users can enable or disable system modules in the
                      Modules tab to customize the platform for your clinic.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
