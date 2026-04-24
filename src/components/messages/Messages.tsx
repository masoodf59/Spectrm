import React, { useEffect, useState } from "react";
import { Button, Modal, useToastContext } from "@/components";
import MessagesSidebar from "./MessagesSidebar";
import MessagesCenter from "./MessagesCenter";
import { GetFullImageUrl } from "../getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { SendIcon } from "@/assets/svgIcons";
import {
  useCreateConversationMutation,
  useGetChatConversationUserQuery,
  useGetChatMembersListQuery,
} from "@/services";
import { useSocket } from "../SocketProvider";
import { useSelector } from "react-redux";

interface MessagesProps {
  brandColor?: string;
  title?: string;
  subtitle?: string;
  sendButtonText?: string;
  people?: any;
}

const Messages: React.FC<MessagesProps> = ({
  brandColor = "#00A4FF",
  title = "Messages",
  subtitle = "HIPAA-compliant secure messaging",
  sendButtonText = "Send Message",
  people,
}) => {
  const { user } = useSelector((state: any) => state?.auth);
  const socket = useSocket();
  const [open, setOpen] = useState(false);
  const toast = useToastContext();
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedSidebarUser, setSelectedSidebarUser] = useState<any>(null);
  const [CreateConversation] = useCreateConversationMutation();

  const { data, refetch, isLoading } = useGetChatMembersListQuery();

  const { data: GetConversationUserChat } = useGetChatConversationUserQuery(
    {
      id: selectedSidebarUser?.receiverId,
    },
    { skip: !selectedSidebarUser?.receiverId },
  );

  const newData = data?.payload?.records?.map((val: any) => {
    const isSender = Number(val?.sender?.id) === Number(user?.id);
    const otherUser = isSender ? val?.receiver : val?.sender;
    return {
      id: val?.id,
      receiverId: otherUser?.id,
      image: otherUser?.image,
      name: otherUser?.name,
      profession: otherUser?.role?.name,
      description: val?.messages?.[0]?.content,
    };
  });

  const getProfessionColor = (val: string) => {
    if (val?.toLowerCase() === "therapist") {
      return "px-2 rounded-full bg-green-100 text-green-700 border border-green-400 text-xs";
    } else {
      return "px-2 rounded-full bg-blue-100 text-blue-700 border border-blue-400 text-xs";
    }
  };

  const handleSubmit = async (e: any) => {
    try {
      const payload = {
        target_user_id: selectedUser,
      };
      const resp = await CreateConversation({ data: payload }).unwrap();

      if (resp?.success === true) {
        toast.success("Chat created successfully");
        refetch();
        setSelectedUser("");
        setOpen(false);
      }
    } catch (error: any) {
      const errorMessage = error?.message
        ? error?.message
        : error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const handleCancel = () => {
    setOpen(false);
    setSelectedUser("");
  };

  useEffect(() => {
    if (!socket) return;
    if (!GetConversationUserChat) return;
    const conversationId = GetConversationUserChat?.payload?.conversation?.id;
    socket.emit("join-chat", conversationId);
  }, [GetConversationUserChat, socket]);
  return (
    <>
      <Modal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setSelectedUser("");
        }}
        title="Start New Conversation"
        footer={
          <>
            <div className="flex items-center gap-3 justify-end">
              <button
                className="rounded-lg py-1.5 font-dm font-medium text-red-600"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <Button
                className={`rounded-lg py-2 font-dm font-medium`}
                onClick={handleSubmit}
                style={{
                  backgroundColor: brandColor,
                }}
                disabled={!selectedUser}
              >
                Start
              </Button>
            </div>
          </>
        }
      >
        <div className="max-h-[45vh] overflow-y-scroll scrollbar-hide">
          {people?.map((val: any) => {
            const hexToRGBA = (hex: string, opacity: number) => {
              const r = parseInt(hex.slice(1, 3), 16);
              const g = parseInt(hex.slice(3, 5), 16);
              const b = parseInt(hex.slice(5, 7), 16);

              return `rgba(${r}, ${g}, ${b}, ${opacity})`;
            };
            return (
              <>
                <div key={val?.id}>
                  <div
                    className={`flex items-start gap-3 p-4 rounded-[16px] mt-3 ${
                      selectedUser === val?.id
                        ? " border"
                        : "border border-gray-300"
                    } cursor-pointer`}
                    style={
                      selectedUser === val?.id
                        ? {
                            borderColor: brandColor,
                            backgroundColor: hexToRGBA(brandColor, 0.1),
                          }
                        : {}
                    }
                    onClick={() => setSelectedUser(val?.id)}
                  >
                    <img
                      src={GetFullImageUrl(val?.image, dummyUser)}
                      className="w-9 h-9 rounded-full"
                      alt=""
                    />
                    <div>
                      <div className="flex flex-wrap gap-2 items-center justify-between">
                        <p className="font-semibold text-gray-700">
                          {val.name}
                        </p>
                        <p
                          className={`${getProfessionColor(val?.profession)} font-medium`}
                        >
                          {val.profession}
                        </p>
                      </div>
                      <p className="text-xs font-medium">{val?.email}</p>
                    </div>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      </Modal>
      <div className="flex items-center flex-wrap gap-2 justify-between mb-5">
        <div>
          <p className="text-2xl font-semibold">{title}</p>
          <p className="text-md text-gray-600">{subtitle}</p>
        </div>
        <Button
          className="rounded-[8px] font-medium font-dm py-[10px]"
          leftIcon={SendIcon}
          onClick={() => setOpen(true)}
          style={{ backgroundColor: brandColor }}
        >
          Start Conversation
        </Button>
      </div>
      <div className="flex w-full flex-col lg:flex-row gap-2">
        <MessagesSidebar
          newData={newData}
          setSelectedSidebarUser={setSelectedSidebarUser}
          brandColor={brandColor}
          isLoading={isLoading}
        />
        <MessagesCenter
          brandColor={brandColor}
          GetConversationUserChat={GetConversationUserChat}
        />
      </div>
    </>
  );
};

export default Messages;
