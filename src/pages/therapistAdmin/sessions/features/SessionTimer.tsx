import React, { useEffect, useState, useRef } from "react";

interface SessionTimerProps {
  sessionStatus: "IN_PROGRESS" | "COMPLETED" | "";
  startTime?: string;
  endTime?: string;
  duration?: number; // minutes
}

const SessionTimer: React.FC<SessionTimerProps> = ({
  sessionStatus,
  endTime,
  duration,
}) => {
  console.log(sessionStatus, "jkdhgkljfkljgklfhj");
  const [timeLeft, setTimeLeft] = useState(0);
  const durationInitialized = useRef(false);
  const intervalRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const calculateRemainingSecondsFromEndTime = () => {
    if (!endTime) return 0;
    return Math.max(
      0,
      Math.floor((new Date(endTime).getTime() - Date.now()) / 1000),
    );
  };

  useEffect(() => {
    if (sessionStatus !== "IN_PROGRESS") {
      clearTimer();
      durationInitialized.current = false;
      return;
    }
    if (endTime) {
      setTimeLeft(calculateRemainingSecondsFromEndTime());

      intervalRef.current = window.setInterval(() => {
        if (sessionStatus === "COMPLETED") {
          clearTimer();
          return;
        }

        const remaining = calculateRemainingSecondsFromEndTime();
        setTimeLeft(remaining);

        if (remaining <= 0) {
          clearTimer();
        }
      }, 1000);

      return clearTimer;
    }

    // 🟢 Case 2: duration based countdown
    if (duration && !durationInitialized.current) {
      setTimeLeft(duration * 60);
      durationInitialized.current = true;
    }

    intervalRef.current = window.setInterval(() => {
      if (sessionStatus === "COMPLETED") {
        clearTimer();
        return;
      }

      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clearTimer;
  }, [sessionStatus, endTime, duration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary">
      <h2 className="text-xl font-bold text-content-heading mb-4">
        Session Timer
      </h2>

      <div className="flex flex-col items-center justify-center py-4">
        <div className="w-[128px] h-[128px] rounded-full bg-[#DE15671A] flex items-center justify-center mb-4">
          <span className="text-lg font-semibold text-pink-500">
            {formatTime(timeLeft)}
          </span>
        </div>

        <p className="text-base font-normal text-content-body-light">
          {sessionStatus === "IN_PROGRESS"
            ? "Session is in progress"
            : sessionStatus === "COMPLETED"
              ? "Session completed"
              : "Session not started"}
        </p>
      </div>
    </div>
  );
};

export default SessionTimer;
