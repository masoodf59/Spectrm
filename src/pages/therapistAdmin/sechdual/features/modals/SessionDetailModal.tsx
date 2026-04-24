import React, { useState } from "react";
import { Modal, Button } from "@/components";
import { X, Edit, Check } from "lucide-react";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import EditSessionModal from "./EditSessionModal";
import { formattedTime } from "@/utils/helpers";

interface SessionDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  session?: {
    id: string;
    child_attendance?: boolean;
    learnerName: string;
    learnerImage?: string;
    learnerDiagnosis?: string;
    therapistName?: string;
    therapistImage?: string;
    learnerId?: any;
    therapistCredential?: string;
    time: string;
    duration: string;
    location: string;
    status?: string;
    date: string;
  };
  onEdit?: (data: any) => void;
  onCancel?: () => void;
  onConfirmAttendance?: () => void;
}

const SessionDetailModal: React.FC<SessionDetailModalProps> = ({
  isOpen,
  onClose,
  session,
  onEdit,
  onCancel,
  onConfirmAttendance,
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Default/mock data if session is not provided
  const sessionData = session || null;
  console.log(sessionData, "djkhgkfhklgjfkl");
  const footer = (
    <div className="flex items-center justify-end gap-3 pt-4 border-t border-border-primary">
      {sessionData?.status?.toLowerCase() === "rejected" ? (
        ""
      ) : sessionData?.status?.toLowerCase() === "accepted" ||
        sessionData?.status?.toLowerCase() === "completed" ? (
        <>
          {sessionData?.child_attendance === false && (
            <>
              <button
                onClick={onCancel || onClose}
                className="text-red-600 hover:text-red-700 font-medium text-sm transition-colors"
              >
                Cancel
              </button>
              <Button
                onClick={onConfirmAttendance}
                className="bg-therapist-primary! hover:bg-therapist-primary-dark text-white rounded-lg px-4 py-2 font-medium font-dm flex items-center gap-2"
              >
                <Check size={16} />
                Confirm Attendance
              </Button>
            </>
          )}
        </>
      ) : (
        <>
          <button
            onClick={onCancel || onClose}
            className="text-red-600 hover:text-red-700 font-medium text-sm transition-colors"
          >
            Cancel
          </button>
          <Button
            onClick={() => setIsEditModalOpen(true)}
            variant="ghost"
            className="border border-content-heading px-6 text-content-heading hover:bg-gray-50 rounded-lg py-2 font-medium font-dm  flex items-center gap-2"
          >
            <Edit size={16} />
            Edit
          </Button>
          <Button
            onClick={onConfirmAttendance}
            className="bg-therapist-primary! hover:bg-therapist-primary-dark text-white rounded-lg px-4 py-2 font-medium font-dm flex items-center gap-2"
          >
            <Check size={16} />
            Confirm Attendance
          </Button>
        </>
      )}
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      isClosIconShow={false}
      footer={footer}
    >
      <div className="relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-0 right-0 p-2 text-content-body-light hover:text-content-heading hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="mb-6 pr-8">
          <h2 className="text-2xl font-bold text-content-heading mb-1">
            Session Detail
          </h2>
          <p className="text-sm text-content-body-light">View session detail</p>
        </div>

        {/* Learner and Therapist Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Learner Card */}
          <div className="bg-pink-50 rounded-xl p-4 border border-pink-100 shadow-sm">
            <h3 className="text-sm font-semibold text-content-heading mb-3">
              Learner
            </h3>
            <div className="flex items-center gap-3">
              <img
                src={GetFullImageUrl(sessionData?.learnerImage, dummyUser)}
                alt={sessionData?.learnerName}
                className="w-12 h-12 rounded-full object-cover border border-gray-200 shrink-0"
              />
              <div>
                <h4 className="text-base font-semibold text-content-heading">
                  {sessionData?.learnerName}
                </h4>
                <p className="text-xs text-content-body-light">
                  {sessionData?.learnerDiagnosis}
                </p>
              </div>
            </div>
          </div>

          {/* Therapist Card */}
          <div className="bg-teal-50 rounded-xl p-4 border border-teal-100 shadow-sm">
            <h3 className="text-sm font-semibold text-content-heading mb-3">
              Therapist
            </h3>
            <div className="flex items-center gap-3">
              <img
                src={GetFullImageUrl(sessionData?.therapistImage, dummyUser)}
                alt={sessionData?.therapistName}
                className="w-12 h-12 rounded-full object-cover border border-gray-200 shrink-0"
              />
              <div>
                <h4 className="text-base font-semibold text-content-heading">
                  {sessionData?.therapistName}
                </h4>
                <p className="text-xs text-content-body-light">
                  {sessionData?.therapistCredential}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Session Specifics */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-content-body-light mb-1">Time</p>
            <p className="text-sm font-nomral text-content-heading">
              {formattedTime({ isoTime: sessionData?.time })}
            </p>
          </div>
          <div>
            <p className="text-xs text-content-body-light mb-1">Duration</p>
            <p className="text-sm font-nomral text-content-heading">
              {sessionData?.duration} {"minutes"}
            </p>
          </div>
          <div>
            <p className="text-xs text-content-body-light mb-1">Location</p>
            <p className="text-sm font-nomral text-content-heading">
              {sessionData?.location}
            </p>
          </div>
        </div>
      </div>

      {/* Edit Session Modal */}
      <EditSessionModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        session={sessionData}
        onSave={(data) => {
          if (onEdit) {
            onEdit(data);
            setIsEditModalOpen(false);
            onClose();
          }
        }}
      />
    </Modal>
  );
};

export default SessionDetailModal;
