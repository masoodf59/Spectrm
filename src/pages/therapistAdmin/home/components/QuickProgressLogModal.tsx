import React, { useMemo, useState } from "react";
import {
  Modal,
  FormInput,
  FormSelect,
  FormTextarea,
  Button,
} from "@/components";
import type { SelectOption } from "@/types";
import { SaveIcon } from "@/assets/svgIcons";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type FormState = {
  learner: string;
  logType: string;
  observation: string;
  time: string;
};

export default function QuickProgressLogModal({ isOpen, onClose }: Props) {
  const learnerOptions = useMemo<SelectOption[]>(
    () => [
      { label: "Select learner", value: "" },
      { label: "Allex Williams", value: "allex-williams" },
      { label: "Sofia Martinez", value: "sofia-martinez" },
      { label: "Emma Davis", value: "emma-davis" },
    ],
    [],
  );

  const logTypeOptions = useMemo<SelectOption[]>(
    () => [
      { label: "Behavior Observation", value: "behavior-observation" },
      { label: "Skill Acquisition", value: "skill-acquisition" },
      { label: "ABC Data", value: "abc-data" },
    ],
    [],
  );

  const [form, setForm] = useState<FormState>({
    learner: "",
    logType: "behavior-observation",
    observation: "",
    time: "",
  });

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    onClose();
  };

  const handleSave = () => {
    // Replace with API integration later
    // eslint-disable-next-line no-console
    console.log("Quick progress log:", form);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Quick progress Log"
      description="Record a quick observation or data point"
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
          label="Log Type*"
          name="logType"
          value={form.logType}
          onChange={handleChange}
          options={logTypeOptions}
          placeholder="Behavior Observation"
          isSearchable={false}
        />

        <FormTextarea
          label="Observation/Data*"
          name="observation"
          value={form.observation}
          onChange={handleChange}
          placeholder="Enter your observation or data point..."
          rows={3}
          className="[&>textarea]:bg-gray-100 [&>textarea]:rounded-lg [&>textarea]:border-gray-300"
        />

        <FormInput
          label="Time"
          name="time"
          type="time"
          value={form.time}
          onChange={handleChange}
        />

        <div className="flex items-center justify-end gap-4 pt-2">
          <button
            type="button"
            onClick={handleCancel}
            className="text-sm font-medium text-red-600 hover:text-red-600"
          >
            Cancel
          </button>
          <Button
            type="button"
            onClick={handleSave}
            className="rounded-lg !bg-emerald-600 text-sm font-semibold font-dm"
            leftIcon={<SaveIcon width="16" height="16" />}
          >
            Save Log
          </Button>
        </div>
      </div>
    </Modal>
  );
}
