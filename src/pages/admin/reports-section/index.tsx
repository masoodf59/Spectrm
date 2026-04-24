import { RevenueTrendChart } from "./components/RevenueTrend";
import { SessionsByTherapistChart } from "./components/SessionTherapistChart";
import GoalProgressDistribution from "./components/GoalProgressDistribution";
import BillingSummaryChart from "./components/BillingSummaryChart";
import LearnerStatusOverview from "./components/LearnerStatusOverview";
import TopPerformingLearners from "./components/TopPerformingLearners";
import ProgressBySkillArea from "./components/ProgressBySkillArea";
import { AvgIcon, cap, coins, ProfileUsers } from "@/assets/icons";
import SummaryCard from "./components/SummaryCard";
import { useGetBillingReportStatsQuery } from "@/services";

export default function ReportIndex() {
  const { data } = useGetBillingReportStatsQuery();
  const statsData = data?.payload;
  const summaryCards = [
    {
      icon: cap,
      title: "Total Sessions",
      amount: statsData?.totalSessions?.value,
      subtitle: "from last month",
      status: statsData?.totalSessions?.trend,
      iconBgColor: "bg-blue-50",
    },
    {
      icon: AvgIcon,
      title: "Avg Progress",
      amount: statsData?.avgProgress?.value,
      subtitle: "from last month",
      status: statsData?.avgProgress?.trend,
      iconBgColor: "bg-purple-50",
    },
    {
      icon: ProfileUsers,
      title: "Active Learners",
      amount: statsData?.activeLearners?.value,
      subtitle: "from last month",
      status: statsData?.activeLearners?.trend,
      iconBgColor: "bg-orange-50",
    },
    {
      icon: coins,
      title: "Monthly Revenue",
      amount: statsData?.monthlyRevenue?.value,
      subtitle: "from last month",
      status: statsData?.monthlyRevenue?.trend,
      iconBgColor: "bg-red-50",
    },
  ];
  return (
    <>
      <div>
        <p className="text-2xl font-semibold">Reports & Analytics</p>
        <p className="text-gray-600 text-md">
          Track performance and generate insights
        </p>
        <div className="my-3">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
            {summaryCards.map((card, index) => (
              <SummaryCard
                key={index}
                icon={card.icon}
                title={card.title}
                amount={card.amount}
                subtitle={card.subtitle}
                iconBgColor={card.iconBgColor}
                status={card?.status}
              />
            ))}
          </div>
        </div>
        <div className="overflow-y-scroll h-[50vh] scrollbar-hide mt-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 ">
            <RevenueTrendChart />
            <SessionsByTherapistChart />
            <GoalProgressDistribution />
            <BillingSummaryChart />
            <LearnerStatusOverview />
            <TopPerformingLearners />
          </div>
          <ProgressBySkillArea />
        </div>
      </div>
    </>
  );
}
