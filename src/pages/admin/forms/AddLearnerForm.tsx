import { Field, FieldArray } from "formik";
import { Button, FormInput, FormSelect } from "@/components";
import { UserRoundPlus, Users, X } from "lucide-react";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { ProfileAddIcon } from "@/assets/svgIcons";
import { useGetAllUsersQuery } from "@/services";
import { useState } from "react";

export const initialValues = {
  guardian_name: "",
  guardian_relation: "",
  guardian_email: "",
  guardian_number: "",
  home_address: "",
  emergency_contact_name: "",
  emergency_contact_relation: "",
  emergency_contact_email: "",
  emergency_contact_number: "",
  Children: [
    {
      kid_name: "",
      birth_date: "",
      daigonsis: "",
      gender: "",
      insurance_company: "",
      insurance_id: "",
      insurance_pmi: "",
      assigned_therapist: [],
    },
  ],
};
export default function AddLearnerForm({ formik }: any) {
  const [page, setPage] = useState(1);
  const limit = 2;
  const { data } = useGetAllUsersQuery({
    role_id: 2,
    page,
    limit,
  });

  const toInputDate = (isoDate?: string) =>
    isoDate ? isoDate.split("T")[0] : "";

  const toISODate = (date: string) => new Date(date).toISOString();

  const ChildRelationship = [
    {
      label: "Father",
      value: "father",
    },
    {
      label: "Mother",
      value: "mother",
    },
    {
      label: "Husband",
      value: "husband",
    },
    {
      label: "Wife",
      value: "wife",
    },
    {
      label: "Other",
      value: "other",
    },
  ];

  return (
    <form id="addLearnerForm" onSubmit={formik.handleSubmit}>
      <div className="overflow-y-scroll h-[55vh]">
        <div className="flex items-center justify-between ">
          <div className="w-1/2">
            <p className="text-lg font-semibold">Learner Information</p>
            <p className="text-sm text-gray-600">
              Add details for each child. You can add multiple children at once.
            </p>
          </div>

          <Button
            className="rounded-lg font-medium bg-[#00A4FF] font-dm"
            leftIcon={ProfileAddIcon}
            onClick={() => {
              formik.setFieldValue("Children", [
                ...formik.values.Children,
                {
                  kid_name: "",
                  birth_date: "",
                  daigonsis: "",
                  gender: "",
                  insurance_id: "",
                  insurance_pmi: "",
                  assigned_therapist: [],
                },
              ]);
            }}
            type="button"
          >
            Add New Child
          </Button>
        </div>

        <FieldArray name="Children">
          {({ remove }) =>
            formik.values?.Children?.map((child: any, index: number) => (
              <div
                key={index}
                className=" p-3 mt-3 rounded-lg border border-gray-300"
              >
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold">
                    Child #{index + 1} Information
                  </p>
                  {formik.values.Children?.length > 1 && (
                    <button
                      type="button"
                      className=" text-red-500 hover:text-red-700"
                      onClick={() => remove(index)}
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-2">
                  <FormInput
                    label="Full Name *"
                    name={`Children[${index}].kid_name`}
                    error={formik.errors.Children?.[index]?.kid_name}
                    value={child.kid_name}
                    onChange={formik.handleChange}
                  />

                  <FormInput
                    type="date"
                    label="D.O.B *"
                    name={`Children[${index}].birth_date`}
                    error={formik.errors.Children?.[index]?.birth_date}
                    value={toInputDate(child.birth_date)}
                    onChange={(e) =>
                      formik.setFieldValue(
                        `Children[${index}].birth_date`,
                        toISODate(e.target.value),
                      )
                    }
                  />

                  <FormInput
                    label="Diagnosis *"
                    name={`Children[${index}].daigonsis`}
                    error={formik.errors.Children?.[index]?.daigonsis}
                    value={child.daigonsis}
                    onChange={formik.handleChange}
                  />

                  <FormSelect
                    label="Gender *"
                    name={`Children[${index}].gender`}
                    error={formik.errors.Children?.[index]?.gender}
                    value={child.gender}
                    onChange={formik.handleChange}
                    options={[
                      { label: "Male", value: "male" },
                      { label: "Female", value: "female" },
                    ]}
                  />
                </div>

                {/* <FormInput
                  label="Insurance Company"
                  name={`Children[${index}].insurance_company`}
                  value={child.insurance_company}
                  error={formik.errors.Children?.[index]?.insurance_company}
                  onChange={formik.handleChange}
                /> */}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-2">
                  <FormInput
                    label="Insurance ID"
                    name={`Children[${index}].insurance_id`}
                    error={formik.errors.Children?.[index]?.insurance_id}
                    value={child.insurance_id}
                    onChange={formik.handleChange}
                  />

                  <FormInput
                    label="PMI"
                    name={`Children[${index}].insurance_pmi`}
                    value={child.PMI}
                    error={formik.errors.Children?.[index]?.PMI}
                    onChange={formik.handleChange}
                  />
                </div>
                <div className="mt-2">
                  <p className="text-md font-semibold">Assign to Therapist</p>

                  <div className="border border-gray-300 rounded-lg p-3 mt-3">
                    {data?.payload?.records?.map(
                      (therapist: any, i: number) => {
                        const assignedTherapists =
                          formik.values?.Children[index]?.assigned_therapist ||
                          [];

                        const isSelected = assignedTherapists?.includes(
                          therapist?.id,
                        );
                        return (
                          <div
                            key={therapist?.id}
                            className={`${
                              isSelected
                                ? "border-blue-300 bg-blue-50"
                                : "border-gray-300"
                            } border  rounded-lg p-3 flex items-start gap-2 mb-3`}
                          >
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                className="w-4 h-4 scale-125 cursor-pointer"
                                checked={isSelected}
                                name={`Children[${index}].therapistId`}
                                onChange={() => {
                                  const updatedTherapists = isSelected
                                    ? assignedTherapists.filter(
                                        (id: any) => id !== therapist?.id,
                                      )
                                    : [...assignedTherapists, therapist?.id];

                                  formik.setFieldValue(
                                    `Children[${index}].assigned_therapist`,
                                    updatedTherapists,
                                  );
                                }}
                              />

                              <img
                                src={GetFullImageUrl(
                                  therapist?.image,
                                  dummyUser,
                                )}
                                className="w-10 h-10 border border-gray-300 rounded-full"
                                alt=""
                              />
                            </div>

                            <div>
                              <p className="text-md font-semibold">
                                {therapist.name}
                              </p>
                              <p className="text-sm text-gray-600">
                                {therapist.email}
                              </p>
                            </div>
                          </div>
                        );
                      },
                    )}
                    <p className="text-sm text-red-600">
                      {formik.errors.Children?.[index]?.assigned_therapist}
                    </p>
                  </div>
                </div>
              </div>
            ))
          }
        </FieldArray>

        <div>
          <p className="text-md font-semibold mb-2">Guardian Information</p>

          <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
            <FormInput
              label="Guardian Name *"
              name="guardian_name"
              error={formik.errors.guardian_name}
              value={formik?.values?.guardian_name}
              onChange={formik.handleChange}
            />

            <FormSelect
              label="Relationship to Child *"
              name="guardian_relation"
              value={formik?.values?.guardian_relation}
              error={formik.errors?.guardian_relation}
              onChange={formik.handleChange}
              options={ChildRelationship}
            />

            <FormInput
              type="email"
              label="Guardian Email *"
              name="guardian_email"
              value={formik.values?.guardian_email}
              error={formik.errors?.guardian_email}
              onChange={formik.handleChange}
            />

            <FormInput
              label="Guardian Phone Number *"
              name="guardian_number"
              value={formik.values?.guardian_number}
              error={formik.errors?.guardian_number}
              onChange={formik.handleChange}
            />
          </div>

          <FormInput
            label="Home Address"
            name="home_address"
            value={formik.values?.home_address}
            error={formik.errors?.home_address}
            onChange={formik.handleChange}
          />
        </div>
        <div>
          <p className="text-md font-semibold my-2">
            Emergency Contact Information
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            <FormInput
              label="Contact Name *"
              name="emergency_contact_name"
              value={formik.values?.emergency_contact_name}
              error={formik.errors?.emergency_contact_name}
              onChange={formik.handleChange}
            />

            <FormSelect
              label="Relationship to Child *"
              name="emergency_contact_relation"
              value={formik.values?.emergency_contact_relation}
              error={formik.errors?.emergency_contact_relation}
              onChange={formik.handleChange}
              options={ChildRelationship}
            />

            <FormInput
              label="Contact Email *"
              name="emergency_contact_email"
              value={formik.values?.emergency_contact_email}
              error={formik.errors?.emergency_contact_email}
              onChange={formik.handleChange}
            />

            <FormInput
              label="Contact Phone Number *"
              name="emergency_contact_number"
              value={formik.values?.emergency_contact_number}
              error={formik.errors?.emergency_contact_number}
              onChange={formik.handleChange}
            />
          </div>
        </div>

        {/* -------- READY TO SUBMIT SECTION -------- */}
        <div className="flex gap-2 mt-3 border-l-4 border-[#02c92d] rounded-xl p-3 bg-gray-50 mb-3">
          <span className="w-7 h-7 rounded-full flex items-center justify-center bg-[#B0EEDE]">
            <Users size={15} color="#00841D" />
          </span>
          <div>
            <p className="text-[#00841D]">Ready to submit</p>
            <p className="text-[#00841D]">
              You're adding {formik.values?.children?.length} learner(s)
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
