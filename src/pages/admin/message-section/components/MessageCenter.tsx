import React from "react";
import { EllipsisVertical, MessageSquare, Send } from "lucide-react";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { FormInput } from "@/components";
import { AttachmentsIcon } from "@/assets/svgIcons";

const MessageSection: React.FC = () => {
  return (
    <div className="flex-1 p-6 bg-white shadow-lg rounded-xl h-[74vh] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 pb-5 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <img
            src={GetFullImageUrl("", dummyUser)}
            className="w-12 h-12 rounded-full"
            alt=""
          />
          <div>
            <p className="text-sm font-semibold">
              Michal Chen{" "}
              <span className="px-3 rounded-full bg-green-100 text-green-700 border border-green-400 text-xs">
                Therpist
              </span>{" "}
            </p>
            <p className="text-xs text-[#717182]">michal@gmail.com</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <EllipsisVertical size={20} className="text-gray-500" />
        </div>
      </div>

      {/* Message Container with Scroll */}
      <div className="flex-1 overflow-y-scroll scrollbar-hide space-y-4 mb-4  ">
        {/* First message */}
        <div className="flex flex-col space-y-2">
          <div className="bg-gray-100 p-4 rounded-lg max-w-xs">
            <p className="text-sm text-gray-700">
              Hi Admin, I need to request time off for next week. Can you help
              me reschedule my sessions with Marcus?
            </p>
          </div>
          <p className="text-sm text-gray-500">9:15 AM</p>
        </div>

        {/* Second message */}
        <div className="flex flex-col space-y-2">
          <div className="bg-gray-100 p-4 rounded-lg max-w-xs ml-auto">
            <p className="text-sm text-gray-700">
              Hi Jhon, I need to request time off for next week. Can you help me
              reschedule my sessions with Marcus?
            </p>
          </div>
          <p className="text-sm text-gray-500 text-right">12:43 PM</p>
        </div>
      </div>

      {/* Input Field */}
      <div className="flex items-center space-x-4 mt-auto border-t border-gray-300 pt-4">
        <AttachmentsIcon fill="#0E3F66" />{" "}
        <FormInput name="" placeholder="Type a message..." className="w-full" />
        <button className="text-white bg-[#00A4FF] p-3 rounded-xl  font-semibold ">
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default MessageSection;
