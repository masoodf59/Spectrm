import React, { useState } from "react";
import {
  Mail,
  Phone,
  Calendar,
  MoreVertical,
  User,
  Users,
  UserRoundPlus,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button, Modal, ToastProvider } from "@/components";
import ViewLearners from "./ViewLearners";
import AssignLearners from "./AssignLearner";
import {
  SaveIcon,
  UpdateIcon,
  UserAssignIcon,
  UserCircleAddIcon,
  UserIcon,
  UserTagIcon,
} from "@/assets/svgIcons";
import {
  useAssignLearnersToTherapistMutation,
  useGetSingleUserDetailQuery,
  useGetTherapistLearnersQuery,
  useUpdateTherapistDataMutation,
  useUpdateUserDataMutation,
} from "@/services";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import EditTherapist, {
  updateTherapistInitialValues,
} from "../forms/EditTherapist";
import { Formik } from "formik";
import { InviteTherapistSchema } from "../forms-schema/AddTherapistSchema";
import {
  ToastContext,
  useToastContext,
} from "@/components/toast/ToastProvider";
import Pagination from "@/components/ui/Pagination";
import { formatDate } from "@/utils/dateUtils";

const ProfileCardSkeleton = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-6">
      <div className="animate-pulse">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="h-14 w-14 rounded-full bg-gray-300" />

            {/* Name */}
            <div className="h-5 w-32 rounded bg-gray-300" />
          </div>

          {/* Menu icon */}
          <div className="h-5 w-5 rounded bg-gray-300" />
        </div>

        {/* Contact Info */}
        <div className="mt-6 space-y-3">
          <div className="h-4 w-56 rounded bg-gray-200" />
          <div className="h-4 w-40 rounded bg-gray-200" />
          <div className="h-4 w-44 rounded bg-gray-200" />
        </div>

        {/* Specializations */}
        <div className="mt-6">
          <div className="h-4 w-28 rounded bg-gray-300 mb-3" />
          <div className="h-px w-full bg-gray-200" />
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-6">
          <div>
            <div className="h-3 w-28 rounded bg-gray-200 mb-2" />
            <div className="h-6 w-6 rounded bg-gray-300" />
          </div>

          <div>
            <div className="h-3 w-28 rounded bg-gray-200 mb-2" />
            <div className="h-6 w-6 rounded bg-gray-300" />
          </div>
        </div>

        {/* Utilization */}
        <div className="mt-6">
          <div className="flex justify-between mb-2">
            <div className="h-3 w-20 rounded bg-gray-200" />
            <div className="h-3 w-10 rounded bg-gray-200" />
          </div>

          <div className="h-2 w-full rounded bg-gray-200 overflow-hidden">
            <div className="h-full w-1/3 bg-gray-300" />
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <div className="h-10 w-32 rounded-lg bg-gray-200" />
          <div className="h-10 w-36 rounded-lg bg-gray-200" />
          <div className="h-10 w-40 rounded-lg bg-gray-300" />
        </div>
      </div>
    </div>
  );
};

export default function TherapistsList({
  AllData,
  page,
  setPage,
  totalPages,
  getAllTherapists,
  therapistLoading,
}: any) {
  const [therapistId, setTherapistId] = useState<any>();
  const [openEditTherapist, setOpenEditTherapist] = useState(false);
  const [openViewLearner, setOpenViewLearner] = useState(false);
  const [openAssignLearner, setOpenAssignLearner] = useState(false);
  const [selectedLearner, setSelectedLearner] = useState([]);
  const [therapistData, setTherapistData] = useState<any>(null);
  const toast = useToastContext();
  const [updateTherapistData, { isLoading }] = useUpdateTherapistDataMutation();
  const [assignLearnersToTherapist] = useAssignLearnersToTherapistMutation();

  const { data: therapistLearnerData, isLoading: therapistLearnerLoading } =
    useGetTherapistLearnersQuery(
      {
        id: therapistId,
      },
      {
        skip: !therapistId,
        refetchOnMountOrArgChange: true,
      },
    );
  const { data: therapistDetailData, refetch } = useGetSingleUserDetailQuery(
    {
      id: therapistId,
    },
    {
      skip: !therapistId,
      refetchOnMountOrArgChange: true,
    },
  );

  const handleViewDetail = (tid: any) => {
    setTherapistId(tid);
    setOpenViewLearner(true);
  };
  const handleOpenAssignLearnerModal = (val: any) => {
    setTherapistId(val?.id);
    setTherapistData(val);
    setOpenAssignLearner(true);
  };
  const handleEditTherapist = (tid: any) => {
    setTherapistId(tid);
    setOpenEditTherapist(true);
  };

  const handleSubmit = async (val: any) => {
    try {
      const formData = new FormData();
      formData.append("email", val?.email);
      formData.append("name", val?.name);
      formData.append("number", val?.number);
      formData.append("status", val?.status);
      if (typeof val?.file !== "string") {
        formData.append("file", val?.file);
      }
      formData.append("therapiest_role", val?.therapiest_role);
      formData.append(
        "therapiest_certification",
        val?.therapiest_certification,
      );
      formData.append(
        "therapiest_specialization",
        JSON.stringify(val?.therapiest_specialization),
      );
      const resp = await updateTherapistData({
        id: therapistId,
        formData,
      }).unwrap();
      if (resp?.success === true) {
        getAllTherapists();
        setOpenEditTherapist(false);
        setTherapistId(null);
        toast.success("Therapist update successfully");
      }
    } catch (error) {
      throw error;
    }
  };

  const getEditInitialValues = (data: any) => {
    let specialization = [];

    try {
      specialization = data?.therapiest_specialization
        ? JSON.parse(data?.therapiest_specialization)
        : [];
    } catch (error) {
      specialization = [];
    }
    return {
      name: data?.name || "",
      email: data?.email || "",
      number: data?.number || "",
      therapiest_role: data?.therapiest_role,
      file: data?.image,
      therapiest_specialization: specialization,
      status: data?.status ? data?.status : "",
      therapiest_certification: data?.therapiest_certification || "",
    };
  };

  const handleAssignLearner = async () => {
    try {
      const payload = {
        child_ids: selectedLearner,
        therapist_id: therapistId,
      };
      const resp = await assignLearnersToTherapist(payload).unwrap();
      if (resp?.success == true) {
        toast.success("Learner assign to therapist successfully");
        setOpenAssignLearner(false);
        getAllTherapists();
        setSelectedLearner([]);
      }
    } catch (error) {
      throw error;
    }
  };
  return (
    <div>
      {AllData?.length > 0 || therapistLoading === false ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[14px]">
            {AllData?.map((t: any, i: number) => {
              let specialization = [];

              try {
                specialization = t?.therapiest_specialization
                  ? JSON.parse(t.therapiest_specialization)
                  : [];
              } catch (error) {
                specialization = [];
              }

              return (
                <>
                  <div
                    key={t.id}
                    className="bg-white rounded-[16px] border border-[#E9E9E9] p-[24px] relative"
                  >
                    <button className="absolute right-9 top-9 text-gray-500 hover:text-gray-700">
                      <MoreVertical size={16} className="text-black" />
                    </button>

                    <div className="flex items-center gap-4">
                      <img
                        src={GetFullImageUrl(t?.image, dummyUser)}
                        alt={t.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />

                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-md font-medium">{t.name}</h2>

                          {t?.therapiest_certification && (
                            <span className="text-xs bg-[#E6F0F8] text-[#00A4FF] px-2 py-[2px] rounded-xl font-medium">
                              {t?.therapiest_certification}
                            </span>
                          )}
                        </div>

                        <p className="text-gray-600 text-sm ">
                          {t?.therapiest_role}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 text-gray-700">
                      <p className="flex items-center gap-2 text-sm text-gray-500">
                        <Mail size={16} className="text-blue-500" />
                        {t.email}
                      </p>
                      <p className="flex items-center gap-2 text-sm text-gray-500">
                        <Phone size={16} className="text-blue-500" />
                        <span className="mt-1">{t?.number}</span>
                      </p>
                      <p className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar size={16} className="text-blue-500" />
                        <span className="mt-[2px]">
                          Joined {formatDate(t?.created_at, "dd/mm/yyyy")}
                        </span>
                      </p>
                    </div>
                    <div className="mt-4">
                      <p className="font-medium text-gray-500 mb-1">
                        Specializations:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {specialization?.map((s: any, i: number) => {
                          const specializationColors = [
                            "border-teal-400 text-teal-500 bg-teal-50",
                            "border-orange-400 text-orange-500 bg-orange-50",
                            "border-purple-400 text-purple-500 bg-purple-50",
                          ];
                          const colorClass =
                            specializationColors[
                              i % specializationColors.length
                            ];

                          return (
                            <span
                              key={i}
                              className={`px-3 py-1 rounded-md text-xs font-semibold inline-block border ${colorClass}`}
                            >
                              {s}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    <hr className="mt-4 text-gray-200" />

                    <div className="grid grid-cols-2 mt-4 text-start">
                      <div>
                        <p className="text-md text-gray-500">
                          Assigned Learners
                        </p>
                        <p className="font-semibold text-xl text-gray-800">
                          {t?.child?.length}
                        </p>
                      </div>
                      <div>
                        <p className="text-md text-gray-500">Weekly Hours</p>
                        <p className="font-semibold text-xl text-gray-800">
                          {t?.weekly_hours || 0}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-700">
                          Utilization
                        </span>
                        <span className="text-sm font-medium">
                          {t.progress}%
                        </span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 rounded-full mt-1 overflow-hidden">
                        <div
                          className="h-full bg-[#00A687]"
                          style={{ width: `${t.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col md:flex-row lg:flex-col xl:flex-row gap-3 mt-6">
                      <button
                        className="border px-4 py-2 rounded-lg flex font-semibold items-center font-dm justify-center gap-2 w-full hover:bg-gray-100"
                        onClick={() => handleEditTherapist(t?.id)}
                      >
                        <UpdateIcon className="w-4 h-4" fill="black" />
                        Edit Profile
                      </button>

                      <button
                        className="border px-4 py-2 rounded-lg flex font-semibold items-center font-dm justify-center gap-2 w-full hover:bg-gray-100"
                        onClick={() => handleViewDetail(t?.id)}
                      >
                        <Eye size={16} />
                        View Learners
                      </button>

                      <button
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg flex justify-center items-center font-dm gap-1 w-full"
                        onClick={() => handleOpenAssignLearnerModal(t)}
                      >
                        <UserAssignIcon className="w-4 h-4" fill="white" />{" "}
                        Assign Learner
                      </button>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
          {totalPages > 1 && (
            <Pagination page={page} totalPages={totalPages} setPage={setPage} />
          )}
        </>
      ) : therapistLoading === true ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-3 lg:grid-cols-2">
          <ProfileCardSkeleton />
          <ProfileCardSkeleton />
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[40vh]">
          <Users size={45} className="text-gray-400" />
          <p className="text-md text-gray-500">No Therapist Found</p>
        </div>
      )}

      <Modal
        isOpen={openAssignLearner}
        onClose={() => setOpenAssignLearner(false)}
        title={`Assign Learners to ${therapistData?.name}`}
        description="Select learners to assigned to this therapist"
        children={
          <AssignLearners
            setSelectLearner={setSelectedLearner}
            selectedLearner={selectedLearner}
            therapistId={therapistData?.id}
          />
        }
        footer={
          <>
            <div className="flex items-center justify-end gap-3">
              <p
                className="text-[#FF4D4F] text-sm font-semibold cursor-pointer"
                onClick={() => setOpenAssignLearner(false)}
              >
                Cancel
              </p>
              <Button
                className="!bg-[#00A4FF] rounded-lg font-medium text-sm font-dm"
                leftIcon={UserRoundPlus}
                onClick={handleAssignLearner}
              >
                Assign Learners
              </Button>
            </div>
          </>
        }
      />
      <Modal
        isOpen={openViewLearner}
        onClose={() => {
          setOpenViewLearner(false);
          setTherapistId("");
        }}
        title="Assigned Learners"
        description="View and manage learners assigned to this therapist"
        children={
          <ViewLearners
            AllData={therapistLearnerData?.payload}
            AllSessions={therapistDetailData?.payload?.therapistSessions}
            setOpenViewLearner={setOpenViewLearner}
            refetch={refetch}
            setTherapistId={setTherapistId}
            isLoading={therapistLearnerLoading}
          />
        }
        footer={
          <>
            <div className="flex items-center justify-end gap-3">
              <p
                className="text-[#FF4D4F] text-sm font-semibold cursor-pointer"
                onClick={() => setOpenViewLearner(false)}
              >
                Cancel
              </p>
              <Button
                className="!bg-[#00A4FF] rounded-lg font-medium font-dm text-sm"
                leftIcon={UserRoundPlus}
                onClick={() => {
                  setOpenViewLearner(false);
                  handleOpenAssignLearnerModal(therapistLearnerData?.payload);
                }}
              >
                Assign Learner
              </Button>
            </div>
          </>
        }
      />

      <Modal
        isOpen={openEditTherapist}
        onClose={() => setOpenEditTherapist(false)}
        title="Edit Therapist"
        description="Update therapist information"
        children={
          <Formik
            enableReinitialize
            initialValues={
              therapistDetailData
                ? getEditInitialValues(therapistDetailData?.payload)
                : updateTherapistInitialValues
            }
            validationSchema={InviteTherapistSchema}
            onSubmit={(values) => handleSubmit(values)}
          >
            {(formik) => <EditTherapist formik={formik} />}
          </Formik>
        }
        footer={
          <>
            <div className="flex items-center justify-end gap-3">
              <p
                className="text-[#FF4D4F] font-semibold cursor-pointer"
                onClick={() => setOpenEditTherapist(false)}
              >
                Cancel
              </p>
              <Button
                disabled={isLoading}
                form="editTherapistForm"
                type="submit"
                leftIcon={<SaveIcon className="w-5 h-5" />}
                className="font-semibold text-sm rounded-lg font-dm"
              >
                Save Changes
              </Button>
            </div>
          </>
        }
      />
    </div>
  );
}
