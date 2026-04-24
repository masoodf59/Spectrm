import React, { useState } from "react";
import { Formik, Form } from "formik";
import { Link, useNavigate } from "react-router-dom";
import {
  useForgetPasswordMutation,
  useResendOTPMutation,
  useVerifyOTPMutation,
} from "@/services/authService";
import { validateForgetPasswordForm } from "@/utils/validationSchemas";
import { Button, FormInput } from "@/components";
import { useToastContext } from "@/components/toast/ToastProvider";
import { MainLogo } from "@/assets/images";
import OtpInput from "@/components/form/FormOtp";

const ForgetPasswordSection: React.FC = () => {
  const [forgetPassword, { isLoading }] = useForgetPasswordMutation();
  const [verifyOTP] = useVerifyOTPMutation();
  const [resendOTP] = useResendOTPMutation();
  const navigate = useNavigate();
  const [emailSent, setEmailSent] = useState(false);
  const [userEmailId, setUserEmailId] = useState("");
  const [otp, setOtp] = useState("");
  const toast = useToastContext();

  const handleSubmit = async (values: { email: string }) => {
    try {
      const resp = await forgetPassword({ email: values.email }).unwrap();
      setUserEmailId(resp?.payload?.id);
      setEmailSent(true);
      toast.success("OTP has been sent to your email address.");
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        "Failed to send OTP. Please try again.";
      toast.error(errorMessage);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const resp = await verifyOTP({ id: userEmailId, otp: otp });

      if (resp?.error?.data?.success === false) {
        toast.error(resp?.error?.data?.message);
      } else {
        navigate("/reset-password", {
          state: {
            id: userEmailId,
            token: resp?.data?.payload?.resetToken,
          },
        });
      }
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        "Failed to verify OTP. Please try again.";
      toast.error(errorMessage);
    }
  };
  const handleResendOtp = async () => {
    try {
      await resendOTP({ id: userEmailId, type: "reset" });
      toast.success("OTP resend to your email successfully!");
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        "Failed to resend OTP. Please try again.";
      toast.error(errorMessage);
    }
  };

  if (emailSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="max-w-xl w-full bg-white shadow-xl border border-gray-200 rounded-2xl xl:py-20 lg:py-20 md:py-22 pb-13 px-15">
          <div className="flex flex-col justify-center items-center mb-6">
            <img
              src={MainLogo}
              alt="Logo"
              className={"lg:h-[140px] lg:w-[160px] h-30"}
            />
          </div>
          <div className="text-start">
            <p className="text-2xl font-semibold text-[#1F1F1F] mb-2">
              Verify Your Account
            </p>
            <p className="text-gray-600 mb-6">
              We’ve sent a verification code to your email
            </p>
            <div className="mb-6">
              <OtpInput length={6} onChange={setOtp} />
            </div>
            <Button
              fullWidth
              className="rounded-xl font-medium font-dm"
              onClick={handleVerifyOtp}
            >
              {"Verify"}
            </Button>
            <div className="text-center text-md font-medium text-gray-600 mt-1">
              Didn't receive Code?{" "}
              <p
                className="text-[#00A4FF] hover:text-blue-700 font-medium"
                onClick={handleResendOtp}
              >
                Resend
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col h-[100vh]  items-center justify-center bg-gray-100 px-4">
      <div className="max-w-2xl w-full bg-white shadow-xl border border-gray-200 rounded-[20px] lg:h-[720px] lg:w-[624px] py-10  lg:py-25 md:py-23 pb-10 px-8">
        <div className="flex flex-col justify-center items-center mb-6">
          <img
            src={MainLogo}
            alt="Logo"
            className={"lg:h-[140px] lg:w-[160px] h-30"}
          />
        </div>
        <h1 className="text-2xl font-semibold mb-2">Forget Password</h1>
        <p className="text-gray-600 mb-6">
          Enter your email address and we'll send you an OTP to reset your
          password.
        </p>
        <Formik
          initialValues={{ email: "" }}
          validate={validateForgetPasswordForm}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, handleBlur, errors, touched }) => (
            <Form className="space-y-4">
              <FormInput
                label="Email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && errors.email ? errors.email : undefined}
              />

              <Button
                type="submit"
                disabled={isLoading}
                fullWidth
                className="rounded-xl text-md font-dm font-medium !bg-[#00A4FF]"
              >
                {isLoading ? "Sending OTP..." : "Send OTP"}
              </Button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ForgetPasswordSection;
