import React, { useState } from "react";
import { Button } from "@/components";
import { DocumentTextIcon, SaveIcon } from "@/assets/svgIcons";
import jsPDF from "jspdf";
import { useSelector } from "react-redux";

const SessionNotes = ({ data, learnerData }: any) => {
  console.log(data, "jkdghjfhdjkghfjkgh");
  const user = useSelector((state: any) => state?.auth?.user);
  const [notes, setNotes] = useState("");

  const totalTrials = data?.sessionTasks.reduce(
    (sum: any, goal: any) => sum + (goal.goal_trials || 0),
    0,
  );
  const correctTrials = data?.sessionTasks.reduce(
    (sum: any, goal: any) => sum + (goal.goal_correct || 0),
    0,
  );
  // Calculate weighted sum of accuracies
  const weightedAccuracySum = data?.sessionTasks.reduce(
    (sum: any, goal: any) =>
      sum + (goal.goal_accuracy || 0) * (goal.goal_trials || 0),
    0,
  );

  const overallAccuracy =
    totalTrials > 0 ? weightedAccuracySum / totalTrials : 0;
  const handleSaveDraft = () => {
    console.log("Save draft:", notes);
  };

  const handleGenerateReport = () => {
    if (!data?.sessionTasks?.length) return;

    const doc = new jsPDF();

    let y = 15;

    // Title
    doc.setFontSize(18);
    doc.text("Therapy Session Report", 14, y);
    y += 10;

    // Session Notes

    doc.setFontSize(11);
    const splitNotes = doc.splitTextToSize(notes || "No notes added.", 180);
    doc.text(splitNotes, 14, y);
    y += splitNotes.length * 6 + 10;

    // Child Section
    doc.setFontSize(14);
    doc.text(`Child Name: ${learnerData[0]?.name}`, 14, y);
    y += 6;
    doc.setFontSize(14);
    doc.text(`Therapist Name: ${user?.name}`, 14, y);
    y += 6;

    // Goals Section
    doc.setFontSize(14);
    doc.text("Goals Data:", 14, y);
    y += 8;

    doc.setFontSize(11);

    data.sessionTasks.forEach((goal: any, index: number) => {
      if (y > 270) {
        doc.addPage();
        y = 15;
      }

      doc.text(`Goal ${index + 1}: ${goal.goal_description}`, 14, y);
      y += 6;

      doc.text(
        `Category: ${goal.goal_category === "SELF_CARE" ? "Self Care" : goal.goal_category === "SOCIAL_SKILLS" ? "Social Skills" : "Communication"}`,
        14,
        y,
      );
      y += 6;

      doc.text(`Trials: ${goal.goal_trials}`, 14, y);
      y += 6;

      doc.text(`Correct: ${goal.goal_correct}`, 14, y);
      y += 6;

      doc.text(`Incorrect: ${goal.goal_incorrect}`, 14, y);
      y += 6;

      doc.text(`Accuracy: ${goal.goal_accuracy}%`, 14, y);
      y += 6;

      doc.text(`Status: ${data.status?.toLowerCase()}`, 14, y);
      y += 6;

      if (goal.goal_comment) {
        const splitComment = doc.splitTextToSize(
          `Comment: ${goal.goal_comment}`,
          180,
        );
        doc.text(splitComment, 14, y);
        y += splitComment.length * 6;
      }

      y += 10;
    });

    if (y > 250) {
      doc.addPage();
      y = 15;
    }

    doc.setFontSize(14);
    doc.text("Quick Stats:", 14, y);
    y += 8;

    doc.setFontSize(11);
    doc.text(`Total Trials: ${totalTrials}`, 14, y);
    y += 6;

    doc.text(`Correct Trials: ${correctTrials}`, 14, y);
    y += 6;

    doc.text(`Overall Accuracy: ${overallAccuracy.toFixed(2)}%`, 14, y);

    // Save PDF
    doc.save("session-report.pdf");
    setNotes("");
  };

  return (
    <div className="space-y-6">
      {/* Session Notes */}
      <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary">
        <h2 className="text-xl font-bold text-content-heading mb-2">
          Session Notes
        </h2>
        <p className="text-sm text-content-body-light mb-4">Overall Notes</p>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Record general observations, behaviors, and session highlights..."
          className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-[#E6F6FF] placeholder:text-content-body-light focus:outline-none focus:ring-2 focus:ring-[#00A687] focus:border-transparent resize-none mb-4"
          rows={8}
        />

        <div className="flex flex-col gap-3">
          <Button
            onClick={handleSaveDraft}
            variant="ghost"
            className="border border-gray-300 text-content-heading hover:bg-gray-50 rounded-lg px-4 py-2.5 font-medium font-dm flex items-center justify-center gap-2"
          >
            <SaveIcon width="16" height="16" className="text-content-heading" />
            Save draft
          </Button>
          <Button
            onClick={handleGenerateReport}
            disabled={
              data?.status === "IN_PROGRESS" || data?.status === "PENDING"
                ? true
                : false
            }
            className={`${data?.status === "IN_PROGRESS" || data?.status === "PENDING" || !data ? "opacity-50 bg-therapist-primary! cursor-not-allowed!" : "bg-therapist-primary! hover:bg-therapist-primary-dark"}  text-white rounded-lg px-4 py-2.5 font-medium font-dm flex items-center justify-center gap-2`}
          >
            <DocumentTextIcon width="16" height="16" className="text-white" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-xl p-6 border border-border-primary box_shadow_primary">
        <h2 className="text-base font-medium text-content-heading mb-4">
          Quick Stats
        </h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-content-body-light">
              Targets Worked
            </span>
            <span className="text-sm font-semibold text-content-body">
              {correctTrials}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-content-body-light">
              Total Trials
            </span>
            <span className="text-sm font-semibold text-content-body">
              {totalTrials}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-content-body-light">
              Overall Accuracy
            </span>
            <span className="text-sm font-semibold text-content-body">
              {overallAccuracy}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionNotes;
