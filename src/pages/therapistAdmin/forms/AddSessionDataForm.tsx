import React, { useEffect } from "react";
import { Formik, Form, FieldArray } from "formik";
import * as Yup from "yup";
import { Plus, X } from "lucide-react";

import {
  Button,
  FormInput,
  FormSelect,
  FormTextarea,
  useToastContext,
} from "@/components";
import { useAddTherapistLearnerSessionDataMutation } from "@/services/therapistServices";

/* -------------------- Types -------------------- */

interface GoalItem {
  id?: string;
  goal_name: string;
  goal_trials: number;
  goal_correct: number;
  goal_accuracy: number;
  goal_status: string;
}

interface GoalFormValues {
  session_notes: string;
  session_behavior_observed: string;
  goals_data: GoalItem[];
}

/* -------------------- Validation -------------------- */

const validationSchema = Yup.object({
  session_notes: Yup.string().required("Session notes are required"),
  session_behavior_observed: Yup.string().required(
    "Session behavior observed is required",
  ),
  goals_data: Yup.array()
    .of(
      Yup.object({
        goal_name: Yup.string().required("Goal name is required"),
        goal_status: Yup.string().required("Goal status is required"),
        goal_trials: Yup.number()
          .min(0, "Must be 0 or more")
          .required("Goal trials are required"),
        goal_correct: Yup.number()
          .min(0, "Must be 0 or more")
          .required("Goal correct is required"),

        goal_accuracy: Yup.number()
          .min(0)
          .max(100, "Max 100%")
          .required("Goal accuracy is required"),
      }),
    )
    .min(1, "At least one goal is required"),
});

const initialValues: GoalFormValues = {
  session_notes: "",
  session_behavior_observed: "",
  goals_data: [
    {
      goal_name: "",
      goal_trials: 0,
      goal_correct: 0,
      goal_accuracy: 0,
      goal_status: "",
    },
  ],
};

/* -------------------- Component -------------------- */

export default function AddSessionDataForm({
  learnerId,
  sessionData,
  onClose,
  refetch,
}: any) {
  const toast = useToastContext();
  const [addTherapistLearnerSessionData] =
    useAddTherapistLearnerSessionDataMutation();

  const calculateAccuracy = (trials: number, correct: number) => {
    if (!trials) return 0;
    return Math.round((correct / trials) * 100);
  };

  const getInitialValues = (sessionData: any): GoalFormValues => {
    const data = sessionData?.sessionData?.[0];

    if (!data) return initialValues;

    return {
      session_notes: data.sessions_notes || "",
      session_behavior_observed: data.behavior_observed || "",
      goals_data:
        data.sessionTasks?.map((goal: any) => ({
          id: goal.id,
          goal_name: goal.goal_name || "",
          goal_trials: goal.goal_trials || 0,
          goal_correct: goal.goal_correct || 0,
          goal_accuracy: goal.goal_accuracy || 0,
          goal_status: goal.goal_status || "",
        })) || initialValues.goals_data,
    };
  };

  const handleSubmit = async (values: GoalFormValues) => {
    try {
      const payload = {
        ...values,
        goals_data: values.goals_data.map(({ id, ...rest }) =>
          id ? { goal_id: id, ...rest } : rest,
        ),
      };

      const resp = await addTherapistLearnerSessionData({
        id: learnerId,
        data: payload,
      }).unwrap();

      if (resp?.success) {
        toast.success("Session data saved successfully");
        onClose();
        refetch();
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  console.log(sessionData, "djkfgkldfjlkgjkldfgh");

  return (
    <Formik
      initialValues={getInitialValues(sessionData)}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, errors, handleChange, setFieldValue }) => (
        <Form className="h-[70vh] overflow-y-scroll">
          {/* Session Info */}
          <FormTextarea
            name="session_notes"
            label="Session Notes"
            value={values.session_notes}
            onChange={handleChange}
            rows={3}
            error={errors.session_notes}
          />

          <FormTextarea
            name="session_behavior_observed"
            rows={3}
            label="Session Behaviour Observed"
            value={values.session_behavior_observed}
            onChange={handleChange}
            error={errors.session_behavior_observed}
          />

          {/* Goals */}
          <FieldArray name="goals_data">
            {({ push, remove }) => (
              <>
                {values.goals_data.map((goal, index) => (
                  <div
                    key={index}
                    className="border border-gray-300 rounded-lg p-4 mt-5 relative"
                  >
                    {index > 0 && (
                      <X
                        className="absolute top-3 right-3 text-red-500 cursor-pointer"
                        onClick={() => remove(index)}
                      />
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      <FormInput
                        name={`goals_data.${index}.goal_name`}
                        label="Goal Name"
                        value={goal.goal_name}
                        onChange={handleChange}
                        error={errors?.goals_data?.[index]?.goal_name}
                      />

                      <FormInput
                        type="number"
                        label="Total Goal Trials"
                        value={Number(goal.goal_trials || 0)}
                        onChange={(e) => {
                          const trials = Number(e.target.value);
                          setFieldValue(
                            `goals_data.${index}.goal_trials`,
                            trials,
                          );
                          setFieldValue(
                            `goals_data.${index}.goal_accuracy`,
                            calculateAccuracy(trials, goal.goal_correct),
                          );
                        }}
                      />

                      <FormInput
                        type="number"
                        label="Goal Correct"
                        value={goal.goal_correct}
                        onChange={(e) => {
                          const correct = Number(e.target.value);
                          setFieldValue(
                            `goals_data.${index}.goal_correct`,
                            correct,
                          );
                          setFieldValue(
                            `goals_data.${index}.goal_accuracy`,
                            calculateAccuracy(goal.goal_trials, correct),
                          );
                        }}
                      />

                      <FormInput
                        type="number"
                        label="Goal Accuracy (%)"
                        value={goal.goal_accuracy}
                        disabled
                      />

                      <FormSelect
                        options={[
                          { label: "Passed", value: "PASSED" },
                          { label: "Tried", value: "TRIED" },
                        ]}
                        name={`goals_data.${index}.goal_status`}
                        label="Goal Status"
                        value={goal.goal_status}
                        onChange={handleChange}
                        error={errors?.goals_data?.[index]?.goal_status}
                      />
                    </div>
                  </div>
                ))}

                <Button
                  type="button"
                  className="mt-4 rounded-lg !bg-therapist-primary font-medium py-2 font-dm"
                  leftIcon={Plus}
                  onClick={() =>
                    push({
                      goal_name: "",
                      goal_trials: 0,
                      goal_correct: 0,
                      goal_accuracy: 0,
                      goal_status: "",
                    })
                  }
                >
                  Add Another Goal
                </Button>
              </>
            )}
          </FieldArray>

          <div className="flex justify-end items-center gap-3 mt-6">
            <p
              className="cursor-pointer text-red-600 font-medium"
              onClick={onClose}
            >
              Cancel
            </p>
            <Button
              type="submit"
              className="!bg-therapist-primary rounded-lg font-medium font-dm py-2.5"
              leftIcon={Plus}
            >
              Submit
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
