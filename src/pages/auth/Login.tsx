import React, { useState } from "react";
import { Formik, Form } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { useLoginMutation } from "@/services/authService";
import { useDispatch } from "react-redux";
import { loggedIn } from "@/redux/slices/authSlice";
import { setAccessToken } from "@/utils/tokenMemory";
import { validateLoginForm } from "@/utils/validationSchemas";
import { Button, FormInput } from "@/components";
import { useToastContext } from "@/components/toast/ToastProvider";
import { MainLogo } from "@/assets/images";
import { Check } from "lucide-react";

const Login: React.FC = () => {
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToastContext();
  const [checked, setChecked] = useState(false);

  const handleSubmit = async (values: { email: string; password: string }) => {
    try {
      const res: any = await login(values).unwrap();
      const accessToken =
        res?.payload?.accessToken || res?.accessToken || res?.token;

      const rawUser = res?.payload?.user || res?.user;

      const user = rawUser;

      if (accessToken) {
        setAccessToken(accessToken);
      }
      dispatch(
        loggedIn({
          user: user,
          token: accessToken,
        }),
      );
      toast.success("Login successful!");
      if (user?.role_id === 1) {
        navigate("/admin");
      } else if (user?.role_id === 2) {
        navigate("/therapist");
      } else {
        navigate("/parent");
      }
    } catch (error: any) {
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        "Login failed. Please check your credentials and try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <>
      {/* FULL SCREEN CENTER */}
      <div className=" flex flex-col h-[100vh] items-center justify-center bg-gray-100 ">
        <div className="max-w-2xl w-full bg-white shadow-xl border border-gray-200 rounded-[20px]  py-10 lg:h-[720px] lg:w-[624px]  lg:py-25 md:py-23 pb-10 px-8">
          <div className="flex flex-col justify-center items-center mb-6 ">
            <img
              src={MainLogo}
              alt="Logo"
              className={"lg:h-[140px] lg:w-[160px] h-30"}
            />
          </div>
          <div className="lg:w-[496px] lg:mx-auto">
            <p className="lg:text-[32px] text-[27px] font-semibold my-3">
              Sign In
            </p>
            <Formik
              initialValues={{ email: "", password: "" }}
              validate={validateLoginForm}
              onSubmit={handleSubmit}
            >
              {({ values, handleChange, handleBlur, errors, touched }) => (
                <Form className="space-y-4 ">
                  <FormInput
                    label="Email"
                    name="email"
                    type="email"
                    className="text-[#626262] placeholder:text-[#626262] "
                    showFieldBgColor={false}
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.email && errors.email ? errors.email : undefined
                    }
                  />

                  <FormInput
                    label="Password"
                    name="password"
                    type="password"
                    className="text-[#626262] placeholder:text-[#626262] "
                    showFieldBgColor={false}
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.password && errors.password
                        ? errors.password
                        : undefined
                    }
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-[8px]">
                      {!checked ? (
                        <FormInput
                          name="checkbox"
                          type="checkbox"
                          className="w-[20px] h-[20px] scale-130 lg:scale-140 cursor-pointer"
                          onChange={() => setChecked(true)}
                        />
                      ) : (
                        <p
                          className="w-[20px] h-[20px] bg-blue-500 rounded-sm cursor-pointer text-white flex flex-col items-center justify-center"
                          onClick={() => setChecked(false)}
                        >
                          <Check size={15} />
                        </p>
                      )}

                      <p className="text-[16px] text-[#696969] font-medium">
                        Remember me
                      </p>
                    </div>
                    <Link
                      to="/forget-password"
                      className="text-md font-medium text-[#00A4FF] hover:text-blue-600"
                    >
                      Forget password?
                    </Link>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    fullWidth
                    className="rounded-[12px] text-md font-medium !bg-[#00A4FF] font-dm"
                  >
                    {isLoading ? "Logging in..." : "Log in"}
                  </Button>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
