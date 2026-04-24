import React from "react";
import { Formik, Form } from "formik";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useResetPasswordMutation } from "@/services/authService";
import { validateResetPasswordForm } from "@/utils/validationSchemas";
import { Button, FormInput } from "@/components";
import { useToastContext } from "@/components/toast/ToastProvider";
import { MainLogo } from "@/assets/images";

const ResetPassword: React.FC = () => {
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const navigate = useNavigate();
  const { state } = useLocation();
  const toast = useToastContext();

  const handleSubmit = async (values: {
    password: string;
    confirmPassword: string;
  }) => {
    try {
      await resetPassword({
        id: state?.id,
        password: values.password,
        token: state?.token,
      }).unwrap();
      toast.success(
        "Password reset successfully! Please login with your new password.",
      );
      navigate("/login");
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        "Failed to reset password. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-2xl w-full bg-white shadow-xl border border-gray-200 rounded-2xl xl:py-18 lg:py-20 md:py-23 pb-10 px-10">
        <div className="flex flex-col justify-center items-center mb-6">
          <img
            src={MainLogo}
            alt="Logo"
            className={"lg:h-[140px] lg:w-[160px] h-30"}
          />
        </div>
        <h1 className="text-2xl font-semibold mb-2">Reset Password</h1>
        <p className="text-gray-600 mb-6">Enter your new password below.</p>

        <Formik
          initialValues={{ password: "", confirmPassword: "" }}
          validate={validateResetPasswordForm}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, handleBlur, errors, touched }) => (
            <Form className="space-y-4">
              <FormInput
                label="New Password"
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  touched.password && errors.password
                    ? errors.password
                    : undefined
                }
              />

              <FormInput
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={values.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  touched.confirmPassword && errors.confirmPassword
                    ? errors.confirmPassword
                    : undefined
                }
              />

              <Button
                type="submit"
                className="rounded-lg bg-primary font-medium font-dm"
                disabled={isLoading}
                fullWidth
              >
                {isLoading ? "Resetting password..." : "Reset Password"}
              </Button>

              <div className="text-center text-sm text-gray-600">
                <Link
                  to="/login"
                  className=" font-medium text-primary hover:text-blue-600"
                >
                  Back to Login
                </Link>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ResetPassword;
