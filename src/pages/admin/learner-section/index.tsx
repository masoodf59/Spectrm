import {
  Button,
  FormInput,
  FormSelect,
  Modal,
  useToastContext,
} from "@/components";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import LearnerListSection from "./LearnerListSection";
import { Formik } from "formik";
import AddLearnerForm, { initialValues } from "../forms/AddLearnerForm";
import { AddLearnerSchema } from "../forms-schema/AddLearnerSchema";
import { ProfileAddIcon, UserCircleAddIcon } from "@/assets/svgIcons";
import { useAddLearnerMutation, useGetAllLearnersQuery } from "@/services";
import { useDebouncedCallback } from "use-debounce";

export default function LearnerList() {
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const toast = useToastContext();

  const {
    data,
    refetch,
    isLoading: learnerLoading,
  } = useGetAllLearnersQuery({
    limit: 100,
    page: 1,
    status: status,
    name: searchValue,
  });

  const [addLearner, { isLoading }] = useAddLearnerMutation();

  const AllLearnersList = data?.payload?.records || [];

  const StatusOptions = [
    { label: "Active", value: "active" },
    { label: "On Hold", value: "on-hold" },
    { label: "Un Active", value: "un-active" },
  ];

  const debouncedOnChange = useDebouncedCallback((value) => {
    setSearchValue(value);
  }, 500);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedOnChange(e.target.value);
  };

  const handleAddLearner = async (val: any) => {
    try {
      const resp = await addLearner(val).unwrap();
      if (resp?.success === true) {
        setOpen(false);
        toast.success("Learner added successfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message || error?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  return (
    <>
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
              disabled={isLoading}
              loading={isLoading}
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
          onSubmit={(values: any) => handleAddLearner(values)}
        >
          {(formik) => <AddLearnerForm formik={formik} />}
        </Formik>
      </Modal>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <p className="text-xl font-semibold text-[#1F1F1F]">
            Learner Management
          </p>
          <p className="text-sm text-[#626262]">
            Manage learner profiles, goals and progress
          </p>
        </div>
        <Button
          className="rounded-lg font-medium font-dm"
          leftIcon={ProfileAddIcon}
          onClick={() => setOpen(true)}
        >
          Add New Learner
        </Button>
      </div>
      <div className="mt-4 bg-white border border-gray-100 rounded-xl p-6 flex items-center justify-between flex-wrap gap-6">
        <div className="lg:w-[80%]  w-full">
          <FormInput
            name=""
            leftIcon={<Search size={20} className="text-gray-400" />}
            placeholder="Search learner by name..."
            showFieldBgColor={true}
            onChange={handleSearch}
          />
        </div>
        <div className="lg:w-[18%] w-full">
          <FormSelect
            name=""
            options={StatusOptions}
            placeholder="All Status"
            value={status}
            onChange={(e: any) => setStatus(e.target.value)}
          />
        </div>
      </div>
      <div className="mt-5">
        <LearnerListSection
          AllLearnersList={AllLearnersList}
          isLoading={learnerLoading}
          handleSearch={handleSearch}
          refetchAllLearners={refetch}
        />
      </div>
    </>
  );
}
