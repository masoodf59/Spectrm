import { FormInput, FormSelect } from "@/components";
import { useEffect, useRef, useState } from "react";

export const updateTherapistInitialValues = {
  name: "",
  number: "",
  email: "",
  therapiest_role: "",
  therapiest_specialization: [] as string[],
  status: "",
  therapiest_certification: "",
  file: null,
};
export default function EditTherapist({ formik }: any) {
  const [specializationText, setSpecializationText] = useState(
    formik.values.therapiest_specialization.join(", "),
  );
  const fileRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState<any>("");
  const therapistRoleOptions = [
    { label: "General Therapist", value: "general therapist" },
    { label: "Speech Therapist", value: "speech therapist" },
    { label: "Occupational Therapist", value: "occupational therapist" },
    { label: "Physical Therapist", value: "physical therapist" },
    { label: "Behavioral Therapist", value: "behavioral therapist" },
    { label: "Psychological Therapist", value: "psychological therapist" },
    { label: "Audiologist", value: "audiologist" },
    { label: "Vision Therapist", value: "vision therapist" },
    { label: "Cognitive Therapist", value: "cognitive therapist" },
    { label: "Rehabilitation Therapist", value: "rehablitation therapist" },
    { label: "Child Therapist", value: "child therapist" },
  ];

  const therapistStatusOptions = [
    {
      label: "Pending",
      value: "PENDING",
    },
    {
      label: "Active",
      value: "ACTIVE",
    },
    {
      label: "In Active",
      value: "INACTIVE",
    },
  ];

  const handleImageChange = (e: any) => {
    const value = e.target.files[0];
    setAvatar(value);
    formik.setFieldValue("file", value);
  };

  useEffect(() => {
    setAvatar(formik.values?.file);
  }, [formik]);

  return (
    <>
      <form id="editTherapistForm" onSubmit={formik.handleSubmit}>
        <div className="flex items-center mb-5 justify-center">
          <div
            className="relative group w-23 h-23 rounded-full bg-blue-400 
                       flex items-center justify-center cursor-pointer"
            onClick={() => fileRef.current?.click()}
          >
            {typeof avatar === "string" ? (
              <img
                src={avatar}
                alt=""
                className="w-full h-full object-cover rounded-full overflow-hidden"
              />
            ) : avatar ? (
              <img
                src={URL.createObjectURL(avatar)}
                alt=""
                className="w-full h-full object-cover rounded-full overflow-hidden"
              />
            ) : (
              ""
            )}
            <div
              className="absolute left-full top-1/2 -translate-y-1/2 ml-1
                      opacity-0 group-hover:opacity-100
                      transition-opacity duration-200
                      bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap"
            >
              Upload photo
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <FormInput
            label="Full Name"
            name="name"
            value={formik?.values?.name}
            onChange={formik.handleChange}
            onBlur={formik?.handleBlur}
          />

          <FormInput
            label="Email *"
            name="email"
            type="email"
            value={formik?.values?.email}
            onChange={formik.handleChange}
            onBlur={formik?.handleBlur}
            error={formik.errors.email}
          />
          <FormInput
            label="Phone Number"
            name="number"
            type="number"
            value={formik?.values?.number}
            onChange={formik.handleChange}
            onBlur={formik?.handleBlur}
          />
          <FormSelect
            name="therapiest_role"
            value={formik?.values?.therapiest_role}
            onChange={formik.handleChange}
            options={therapistRoleOptions}
            label="Role"
            placeholder="Select role"
          />
          <FormSelect
            name="status"
            value={formik?.values?.status}
            onChange={formik.handleChange}
            options={therapistStatusOptions}
            label="Status"
          />
          <FormInput
            label="Certification"
            name="therapiest_certification"
            type="text"
            value={formik?.values?.therapiest_certification}
            onChange={formik.handleChange}
            onBlur={formik?.handleBlur}
          />
        </div>

        <div className="mt-2">
          <FormInput
            label="Specializations"
            value={specializationText}
            name="specializationText"
            onChange={(e) => setSpecializationText(e.target.value)}
            onBlur={() => {
              const parsed = specializationText
                .split(",")
                .map((item: any) => item.trim())
                .filter(Boolean);

              formik.setFieldValue("therapiest_specialization", parsed);
            }}
          />
        </div>
      </form>
    </>
  );
}
