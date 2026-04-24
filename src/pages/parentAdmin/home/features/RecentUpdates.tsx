import React from "react";
import { Clock } from "lucide-react";
import {
  Chart2Icon,
  PersonalCardIcon,
  TrendingUpIcon,
} from "@/assets/svgIcons";

interface Update {
  icon: React.ReactNode;
  iconBgColor: string;
  bgColor: string;
  title: string;
  description: string;
  metadata: string;
  author?: string;
  actionLink?: string;
}

const RecentUpdates = ({ updatedData }: any) => {
  return (
    <div className="space-y-4 bg-white rounded-2xl border border-border-primary box_shadow_primary p-5">
      <h2 className="text-xl font-semibold text-content-heading">
        Recent Updates
      </h2>
      {updatedData?.length > 0 ? (
        <div className="space-y-3">
          {updatedData?.map((update: any, index: number) => (
            <div
              key={index}
              className={`${update.bgColor} rounded-2xl p-4 flex items-start gap-4`}
            >
              <div
                className={`w-9 h-9 rounded-xl ${update.iconBgColor} flex items-center justify-center shrink-0`}
              >
                {update.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-content-heading">
                  {update.title}
                </h3>
                <p className="text-sm text-content-body-light mb-1">
                  {update.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-content-body-light">
                  <span className="text-content-body-light flex items-center gap-1">
                    {" "}
                    <Clock size={14} /> {update.metadata}
                  </span>
                  {update.author && (
                    <>
                      <span className="text-content-body-light">•</span>
                      <span className="text-content-body">{update.author}</span>
                    </>
                  )}
                  {update.actionLink && (
                    <>
                      <span className="text-content-body-light">•</span>
                      <button className="text-[#2D2A6B] text-sm  hover:underline font-medium">
                        {update.actionLink}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center">
          <p className="text-md text-gray-500">Recent updated not found</p>
        </div>
      )}
    </div>
  );
};

export default RecentUpdates;
