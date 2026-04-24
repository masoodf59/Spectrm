import React, { useState } from "react";
import { Modal, FormTextarea, Button } from "@/components";
import { Check, Send } from "lucide-react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  learnerName?: string;
  sessionMeta?: string;
};

type FormState = {
  sessionSummary: string;
  targetsWorkedOn: string;
  progressNotes: string;
  behaviorsObserved: string;
  recommendations: string;
};

export default function CompleteSessionModal({
  isOpen,
  onClose,
  learnerName = "Alex Williams",
  sessionMeta = "Session: Nov 6, 2025 • 60 minutes",
}: Props) {
  const [form, setForm] = useState<FormState>({
    sessionSummary: "",
    targetsWorkedOn: "",
    progressNotes: "",
    behaviorsObserved: "",
    recommendations: "",
  });

  const handleChange: React.ChangeEventHandler<HTMLTextAreaElement> = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveDraft = () => {
    // eslint-disable-next-line no-console
    console.log("Save draft:", form);
    onClose();
  };

  const handleSubmit = () => {
    // eslint-disable-next-line no-console
    console.log("Submit note:", form);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Complete Session"
      description="Document session details and learner progress"
      size="md"
      customClass="rounded-2xl max-h-[85vh] overflow-hidden"
    >
      <div className="font-dm max-h-[72vh] overflow-y-auto scrollbar-hide pr-1">
        <div className="space-y-4">
          {/* Learner card */}
          <div className="bg-[#9820A71A] border-l-4 border-[#9820A7CC] rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#9820A71A] border border-[#9820A733] flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-[#9820A7]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1F1F1F]">
                  {learnerName}
                </p>
                <p className="text-sm text-[#626262] mt-0.5">{sessionMeta}</p>
              </div>
            </div>
          </div>

          <FormTextarea
            label="Session Summary*"
            name="sessionSummary"
            value={form.sessionSummary}
            onChange={handleChange}
            placeholder="Describe the session activities and learner engagement..."
            rows={3}
            className="[&>textarea]:bg-gray-100 [&>textarea]:rounded-lg [&>textarea]:border-gray-300"
          />

          <FormTextarea
            label="Targets Worked On*"
            name="targetsWorkedOn"
            value={form.targetsWorkedOn}
            onChange={handleChange}
            placeholder="Describe the behavioral targets and skills addressed..."
            rows={3}
            className="[&>textarea]:bg-gray-100 [&>textarea]:rounded-lg [&>textarea]:border-gray-300"
          />

          <FormTextarea
            label="Progress Notes*"
            name="progressNotes"
            value={form.progressNotes}
            onChange={handleChange}
            placeholder="Document learner performance and progress..."
            rows={3}
            className="[&>textarea]:bg-gray-100 [&>textarea]:rounded-lg [&>textarea]:border-gray-300"
          />

          <FormTextarea
            label="Behaviors Observed"
            name="behaviorsObserved"
            value={form.behaviorsObserved}
            onChange={handleChange}
            placeholder="Note any significant behaviors(optional)..."
            rows={3}
            className="[&>textarea]:bg-gray-100 [&>textarea]:rounded-lg [&>textarea]:border-gray-300"
          />

          <FormTextarea
            label="Recommendations for Next Session"
            name="recommendations"
            value={form.recommendations}
            onChange={handleChange}
            placeholder="Note for future session (optional)..."
            rows={3}
            className="[&>textarea]:bg-gray-100 [&>textarea]:rounded-lg [&>textarea]:border-gray-300"
          />

          <div className="flex items-center justify-end gap-4 pt-1">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="text-sm font-medium text-red-500 hover:text-red-600"
            >
              Save Draft
            </button>
            <Button
              type="button"
              onClick={handleSubmit}
              className="flex items-center gap-2 rounded-lg !bg-therapist-primary text-sm font-semibold font-dm"
            >
              <Send size={16} />
              Submit Note
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}


