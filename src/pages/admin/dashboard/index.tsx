import React, { useState } from "react";
import {
  useAddLearnerMutation,
  useGetDashboardStatsQuery,
  useInviteTherapistMutation,
} from "@/services/adminService";
import { FlashLogo } from "@/assets/images";
import { cap, clock, coins, receipt, session, users } from "@/assets/icons";
import ScheduleOverview from "./ScheduleOverview";
import RecentActivity from "./RecentActivity";
import StaffList from "./StaffList";
import BillingSummary from "./BillingSummary";
import { Button, Modal, useToastContext } from "@/components";
import AddLearnerForm, { initialValues } from "../forms/AddLearnerForm";
import { CircleUserRound, LoaderCircle } from "lucide-react";
import { Formik } from "formik";
import { AddLearnerSchema } from "../forms-schema/AddLearnerSchema";
import { SendIcon, UserCircleAddIcon } from "@/assets/svgIcons";
import { useNavigate } from "react-router-dom";
import AddTherapist, { therapistInitialValues } from "../forms/AddTherapist";
import { InviteTherapistSchema } from "../forms-schema/AddTherapistSchema";
import GenerateInvoiceForm from "../forms/GenerateInvoiceForm";

interface StatCard {
  id: number;
  title: string;
  value: string | number;
  subtitle?: string;
  icon: string;
  up?: string;
  bgColor: string;
}
const AdminDashboard: React.FC = () => {
  const toast = useToastContext();
  const navigate = useNavigate();
  const { data, isLoading } = useGetDashboardStatsQuery();

  const [addLearner, { isLoading: learnerLoading }] = useAddLearnerMutation();
  const [inviteTherapist, { isLoading: addTherapistLoading }] =
    useInviteTherapistMutation();

  const [open, setOpen] = useState(false);
  const [openAddTherapist, setOpenAddTherapist] = useState(false);
  const [openGenerateInvoice, setOpenGenerateInvoice] = useState(false);

  const DashboardStatsData = [
    {
      icon: cap,
      label: "Add Learner",
      color: "#00A4FF1A",
      onClick: () => setOpen(true),
    },
    {
      icon: users,
      label: "Add Therapist",
      color: "#00A6871A",
      onClick: () => setOpenAddTherapist(true),
    },
    {
      icon: clock,
      label: "View Session",
      color: "#FFB0201A",
      onClick: () => navigate("/admin/schedule"),
    },
    {
      icon: receipt,
      label: "Generate Invoice",
      color: "#625AE81A",
      onClick: () => setOpenGenerateInvoice(true),
    },
  ];

  const statsData: StatCard[] = [
    {
      id: 1,
      title: "Active Learner",
      value: data?.payload?.activeLearners || 0,
      subtitle: "from last month",
      up: "↑ 2",
      icon: cap,
      bgColor: "#E9F5FE66",
    },
    {
      id: 2,
      title: "Today's Sessions",
      value: data?.payload?.totalSessionsToday || 0,
      subtitle: `${data?.payload?.totalCompletedSessions} Session Done`,
      icon: session,
      bgColor: "#FF611D0D",
    },
    {
      id: 3,
      title: "Active Therapist",
      value: data?.payload?.activeTherapists || 0,
      subtitle: "12 are offline",
      icon: users,
      bgColor: "#00A6870D",
    },
    {
      id: 4,
      title: "Total Revenue",
      value: `$${data?.payload?.totalRevenue || 0}`,
      subtitle: "from last month",
      up: "↑ 12%",
      icon: coins,
      bgColor: "#DE15670D",
    },
  ];

  const handleAddLearner = async (val: any) => {
    try {
      const resp = await addLearner(val).unwrap();
      if (resp?.success === true) {
        setOpen(false);
        toast.success("Learner added successfully");
        navigate("/admin/learners");
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message || error?.message;
      toast.error(errorMessage || "Something went wrong");
    }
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
        setOpenAddTherapist(false);
        toast.success("Therapist added successfully");
        navigate("/admin/therapists");
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  return (
    <div className="space-y-4">
      <Modal
        title="Add Learner(s) to ABA Program"
        description="Add one or multiple learners (children) for the same parent/guardian. Perfect for families with multiple children enrolled in therapy."
        isOpen={open}
        onClose={() => setOpen(false)}
        footer={
          <div className="flex items-center justify-end gap-5">
            <p
              className="text-md font-medium text-red-600 py-3 cursor-pointer"
              onClick={() => setOpen(false)}
            >
              Cancel
            </p>

            <Button
              type="submit"
              form="addLearnerForm"
              disabled={learnerLoading}
              loading={learnerLoading}
              leftIcon={<UserCircleAddIcon className="w-5 h-5" />}
              className="text-white   rounded-lg font-medium font-dm"
            >
              Add Learner
            </Button>
          </div>
        }
      >
        <Formik
          initialValues={initialValues}
          validationSchema={AddLearnerSchema}
          onSubmit={(values) => handleAddLearner(values)}
        >
          {(formik) => <AddLearnerForm formik={formik} />}
        </Formik>
      </Modal>

      <div className="flex items-center gap-1">
        <img src={FlashLogo} alt="" />
        <h1 className="text-xl font-semibold text-[#1F1F1F]">Quick Actions</h1>
      </div>
      <div className="grid grid-cols-2  lg:grid-cols-4 md:grid-cols-4 gap-3 sm:grid-cols-2">
        {DashboardStatsData?.map((val: any, index: number) => {
          return (
            <>
              <div
                key={val?.label}
                onClick={val.onClick}
                className="bg-white rounded-lg py-3 px-5 shadow flex flex-col items-center gap-2 cursor-pointer"
              >
                <span
                  style={{ backgroundColor: val?.color }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center`}
                >
                  <img src={val?.icon} className="w-6 h-6" alt="" />
                </span>
                <p className="font-semibold text-sm">{val?.label} </p>
              </div>
            </>
          );
        })}
      </div>
      <div className="mt-6">
        <h1 className="text-xl font-semibold text-[#1F1F1F]">
          Dashboard Overview
        </h1>
        <p className="text-sm text-[#626262]">
          Monitor sessions, billing, and team progress
        </p>
      </div>
      <div className="mt-6">
        <div className="grid grid-cols-2  lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-2 gap-4">
          {statsData.map((item, idx) => (
            <div
              key={item?.id}
              className="flex flex-col justify-between bg-white shadow rounded-xl p-4 min-h-[150px]"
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

              <p className="text-2xl font-bold mt-1">
                {isLoading ? (
                  <LoaderCircle
                    color="#00a4ff"
                    size={20}
                    className="loader-spin-180"
                  />
                ) : (
                  item.value
                )}
              </p>

              {item.subtitle && (
                <p className="text-sm text-gray-500 mt-1">
                  <span className="text-[#00B689] text-sm">{item?.up}</span>{" "}
                  {item.subtitle}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[55%_44%] gap-3 auto-rows-fr">
        <div className="h-full">
          <ScheduleOverview />
        </div>
        <div className="h-full">
          <RecentActivity />
        </div>
        <div className="h-full">
          <StaffList />
        </div>
        <div className="h-full">
          <BillingSummary />
        </div>
      </div>
      {/* Add therapist modal */}
      <Modal
        isOpen={openAddTherapist}
        onClose={() => setOpenAddTherapist(false)}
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
              <p className="text-[#FF4D4F] font-semibold cursor-pointer">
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
      {/* Generate invoice */}
      <Modal
        isOpen={openGenerateInvoice}
        onClose={() => setOpenGenerateInvoice(false)}
        title="Generate New Invoice"
        description="Create an invoice for a learner"
        children={<GenerateInvoiceForm setOpen={setOpen} />}
      />
    </div>
  );
};

export default AdminDashboard;
