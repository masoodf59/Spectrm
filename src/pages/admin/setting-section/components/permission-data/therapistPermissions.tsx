import { Layers, Shield, Lock, Settings } from "lucide-react";

export interface Permission {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
  isPrimaryOnly?: boolean;
}

export interface PermissionSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  iconBgColor: string;
  iconColor: string;
  permissions: Permission[];
}

export const therapistSections: PermissionSection[] = [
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
        enabled: true,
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
        enabled: true,
        isPrimaryOnly: true,
      },
    ],
  },
];
