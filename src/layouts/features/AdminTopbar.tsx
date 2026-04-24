import React, { memo, useEffect, useRef, useState } from "react";
import { Bell, Menu } from "lucide-react";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser, hi } from "@/assets/icons";
import { NotificationIcon } from "@/assets/svgIcons";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import Notifications from "@/components/notifications";
import { useLocation } from "react-router-dom";

export type AdminTopbarProps = { onMenu: () => void };

const AdminTopbar: React.FC<AdminTopbarProps> = memo(({ onMenu }) => {
  const user = useSelector((state: RootState) => state?.auth?.user);
  const location = useLocation();
  const [openNotifications, setOpenNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const isParentRoute = location.pathname.startsWith("/parent");
  const isTherapistRoute = location.pathname.startsWith("/therapist");

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target as Node)
      ) {
        setOpenNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <>
      <div className="fixed top-0 left-0 md:left-sidebar  right-0 h-25 bg-gray-50 flex items-center flex-wrap justify-between px-4 md:px-4 z-30">
        <div className="fixed top-4 rounded-xl left-5 md:left-sidebar lg:left-71 shadow lg:right-3 right-2 py-3 bg-topbar flex items-center flex-wrap justify-between px-4 md:px-5 z-30">
          <div className="flex items-center gap-2">
            <button className="md:hidden mr-3" onClick={onMenu}>
              <Menu size={20} />
            </button>
            <div>
              <span className="font-bold text-xl flex items-center gap-2">
                <img src={hi} alt="" className="w-5 h-5" /> Hi, {user?.name}
              </span>
              <p className="text-md text-gray-500 lg:block md:block hidden">
                Welcome back! Here's what's happening today.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div
              className="relative"
              onClick={() => setOpenNotifications(true)}
            >
              <NotificationIcon className="w-6 h-6 cursor-pointer" />
              {openNotifications === true ? (
                <div
                  className="absolute bg-white shadow-xl -right-16 sm:right-0 md:right-0 lg:right-0 w-[280px] sm:w-[300px] md:w-[380px] lg:w-[400px] rounded-lg"
                  ref={notificationRef}
                >
                  <Notifications setOpenNotification={setOpenNotifications} />
                </div>
              ) : (
                ""
              )}
            </div>
            <img
              src={GetFullImageUrl(user?.image ? user?.image : "", dummyUser)}
              alt=""
              className={`w-10 h-10 rounded-full border ${isParentRoute ? "border-[#9820a7]" : isTherapistRoute ? "border-[#00a687]" : "border-[#00a4ff]"}`}
            />
          </div>
        </div>
      </div>
    </>
  );
});

export default AdminTopbar;
