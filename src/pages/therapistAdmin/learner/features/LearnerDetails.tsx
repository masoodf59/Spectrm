import React, { useMemo, useState } from "react";
import { Button, Modal } from "@/components";
import {
  Plus,
  Home,
  Flag,
  FileText,
  ClipboardCheck,
  Clock,
  Edit,
  Check,
  AlertCircle,
  X,
  Download,
  Eye,
  CircleCheck,
  CircleAlert,
  PenLine,
} from "lucide-react";
import {
  ExportIcon,
  DocumentsIcon,
  FlagIcon,
  DocumentIcon,
  DocumentItemIcon,
  DocumentBlankIcon,
  DocumentTextIcon,
} from "@/assets/svgIcons";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  useGetTherapistLearnersDocumentsQuery,
  useGetTherapistLearnersGoalsQuery,
  useGetTherapistLearnersNotesQuery,
  useGetTherapistLearnersOverviewQuery,
  useGetTherapistSessionListQuery,
} from "@/services/therapistServices";
import { format, formatDate, isValid, parseISO } from "date-fns";
import AddGoalForm from "../../forms/AddGoalForm";
import AddSessionDataForm from "../../forms/AddSessionDataForm";
import { useGetReportProgressBySkillAreaDataQuery } from "@/services";

interface LearnerDetailsProps {
  learner: {
    id: string;
    name: string;
    age: number;
    progress: number;
    color: string;
    image?: string;
  };
}

type TabType =
  | "overview"
  | "goals"
  | "sessionNotes"
  | "assessments"
  | "documents";

const LearnerDetails: React.FC<LearnerDetailsProps> = ({ learner }) => {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [open, setOpen] = useState(false);
  const [openSessionModal, setOpenSessionModal] = useState(false);
  const [sessionId, setSessionId] = useState("");

  const { data: LearnerOverview } = useGetTherapistLearnersOverviewQuery(
    {
      id: learner?.id,
    },
    { skip: !learner?.id },
  );
  const { data: LearnerDocuments } = useGetTherapistLearnersDocumentsQuery(
    {
      id: learner?.id,
    },
    { skip: !learner?.id },
  );
  const { data: LearnerGoals, refetch: learnerGoalsRefetch } =
    useGetTherapistLearnersGoalsQuery(
      {
        id: learner?.id,
      },
      { skip: !learner?.id },
    );
  const { data: therapistScheduleList, refetch: learnerScheduleList } =
    useGetTherapistSessionListQuery({
      page: 1,
      limit: 5,
      search: "",
      status: "",
      date_filter: "",
      learner_id: learner?.id,
    });

  const { data } = useGetReportProgressBySkillAreaDataQuery(
    {
      id: learner?.id,
    },
    { skip: !learner?.id },
  );

  const progressData = useMemo(
    () =>
      data?.payload?.map((val: any) => {
        return {
          date: val?.date,
          communication: val?.communication,
          selfCare: val?.self_care,
          socialSkills: val?.social_skills,
        };
      }),
    [data],
  );

  const LearnerGoalsData = useMemo(
    () =>
      LearnerGoals?.payload?.records?.map((val: any) => {
        return {
          category: val?.goal_category,
          status: val?.goal_status,
          name: val?.goal_name,
          progress: val?.goal_accuracy,
          language: val?.goal_description,
          target: val?.created_at,
        };
      }),
    [LearnerGoals],
  );

  const LearnerOverviewData = LearnerOverview?.payload;

  const formattedDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const tabs = [
    {
      key: "overview" as TabType,
      label: "Overview",
      icon: <Home size={20} />,
    },
    {
      key: "goals" as TabType,
      label: "Goals & Targets",
      icon: <FlagIcon className="w-4 h-4" />,
    },
    {
      key: "sessionNotes" as TabType,
      label: "Session",
      icon: <DocumentBlankIcon className="w-4 h-4" fill="#686767ff" />,
    },

    {
      key: "documents" as TabType,
      label: "Documents",
      icon: <DocumentTextIcon width="16" height="16" />,
    },
  ];

  const dob = LearnerOverviewData?.learner_info?.dob;

  const formattedDOB =
    dob && isValid(new Date(dob)) ? format(parseISO(dob), "dd/MM/yyyy") : "--";

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-start justify-between mb-6 pb-4 border-b border-border-primary">
        <div>
          <h2 className="text-xl font-semibold text-content-heading">
            {LearnerOverviewData?.learner_info?.name}
          </h2>
          <p className="text-sm text-content-body-light mt-1">
            {LearnerOverviewData?.learner_info?.diagnosis}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 justify-between bg-gray-100 p-2 rounded-lg mb-6 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition whitespace-nowrap ${
              activeTab === tab.key
                ? "bg-white shadow text-content-heading"
                : "text-content-body-light hover:text-content-heading"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#9820A71A] rounded-xl p-6">
                <p className="text-lg text-[#9820A7] font-medium mb-2">
                  Active Goals
                </p>
                <p className="text-2xl font-bold ">
                  {LearnerOverviewData?.stats?.active_goals || 0}
                </p>
              </div>
              <div className="bg-[#DE15671A] rounded-xl p-6">
                <p className="text-lg font-medium text-[#DE1567] mb-2">
                  Total Sessions
                </p>
                <p className="text-2xl font-bold ">
                  {LearnerOverviewData?.stats?.total_sessions || 0}
                </p>
              </div>
              <div className="bg-[#00A4FF1A] rounded-xl p-6">
                <p className="text-lg font-medium text-[#00A4FF] mb-2">
                  Progress
                </p>
                <p className="text-2xl font-bold ">
                  {LearnerOverviewData?.stats?.overall_progress || 0}%
                </p>
              </div>
            </div>

            {/* Learner Information */}
            <div className="bg-white rounded-xl p-6 border border-border-primary">
              <h3 className="text-lg font-semibold text-content-heading mb-4">
                Learner Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-content-body-light">
                      Date of Birth
                    </p>
                    <p className="text-base font-medium text-content-heading">
                      {formattedDOB}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-content-body-light">
                      Funding Source
                    </p>
                    <p className="text-base font-medium text-content-heading">
                      {LearnerOverviewData?.learner_info.funding_source}
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-content-body-light">Diagnosis</p>
                    <p className="text-base font-medium text-content-heading">
                      {LearnerOverviewData?.learner_info?.diagnosis}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-content-body-light">
                      Assigned Therapists
                    </p>
                    <p className="text-base font-medium text-content-heading">
                      {
                        LearnerOverviewData?.learner_info
                          ?.assigned_therapists_count
                      }{" "}
                      therapist(s)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-border-primary">
              <h3 className="text-lg font-semibold text-content-heading mb-4">
                Guardian Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-content-body-light">Name</p>
                    <p className="text-base font-medium text-content-heading">
                      {LearnerOverviewData?.guardian_info?.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-content-body-light">Phone</p>
                    <p className="text-base font-medium text-content-heading">
                      {LearnerOverviewData?.guardian_info?.phone}
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-content-body-light">Email</p>
                    <p className="text-base font-medium text-content-heading">
                      {LearnerOverviewData?.guardian_info?.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Over Time Chart */}
            <div className="bg-white rounded-xl p-6 border border-border-primary">
              <h3 className="text-lg font-semibold text-content-heading mb-4">
                Progress Over Time
              </h3>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis
                      dataKey="date"
                      tick={{ fill: "#6B7280", fontSize: 12 }}
                      tickFormatter={formattedDate}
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
                      labelFormatter={(value) => formattedDate(value)}
                    />
                    <Legend
                      wrapperStyle={{ paddingTop: "20px" }}
                      iconType="line"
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
                      dataKey="selfCare"
                      name="Self-Care"
                      stroke="#8E24AA"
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
              </div>
            </div>
          </div>
        )}

        {activeTab === "goals" && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-content-heading">
                Behavioral Goals & Targets
              </h3>
            </div>

            {LearnerGoalsData?.length > 0 ? (
              <div className="space-y-4">
                {LearnerGoalsData?.map((val: any) => {
                  return (
                    <>
                      <div className="bg-white rounded-xl p-5 border border-border-primary box_shadow_primary">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-sm font-medium bg-gray-100 text-content-heading px-3 py-1 rounded-full">
                            {val?.category === "SELF_CARE"
                              ? "self care"
                              : val?.category === "SOCIAL_SKILLS"
                                ? "social skills"
                                : val?.category.toLowerCase()}
                          </span>
                          {val?.status && (
                            <span
                              className={`text-xs font-semibold ${val?.status === "passed" ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100"}  px-3 py-1 rounded-full`}
                            >
                              {val?.status}
                            </span>
                          )}
                        </div>
                        <div className="mb-4">
                          <p className="text-base font-semibold text-content-heading mb-1">
                            {val?.name}
                          </p>
                          <p className="text-sm text-content-body-light">
                            {val?.language}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                              <div
                                className="h-2.5 rounded-full"
                                style={{
                                  width: `${val?.progress || 0}%`,
                                  backgroundColor: "#8E24AA",
                                }}
                              ></div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-content-heading">
                              {val?.progress || 0}%
                            </p>
                            <p className="text-xs text-content-body-light">
                              Target: {formatDate(val?.target, "dd/MM/yyyy")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col justify-center items-center h-[30vh]">
                <p className="text-md text-gray-500">Goals not found</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "sessionNotes" && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-content-heading">
                Session Data Collection
              </h3>
            </div>

            {therapistScheduleList?.payload?.records?.length > 0 ? (
              <div className="space-y-4">
                {therapistScheduleList?.payload?.records?.map((val: any) => {
                  return (
                    <>
                      <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary">
                        {/* Session Header */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
                              <Clock size={18} className="text-blue-500" />
                            </div>
                            <span className="font-semibold text-lg text-content-heading">
                              {formatDate(
                                new Date(val?.start_date),
                                "MMM dd, yyyy",
                              )}
                            </span>
                            <span className="text-xs text-content-body-light px-2 rounded-full border border-gray-300 bg-gray-50">
                              {val?.duration?.toFixed(0)} min
                            </span>
                          </div>
                        </div>

                        {/* Target Progress */}
                        <div className="mb-4">
                          <p className="font-semibold text-content-heading mb-3">
                            Target Progress:
                          </p>
                          <div>
                            {val?.sessionData?.sessionTasks?.map((val: any) => {
                              return (
                                <>
                                  <div
                                    className={`p-3 border flex items-center justify-between border-gray-200 ${val?.goal_status?.toLowerCase() === "passed" ? "bg-[#9820A71A]" : "bg-[#FFCC231A]"}  rounded-lg mt-3`}
                                  >
                                    <div className="flex items-center gap-2">
                                      {val?.goal_status?.toLowerCase() ===
                                      "passed" ? (
                                        <CircleCheck
                                          size={18}
                                          className={`text-purple-600`}
                                        />
                                      ) : (
                                        <CircleAlert
                                          size={18}
                                          className={`text-yellow-600`}
                                        />
                                      )}
                                      <p>{val?.goal_name}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                      <p className="text-sm text-gray-500">
                                        {val?.goal_correct || 0}/
                                        {val?.goal_trials || 0} trials
                                      </p>
                                      {val?.goal_status && (
                                        <p
                                          className={`px-2 pb-.5 border border-gray-300 w-fit text-sm rounded-full ${val?.goal_status?.toLowerCase() === "passed" ? "bg-[#9820A71A] text-purple-900" : "bg-[#FFCC231A] text-yellow-700"}`}
                                        >
                                          {val?.goal_status?.toLowerCase()}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </>
                              );
                            })}
                          </div>
                        </div>

                        {/* Session Notes */}
                        {val?.sessionData?.sessions_notes && (
                          <div className="mb-4">
                            <p className="font-semibold text-content-heading mb-2">
                              Session Notes:
                            </p>
                            <div className="bg-blue-50 p-4 rounded-lg text-sm text-content-body-light">
                              {val?.sessionData?.sessions_notes}
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col justify-center items-center h-[30vh]">
                <p className="text-md text-gray-500">Sessions not found</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "documents" && (
          <div className="space-y-6">
            {/* Header */}
            <h3 className="text-xl font-semibold text-content-heading">
              Supporting Documents
            </h3>

            {/* Documents List */}
            {LearnerDocuments?.payload?.length > 0 ? (
              <div className="space-y-4">
                {/* Document 1 */}
                {LearnerDocuments?.payload?.map((val: any) => {
                  const handleDownload = async (
                    link: string,
                    fileName: string,
                  ) => {
                    window.open(link, "_blank");
                  };
                  return (
                    <>
                      <div className="bg-white rounded-xl p-5 border border-border-primary box_shadow_primary">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <DocumentsIcon
                              width="24"
                              height="24"
                              stroke="#EC4899"
                              color="#EC4899"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h4 className="text-base font-semibold text-content-heading mb-1">
                                  {val?.name}
                                </h4>
                                <p className="text-sm text-content-body-light">
                                  {val?.type} • {val?.document_size}KB
                                </p>
                              </div>
                              <div className="flex items-center gap-3">
                                <button
                                  className="p-2 text-content-body-light hover:bg-gray-100 rounded-lg transition-colors"
                                  onClick={() =>
                                    handleDownload(val?.document, val?.type)
                                  }
                                >
                                  <Eye size={18} />
                                </button>
                                <button
                                  className="p-2 text-content-body-light hover:bg-gray-100 rounded-lg transition-colors"
                                  onClick={() =>
                                    handleDownload(val?.document, val?.type)
                                  }
                                >
                                  <Download size={18} />
                                </button>
                              </div>
                            </div>
                            <p className="text-sm text-content-body-light">
                              {formatDate(val?.created_at, "MMM dd, yyyy")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col justify-center items-center h-[30vh]">
                <p>Document not found</p>
              </div>
            )}
          </div>
        )}
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={"Add Goal"}>
        <AddGoalForm
          learnerId={learner?.id}
          onClose={() => setOpen(false)}
          refetch={learnerGoalsRefetch}
        />
      </Modal>
      <Modal
        isOpen={openSessionModal}
        onClose={() => setOpenSessionModal(false)}
        title={"Add Session data"}
      >
        <AddSessionDataForm
          learnerId={sessionId?.id}
          onClose={() => setOpenSessionModal(false)}
          sessionData={sessionId}
          refetch={learnerScheduleList}
        />
      </Modal>
    </div>
  );
};

export default LearnerDetails;
