import { useGetTherapistSessionDataQuery } from "@/services";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const COLORS = ["#D81B60", "#FF6D1F", "#00A884", "#8E24AA", "#1E88E5"];

type SessionChartItem = {
  name: string;
  sessions: number;
  color: string;
};

export const SessionsByTherapistChart = () => {
  const { data } = useGetTherapistSessionDataQuery();
  const newArray: SessionChartItem[] =
    data?.payload?.map((item: any, index: number) => ({
      name: item?.therapist,
      sessions: item?.sessions,
      color: COLORS[index % COLORS.length],
    })) || [];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm ">
      {/* Header */}
      <div className="mb-6">
        <h3 className="font-semibold text-xl text-[#1F1F1F]">
          Sessions by Therapist
        </h3>
        <p className="text-sm text-gray-500">
          Total sessions conducted this month
        </p>
      </div>

      {/* Chart */}
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={newArray}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" tick={{ fill: "#6B7280" }} />
            <YAxis tick={{ fill: "#6B7280" }} />
            <Tooltip />
            <Bar dataKey="sessions" radius={[6, 6, 0, 0]}>
              {newArray?.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="text-center mt-4 text-md font-semibold text-gray-700">
        Sessions
      </div>
    </div>
  );
};
