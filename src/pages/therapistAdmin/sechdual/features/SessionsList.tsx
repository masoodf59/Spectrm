import React, { useState, useMemo } from "react";
import {
  Search,
  Calendar,
  Clock,
  MapPin,
  Eye,
  RefreshCw,
  X,
  Check,
  Play,
  EyeIcon,
  CheckIcon,
} from "lucide-react";
import { FormSelect, useToastContext } from "@/components";
import { SelectOption } from "@/types";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { PlayIcon } from "@/assets/svgIcons";
import SuccessModal from "./modals/SuccessModal";
import SessionDetailModal from "./modals/SessionDetailModal";
import {
  useGetTherapistLearnersListDataQuery,
  useGetTherapistSessionListQuery,
  useUpdateTherapistScheduleAttendanceMutation,
  useUpdateTherapistScheduleStatusMutation,
  useUpdateTherapistSessionDataMutation,
} from "@/services/therapistServices";
import { formatDate } from "date-fns";
import { useSelector } from "react-redux";
import { convertLocalTimeToTimezone, formattedTime } from "@/utils/helpers";
import EditSessionModal from "./modals/EditSessionModal";

type FilterTab = "ALL" | "today" | "COMPLETED" | "PENDING" | "CANCELLED";

interface Session {
  id: string;
  learnerName: string;
  child_attendance?: boolean;
  learnerImage?: string;
  date: string;
  child?: any;
  start_date?: any;
  start_time?: any;
  time: string;
  duration: string;
  location: string;
  status: "CONFIRMED" | "PENDING" | "COMPLETED" | "CANCELLED";
}

const SessionsList: React.FC = () => {
  const toast = useToastContext();
  const { user } = useSelector((state: any) => state?.auth);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLearner, setSelectedLearner] = useState("all");
  const [activeTab, setActiveTab] = useState<FilterTab>("ALL");
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isSessionDetailModalOpen, setIsSessionDetailModalOpen] =
    useState(false);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [editSession, setEditSession] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 5;

  const { data: AllSchedulesList, refetch } = useGetTherapistSessionListQuery({
    page: page,
    limit: limit,
    search: searchQuery,
    status: activeTab === "today" ? "" : activeTab,
    date_filter: activeTab === "today" ? "today" : "",
  });
  const { data: LearnersList } = useGetTherapistLearnersListDataQuery({
    status: "All",
    search: "",
  });
  const updatedData = useMemo(
    () =>
      LearnersList?.payload?.map((val: any) => {
        return {
          label: val?.name,
          value: val?.id,
        };
      }),
    [LearnersList],
  );

  const [updateTherapistScheduleStatus] =
    useUpdateTherapistScheduleStatusMutation();

  const [updateTherapistScheduleAttendance] =
    useUpdateTherapistScheduleAttendanceMutation();

  const [updateTherapistSessionData] = useUpdateTherapistSessionDataMutation();

  const updateScheduleData = AllSchedulesList?.payload?.records?.map(
    (val: any) => {
      const formattedTimeValue = formattedTime({ isoTime: val?.start_time });
      return {
        id: val?.id,
        learnerId: val?.child?.id,
        learnerName: val?.child?.kid_name,
        learnerImage: val?.child?.image,
        date: formatDate(val?.start_date, "EEEE, MMMM dd, yyyy"),
        time: formattedTimeValue,
        duration: val?.duration,
        location: val?.location,
        status:
          val?.status === "ACCEPTED" ? "confirmed" : val?.status?.toLowerCase(),
      };
    },
  );

  const tabs: { key: FilterTab; label: string }[] = [
    { key: "ALL", label: "All" },
    { key: "today", label: "Today" },
    { key: "COMPLETED", label: "Completed" },
    { key: "PENDING", label: "Pending" },
    { key: "CANCELLED", label: "Rjected" },
  ];

  const handleConfirm = async (sessionId: string) => {
    try {
      const payload = {
        status: "ACCEPTED",
      };
      const resp = await updateTherapistScheduleStatus({
        id: sessionId,
        data: payload,
      }).unwrap();
      if (resp.success === true) {
        refetch();
        setIsSuccessModalOpen(true);
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const handleView = (sessionId: string) => {
    const session = AllSchedulesList?.payload?.records?.find(
      (s: any) => s.id === sessionId,
    );
    if (session) {
      setSelectedSession(session);
      setIsSessionDetailModalOpen(true);
    }
  };

  const handleCancel = async (sessionId: string) => {
    try {
      const payload = {
        status: "REJECTED",
      };
      const resp = await updateTherapistScheduleStatus({
        id: sessionId,
        data: payload,
      }).unwrap();
      if (resp.success === true) {
        toast.success("Schedule status update successfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const handleConfirmSession = async (learnerId: any) => {
    try {
      const payload = {
        child_id: learnerId,
      };
      const resp = await updateTherapistScheduleAttendance({
        id: selectedSession?.id,
        data: payload,
      }).unwrap();
      if (resp?.success === true) {
        toast.success("Attendance confirm successfully");
        setIsSessionDetailModalOpen(false);
        setSelectedSession(null);
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const handleOpenEditModal = (sessionId: any) => {
    const session = AllSchedulesList?.payload?.records?.find(
      (s: any) => Number(s.id) === Number(sessionId),
    );
    if (session) {
      setSelectedSession(session);
      setEditSession(session);
      setIsOpen(true);
    }
  };

  const handleEditSession = async (data: any) => {
    try {
      const payload = {
        ...data,
        start_time: data?.time,
        start_date: data?.date,
      };
      const resp = await updateTherapistSessionData({
        id: selectedSession?.id,
        data: payload,
      }).unwrap();
      if (resp?.success === true) {
        toast.success("Session update successfully");
        setSelectedSession(null);
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-6 bg-white rounded-xl p-6 border border-border-primary box_shadow_primary">
        <div className="relative flex-1 w-full">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
            size={20}
          />
          <input
            type="text"
            placeholder="Search learner by name..."
            value={searchQuery}
            onChange={(e: any) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A687] focus:border-transparent bg-gray-50"
          />
        </div>
        <div className="w-full sm:w-auto">
          <FormSelect
            name="learner"
            value={selectedLearner}
            onChange={(e: any) => setSelectedLearner(e.target.value)}
            options={updatedData}
            placeholder="All Learners"
            className="w-full sm:w-[200px]"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary">
        {/* Title and Filter Tabs */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-5">
          <h2 className="text-xl font-semibold text-content-heading">
            {activeTab === "today"
              ? "Today Sessions"
              : activeTab === "COMPLETED"
                ? "Completed Sessions"
                : activeTab === "PENDING"
                  ? "Pending Sessions"
                  : activeTab === "CANCELLED"
                    ? "Cancelled Sessions"
                    : "All Sessions"}
          </h2>
          <div className="flex gap-2 bg-gray-100 p-2 rounded-lg overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 min-w-[140px] rounded-md text-sm font-medium transition whitespace-nowrap ${
                  activeTab === tab.key
                    ? "bg-white shadow text-content-heading"
                    : "text-content-body-light hover:text-content-heading"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sessions List */}
        <div className="space-y-3">
          {updateScheduleData?.length === 0 ? (
            <div className="bg-white rounded-xl p-12 border border-border-primary box_shadow_primary text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <Calendar size={32} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-content-heading">
                No sessions found
              </h3>
            </div>
          ) : (
            updateScheduleData?.map((session: any) => (
              <div
                key={session.id}
                className="bg-white rounded-xl p-5 border border-border-primary box_shadow_primary"
              >
                <div className="flex items-center justify-between gap-4">
                  {/* Left Section - Learner Info */}
                  <div className="flex items-start gap-4 flex-1">
                    {/* Profile Picture */}
                    <img
                      src={GetFullImageUrl(session.learnerImage, dummyUser)}
                      alt={session.learnerName}
                      className="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0"
                    />

                    {/* Session Details */}
                    <div className="flex-1 space-y-2">
                      <h3 className="text-base font-semibold text-content-heading">
                        {session.learnerName}
                      </h3>
                      <div className="space-y-1.5 flex flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <Calendar
                            size={16}
                            className="text-content-body-light"
                          />
                          <span className="text-sm text-content-body-light">
                            {session.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock
                            size={16}
                            className="text-content-body-light"
                          />
                          <span className="text-sm text-content-body-light">
                            {session.time} (
                            {session?.duration
                              ? session?.duration?.toFixed(0)
                              : 0}{" "}
                            {"minutes"})
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mb-1.5">
                          <MapPin
                            size={16}
                            className="text-content-body-light"
                          />
                          <span className="text-sm text-content-body-light">
                            {session.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {activeTab === "today" ? (
                      // Today Sessions View - Simplified actions
                      <>
                        {session.status === "confirmed" ? (
                          <>
                            <button className="px-4 py-1.5 rounded-full text-xs font-medium text-blue-500 border border-blue-500 bg-blue-50 hover:bg-blue-50 transition-colors">
                              Confirmed
                            </button>
                            <button
                              onClick={() => handleView(session.id)}
                              className="p-2 text-content-heading hover:bg-gray-100 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <EyeIcon width="16" height="16" />
                            </button>
                          </>
                        ) : session.status === "pending" ? (
                          <button className="px-4 py-1.5 rounded-full text-xs font-medium text-orange-500 border border-orange-500 bg-orange-50  transition-colors">
                            Pending
                          </button>
                        ) : session?.status === "completed" ? (
                          <>
                            <button className="px-4 py-1.5 rounded-full text-xs font-medium text-green-500 border border-green-500 bg-green-50  transition-colors">
                              Completed
                            </button>
                            <button
                              onClick={() => handleView(session.id)}
                              className="p-2 text-content-heading hover:bg-gray-100 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <EyeIcon width="16" height="16" />
                            </button>
                          </>
                        ) : (
                          ""
                        )}
                      </>
                    ) : activeTab === "COMPLETED" ? (
                      <>
                        {session.status === "confirmed" && (
                          <>
                            <button className="px-4 py-1.5 rounded-full text-xs font-medium text-blue-500 border border-blue-500 bg-blue-50  transition-colors">
                              Confirmed
                            </button>
                            <button
                              onClick={() => handleView(session.id)}
                              className="p-2 text-content-heading hover:bg-gray-100 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <EyeIcon width="16" height="16" />
                            </button>
                          </>
                        )}
                        {session.status === "completed" && (
                          <>
                            <button className="px-4 py-1.5 rounded-full text-xs font-medium text-green-500 border border-green-500 bg-green-50  transition-colors">
                              Completed
                            </button>
                            <button
                              onClick={() => handleView(session.id)}
                              className="p-2 text-content-heading hover:bg-gray-100 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <EyeIcon width="16" height="16" />
                            </button>
                          </>
                        )}
                      </>
                    ) : (
                      // All Sessions View - Full actions
                      <>
                        {session.status === "confirmed" ? (
                          <button className="px-4 py-1.5 rounded-full text-xs font-medium text-blue-500 border border-blue-500 bg-blue-50 hover:bg-blue-50 transition-colors">
                            Confirmed
                          </button>
                        ) : session?.status === "completed" ? (
                          <button className="px-4 py-1.5 rounded-full text-xs font-medium text-green-500 border border-green-500 bg-green-50  transition-colors">
                            Completed
                          </button>
                        ) : session.status === "pending" ? (
                          <>
                            <button className="px-4 py-1.5 rounded-full text-xs font-medium text-orange-500 border border-orange-500 bg-orange-50  transition-colors">
                              Pending
                            </button>
                            <button
                              onClick={() => handleConfirm(session.id)}
                              className="px-6 py-2.5 rounded-lg text-xs font-semibold text-white bg-therapist-primary hover:bg-therapist-primary-dark transition-colors flex items-center gap-1"
                              title="Confirm"
                            >
                              <CheckIcon
                                width="16"
                                height="16"
                                className="text-white"
                              />
                              Confirm
                            </button>
                          </>
                        ) : session?.status === "rejected" ? (
                          <button className="px-4 py-1.5 rounded-full text-xs font-medium text-red-600 border border-red-600 bg-red-50 transition-colors">
                            Rejected
                          </button>
                        ) : null}

                        <button
                          onClick={() => handleView(session.id)}
                          className="p-2 text-content-heading hover:bg-gray-100 rounded-lg transition-colors"
                          title="View"
                        >
                          <EyeIcon width="16" height="16" />
                        </button>
                        {session?.status === "rejected" ? (
                          ""
                        ) : session?.status == "confirmed" ||
                          session?.status == "completed" ? (
                          ""
                        ) : (
                          <button
                            onClick={() => {
                              handleOpenEditModal(session?.id);
                            }}
                            className="p-2 text-content-heading hover:bg-gray-100 rounded-lg transition-colors"
                            title="Reschedule"
                          >
                            <RefreshCw size={18} />
                          </button>
                        )}
                        {session?.status === "pending" && (
                          <button
                            onClick={() => handleCancel(session.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Cancel"
                          >
                            <X size={18} />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />

      <EditSessionModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        session={
          editSession
            ? {
                id: editSession.id,
                child_attendance: editSession?.child_attendance,
                learnerName: editSession?.child?.kid_name,
                learnerId: editSession?.child?.id,
                learnerImage: editSession?.child?.image,
                learnerDiagnosis: editSession?.child?.daigonsis,
                therapistName: user?.name,
                therapistImage: user?.image,
                therapistCredential: user?.therapiest_certification,
                time: editSession?.start_time,
                duration: editSession.duration,
                location: editSession.location,
                date: editSession.start_date,
                status: editSession?.status,
              }
            : undefined
        }
        onSave={(data) => {
          handleEditSession(data);
          setIsOpen(false);
        }}
      />

      {/* Session Detail Modal */}
      <SessionDetailModal
        isOpen={isSessionDetailModalOpen}
        onClose={() => {
          setIsSessionDetailModalOpen(false);
          setSelectedSession(null);
        }}
        session={
          selectedSession
            ? {
                id: selectedSession.id,
                child_attendance: selectedSession?.child_attendance,
                learnerName: selectedSession?.child?.kid_name,
                learnerId: selectedSession?.child?.id,
                learnerImage: selectedSession?.child?.image,
                learnerDiagnosis: selectedSession?.child?.daigonsis,
                therapistName: user?.name,
                therapistImage: user?.image,
                therapistCredential: user?.therapiest_certification,
                time: selectedSession?.start_time,
                duration: selectedSession.duration,
                location: selectedSession.location,
                date: selectedSession.start_date,
                status: selectedSession?.status,
              }
            : undefined
        }
        onEdit={(data: any) => {
          console.log("Edit session:", data);
          handleEditSession(data);
        }}
        onCancel={() => {
          setIsSessionDetailModalOpen(false);
          setSelectedSession(null);
        }}
        onConfirmAttendance={() => {
          handleConfirmSession(selectedSession?.child?.id);
          setIsSessionDetailModalOpen(false);
          setSelectedSession(null);
        }}
      />
    </div>
  );
};

export default SessionsList;
