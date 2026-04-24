import React from "react";
import { ArrowUpRight, Award, Eye } from "lucide-react";
import { Button } from "@/components";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { useGetDashboardTherapyTodaySessionsQuery } from "@/services";
import { useNavigate } from "react-router-dom";

export default function StaffList() {
  const navigate = useNavigate();
  const { data } = useGetDashboardTherapyTodaySessionsQuery({
    limit: 5,
    page: 1,
  });
  const barColors = [
    { barColor: "bg-[#3BA6F8]" },
    { barColor: "bg-[#FF7A32]" },
    { barColor: "bg-[#13A874]" },
    { barColor: "bg-[#D61A6F]" },
  ];
  return (
    <div className="w-full h-full relative mx-auto bg-white rounded-2xl  p-6 shadow-sm space-y-5">
      <div className="flex items-center flex-wrap gap-2 justify-between">
        <div>
          <h2 className="text-xl text-[#1F1F1F] font-semibold">
            Staff Utilization Snapshot
          </h2>
          <p className="text-sm text-[#626262]">Today's therapy sessions</p>
        </div>

        {data?.payload?.records?.length > 0 && (
          <button className="flex items-center gap-1 bg-blue-50 border border-blue-200 text-[#00A4FF] px-3 py-1.5 rounded-full text-sm font-medium">
            <Award className="w-4 h-4" />
            Top: Sarah Wilson
          </button>
        )}
      </div>
      {data?.payload?.records?.length > 0 ? (
        <div className="space-y-4 h-[46vh]">
          {data?.payload?.records?.map((staff: any, index: number) => {
            const colorObj = barColors[index % barColors.length];
            const barColor = colorObj.barColor;
            return (
              <>
                <div
                  key={staff.name}
                  className="flex items-center flex-wrap gap-2 justify-between  p-3 rounded-xl bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={GetFullImageUrl(staff?.image, dummyUser)}
                      className="w-9 h-9 rounded-full object-cover border border-gray-100"
                      alt={staff.name}
                    />

                    <div>
                      <p className="font-semibold text-md">
                        {staff.therapist?.name}
                      </p>
                      <p className="text-sm text-[#626262]">
                        {staff.therapist?.therapiest_certification}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center w-80">
                    <div>
                      <p className="text-sm font-medium">
                        {(staff.therapist?.total_duration / 60)?.toFixed(0) ||
                          0}{" "}
                        / {"40"} hrs
                      </p>
                      <p className="text-sm text-gray-500">This week</p>
                    </div>
                    <div className="w-2/3 bg-gray-200 h-2 rounded-full ">
                      <div
                        className={`h-2 rounded-full ${barColor}`}
                        style={{ width: `${staff?.therapist?.progress || 0}%` }}
                      ></div>
                    </div>
                    <span className="font-semibold text-gray-700">
                      {staff?.therapist?.progress || 0}%
                    </span>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[46vh]">
          <p className="text-md  text-gray-500">No today's therapy session</p>
        </div>
      )}
      {data?.payload?.records?.length > 0 && (
        <Button
          className="w-full absolute bottom-1 !bg-[#00A4FF] hover:bg-blue-700 text-white py-3 font-dm rounded-[6px] font-medium"
          onClick={() => navigate("/admin/therapists")}
          leftIcon={<Eye size={16} />}
        >
          View Staff
        </Button>
      )}
    </div>
  );
}
