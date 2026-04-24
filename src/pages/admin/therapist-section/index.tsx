import { award, cap, coins, session, singleUser, users } from "@/assets/icons";
import {
  Button,
  FormInput,
  FormSelect,
  Modal,
  Toast,
  useToastContext,
} from "@/components";
import { LoaderCircle, Search, UserRound, UserRoundPlus } from "lucide-react";
import React, { useMemo, useState } from "react";
import PendingInvitations from "./PendingInvitations";
import TherapistsList from "./TherapistsList";
import AddTherapist, { therapistInitialValues } from "../forms/AddTherapist";
import { Formik } from "formik";
import { InviteTherapistSchema } from "../forms-schema/AddTherapistSchema";
import {
  useGetAllTherapistsQuery,
  useGetPendingInvitationsQuery,
  useGetTherapistStatsQuery,
  useInviteTherapistMutation,
} from "@/services";
import { SendIcon } from "@/assets/svgIcons";
import { useDebouncedCallback } from "use-debounce";

export default function TherapistSection() {
  const [inviteTherapist, { isLoading: addTherapistLoading }] =
    useInviteTherapistMutation();
  const [page, setPage] = useState(1);
  const [invitationPage, setInvitationPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [rolls, setRolls] = useState("");
  const [status, setStatus] = useState("");

  const limit = 2;
  const {
    data,
    refetch,
    isLoading: TherapistLoading,
  } = useGetAllTherapistsQuery({
    page,
    limit,
    status: status,
    name: searchValue,
    therapiest_role: rolls,
  });
  const { data: therapistStatsData, isLoading: statsLoading } =
    useGetTherapistStatsQuery();
  const {
    data: getPendingInvitations,
    refetch: refetchPendingInvitation,
    isLoading: pendingInvitationLoading,
  } = useGetPendingInvitationsQuery({
    limit: 2,
    page: invitationPage,
    status: "pending",
  });

  const invitationTotalPages = getPendingInvitations?.payload?.totalPages || 1;
  const totalPages = data?.payload?.totalPages || 1;

  const [open, setOpen] = useState(false);

  const toast = useToastContext();

  const statsData = [
    {
      title: "Total Therapists",
      value: therapistStatsData?.payload?.totalTherapists || 0,
      subtitle: `${therapistStatsData?.payload?.totalActiveTherapists || 0} active`,
      icon: singleUser,
      bgColor: "#E9F5FE66",
    },
    {
      title: "Today's Sessions",
      value: therapistStatsData?.payload?.todaySessions || 0,
      subtitle: "0 Session Done",
      icon: session,
      bgColor: "#FF611D0D",
    },
    {
      title: "Active Therapist",
      value: therapistStatsData?.payload?.totalActiveTherapists || 0,
      subtitle: "12 are offline",
      icon: users,
      bgColor: "#00A6870D",
    },
    {
      title: "Certifications",
      value: therapistStatsData?.payload?.certifications || 0,
      subtitle: "0 RBTs",
      icon: award,
      bgColor: "#DE15670D",
    },
  ];

  const StatusOptions = [
    { label: "All", value: "" },
    { label: "Active", value: "ACTIVE" },
    { label: "In Active", value: "INACTIVE" },
    { label: "Pending", value: "PENDING" },
  ];
  const therapistRoleOptions = [
    { label: "All", value: "" },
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

  const debouncedOnChange = useDebouncedCallback((value) => {
    setSearchValue(value);
  }, 500);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedOnChange(e.target.value);
  };

  const handleSubmit = async (val: any) => {
    try {
      const payload = {
        name: val?.name,
        email: val?.email,
        phone_number: val?.phone_number,
        message: val?.message,
        role_id: 2,
      };
      const resp = await inviteTherapist(payload).unwrap();
      if (resp?.success === true) {
        setOpen(false);
        toast.success("Therapist added successfully");
        refetch();
        refetchPendingInvitation();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  return (
    <>
      <div className="flex items-center flex-wrap gap-2  justify-between mb-5">
        <div>
          <p className="text-xl font-semibold">Therapist Management</p>
          <p className="text-gray-500 text-sm">
            Manage your therapy team, assignments, and schedules
          </p>
        </div>
        <Button
          className=" rounded-lg font-medium text-md font-dm"
          leftIcon={UserRoundPlus}
          onClick={() => setOpen(true)}
        >
          Add Therapist
        </Button>
      </div>
      <div className="grid grid-cols-1  lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4">
        {statsData.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between bg-white shadow rounded-xl p-5 min-h-[150px]"
          >
            <div
              style={{ backgroundColor: item.bgColor }}
              className={`w-12 h-12 flex items-center justify-center rounded-full `}
            >
              <img src={item?.icon} alt="" />
            </div>

            <h3 className="text-[#1F1F1F] text-md font-medium mt-3">
              {item.title}
            </h3>

            <p className="text-2xl font-semibold mt-1">
              {statsLoading ? (
                <LoaderCircle
                  color="#00a4ff"
                  size={20}
                  className="loader-spin-180"
                />
              ) : (
                item?.value
              )}
            </p>

            {item.subtitle && (
              <p className="text-sm text-gray-500 mt-1">{item.subtitle}</p>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 bg-white border border-gray-300 rounded-xl p-6 flex items-center flex-wrap gap-4">
        <div className="lg:w-[55%] w-full">
          <FormInput
            name=""
            leftIcon={<Search size={20} className="text-gray-400" />}
            onChange={handleChange}
            placeholder="Search therapist by name, email and role..."
            showFieldBgColor={true}
            className="rounded-[8px]"
          />
        </div>
        <div className="lg:w-[19%]  w-full">
          <FormSelect
            name=""
            options={therapistRoleOptions}
            placeholder="All Roles"
            value={rolls}
            onChange={(e: any) => setRolls(e.target.value)}
          />
        </div>
        <div className="lg:w-[19%]  w-full">
          <FormSelect
            name=""
            options={StatusOptions}
            placeholder="All Status"
            value={status}
            onChange={(e: any) => setStatus(e.target.value)}
          />
        </div>
      </div>
      <div className="mt-4">
        <PendingInvitations
          invitations={getPendingInvitations?.payload?.records}
          refetch={refetchPendingInvitation}
          page={invitationPage}
          setPage={setInvitationPage}
          totalPages={invitationTotalPages || 1}
          isLoading={pendingInvitationLoading}
        />
      </div>
      <div className="mt-5">
        <TherapistsList
          AllData={data?.payload?.records}
          page={page}
          setPage={setPage}
          totalPages={totalPages}
          getAllTherapists={refetch}
          therapistLoading={TherapistLoading}
        />
      </div>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Invite New Therapist"
        description="Send email invitation to new therapist to join new clinic."
        children={
          <Formik
            initialValues={therapistInitialValues}
            validationSchema={InviteTherapistSchema}
            onSubmit={(values) => handleSubmit(values)}
          >
            {(formik) => <AddTherapist formik={formik} />}
          </Formik>
        }
        footer={
          <>
            <div className="flex items-center justify-end gap-3">
              <p
                className="text-[#FF4D4F] font-semibold cursor-pointer"
                onClick={() => setOpen(false)}
              >
                Cancel
              </p>
              <Button
                form="addTherapistForm"
                type="submit"
                className="font-medium rounded-lg font-dm"
                leftIcon={<SendIcon className="w-5 h-5" />}
                loading={addTherapistLoading}
                disabled={addTherapistLoading}
              >
                Send Email
              </Button>
            </div>
          </>
        }
      />
    </>
  );
}
