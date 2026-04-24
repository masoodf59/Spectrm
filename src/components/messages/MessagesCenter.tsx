import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownToLine,
  Check,
  CheckCheck,
  EllipsisVertical,
  File,
  FileChartColumnIncreasing,
  MessageCircleMore,
  X,
} from "lucide-react";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { FormInput, useToastContext } from "@/components";
import { AttachmentCircleIcon, SendIcon } from "@/assets/svgIcons";
import { useGetChatMessagesQuery, useSendMessageMutation } from "@/services";
import { format } from "date-fns";
import { useSelector } from "react-redux";
import { useSocket } from "../SocketProvider";

interface MessagesCenterProps {
  brandColor?: string;
  GetConversationUserChat?: any;
}

const MessagesCenter: React.FC<MessagesCenterProps> = ({
  brandColor = "#00A4FF",
  GetConversationUserChat,
}) => {
  const { user } = useSelector((state: any) => state?.auth);
  const socket = useSocket();
  const toast = useToastContext();
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState<any>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [attachmentFiles, setAttachmentFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canSend = message.trim() || attachmentFiles?.length > 0;

  const { data, refetch } = useGetChatMessagesQuery(
    {
      id: GetConversationUserChat?.payload?.conversation?.id,
    },
    { skip: !GetConversationUserChat?.payload?.conversation?.id },
  );

  const [SendMessage] = useSendMessageMutation();

  const UserData =
    GetConversationUserChat?.payload?.conversation?.receiver?.id === user?.id
      ? GetConversationUserChat?.payload?.conversation?.sender
      : GetConversationUserChat?.payload?.conversation?.receiver;

  const getProfessionColor = (val: string) => {
    if (val?.toLowerCase() === "therapist") {
      return "px-2 rounded-full bg-green-100 text-green-700 border border-green-400 text-xs";
    } else {
      return "px-2 rounded-full bg-blue-100 text-blue-700 border border-blue-400 text-xs";
    }
  };

  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const fileArray = Array.from(files);

    setAttachmentFiles((prev) => [...prev, ...fileArray]);
  };

  const handleRemove = (e: any, index: number) => {
    const filterItems = attachmentFiles?.filter((val, i) => i !== index);
    setAttachmentFiles(filterItems);
  };

  const handleChange = (e: any) => {
    setMessage(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && message.trim()) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleDownload = (data: any) => {
    const link = document.createElement("a");
    link.href = data?.url;
    link.setAttribute("download", data?.name);
    link.setAttribute("target", "_blank");

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        conversation_id: GetConversationUserChat?.payload?.conversation?.id,
        receiver_id: UserData?.id,
        content: message,
      };
      const formData = new FormData();
      formData.append(
        "conversation_id",
        GetConversationUserChat?.payload?.conversation?.id,
      );
      formData.append("receiver_id", UserData?.id);
      if (message) {
        formData.append("content", message);
      }
      if (attachmentFiles?.length > 0) {
        attachmentFiles.forEach((file) => {
          formData.append("attachments", file);
        });
      }

      const resp = await SendMessage(formData).unwrap();
      if (resp?.success === true) {
        setMessage("");
        toast.success("Message sent successfully");
        setAttachmentFiles([]);
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message
        ? error?.message
        : error?.data?.message;
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  console.log(data, "jkdfhgkhfkdhgkhlj");

  useEffect(() => {
    if (data?.payload?.records) {
      setChatMessages(data.payload.records);
    }
  }, [data]);

  useEffect(() => {
    if (GetConversationUserChat?.payload?.conversation?.id) {
      refetch();
    }
  }, [GetConversationUserChat?.payload?.conversation?.id]);

  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (msg: any) => {
      if (
        msg?.message?.conversation_id ==
        GetConversationUserChat?.payload?.conversation?.id
      ) {
        setChatMessages((prev: any) => [...prev, msg?.message]);
      }
    };

    socket.on("notification", handleNewMessage);

    return () => {
      socket.off("notification", handleNewMessage);
    };
  }, [socket, GetConversationUserChat]);
  return (
    <div className="flex-1 p-[14px] md:p-[16px] lg:p-[19px] bg-white shadow-lg rounded-[16px] h-[74vh] flex flex-col">
      {/* Header */}
      {!GetConversationUserChat ? (
        ""
      ) : (
        <div className="flex justify-between items-center mb-6 py-6 px-5 border-b-2 border-gray-200">
          <div className="flex items-center gap-2">
            <img
              src={GetFullImageUrl(UserData?.image, dummyUser)}
              className="w-12 h-12 rounded-full"
              alt=""
            />
            <div>
              <p className="text-lg font-semibold flex items-center gap-2">
                {UserData?.name}{" "}
                <p
                  className={`${getProfessionColor(
                    UserData?.role?.name,
                  )} font-medium`}
                >
                  {UserData?.role?.name}
                </p>
              </p>
              {UserData?.email}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <EllipsisVertical className="text-gray-900 w-4 h-4" />
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-scroll scrollbar-hide space-y-4 mb-4 ">
        {chatMessages?.length > 0 ? (
          chatMessages?.map((val: any, index: number) => {
            const isSender = Number(val?.sender_id) === Number(user?.id);

            return (
              <div
                key={index}
                className={`flex flex-col space-y-2 ${
                  isSender ? "items-end" : "items-start"
                }`}
              >
                {!val?.content ? (
                  val?.attachmentUrls?.map((file: any, i: number) => (
                    <div
                      key={i}
                      className={`p-3 rounded-lg w-fit group ${
                        isSender ? "bg-[#E9F5FE66]" : "bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mt-1 ">
                        <div
                          className="flex items-center gap-1 relative cursor-pointer "
                          onClick={() => handleDownload(file)}
                        >
                          <FileChartColumnIncreasing size={14} />
                          <p>{file?.name}</p>

                          {/* Tooltip */}
                          <span
                            className="absolute -bottom-5 right-0 -translate-x-1/2 whitespace-nowrap 
                                   bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
                          >
                            Download
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500">
                          {format(val?.created_at, "hh:mm a")}
                        </p>
                        <p>
                          {val?.is_read === false ? (
                            <Check size={14} className="text-gray-400" />
                          ) : (
                            <CheckCheck size={14} className="text-blue-600" />
                          )}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div
                    className={`p-4 rounded-lg w-fit ${
                      isSender ? "bg-[#E9F5FE66]" : "bg-gray-100"
                    }`}
                  >
                    <p className="text-sm text-gray-700">{val?.content}</p>

                    <div className="flex items-center justify-between gap-2 mt-1">
                      <p className="text-xs text-gray-500">
                        {format(val?.created_at, "hh:mm a")}
                      </p>

                      {isSender && (
                        <p>
                          {val?.is_read === false ? (
                            <Check size={14} className="text-gray-400" />
                          ) : (
                            <CheckCheck size={14} className="text-blue-600" />
                          )}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="flex justify-center flex-col items-center gap-1 h-[57vh]">
            <MessageCircleMore size={30} className="text-gray-500" />
            <p className="text-md  text-gray-500">No chat found</p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {attachmentFiles.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {attachmentFiles.map((file, index) => (
            <div
              key={index}
              className="px-4 py-1 bg-gray-300 rounded-lg font-medium text-sm relative"
            >
              {file.name}
              <X
                className="absolute right-0.5 top-0 text-red-600 cursor-pointer"
                size={13}
                onClick={(e: any) => handleRemove(e, index)}
              />
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center space-x-3 mt-auto border-t border-gray-300 pt-4">
        <p onClick={handleAttachmentClick} className="cursor-pointer">
          <AttachmentCircleIcon className="w-5 h-5" stroke="#0E3F66" />
        </p>

        <input
          type="file"
          ref={fileInputRef}
          multiple
          accept="image/*,.pdf,.csv,.doc,.docx,.xls,.xlsx,.txt"
          className="hidden"
          onChange={handleFileChange}
        />
        <FormInput
          name="message"
          value={message}
          placeholder="Type a message..."
          disabled={attachmentFiles?.length > 0 ? true : false}
          onChange={handleChange}
          showFieldBgColor={true}
          onKeyDown={handleKeyDown}
          className="w-full"
        />
        <button
          className={`text-white p-3 rounded-xl ${
            !canSend ? "bg-gray-100 cursor-not-allowed" : "cursor-pointer"
          }`}
          style={{
            backgroundColor: canSend ? brandColor : undefined,
          }}
          onClick={handleSubmit}
          disabled={!canSend}
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default MessagesCenter;
