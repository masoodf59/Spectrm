import React, { useEffect, useState } from "react";
import {
  Modal,
  Button,
  FormSelect,
  FormDatePicker,
  FormTextarea,
  FormInput,
} from "@/components";
import { X, SaveIcon } from "lucide-react";
import { SelectOption } from "@/types";
import { useGetAllLearnersQuery } from "@/services";
import { useSelector } from "react-redux";

interface EditSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  session?: {
    id: string;
    learnerId: any;
    time: string;
    duration: string;
    location: string;
    date: string;
  };
  onSave?: (data: {
    learner: string;
    date: string;
    time: string;
    duration: string;
    location: string;
    reason: string;
  }) => void;
}

const EditSessionModal: React.FC<EditSessionModalProps> = ({
  isOpen,
  onClose,
  session,
  onSave,
}) => {
  const getDateAndTime = (isoString?: string) => {
    if (!isoString) return { date: "", time: "" };

    try {
      const dateObj = new Date(isoString);

      if (isNaN(dateObj.getTime())) return { date: "", time: "" };

      const year = dateObj.getFullYear();
      const month = String(dateObj.getMonth() + 1).padStart(2, "0");
      const day = String(dateObj.getDate()).padStart(2, "0");

      const hours = String(dateObj.getHours()).padStart(2, "0");
      const minutes = String(dateObj.getMinutes()).padStart(2, "0");

      return {
        date: `${year}-${month}-${day}`,
        time: `${hours}:${minutes}`,
      };
    } catch (error) {
      console.error("Date parse error:", error);
      return { date: "", time: "" };
    }
  };

  const { date, time } = getDateAndTime(session?.time);
  const [formData, setFormData] = useState({
    learner: session?.learnerId || "",
    date: session?.date || "",
    time: time || "",
    duration: String(session?.duration) || "",
    location: session?.location || "Clinic Room A",
    reason: "",
  });

  const { data: learnerData } = useGetAllLearnersQuery({
    limit: 100,
    page: 1,
    status: "",
    name: "",
  });

  const updatedLearnerData = learnerData?.payload?.records?.map((val: any) => {
    return {
      label: val?.kid_name,
      value: val?.id,
    };
  });

  const durationOptions: SelectOption[] = [
    { value: "30", label: "30 minutes" },
    { value: "45", label: "45 minutes" },
    { value: "60", label: "60 minutes" },
    { value: "90", label: "90 minutes" },
    { value: "120", label: "120 minutes" },
  ];

  const locationOptions: SelectOption[] = [
    { value: "clinic-room-a", label: "Clinic Room A" },
    { value: "clinic-room-b", label: "Clinic Room B" },
    { value: "clinic-room-c", label: "Clinic Room C" },
    { value: "online", label: "Online" },
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    onClose();
  };

  const footer = (
    <div className="flex items-center gap-3 justify-end pt-4 border-t border-border-primary">
      <button
        onClick={onClose}
        className="text-red-600 hover:text-red-700 font-medium text-sm transition-colors"
      >
        Cancel
      </button>
      <Button
        onClick={handleSave}
        className="bg-therapist-primary! font-dm hover:bg-therapist-primary-dark text-white rounded-lg px-6 py-2 font-semibold flex items-center gap-2"
      >
        <SaveIcon width="16" height="16" />
        Save
      </Button>
    </div>
  );

  const handleTimeChange = (e: any) => {
    setFormData((prev) => ({
      ...prev,
      time: e.target.value,
    }));
  };

  useEffect(() => {
    const { date, time } = getDateAndTime(session?.time);
    setFormData({
      learner: session?.learnerId || "",
      date: session?.date || "",
      time: time || "",
      duration: String(session?.duration) || "",
      location: session?.location || "Clinic Room A",
      reason: "",
    });
  }, [session]);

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
            Edit Session
          </h2>
          <p className="text-sm text-content-body-light">
            Re-schedule a new therapy session
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Learner */}
          <FormSelect
            label="Learner"
            name="learner"
            value={formData.learner}
            onChange={(e: any) => handleSelectChange("learner", e.target.value)}
            options={updatedLearnerData}
            placeholder="Select learners"
          />

          {/* Date */}
          <FormDatePicker
            label="Date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            placeholder="mm/dd/yyyy"
          />

          {/* Time */}
          <FormInput
            label="Time"
            name="time"
            type="time"
            value={formData.time}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleTimeChange(e)
            }

            // onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            //   const selectedTime = e.target.value;
            //   const isoDateTime = `${formData.date}T${selectedTime}:00`;

            //   const convertedTime = getDateAndTime(isoDateTime);

            //   setFormData((prev) => ({
            //     ...prev,
            //     time: convertedTime.time,
            //   }));
            // }}
          />

          {/* Duration */}
          <FormSelect
            label="Duration*"
            name="duration"
            value={formData.duration}
            onChange={(e: any) =>
              handleSelectChange("duration", e.target.value)
            }
            options={durationOptions}
            placeholder="Select duration"
          />

          {/* Location */}
          <FormSelect
            label="Location*"
            name="location"
            value={formData.location}
            onChange={(e: any) =>
              handleSelectChange("location", e.target.value)
            }
            options={locationOptions}
            placeholder="Select location"
          />

          {/* Reason */}
          <div>
            <label className="block mb-1 text-sm font-medium text-content-heading">
              Reason
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Add any special institute or notes...."
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 placeholder:text-content-body-light focus:outline-none focus:ring-2 focus:ring-[#00A687] focus:border-transparent resize-none"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default EditSessionModal;
