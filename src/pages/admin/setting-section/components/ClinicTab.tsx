import { useEffect, useState } from "react";
import ClinicGeneralTab from "./clinic-components/GeneralTab";
import WorkingHoursTab from "./clinic-components/WorkingHoursTab";
import PreferencesTab from "./clinic-components/PreferencesTab";
import {
  useGetClinicDataQuery,
  useGetProfileQuery,
  useUpdateClinicDataMutation,
} from "@/services";
import { Button, useToastContext } from "@/components";
import { loggedIn } from "@/redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";

export type ClinicTabKey = "general" | "hours" | "preferences";

interface Props {
  active: ClinicTabKey;
  onChange: (key: ClinicTabKey) => void;
}

const tabs = [
  { key: "general", label: "General Information" },
  { key: "hours", label: "Working Hours" },
  { key: "preferences", label: "Preferences" },
];

export default function ClinicTabs() {
  const [activeClinicTab, setActiveClinicTab] =
    useState<ClinicTabKey>("general");
  const toast = useToastContext();
  const { data, refetch } = useGetClinicDataQuery();
  const dispatch = useDispatch();
  const userToken = useSelector((state: any) => state?.auth?.token);

  const [updateClinicData] = useUpdateClinicDataMutation();
  const [initialValues, setInitialValues] = useState<any>({
    name: "",
    email: "",
    phone: "",
    website: "",
    address: "",
    city: "",
    state: "",
    zip_code: "",
    time_zone: "",
    currency: "",
  });
  const [clinicLogo, setClinicLogo] = useState(null);
  const { data: ProfileData, refetch: refetchProfile } = useGetProfileQuery();
  const handleUpdateData = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      e.preventDefault();
      const formData = new FormData();
      formData.append("name", initialValues?.name);
      formData.append("email", initialValues?.email);
      formData.append("phone", initialValues?.phone);
      formData.append("address", initialValues?.address);
      formData.append("state", initialValues?.state);
      formData.append("city", initialValues?.city);
      formData.append("zip_code", initialValues?.zip_code);
      formData.append("currency", initialValues?.currency);
      formData.append("website", initialValues?.website);
      formData.append("time_zone", initialValues?.time_zone);
      if (clinicLogo) {
        formData.append("logo", clinicLogo ? clinicLogo : "");
      }

      const resp = await updateClinicData({
        id: data?.payload?.id,
        formData,
      }).unwrap();
      if (resp?.success === true) {
        toast.success("Clinic data update successfully");
        refetchProfile();
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  useEffect(() => {
    setInitialValues({
      name: data?.payload?.name,
      email: data?.payload?.email,
      phone: data?.payload?.phone,
      website: data?.payload?.website,
      address: data?.payload?.address,
      city: data?.payload?.city,
      state: data?.payload?.state,
      zip_code: data?.payload?.zip_code,
      time_zone: data?.payload?.time_zone,
      currency: data?.payload?.currency,
    });
    dispatch(
      loggedIn({
        user: ProfileData?.payload,
        token: userToken,
      }),
    );
  }, [data, ProfileData]);

  return (
    <>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="inline-flex bg-[#ECECF0] rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveClinicTab(tab.key as ClinicTabKey)}
              className={`px-3 py-1 rounded-md text-md font-semibold transition
            ${
              activeClinicTab === tab.key
                ? "bg-white shadow text-gray-900"
                : "text-gray-400 "
            }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {activeClinicTab === "hours" ? (
          ""
        ) : (
          <Button
            className="rounded-lg py-2 font-medium text-md font-dm"
            onClick={(e: any) => handleUpdateData(e)}
          >
            Submit
          </Button>
        )}
      </div>
      <div>
        {activeClinicTab === "general" && (
          <ClinicGeneralTab
            data={data?.payload}
            initialValues={initialValues}
            setInitialValues={setInitialValues}
            setClinicLogo={setClinicLogo}
          />
        )}
        {activeClinicTab === "hours" && (
          <WorkingHoursTab data={data?.payload} refetch={refetch} />
        )}
        {activeClinicTab === "preferences" && (
          <PreferencesTab
            initialValues={initialValues}
            setInitialValues={setInitialValues}
          />
        )}
      </div>
    </>
  );
}
