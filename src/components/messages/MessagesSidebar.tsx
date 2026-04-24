import React, { useEffect, useMemo, useState } from "react";
import { Search, UsersRound } from "lucide-react";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { FormInput } from "@/components";
import { useSocket } from "../SocketProvider";

const SidebarSkeleton = () => {
  return (
    <div className="flex items-start p-4 rounded-[12px] border border-gray-200 animate-pulse mb-4">
      <div className="h-9 w-9 rounded-full bg-gray-300"></div>

      <div className="ml-3 flex-1">
        <div className="flex justify-between items-center mb-2">
          <div className="h-3 w-24 bg-gray-300 rounded"></div>
          <div className="h-4 w-16 bg-gray-300 rounded-full"></div>
        </div>

        <div className="h-3 w-32 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};

const MessagesSidebar = ({
  newData,
  setSelectedSidebarUser,
  brandColor,
  isLoading,
}: any) => {
  const [active, setActive] = useState("");
  const [activeUsers, setActiveUsers] = useState<any>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const socket = useSocket();
  const [unreadCounts, setUnreadCounts] = useState<any>({});

  const getProfessionColor = (val: string) => {
    if (val?.toLowerCase() === "therapist") {
      return "px-2 rounded-full bg-green-100 text-green-700 border border-green-400 text-xs";
    } else {
      return "px-2 rounded-full bg-blue-100 text-blue-700 border border-blue-400 text-xs";
    }
  };

  const filterData = useMemo(
    () =>
      newData?.filter((person: any) =>
        person?.name?.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [newData, searchTerm],
  );

  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (msg: any) => {
      const senderId = msg?.message?.sender_id;
      const exists = newData?.find(
        (person: any) => person.receiverId === senderId,
      );
      if (exists) {
        setUnreadCounts((prev: any) => ({
          ...prev,
          [senderId]: prev[senderId] ? prev[senderId] + 1 : 1,
        }));
      }
    };

    socket.on("notification", handleNewMessage);

    return () => {
      socket.off("notification", handleNewMessage);
    };
  }, [socket, newData]);

  useEffect(() => {
    if (filterData?.length > 0 && !active) {
      setSelectedSidebarUser(filterData[0]);
      setActive(filterData[0]?.id);
    }
  }, [filterData, active, newData]);

  useEffect(() => {
    if (!socket) return;
    socket.on("online-users", (data: any) => {
      setActiveUsers(data);
    });
  }, [socket]);
  return (
    <div className="lg:w-1/4 w-full bg-white rounded-[16px] shadow-lg pt-6 px-5 pb-7 flex flex-col overflow-y-scroll scrollbar-hide lg:h-[74vh] md:h-[70vh] h-[35vh] ">
      <p className="text-sm text-[#1F1F1F] font-semibold mb-4 px-1">
        Conversations
      </p>
      <div className="flex items-center mb-6">
        <FormInput
          name=""
          onChange={(e: any) => setSearchTerm(e.target.value)}
          placeholder="Search Contacts"
          leftIcon={<Search size={20} className="text-gray-400" />}
          className="w-full"
        />
      </div>
      {!isLoading && filterData?.length > 0 ? (
        <div className="space-y-4 flex-1 overflow-y-auto scrollbar-hide">
          {filterData?.map((person: any, index: number) => {
            const isActiveUser = activeUsers?.includes(person?.receiverId);
            const hexToRGBA = (hex: string, opacity: number) => {
              const r = parseInt(hex.slice(1, 3), 16);
              const g = parseInt(hex.slice(3, 5), 16);
              const b = parseInt(hex.slice(5, 7), 16);

              return `rgba(${r}, ${g}, ${b}, ${opacity})`;
            };
            return (
              <div
                key={index}
                className={`flex items-start shrink-0 p-4 cursor-pointer rounded-[12px] ${active === person?.id ? "border border-blue-400 bg-blue-50" : "border border-[#B5B5B5]"}  mb-4`}
                style={
                  active === person?.id
                    ? {
                        borderColor: brandColor,
                        backgroundColor: hexToRGBA(brandColor, 0.1),
                      }
                    : {}
                }
                onClick={() => {
                  setActive(person?.id);
                  setSelectedSidebarUser(person);
                  setUnreadCounts((prev: any) => ({
                    ...prev,
                    [person.receiverId]: 0,
                  }));
                }}
              >
                <div className="relative h-9 w-9 shrink-0 rounded-full overflow-hidden">
                  <img
                    src={GetFullImageUrl(person?.image, dummyUser)}
                    alt={person.name}
                    className="w-full h-full object-cover"
                  />
                  {isActiveUser && (
                    <span className="absolute bottom-0 right-1 h-3 w-3 bg-green-500 border-2 border-white rounded-full"></span>
                  )}
                </div>
                <div className="ml-3 w-full relative">
                  <div className="flex flex-wrap gap-1 items-center justify-between">
                    <p className="font-semibold text-sm text-gray-700">
                      {person.name?.length > 14
                        ? person.name.slice(0, 14) + "..."
                        : person.name}
                    </p>
                    <p
                      className={`${getProfessionColor(person?.profession)} font-medium`}
                    >
                      {person.profession}
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">{person.description}</p>
                  {unreadCounts[person?.receiverId] > 0 &&
                    active !== person?.id && (
                      <span className="absolute -bottom-3 -right-3 flex items-center justify-center h-5 w-5 text-xs font-semibold text-white bg-red-600 rounded-full">
                        {unreadCounts[person?.receiverId] || 0}
                      </span>
                    )}
                </div>
              </div>
            );
          })}
        </div>
      ) : isLoading === true ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <SidebarSkeleton key={i} />
          ))}
        </div>
      ) : (
        <>
          <div className="flex flex-col justify-center items-center gap-1 lg:h-[40vh] md:h-[70vh] h-[35vh]">
            <UsersRound size={30} className="text-gray-500" />
            <p className="text-md  text-gray-500">No chat members</p>
          </div>
        </>
      )}
    </div>
  );
};

export default MessagesSidebar;
