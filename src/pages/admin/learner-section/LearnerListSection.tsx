import { Button, FormInput, Modal, useToastContext } from "@/components";
import { Search, UserPen, UserRoundPlus, Users } from "lucide-react";
import { useEffect, useState } from "react";
import Overview from "./tab-modules/Overview";
import Therapists from "./tab-modules/Therapists";
import Goals from "./tab-modules/Goals";
import Sessions from "./tab-modules/Sessions";
import Documents from "./tab-modules/Documents";
import Assessments from "./tab-modules/Assessments";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import {
  CalendarDotIcon,
  DocumentIcon,
  DocumentItemIcon,
  OverviewIcon,
  ProfileIcon,
  RecordCircleIcon,
  UserCircleAddIcon,
  UserIcon,
  UserTagIcon,
} from "@/assets/svgIcons";
import { Formik } from "formik";
import EditLearnerForm from "../forms/EditLearnerForm";
import {
  useAssignTherapistsToLearnerMutation,
  useGetAllTherapistsQuery,
  useGetLearnerDetailQuery,
  useUpdateLearnerDataMutation,
} from "@/services";
import { EditLearnerSchema } from "../forms-schema/EditLearnerSchema";
const Sections = [
  { label: "Overview", icon: <OverviewIcon className="w-4 h-4" /> },
  {
    label: "Therapists",
    icon: <UserIcon className="w-4 h-4" stroke="#1F1F1F" />,
  },
  {
    label: "Goals",
    icon: <RecordCircleIcon stroke="#1F1F1F" className="w-4 h-4" />,
  },
  {
    label: "Sessions",
    icon: <CalendarDotIcon className="w-4 h-4" stroke="#1F1F1F" />,
  },
  {
    label: "Documents",
    icon: <DocumentItemIcon className="w-4 h-4" stroke="#1F1F1F" />,
  },
];

const UserSkeletonCard = () => {
  return (
    <div className="w-full max-w-md rounded-xl border border-gray-200 p-4 my-5">
      <div className="flex items-center gap-3 animate-pulse">
        {/* Avatar */}
        <div className="h-10 w-10 rounded-full bg-gray-300" />

        {/* Text */}
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 rounded bg-gray-300" />
          <div className="h-3 w-20 rounded bg-gray-200" />
        </div>
      </div>

      {/* Progress label */}
      <div className="mt-4 h-3 w-16 rounded bg-gray-200 animate-pulse" />

      {/* Progress bar */}
      <div className="mt-2 h-2 w-full rounded bg-gray-200 overflow-hidden">
        <div className="h-full w-1/3 bg-gray-300 animate-pulse" />
      </div>
    </div>
  );
};

export default function LearnerListSection({
  AllLearnersList,
  isLoading,
  handleSearch,
  refetchAllLearners,
}: any) {
  const [showDetail, setShowDetail] = useState(undefined);
  const [sectionVal, setSectionVal] = useState("Overview");
  const [openAssignTherapist, setOpenAssignTherapist] = useState(false);
  const [open, setOpen] = useState(false);
  const [learnerEditData, setLearnerEditData] = useState<any>(null);
  const [selectedTherapists, setSelectedTherapists] = useState<number[]>([]);
  const toast = useToastContext();

  const [updateLearnerData, { isLoading: updateLearnerLoading }] =
    useUpdateLearnerDataMutation();

  const [assignTherapistsToLearner, { isLoading: assignTherapistLoading }] =
    useAssignTherapistsToLearnerMutation();

  const { data: learnerDetail, refetch } = useGetLearnerDetailQuery(
    learnerEditData?.id ? { id: learnerEditData.id } : undefined,
    {
      skip: !learnerEditData?.id,
    },
  );
  const limit = 100;
  const { data } = useGetAllTherapistsQuery({
    page: 1,
    limit,
    status: "",
    name: "",
  });

  const therapistList = data?.payload?.records;
  const learnerData = learnerDetail?.payload;

  const getEditLearnerInitialValues = (learner: any) => ({
    kid_name: learner?.learner?.kid_name,
    birth_date: learner?.learner?.birth_date,
    daigonsis: learner?.learner?.daigonsis,
    gender: learner?.learner?.gender
      ? learner?.learner?.gender?.toLowerCase()
      : "",
    guardian_name: learner?.learner?.users?.name,
    guardian_relation: learner?.learner?.users?.guardian_relation
      ? learner?.learner?.users?.guardian_relation?.toLowerCase()
      : "",
    guardian_email: learner?.learner?.users?.email,
    guardian_number: learner?.learner?.users?.number,
    address: learner?.learner?.users?.address,
    emergency_contact_name: learner?.learner?.users?.emergency_contact_name,
    emergency_contact_relation: learner?.learner?.users
      ?.emergency_contact_relation
      ? learner?.learner?.users?.emergency_contact_relation?.toLowerCase()
      : "",
    emergency_contact_email: learner?.learner?.users?.emergency_contact_email,
    emergency_contact_number: learner?.learner?.users?.emergency_contact_number,
    insurance_company: learner?.learner?.insurance_company,
    insurance_id: learner?.learner?.insurance_id,
    insurance_pmi: learner?.learner?.insurance_pmi,
  });
  const handleCheckboxChange = (therapistId: number) => {
    setSelectedTherapists(
      (prev) =>
        prev.includes(therapistId)
          ? prev.filter((id) => id !== therapistId) // uncheck
          : [...prev, therapistId], // check
    );
  };
  const handleEditLearner = async (values: any) => {
    try {
      const resp = await updateLearnerData({
        id: learnerData?.learner?.id,
        data: values,
      }).unwrap();
      if (resp?.success === true) {
        toast.success("Learner edit successfully");
        refetchAllLearners();
        refetch();
        setOpen(false);
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  const handleAssignTherapist = async () => {
    try {
      const payload = {
        therapist_ids: selectedTherapists,
        child_id: learnerData?.learner?.id,
      };

      const resp = await assignTherapistsToLearner(payload).unwrap();
      if (resp?.success === true) {
        toast.success("Therapists assign to learner successfully");
        refetch();
        setOpenAssignTherapist(false);
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (learnerData?.therapist?.length > 0) {
      const ids = learnerData?.therapist?.map((therapist: any) => therapist.id);
      setSelectedTherapists(ids);
    }
  }, [learnerData]);

  return (
    <>
      <Modal
        title="Edit Learner"
        description="Edit learner profile information"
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

            <button
              type="submit"
              form="editLearnerForm"
              disabled={isLoading}
              className="bg-[#00A4FF] text-white px-4 py-2 rounded-lg flex items-center gap-1"
            >
              <UserCircleAddIcon className="w-5 h-5" /> Edit Learner
            </button>
          </div>
        }
      >
        <Formik
          initialValues={getEditLearnerInitialValues(learnerData)}
          enableReinitialize
          validationSchema={EditLearnerSchema}
          onSubmit={(values: any) => handleEditLearner(values)}
        >
          {(formik) => <EditLearnerForm formik={formik} />}
        </Formik>
      </Modal>
      <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-4 ">
        <div className="bg-white p-5 rounded-[16px] border border-gray-100">
          <div>
            <FormInput
              name=""
              leftIcon={<Search size={20} className="text-gray-400" />}
              onChange={handleSearch}
              placeholder="Search learners..."
            />
          </div>
          {AllLearnersList?.length > 0 && isLoading === false ? (
            <div className="flex flex-col gap-3 mt-5">
              <div className=" flex flex-col w-full gap-5 cursor-pointer  h-[90vh] overflow-y-scroll scrollbar-hide">
                {AllLearnersList?.map((item: any, index: number) => (
                  <div
                    key={index}
                    onClick={() => {
                      setShowDetail(item?.id);
                      setLearnerEditData(item);
                    }}
                    className={`flex items-start gap-2 w-full ${showDetail === item?.id ? "border-blue-500 bg-blue-50" : "border-gray-200"} border  rounded-xl p-4`}
                  >
                    <img
                      src={GetFullImageUrl(item?.image, dummyUser)}
                      className="h-[24px] w-[24px] rounded-full object-cover"
                      alt=""
                    />

                    <div className="flex-1">
                      <p className="text-sm font-semibold">{item.kid_name}</p>
                      <p className="text-sm text-gray-600">Age {item?.age}</p>
                      <p className="text-sm text-gray-600 mt-1">Progress</p>

                      <div className="flex gap-3 items-center">
                        <div className="relative w-full h-2 bg-gray-200 rounded-full">
                          <div
                            className="absolute left-0 top-0 h-2 rounded-full"
                            style={{
                              width: `${item.progress || 0}%`,
                              backgroundColor: "#00A4FF",
                            }}
                          ></div>
                        </div>
                        <p className="text-sm font-medium text-gray-700">
                          {item.progress || 0}%
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : isLoading === true ? (
            <>
              <div className="mt-5">
                <UserSkeletonCard />
                <UserSkeletonCard />
                <UserSkeletonCard />
                <UserSkeletonCard />
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col justify-center items-center h-[55vh]">
                <Users size={45} className="text-gray-400" />
                <p className="text-md  text-gray-500">No Learners Found</p>
              </div>
            </>
          )}
        </div>
        <div className="bg-white p-5 mr-4 rounded-[16px] border border-gray-100 ">
          {showDetail ? (
            <>
              <div className="flex items-center justify-between flex-wrap">
                <div>
                  <p className="text-xl font-semibold text-[#1F1F1F]">
                    {learnerData?.learner?.kid_name}
                  </p>
                  <p className="text-sm text-[#626262]">
                    {learnerData?.learner?.daigonsis}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    className="!bg-white rounded-lg !border text-lg py-2 text-black text-md font-semibold font-dm"
                    leftIcon={UserPen}
                    onClick={() => setOpen(true)}
                  >
                    Edit Profile
                  </Button>
                  <Button
                    className="!bg-[#00A4FF] text-lg font-medium rounded-lg py-2 text-md font-dm"
                    leftIcon={UserTagIcon}
                    onClick={() => setOpenAssignTherapist(true)}
                  >
                    Assign Therapist
                  </Button>
                </div>
              </div>
              <div className="bg-gray-100 p-2 rounded-lg flex items-center justify-between overflow-x-scroll scrollbar-hide mt-5">
                {Sections?.map((val: any, i: number) => {
                  return (
                    <>
                      <div
                        key={i}
                        className={`flex items-center gap-1 px-2 py-2 rounded-md cursor-pointer  ${
                          sectionVal === val?.label ? "bg-white" : ""
                        }`}
                        onClick={() => setSectionVal(val?.label)}
                      >
                        <p> {val?.icon} </p>
                        <p
                          className={`text-sm  ${
                            sectionVal === val?.label
                              ? " text-gray-800 font-semibold"
                              : "text-gray-500 font-medium"
                          }`}
                        >
                          {val?.label}
                        </p>
                      </div>
                    </>
                  );
                })}
              </div>
              <div className="mt-3">
                {sectionVal === "Overview" ? (
                  <Overview data={learnerData} />
                ) : sectionVal === "Therapists" ? (
                  <Therapists data={learnerData} refetchDetail={refetch} />
                ) : sectionVal === "Goals" ? (
                  <Goals data={learnerEditData} />
                ) : sectionVal === "Sessions" ? (
                  <Sessions data={learnerEditData} />
                ) : sectionVal === "Documents" ? (
                  <Documents data={learnerData} />
                ) : (
                  <Assessments />
                )}
              </div>
            </>
          ) : (
            <>
              <div className="border border-gray-200 p-3 rounded-lg ">
                <div className="flex flex-col items-center gap-1 justify-center h-[60vh]">
                  <ProfileIcon className="w-12 h-12" stroke="#989898" />
                  <p className="text-md  text-gray-500">
                    Select learner to view details
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        <Modal
          isOpen={openAssignTherapist}
          title="Assign Therapist"
          description={`Select Therapist to assign to ${learnerData?.learner?.kid_name}`}
          onClose={() => setOpenAssignTherapist(false)}
          children={
            <>
              {therapistList?.length > 0 ? (
                <div className=" mt-1 h-[40vh] overflow-y-scroll scrollbar-hide">
                  {therapistList?.map((therapist: any, index: number) => (
                    <div
                      key={therapist.id}
                      className={`${
                        selectedTherapists.includes(therapist?.id) === true
                          ? "border border-[#00A4FF] bg-blue-50"
                          : "border border-gray-300 "
                      } rounded-lg p-3 flex items-start gap-2 mb-3`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="w-4 h-4 scale-125 cursor-pointer"
                          checked={selectedTherapists.includes(therapist?.id)}
                          onChange={() => handleCheckboxChange(therapist?.id)}
                        />

                        <img
                          src={GetFullImageUrl(therapist?.image, dummyUser)}
                          className="w-10 h-10 border border-gray-300 rounded-full"
                          alt=""
                        />
                      </div>

                      <div>
                        <p className="text-md font-medium">{therapist.name}</p>
                        <p className="text-md text-gray-600">
                          {therapist.email}
                        </p>
                        <p className="text-md text-gray-600 mt-2">
                          {therapist.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-[10vh] mt-3">
                  <p className="text-lg text-gray-700 font-medium text-center">
                    No therapist found
                  </p>
                </div>
              )}
            </>
          }
          footer={
            <>
              <div className="flex items-center justify-end gap-5">
                <p
                  className="text-md font-medium text-red-600 py-3 cursor-pointer"
                  onClick={() => setOpenAssignTherapist(false)}
                >
                  Cancel
                </p>

                <button
                  type="submit"
                  onClick={handleAssignTherapist}
                  disabled={assignTherapistLoading}
                  className="bg-[#00A4FF] text-white px-4 py-2 rounded-lg flex items-center gap-1"
                >
                  <UserRoundPlus size={17} /> Assign Therapist
                </button>
              </div>
            </>
          }
        ></Modal>
      </div>
    </>
  );
}
