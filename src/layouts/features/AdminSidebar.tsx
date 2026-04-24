import React, { memo, useMemo, useCallback } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { userLogout } from "@/redux/slices/authSlice";
import { useLogoutMutation } from "@/services/authService";
import { clearAccessToken } from "@/utils/tokenMemory";
import {
  Home,
  Users,
  Calendar,
  FileText,
  MessageSquare,
  Settings as SettingsIcon,
  User as TherapistIcon,
  GraduationCap,
  LogOut,
  LayoutDashboard,
  TrendingUp,
  Tag,
  Grid,
} from "lucide-react";
import { DashboardLogo } from "@/assets/images";
import {
  DashboardGridIcon,
  DiagramsIcon,
  CalendarIcon,
  DocumentsIcon,
  BillIcon,
  MessageTextIcon,
  TeacherIcon,
  CategoryIcon,
  UserIcon,
  CalendarTickIcon,
  CalenderIcon,
  BillListIcon,
  ChartIcon,
  MessageIcon,
} from "@/assets/svgIcons";
import { logout } from "@/assets/icons";

export type AdminSidebarProps = { isOpen: boolean; onClose: () => void };

const AdminSidebar: React.FC<AdminSidebarProps> = memo(
  ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const [logoutApi] = useLogoutMutation();
    const isParentRoute = location.pathname.startsWith("/parent");
    const isTherapistRoute = location.pathname.startsWith("/therapist");

    const links = useMemo(() => {
      if (isParentRoute === true) {
        return [
          {
            to: "/parent",
            label: "Home",
            icon: <DashboardGridIcon className="w-4 h-4" />,
          },
          {
            to: "/parent/progress",
            label: "Progress",
            icon: <DiagramsIcon className="w-4 h-4" />,
          },
          {
            to: "/parent/schedule",
            label: "Schedule",
            icon: <CalendarIcon className="w-4 h-4" />,
          },
          {
            to: "/parent/documents",
            label: "Documents",
            icon: <DocumentsIcon className="w-4 h-4" />,
          },
          {
            to: "/parent/billing",
            label: "Billing",
            icon: <BillIcon className="w-4 h-4" />,
          },
          {
            to: "/parent/messages",
            label: "Messages",
            icon: <MessageTextIcon className="w-4 h-4" />,
          },
          {
            to: "/parent/settings",
            label: "Settings",
            icon: <SettingsIcon className="w-4 h-4" />,
          },
        ];
      }

      if (isTherapistRoute === true) {
        return [
          {
            to: "/therapist",
            label: "Dashboard",
            icon: <DashboardGridIcon className="w-4 h-4" />,
          },
          {
            to: "/therapist/learners",
            label: "My Learners",
            icon: <Users size={18} />,
          },
          {
            to: "/therapist/schedule",
            label: "Schedule",
            icon: <CalendarIcon className="w-4 h-4" />,
          },
          {
            to: "/therapist/sessions",
            label: "Sessions",
            icon: <FileText size={18} />,
          },
          {
            to: "/therapist/messages",
            label: "Messages",
            icon: <MessageTextIcon className="w-4 h-4" />,
          },
          {
            to: "/therapist/settings",
            label: "Settings",
            icon: <SettingsIcon className="w-4 h-4" />,
          },
        ];
      }

      const base = [
        {
          to: "/admin",
          label: "Dashboard",
          icon: <CategoryIcon className="w-[16px] h-[16px]" />,
        },
        {
          to: "/admin/learners",
          label: "Learners",
          icon: <TeacherIcon className="w-4 h-4" />,
        },
        {
          to: "/admin/therapists",
          label: "Therapist",
          icon: <UserIcon className="w-4 h-4" />,
        },
        {
          to: "/admin/schedule",
          label: "Schedule",
          icon: <CalenderIcon className="w-4 h-4" />,
        },
        {
          to: "/admin/billing",
          label: "Billing",
          icon: <BillListIcon className="w-4 h-4" />,
        },
        {
          to: "/admin/report",
          label: "Reports",
          icon: <ChartIcon className="w-4 h-4" />,
        },
        {
          to: "/admin/messages",
          label: "Messages",
          icon: <MessageIcon className="w-4 h-4" />,
        },
        {
          to: "/admin/settings",
          label: "Settings",
          icon: <SettingsIcon size={18} />,
        },
      ];

      return base;
    }, [location.pathname]);

    const handleLogout = useCallback(async () => {
      clearAccessToken();
      dispatch(userLogout());
      navigate("/login");
    }, [dispatch, navigate, logoutApi]);

    return (
      <aside
        className={`
          fixed inset-y-4 lg:left-4 md:left-0 w-[250px] bg-white 
          shadow-md rounded-[24px] flex flex-col py-6 
          transition-transform duration-200 z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        <div className="mx-auto mb-6">
          <img
            src={DashboardLogo}
            alt="logo"
            className="w-[140px] h-[44px] select-none"
          />
        </div>
        <hr className="mx-2 text-gray-300" />
        <nav className="flex-1 px-3 space-y-1 mt-6 overflow-y-scroll scrollbar-hide">
          {links.map((l: any, index: number) => (
            <NavLink
              key={index}
              to={l.to}
              end={
                l.to === "/admin" || l.to === "/parent" || l.to === "/therapist"
              }
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg text-[16px] 
                  transition-all 
                 ${
                   isActive
                     ? isParentRoute
                       ? "bg-parent-primary text-white shadow-sm"
                       : isTherapistRoute
                         ? "bg-therapist-primary text-white shadow-sm"
                         : "bg-primary text-white shadow-sm"
                     : "text-gray-700 hover:bg-gray-100"
                 }`
              }
            >
              {l.icon}
              <span>{l.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="px-6 pb-4 mt-8">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-[#FF7172] text-[16px] font-medium "
          >
            <img src={logout} alt="" className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>
    );
  },
);

export default AdminSidebar;
