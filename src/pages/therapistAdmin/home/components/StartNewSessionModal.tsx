import React, { useMemo, useState } from "react";
import { Modal, FormSelect, Button } from "@/components";
import type { SelectOption } from "@/types";
import { Clock } from "lucide-react";
import { PlayIcon } from "@/assets/svgIcons";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type FormState = {
  learner: string;
  sessionType: string;
  duration: string;
  location: string;
};

export default function StartNewSessionModal({ isOpen, onClose }: Props) {
  const learnerOptions = useMemo<SelectOption[]>(
    () => [
      { label: "Select learner", value: "" },
      { label: "Allex Williams", value: "allex-williams" },
      { label: "Sofia Martinez", value: "sofia-martinez" },
      { label: "Emma Davis", value: "emma-davis" },
    ],
    [],
  );

  const sessionTypeOptions = useMemo<SelectOption[]>(
    () => [
      { label: "Direct Therapy", value: "direct-therapy" },
      { label: "Parent Training", value: "parent-training" },
      { label: "Assessment", value: "assessment" },
    ],
    [],
  );

  const durationOptions = useMemo<SelectOption[]>(
    () => [
      { label: "30 minutes", value: "30" },
      { label: "45 minutes", value: "45" },
      { label: "60 minutes", value: "60" },
      { label: "90 minutes", value: "90" },
    ],
    [],
  );

  const locationOptions = useMemo<SelectOption[]>(
    () => [
      { label: "Clinic", value: "clinic" },
      { label: "Home", value: "home" },
      { label: "Telehealth", value: "telehealth" },
    ],
    [],
  );

  const [form, setForm] = useState<FormState>({
    learner: "",
    sessionType: "direct-therapy",
    duration: "60",
    location: "clinic",
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleStart = () => {
    // eslint-disable-next-line no-console
    console.log("Start session:", form);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Start New Session"
      description="Select a learner to begin a therapy session"
      size="md"
      customClass="rounded-xl"
    >
      <div className="space-y-4 font-dm">
        <FormSelect
          label="Learner*"
          name="learner"
          value={form.learner}
          onChange={handleChange}
          options={learnerOptions}
          placeholder="Select learner"
          isSearchable={false}
        />

        <FormSelect
          label="Session Type"
          name="sessionType"
          value={form.sessionType}
          onChange={handleChange}
          options={sessionTypeOptions}
          placeholder="Direct Therapy"
          isSearchable={false}
        />

        <FormSelect
          label="Duration(minutes)"
          name="duration"
          value={form.duration}
          onChange={handleChange}
          options={durationOptions}
          placeholder="60 minutes"
          isSearchable={false}
        />

        <FormSelect
          label="Location"
          name="location"
          value={form.location}
          onChange={handleChange}
          options={locationOptions}
          placeholder="Clinic"
          isSearchable={false}
        />

        {/* Session Timer Notice */}
        <div className="bg-[#FF611D1A] border-l-4 border-[#FF611D] rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div>
              <Clock className="text-[#FF611D] w-4 h-4 mt-1" />
            </div>
            <div>
              <p className="text-md font-semibold text-[#1F1F1F]">
                Session Timer
              </p>
              <p className="text-sm text-[#626262] mt-0.5">
                The session timer will start automatically when you begin. You
                can pause or end the session at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-4 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-red-600 hover:text-red-600"
          >
            Cancel
          </button>
          <Button
            type="button"
            onClick={handleStart}
            className="rounded-lg !bg-therapist-primary text-sm font-semibold font-dm"
            leftIcon={<PlayIcon width="16" height="16" />}
          >
            Start Session
          </Button>
        </div>
      </div>
    </Modal>
  );
}
