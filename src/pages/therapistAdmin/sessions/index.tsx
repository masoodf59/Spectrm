import React, { useEffect, useMemo, useState } from "react";
import SessionHeader from "./features/SessionHeader";
import SessionInfo from "./features/SessionInfo";
import SessionTimer from "./features/SessionTimer";
import TargetDataCollection from "./features/TargetDataCollection";
import SessionNotes from "./features/SessionNotes";
import {
  useEndTherapistSessionMutation,
  useGetSingleLearnerSessionsQuery,
  useGetTherapistTimeframeSessionQuery,
  useStartTherapistSessionMutation,
} from "@/services/therapistServices";
import { useToastContext } from "@/components";
import { useSocket } from "@/components/SocketProvider";
import { formattedTime } from "@/utils/helpers";

const SessionsPage: React.FC = () => {
  const toast = useToastContext();
  const socket = useSocket();

  const [selectedLearner, setSelectedLearner] = useState<any>(null);
  const [CurrentlearnerData, setCurrentLearnerData] = useState(null);
  const [sessionStatus, setSessionStatus] = useState<
    "" | "IN_PROGRESS" | "COMPLETED"
  >("");

  const [startTherapistSession] = useStartTherapistSessionMutation();
  const [endTherapistSession] = useEndTherapistSessionMutation();

  const { data, refetch } = useGetSingleLearnerSessionsQuery(
    { id: selectedLearner },
    { skip: !selectedLearner },
  );

  const { data: therapistSessions, refetch: fetchAgainSession } =
    useGetTherapistTimeframeSessionQuery(
      { id: selectedLearner },
      { skip: !selectedLearner },
    );

  const session = useMemo(() => {
    const payload = data?.payload;
    return Array.isArray(payload) ? payload[0] : payload;
  }, [data]);

  console.log(data?.payload, "jkcdghkjdfhljgfjh");

  const newData = session?.sessionTasks?.map((task: any) => ({
    id: task.id,
    category: task.goal_category,
    comment: task?.goal_comment,
    description: task.goal_name,
    trials: task.goal_trials ?? 0,
    correct: task.goal_correct ?? 0,
    incorrect: task?.goal_incorrect ?? 0,
    accuracy: task.goal_accuracy ?? 0,
  }));

  const handleStartSession = async (e: React.FormEvent) => {
    try {
      e.preventDefault();

      if (!therapistSessions?.payload) {
        return toast.error("Sorry you have no session schedule in this time.");
      }

      const resp = await startTherapistSession({
        id: therapistSessions?.payload?.id,
      }).unwrap();

      if (resp?.success) {
        socket.emit("join-session", therapistSessions?.payload?.id);
        setSessionStatus("IN_PROGRESS");
        fetchAgainSession();
        refetch();
        toast.success("Session started successfully");
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message || error?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  const handleEndSession = async () => {
    try {
      const resp = await endTherapistSession({
        id: session?.id,
      }).unwrap();

      if (resp?.success) {
        socket.emit("session-ended", session?.id);
        setSessionStatus("COMPLETED");
        fetchAgainSession();
        refetch();
        toast.success("Session end successfully");
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message || error?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  useEffect(() => {
    setSessionStatus(therapistSessions?.payload?.status);
  }, [therapistSessions]);
  useEffect(() => {
    if (!session?.id) return;

    socket.emit("join-session", session.id);
    if (data?.payload) {
      setSessionStatus(session?.status);
    }
    socket.on("session-started", () => {
      setSessionStatus("IN_PROGRESS");
    });

    socket.on("session-ended", () => {
      setSessionStatus("COMPLETED");
    });

    return () => {
      socket.off("session-started");
      socket.off("session-ended");
    };
  }, [socket, session?.id]);

  return (
    <div className="space-y-6">
      <SessionHeader
        startSession={handleStartSession}
        endSession={handleEndSession}
        sessionStatus={sessionStatus}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <SessionInfo
            selectedLearner={selectedLearner}
            setSelectedLearner={setSelectedLearner}
            therapistSessions={therapistSessions}
            setCurrentLearnerData={setCurrentLearnerData}
          />

          <SessionTimer
            sessionStatus={sessionStatus}
            startTime={session?.start_time}
            endTime={session?.end_time}
            duration={session?.duration}
          />
        </div>

        <div className="lg:col-span-6">
          <TargetDataCollection
            newData={newData}
            session={session}
            fetchAgainSession={refetch}
            learnerData={CurrentlearnerData}
          />
        </div>

        <div className="lg:col-span-3">
          <SessionNotes data={session} learnerData={CurrentlearnerData} />
        </div>
      </div>
    </div>
  );
};

export default SessionsPage;
