import { FormInput, FormSelect, FormTextarea } from "@/components";
import { Mail } from "lucide-react";

export const therapistInitialValues = {
  name: "",
  phone_number: "",
  email: "",
  therapiest_role: "",
  message: "",
};
export default function AddTherapist({ formik }: any) {
  return (
    <>
      <div className="rounded-lg mb-5 flex gap-3 p-3 border-l-4 border-orange-500 bg-[#FF611D0D]">
        <Mail className="text-[#FF611D]" />
        <div>
          <p className="text-md font-semibold text-[#FF611D]">
            Email Invitation
          </p>
          <p className="text-[#FF611D]">
            The therapist will receive an email with a secure link to complete
            their profile and join your clinic.
          </p>
        </div>
      </div>
      <form id="addTherapistForm" onSubmit={formik.handleSubmit}>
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
            name="phone_number"
            type="number"
            value={formik?.values?.phone_number}
            onChange={formik.handleChange}
            onBlur={formik?.handleBlur}
          />
          <FormInput
            name="therapiest_role"
            value={"therapist"}
            onChange={formik.handleChange}
            label="Expected role"
            disabled={true}
          />
        </div>

        <div className="mt-2">
          <FormTextarea
            name="message"
            value={formik?.values?.message}
            onChange={formik.handleChange}
            label="Personal Message (Optional)"
          />
        </div>
      </form>
    </>
  );
}
