import React, { useState } from "react";
import { Button } from "@/components";
import { Play, PlayIcon } from "lucide-react";

const SessionHeader = ({ startSession, endSession, sessionStatus }: any) => {
  console.log(sessionStatus, "jkdhgkhfghklfjgkl");
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-xl font-semibold text-content-heading">
          Session Data Collection
        </h1>
        <p className="text-sm text-content-body-light mt-1">
          Record trial data and session notes
        </p>
      </div>
      <div className="flex gap-2">
        {sessionStatus === "IN_PROGRESS" && (
          <Button
            onClick={endSession}
            className="!bg-red-600 hover:bg-therapist-primary-dark text-white rounded-lg px-6 py-2.5 font-medium font-dm flex items-center gap-2"
          >
            <PlayIcon width="16" height="16" className="text-white" />
            End Session
          </Button>
        )}
        <Button
          onClick={startSession}
          disabled={
            sessionStatus === "IN_PROGRESS" ||
            sessionStatus === "COMPLETED" ||
            !sessionStatus
          }
          className={`${
            sessionStatus === "IN_PROGRESS" ||
            sessionStatus === "COMPLETED" ||
            !sessionStatus
              ? "cursor-not-allowed!"
              : ""
          } bg-therapist-primary! hover:bg-therapist-primary-dark text-white rounded-lg px-6 py-2.5 font-medium font-dm flex items-center gap-2`}
        >
          <PlayIcon width="16" height="16" className="text-white" />
          Start Session
        </Button>
      </div>
    </div>
  );
};

export default SessionHeader;
