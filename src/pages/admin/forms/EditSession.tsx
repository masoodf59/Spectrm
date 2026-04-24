import React, { useMemo, useState } from "react";
import { FieldArray, Formik } from "formik";
import { Clock, Plus, Settings, CheckCircle2 } from "lucide-react";
import FormInput from "@/components/form/FormInput";
import FormSelect from "@/components/form/FormSelect";
import FormTextarea from "@/components/form/FormTextarea";
import FormDatePicker from "@/components/form/FormDatePicker";
import FormCheckbox from "@/components/form/FormCheckbox";
import { Button, useToastContext } from "@/components";
import { cn } from "@/utils/cn";
import type { SelectOption } from "@/types";
import * as Yup from "yup";
import {
  useGetAllLearnersQuery,
  useGetAllUsersQuery,
  useGetClinicAvailabilityQuery,
  useUpdateSessionMutation,
} from "@/services";
import { formatDate } from "@/utils/dateUtils";
import { convertLocalTimeToTimezone, formattedTime } from "@/utils/helpers";
import { useSelector } from "react-redux";
import { format } from "date-fns";

interface AddSessionFormValues {
  child_id: string;
  therapist_id: string;
  start_date: string;
  start_time: string;
  duration: string;
  location: string;
  session_type: string;
  session_notes: string;
  recurring_session: boolean;
  notify_parent_via_email: boolean;
  notify_therapist_via_email: boolean;
  send_sms_reminder_before: boolean;
}

const AddSessionSchema = Yup.object().shape({
  child_id: Yup.string().required("Learner is required"),
  therapist_id: Yup.string().required("Therapist is required"),
  start_date: Yup.string().required("Date is required"),
  start_time: Yup.string().required("Time is required"),
  duration: Yup.string().required("Duration is required"),
  location: Yup.string().required("Location is required"),
  session_type: Yup.string().required("Session type is required"),
  session_notes: Yup.string(),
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

const sessionTypeOptions: SelectOption[] = [
  { value: "individual-therapy", label: "Individual Therapy" },
  { value: "group-therapy", label: "Group Therapy" },
  { value: "family-therapy", label: "Family Therapy" },
  { value: "assessment", label: "Assessment" },
];

interface NotificationOption {
  name: keyof AddSessionFormValues;
  label: string;
  defaultChecked: boolean;
}

const notificationOptions: NotificationOption[] = [
  {
    name: "notify_parent_via_email",
    label: "Notify parent via email",
    defaultChecked: false,
  },
  {
    name: "notify_therapist_via_email",
    label: "Notify therapist via email",
    defaultChecked: false,
  },
  {
    name: "send_sms_reminder_before",
    label: "Send SMS reminder 24 hours before",
    defaultChecked: true,
  },
];

const EditSession = ({ setOpen, eventData, refetchAllSessions }: any) => {
  const { user } = useSelector((state: any) => state.auth);
  const timeZone = user?.clinics?.length > 0 ? user?.clinics[0]?.time_zone : "";
  const [updateSession, { isLoading }] = useUpdateSessionMutation();
  const limit = 100;
  const page = 1;
  const { data, refetch } = useGetAllUsersQuery({
    role_id: 2,
    page,
    limit,
    status: "",
    name: "",
  });

  const { data: learnerData } = useGetAllLearnersQuery({
    limit: 100,
    page: 1,
    status: "",
    name: "",
  });

  const newLearnerData = learnerData?.payload?.records?.map((val: any) => {
    return {
      label: val?.kid_name,
      value: val?.id,
    };
  });

  const newData = data?.payload?.records?.map((val: any) => {
    return {
      label: val?.name,
      value: val?.id,
    };
  });
  const toast = useToastContext();
  const [activeTab, setActiveTab] = useState<
    "session-details" | "goals" | "advance-option"
  >("session-details");

  const getDateAndTime = (isoString?: string) => {
    if (!isoString) return { date: "", time: "" };

    try {
      const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      // Convert UTC to user's timezone
      const localDate = new Date(
        new Date(isoString).toLocaleString("en-US", { timeZone: userTimeZone }),
      );

      if (isNaN(localDate.getTime())) return { date: "", time: "" };

      const year = localDate.getFullYear();
      const month = String(localDate.getMonth() + 1).padStart(2, "0");
      const day = String(localDate.getDate()).padStart(2, "0");

      let hours = localDate.getHours();
      const minutes = String(localDate.getMinutes()).padStart(2, "0");

      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12;

      const formattedHours = String(hours).padStart(2, "0");

      return {
        date: `${year}-${month}-${day}`,
        time: `${formattedHours}:${minutes} ${ampm}`,
      };
    } catch (error) {
      console.error("Date parse error:", error);
      return { date: "", time: "" };
    }
  };

  const { date, time } = getDateAndTime(eventData?.start_date);

  const initialValues: any = {
    child_id: eventData?.child_id ? eventData?.child_id : "",
    therapist_id: eventData?.therapist_id ? eventData?.therapist_id : "",
    start_date: date,
    start_time: time,
    duration: eventData?.duration ? String(eventData?.duration) : "",
    location: eventData?.location || "clinic-room-a",
    session_type: eventData?.session_type || "individual-therapy",
    session_notes: eventData?.session_notes || "",

    recurring_session: eventData?.sessionSettings?.recurring_session ?? false,
    notify_parent_via_email:
      eventData?.sessionSettings?.notify_parent_via_email ?? false,
    notify_therapist_via_email:
      eventData?.sessionSettings?.notify_therapist_via_email ?? false,
    send_sms_reminder_before:
      eventData?.sessionSettings?.send_sms_reminder_before ?? true,
    goals_data: eventData?.sessionData?.sessionTasks?.map((val: any) => {
      return {
        goal_id: val?.id,
        goal_name: val?.goal_name,
        goal_trials: val?.goal_trials,
        goal_description: val?.goal_description,
        goal_category: val?.goal_category,
      };
    }),
  };

  const hasConflict = false;

  const handleSubmit = async (values: any) => {
    try {
      const payload = {
        start_date: formatDate(values.start_date, "yyyy-mm-dd"),
        start_time: values.start_time,
        duration: Number(values?.duration),
        location: values?.location,
        session_type: values?.session_type,
        session_notes: values?.session_notes,
        session_settings: {
          recurring_session: values?.recurring_session || false,
          notify_parent_via_email: values?.notify_parent_via_email || false,
          notify_therapist_via_email:
            values?.notify_therapist_via_email || false,
          send_sms_reminder_before:
            Boolean(values?.send_sms_reminder_before) || false,
        },
        goals_data: values?.goals_data,
      };
      const resp = await updateSession({
        id: Number(eventData?.id),
        credentials: payload,
      }).unwrap();
      if (resp?.success === true) {
        toast?.success("Session updated successfully");
        refetchAllSessions();
        setOpen(false);
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const CategoryOptions = [
    {
      label: "Communication",
      value: "COMMUNICATION",
    },
    {
      label: "Self Care",
      value: "SELF_CARE",
    },
    {
      label: "Social Skills",
      value: "SOCIAL_SKILLS",
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-lg sm:p-6 overflow-y-scroll h-[80vh] scrollbar-hide ">
      <div className="flex items-center overflow-x-scroll px-1 whitespace-nowrap scrollbar-hide gap-2 mb-4 bg-gray-200 justify-between py-1 rounded-lg ">
        <button
          type="button"
          onClick={() => setActiveTab("session-details")}
          className={cn(
            "flex items-center gap-2 px-5 py-2 text-md font-medium rounded-lg  transition-colors",
            activeTab === "session-details"
              ? " text-gray-900 bg-white"
              : "border-transparent text-gray-500 hover:text-gray-700",
          )}
        >
          <Clock className="w-4 h-4" />
          Session details
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("goals")}
          className={cn(
            "flex items-center gap-2 px-8 py-2 text-md font-medium rounded-lg  transition-colors",
            activeTab === "goals"
              ? " text-gray-900 bg-white"
              : "border-transparent text-gray-500 hover:text-gray-700",
          )}
        >
          <Clock className="w-4 h-4" />
          Behavirol Targets And Goals
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("advance-option")}
          className={cn(
            "flex items-center gap-2 px-8 py-2 text-md font-medium rounded-lg transition-colors",
            activeTab === "advance-option"
              ? " text-gray-900 bg-white"
              : "border-transparent text-gray-500 hover:text-gray-700",
          )}
        >
          <Settings className="w-4 h-4" />
          Advance Option
        </button>
      </div>

      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={AddSessionSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
        }) => {
          const { data: clinicAvailability } = useGetClinicAvailabilityQuery(
            {
              date: values?.start_date,
              duration: values?.duration,
              clinic_id: user?.clinics[0]?.id,
              therapist_id: values?.therapist_id,
              child_id: values?.child_id,
            },
            {
              skip: !values?.start_date,
            },
          );

          const filterSlot = useMemo(
            () =>
              clinicAvailability?.payload
                ?.filter((val: any) => val?.available === true)
                ?.map((dat: any) => {
                  return {
                    label: `${dat?.start_time} - ${dat?.end_time}`,
                    value: `${dat?.start_time}`,
                  };
                }),
            [clinicAvailability],
          );
          return (
            <>
              <form onSubmit={handleSubmit} className="space-y-6">
                {activeTab === "session-details" ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      {/* Left Column */}
                      <div className="space-y-4 sm:space-y-6">
                        <FormSelect
                          label="Learner"
                          name="child_id"
                          value={values.child_id}
                          isDisabled={true}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.child_id && errors.child_id
                              ? errors.child_id
                              : ""
                          }
                          options={newLearnerData}
                          placeholder="Select learners"
                        />

                        <FormDatePicker
                          label="Start Date"
                          name="start_date"
                          value={values?.start_date}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.start_date && errors.start_date
                              ? errors.start_date
                              : ""
                          }
                          placeholder="mm/dd/yyyy"
                        />

                        <FormSelect
                          label="Select Time*"
                          name="start_time"
                          value={values.start_time}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.start_time && errors.start_time
                              ? errors.start_time
                              : undefined
                          }
                          options={filterSlot}
                          placeholder="Select time"
                        />

                        <FormSelect
                          label="Session Type"
                          name="session_type"
                          value={values.session_type}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.session_type && errors.session_type
                              ? errors.session_type
                              : ""
                          }
                          options={sessionTypeOptions}
                          placeholder="Select session type"
                        />
                      </div>

                      {/* Right Column */}
                      <div className="space-y-4 sm:space-y-6">
                        <FormSelect
                          label="Therapist"
                          name="therapist_id"
                          value={values.therapist_id}
                          isDisabled={true}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.therapist_id && errors.therapist_id
                              ? errors.therapist_id
                              : ""
                          }
                          options={newData}
                          placeholder="Select therapist"
                        />

                        <FormSelect
                          label="Duration*"
                          name="duration"
                          value={values.duration}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.duration && errors.duration
                              ? errors.duration
                              : ""
                          }
                          options={durationOptions}
                          placeholder="Select duration"
                        />
                        <FormSelect
                          label="Location*"
                          name="location"
                          value={values.location}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched.location && errors.location
                              ? errors.location
                              : ""
                          }
                          options={locationOptions}
                          placeholder="Select location"
                        />
                      </div>
                    </div>

                    {/* Session Notes - Full Width */}
                    <div className="mt-4 sm:mt-6">
                      <FormTextarea
                        label="Session Notes"
                        name="session_notes"
                        value={values.session_notes}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.session_notes && errors.session_notes
                            ? errors.session_notes
                            : ""
                        }
                        placeholder="Add any special institute or notes...."
                        rows={4}
                      />
                    </div>
                  </>
                ) : activeTab === "goals" ? (
                  <div>
                    <FieldArray name="goals_data">
                      {({ push, remove }) => (
                        <div className="space-y-6">
                          {values?.goals_data?.map(
                            (goal: any, index: number) => (
                              <div
                                key={index}
                                className="border border-gray-200 rounded-lg p-4 space-y-4 bg-gray-50"
                              >
                                <div className="flex justify-between items-center">
                                  <h4 className="font-semibold text-gray-800">
                                    Goal {index + 1}
                                  </h4>

                                  {values?.goals_data?.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() => remove(index)}
                                      className="text-red-600 text-sm font-medium"
                                    >
                                      Remove
                                    </button>
                                  )}
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                  <FormInput
                                    name={`goals_data.${index}.goal_name`}
                                    label="Goal Name"
                                    value={goal.goal_name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                  />

                                  <FormSelect
                                    name={`goals_data.${index}.goal_category`}
                                    label="Goal Category"
                                    options={CategoryOptions}
                                    value={goal.goal_category}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                  />

                                  <FormInput
                                    name={`goals_data.${index}.goal_trials`}
                                    label="Total Goal Trials"
                                    type="number"
                                    value={goal.goal_trials}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                  />
                                </div>

                                <FormTextarea
                                  name={`goals_data.${index}.goal_description`}
                                  rows={3}
                                  label="Goal Description"
                                  value={goal.goal_description}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                              </div>
                            ),
                          )}

                          <Button
                            type="button"
                            variant="outline"
                            className="flex items-center gap-2 rounded-lg font-medium font-dm px-3 py-2"
                            onClick={() =>
                              push({
                                goal_name: "",
                                goal_trials: 0,
                                goal_description: "",
                                goal_category: "",
                                target_behaviour: "",
                              })
                            }
                          >
                            <Plus className="w-4 h-4" />
                            Add Another Goal
                          </Button>
                        </div>
                      )}
                    </FieldArray>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Recurring Session Checkbox */}
                    <FormCheckbox
                      name="recurring_session"
                      label="Make this a recurring session"
                      checked={values.recurring_session}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />

                    {/* Send Notifications Section */}
                    <div className="space-y-4">
                      <h3 className="text-base font-semibold text-gray-900">
                        Send Notifications
                      </h3>
                      <div className="space-y-3">
                        {notificationOptions.map((option) => (
                          <FormCheckbox
                            key={option.name}
                            name={option.name}
                            label={option.label}
                            checked={values[option.name] as boolean}
                            onChange={handleChange}
                            onBlur={handleBlur}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Conflict Detection Section */}
                    <div className="space-y-3">
                      <h3 className="text-base font-semibold text-gray-900">
                        Conflict Detection
                      </h3>
                      <div
                        className={cn(
                          "rounded-lg p-4 flex items-center gap-3",
                          hasConflict
                            ? "bg-red-50 border border-red-200"
                            : "bg-green-50 border border-green-200",
                        )}
                      >
                        <Clock
                          className={cn(
                            "w-5 h-5 flex-shrink-0",
                            hasConflict ? "text-red-600" : "text-green-600",
                          )}
                        />
                        <p
                          className={cn(
                            "text-md font-medium",
                            hasConflict ? "text-red-800" : "text-green-800",
                          )}
                        >
                          {hasConflict
                            ? "Scheduling conflicts detected"
                            : "No scheduling conflicts detected"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <div className="flex justify-end items-center gap-4 border-gray-200 pt-4 border-t">
                  <p className="text-red-600 font-medium cursor-pointer">
                    Cancel
                  </p>
                  <Button
                    type="submit"
                    variant="primary"
                    className="!bg-[#00A4FF] rounded-lg font-medium font-md"
                    loading={isLoading}
                    leftIcon={Plus}
                  >
                    Create Session
                  </Button>
                </div>
              </form>
            </>
          );
        }}
      </Formik>
    </div>
  );
};

export default EditSession;
