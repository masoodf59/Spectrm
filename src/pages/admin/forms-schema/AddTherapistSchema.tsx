import * as Yup from "yup";

export const InviteTherapistSchema = Yup.object({
  name: Yup.string(),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phone_number: Yup.string(),
  therapiest_role: Yup.string(),
  message: Yup.string(),
  specialization: Yup.string(),
  certification: Yup.string(),
  status: Yup.string(),
});
