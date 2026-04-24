import { useGetReportProgressBySkillAreaDataQuery } from "@/services";
import { formatDate } from "@/utils/dateUtils";
import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function Overview({ data }: any) {
  const { data: ProgressDataList } = useGetReportProgressBySkillAreaDataQuery(
    {
      id: data?.learner?.id,
    },
    { skip: !data?.learner?.id },
  );

  const progressData = useMemo(
    () =>
      ProgressDataList?.payload?.map((val: any) => {
        return {
          date: val?.date,
          communication: val?.communication,
          selfCare: val?.self_care,
          socialSkills: val?.social_skills,
        };
      }),
    [ProgressDataList],
  );
  const summaryCards = [
    {
      title: "Active Goals",
      value: data?.learner?.goalCount || 0,
      bg: "bg-[#F5E9F6]",
      textColor: "text-[#9820A7]",
    },
    {
      title: "Total Sessions",
      value: data?.learner?.sessionCount || 0,
      bg: "bg-[#FCE8F0]",
      textColor: "text-[#DE1567]",
    },
    {
      title: "Progress",
      value: `${data?.learner?.progress || 0}%`,
      bg: "bg-[#E6F6FF]",
      textColor: "text-[#00A4FF]",
    },
  ];

  // Learner Information
  const learnerInfo = [
    {
      label: "Date of Birth",
      value: formatDate(data?.learner?.birth_date, "dd-mm-yyyy"),
    },
    { label: "Funding Source", value: data?.learner?.insurance_company },
  ];

  const learnerInfoRight = [
    { label: "Diagnosis", value: data?.learner?.daigonsis },
    {
      label: "Assigned Therapists",
      value: `${data?.learner?.assigned_therapist?.length} therapist(s)`,
    },
  ];

  // Guardian Information
  const guardianInfo = {
    name: data?.learner?.users?.name,
    email: data?.learner?.users?.email,
    phone: data?.learner?.users?.number,
  };

  // Chart Data
  const chartData = [
    {
      date: "2025-09-01",
      communication: 45,
      selfCare: 60,
      socialSkills: 28,
    },
    {
      date: "2025-09-15",
      communication: 52,
      selfCare: 68,
      socialSkills: 34,
    },
    {
      date: "2025-10-01",
      communication: 60,
      selfCare: 72,
      socialSkills: 40,
    },
    {
      date: "2025-10-15",
      communication: 68,
      selfCare: 78,
      socialSkills: 48,
    },
    {
      date: "2025-12-07",
      communication: 72,
      selfCare: 82,
      socialSkills: 54,
    },
    {
      date: "2025-11-07",
      communication: 78,
      selfCare: 88,
      socialSkills: 60,
    },
  ];

  return (
    <div className="lg:p-5 p-1">
      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {summaryCards.map((card, index) => (
          <div key={index} className={`${card.bg} p-5 rounded-xl shadow-sm `}>
            <p className={`text-md font-medium ${card.textColor}`}>
              {card.title}
            </p>
            <p className="text-2xl font-bold mt-2">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Learner Info */}
      <p className="text-md font-semibold mb-2">Learner Information</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          {learnerInfo.map((item, index) => (
            <div key={index} className="mb-4">
              <p className="text-sm">{item.label}</p>
              <p className="text-gray-700 text-sm">{item.value}</p>
            </div>
          ))}
        </div>

        <div>
          {learnerInfoRight.map((item, index) => (
            <div key={index} className="mb-4">
              <p className="text-sm">{item.label}</p>
              <p className="text-gray-700 text-sm">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Guardian Info */}
      <p className="text-md font-semibold mb-2">Guardian Information</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <p className="font-sm">Name</p>
          <p className="text-gray-700 text-sm">{guardianInfo.name}</p>

          <p className="font-sm mt-4">Phone</p>
          <p className="text-gray-700 font-sm">{guardianInfo.phone}</p>
        </div>

        <div>
          <p className="font-sm">Email</p>
          <p className="text-gray-700 font-sm">{guardianInfo.email}</p>
        </div>
      </div>

      {/* Progress Chart */}
      <p className="text-md font-semibold mb-4">Progress Over Time</p>

      <div className="w-full h-80 bg-white">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />

            <Line
              type="monotone"
              dataKey="communication"
              stroke="#00C4B4"
              strokeWidth={3}
              dot={{ r: 4 }}
              name="Communication"
            />

            <Line
              type="monotone"
              dataKey="selfCare"
              stroke="#A64CE0"
              strokeWidth={3}
              dot={{ r: 4 }}
              name="Self-Care"
            />

            <Line
              type="monotone"
              dataKey="socialSkills"
              stroke="#FF7F32"
              strokeWidth={3}
              dot={{ r: 4 }}
              name="Social Skills"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
