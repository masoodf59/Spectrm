import React, { useEffect, useMemo, useState } from "react";
import { Button, FormSelect } from "@/components";
import { Clock } from "lucide-react";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { HeartTickIcon, LikeTagIcon, MessageTextIcon } from "@/assets/svgIcons";
import {
  useGetAllChildrenOfParentQuery,
  useGetParentDashboardStatsQuery,
} from "@/services";
import { useNavigate } from "react-router-dom";

interface MetricCard {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  iconBgColor: string;
}

const DashboardOverview = ({
  getAllChildren,
  childId,
  setChildId,
  ChildDetailData,
}: any) => {
  const navigate = useNavigate();
  const updateChildData = useMemo(
    () =>
      getAllChildren?.map((val: any) => {
        return {
          label: val?.name,
          value: val?.id,
        };
      }),
    [getAllChildren],
  );

  const metrics: MetricCard[] = [
    {
      icon: (
        <HeartTickIcon
          width="24"
          height="24"
          className="text-parent-primary"
          fill="#9820A7"
          color="#9820A7"
        />
      ),
      label: "Active Goals",
      value: ChildDetailData?.children?.stats?.activeGoals || 0,
      iconBgColor: "bg-icon-primary",
    },
    {
      icon: (
        <LikeTagIcon
          width="24"
          height="24"
          className="text-green-600"
          fill="#067647"
          color="#067647"
        />
      ),
      label: "Achieved Goals",
      value: ChildDetailData?.children?.stats?.achievedGoals || 0,
      iconBgColor: "bg-icon-secondary",
    },
    {
      icon: <Clock size={20} className="text-yellow-600" />,
      label: "Total Sessions",
      value: ChildDetailData?.children?.stats?.totalSessions || 0,
      iconBgColor: "bg-icon-tertiary",
    },
  ];

  useEffect(() => {
    if (updateChildData?.length === 1) {
      setChildId(updateChildData[0]?.value);
    }
  }, [updateChildData]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-xl font-semibold text-content-heading">
            Dashboard Overview
          </h1>
          <p className="text-sm text-content-body mt-1">
            Monitor sessions, billing, and your child's progress.
          </p>
        </div>
        <div className="flex items-center gap-2 justify-end">
          {updateChildData?.length > 1 ? (
            <FormSelect
              name="selectedChild"
              value={childId}
              onChange={(e: any) => {
                setChildId(e.target.value);
              }}
              options={updateChildData}
              placeholder="Select child"
            />
          ) : (
            <>
              {updateChildData?.length > 0 && updateChildData[0]?.label && (
                <div className="px-7 py-2.5 rounded-md bg-gray-100">
                  <p>{updateChildData[0]?.label}</p>
                </div>
              )}
            </>
          )}
          <Button
            className="bg-parent-primary! rounded-lg text-white font-dm"
            leftIcon={<MessageTextIcon width="20" height="20" />}
            onClick={() => navigate("/parent/messages")}
          >
            Message Therapist
          </Button>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-white rounded-2xl p-6 flex items-start gap-5 md:flex-row flex-col border border-border-primary">
        {/* Child Information */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center overflow-hidden">
              <img
                src={GetFullImageUrl(
                  ChildDetailData?.children?.image,
                  dummyUser,
                )}
                alt={ChildDetailData?.children?.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="w-full">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-content-heading">
              {ChildDetailData?.children?.name}
            </h2>
            <p className="text-xs text-content-body">
              Age {ChildDetailData?.children?.age} •{" "}
              {ChildDetailData?.children?.diagnosis}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="bg-bg-light border border-border rounded-lg p-4 flex items-center gap-4"
              >
                <div
                  className={`w-12 h-12 rounded-full ${metric.iconBgColor} flex items-center justify-center shrink-0`}
                >
                  {metric.icon}
                </div>
                <div className="flex-1">
                  <p className="text-base font-medium text-content-heading">
                    {metric.label}
                  </p>
                  <p className="text-2xl font-bold text-content-heading">
                    {metric.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Progress Metrics Cards */}
      </div>
    </div>
  );
};

export default DashboardOverview;
