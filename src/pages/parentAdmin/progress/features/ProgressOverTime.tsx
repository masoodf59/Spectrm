import React, { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";
import {
  ChartSquareIcon,
  DiagramsIcon,
  RepeatMusicIcon,
} from "@/assets/svgIcons";

type TabType = "skillProgress" | "sessionFrequency";

const ProgressOverTime = ({ childSessionFrequency, progressData }: any) => {
  const [activeTab, setActiveTab] = useState<TabType>("skillProgress");

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="bg-white rounded-[14px] p-6 border border-border-primary">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-content-heading">
          Progress Over Time
        </h2>
        <p className="text-sm text-content-body-light mt-1">
          Track skill development across different areas.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 bg-[#ECECF0] rounded-lg p-2 w-fit">
        <button
          onClick={() => setActiveTab("skillProgress")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition ${
            activeTab === "skillProgress"
              ? "bg-white text-content-heading font-semibold  shadow"
              : "text-content-heading font-medium hover:text-gray-800"
          }`}
        >
          <ChartSquareIcon
            width="16"
            height="16"
            // className={activeTab === "skillProgress" ? "text-content-heading" : "text-content-body-light"}
          />
          Skill Progress
        </button>
        <button
          onClick={() => setActiveTab("sessionFrequency")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition ${
            activeTab === "sessionFrequency"
              ? "bg-white text-content-heading font-semibold  shadow"
              : "text-content-heading font-medium hover:text-gray-800"
          }`}
        >
          <RepeatMusicIcon
            width="16"
            height="16"
            color={
              activeTab === "sessionFrequency"
                ? "text-content-heading"
                : "text-content-body-light"
            }
          />
          Session Frequency
        </button>
      </div>

      {/* Chart Content */}
      <div className="h-80">
        {activeTab === "skillProgress" ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis
                dataKey="date"
                tick={{ fill: "#6B7280", fontSize: 12 }}
                tickFormatter={formatDate}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: "#6B7280", fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #E5E7EB",
                  borderRadius: "8px",
                }}
                labelFormatter={(value) => formatDate(value)}
              />
              <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="line" />
              <Line
                type="monotone"
                dataKey="selfCare"
                name="Self-Care"
                stroke="#8E24AA"
                strokeWidth={2}
                dot={{ r: 4, strokeWidth: 2, fill: "#fff" }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="communication"
                name="Communication"
                stroke="#00A884"
                strokeWidth={2}
                dot={{ r: 4, strokeWidth: 2, fill: "#fff" }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="socialSkills"
                name="Social Skills"
                stroke="#FF6D1F"
                strokeWidth={2}
                dot={{ r: 4, strokeWidth: 2, fill: "#fff" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={childSessionFrequency}
              margin={{ top: 10, right: -10, left: 10, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" tick={{ fill: "#6B7280", fontSize: 12 }} />
              <YAxis domain={[0, 8]} tick={{ fill: "#6B7280", fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #E5E7EB",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="sessions" radius={[6, 6, 0, 0]}>
                {childSessionFrequency?.map((entry: any, index: number) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Legend for Session Frequency */}
      {activeTab === "sessionFrequency" && (
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="w-3 h-3 rounded-full bg-[#8E24AA]"></div>
          <span className="text-sm text-gray-600">Sessions</span>
        </div>
      )}
    </div>
  );
};

export default ProgressOverTime;
