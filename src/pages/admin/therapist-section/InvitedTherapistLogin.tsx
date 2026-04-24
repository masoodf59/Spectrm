import { MainLogo } from "@/assets/images";
import { Button, FormInput, FormTextarea, useToastContext } from "@/components";
import {
  useInviteNewTherapistDetailMutation,
  useRegisterInvitedTherapistMutation,
} from "@/services";
import { Formik } from "formik";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export const therapistInitialValues = {
  name: "",
  phone_number: "",
  email: "",
  password: "",
  message: "",
};
export default function InvitedTherapistLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [inviteNewTherapistDetail] = useInviteNewTherapistDetailMutation();
  const [registerInvitedTherapist, { isLoading }] =
    useRegisterInvitedTherapistMutation();
  const [formValues, setFormValues] = useState(therapistInitialValues);
  const toast = useToastContext();

  const fetchInvitedTherapistDetail = async () => {
    const resp = await inviteNewTherapistDetail(token).unwrap();

    if (resp?.success === true) {
      setFormValues({
        name: resp.payload?.name || "",
        email: resp.payload?.email || "",
        phone_number: resp.payload?.number || "",
        password: "",
        message: resp.payload?.message || "",
      });
    }
  };

  const handleSubmit = async (values: any) => {
    const payload = {
      name: values?.name,
      phone_number: values?.phone_number,
      email: values?.email,
      password: values?.password,
      role_id: 2,
      personal_message: values?.message,
    };
    const resp = await registerInvitedTherapist(payload).unwrap();
    if (resp?.success === true) {
      toast.success("Therapist login successfully");
      navigate("/login");
    }
  };

  useEffect(() => {
    fetchInvitedTherapistDetail();
  }, [searchParams]);
  return (
    <>
      <div className="flex flex-col justify-center items-center h-[95vh] ">
        <div className="lg:w-[50%] md:w-[60%] sm:w-[70%] w-[90%] mx-auto p-5 shadow-lg rounded-lg border border-gray-200 bg-white ">
          <div className="flex flex-col justify-center items-center mb-6">
            <img src={MainLogo} alt="Logo" className={"lg:h-30 h-26"} />
          </div>
          <p className="text-center text-2xl mb-5 font-semibold">
            Invited Therapist
          </p>
          <Formik
            initialValues={formValues}
            enableReinitialize
            onSubmit={handleSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
            }) => (
              <form id="inviteTherapistForm" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-2  gap-2">
                  <FormInput
                    label="Full Name"
                    name="name"
                    value={values?.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <FormInput
                    label="Email *"
                    name="email"
                    type="email"
                    disabled
                    value={values?.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.email}
                  />
                  <FormInput
                    label="Phone Number"
                    name="phone_number"
                    type="number"
                    value={values?.phone_number}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <FormInput
                    label="Password*"
                    name="password"
                    type="text"
                    value={values?.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>
                <div className="mt-3">
                  <FormTextarea
                    name="message"
                    value={values?.message}
                    onChange={handleChange}
                    label="Personal Message (Optional)"
                  />
                </div>
                <div className="text-end mt-5">
                  <Button
                    type="submit"
                    variant="primary"
                    className=" rounded-lg font-medium font-md"
                    loading={isLoading}
                    disabled={isLoading}
                  >
                    Submit
                  </Button>
                </div>
              </form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
}
