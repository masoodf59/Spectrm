import * as Yup from "yup";

export const AddLearnerSchema = Yup.object().shape({
  guardian_name: Yup.string().required("Guardian name is required"),

  guardian_relation: Yup.string().required("Guardian relationship is required"),

  guardian_email: Yup.string()
    .email("Invalid email format")
    .required("Guardian email is required"),

  guardian_number: Yup.string()
    .matches(/^[0-9+\-() ]+$/, "Invalid phone number")
    .required("Guardian phone number is required"),

  home_address: Yup.string().nullable().notRequired(),

  emergency_contact_name: Yup.string().required(
    "Emergency contact name is required"
  ),

  emergency_contact_relation: Yup.string().required(
    "Emergency contact relationship is required"
  ),

  emergency_contact_email: Yup.string()
    .email("Invalid email format")
    .required("Emergency contact email is required"),

  emergency_contact_number: Yup.string()
    .matches(/^[0-9+\-() ]+$/, "Invalid phone number")
    .required("Emergency contact phone number is required"),

  Children: Yup.array()
    .of(
      Yup.object().shape({
        kid_name: Yup.string().required("Child name is required"),

        birth_date: Yup.string().required("Date of birth is required"),

        daigonsis: Yup.string().required("Diagnosis is required"),

        gender: Yup.string().required("Gender is required"),

        assigned_therapist: Yup.array()
          .of(Yup.string())
          .min(1, "Select at least one therapist")
          .required("Therapist selection is required"),

        insurance_company: Yup.string().nullable().notRequired(),
        insurance_id: Yup.string().nullable().notRequired(),
        insurance_pmi: Yup.string().nullable().notRequired(),
      })
    )
    .min(1, "At least one child is required")
    .required("Children are required"),
});
