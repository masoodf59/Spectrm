import { Button, FormInput, FormSelect, useToastContext } from "@/components";
import { Plus } from "lucide-react";
import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useAddTherapistLearnerGoalMutation } from "@/services/therapistServices";

interface GoalFormValues {
  name: string;
  category: string;
  language: string;
  progress: string;
  target_date: string;
}

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  category: Yup.string().required("Category is required"),
  language: Yup.string().required("Language is required"),
  progress: Yup.string().required("Progress is required"),
  target_date: Yup.string().required("Date is required"),
});

const initialValues: GoalFormValues = {
  name: "",
  category: "",
  language: "",
  progress: "",
  target_date: "",
};

export default function AddGoalForm({ learnerId, onClose, refetch }: any) {
  const [addTherapistLearnerGoal] = useAddTherapistLearnerGoalMutation();
  const toast = useToastContext();
  const handleSubmit = async (values: GoalFormValues) => {
    try {
      const resp = await addTherapistLearnerGoal({
        id: learnerId,
        data: values,
      }).unwrap();
      if (resp?.success === true) {
        toast.success("Goal added successfully");
        onClose();
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const categoryOptions = [
    { label: "Communication", value: "COMMUNICATION" },
    { label: " Social Skills", value: "SOCIAL SKILLS" },
    { label: " Self-Care", value: "SELF CARE" },
  ];

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, handleSubmit, errors, handleChange }) => (
        <Form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            <FormInput
              name="name"
              label="Name"
              error={errors?.name}
              value={values?.name}
              onChange={handleChange}
            />
            <FormSelect
              name="category"
              label="Category"
              options={categoryOptions}
              error={errors?.category}
              value={values?.category}
              onChange={handleChange}
            />
            <FormInput
              name="language"
              label="Language"
              error={errors?.language}
              value={values?.language}
              onChange={handleChange}
            />
            <FormInput
              name="progress"
              label="Progress"
              error={errors?.progress}
              value={values?.progress}
              onChange={handleChange}
            />
            <FormInput
              name="target_date"
              label="Date"
              type="date"
              error={errors?.target_date}
              value={values?.target_date}
              onChange={handleChange}
            />
          </div>

          <div className="flex gap-3 items-center justify-end mt-4">
            <p className="font-medium text-red-600 cursor-pointer">Cancel</p>

            <Button
              type="submit"
              className="!bg-therapist-primary rounded-lg font-dm font-medium py-2.5"
              leftIcon={Plus}
            >
              Add Goal
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
