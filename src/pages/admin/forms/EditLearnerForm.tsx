import { FormInput, FormSelect } from "@/components";

export default function EditLearnerForm({ formik }: any) {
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
      value: "spouse",
    },
    {
      label: "Other",
      value: "other",
    },
  ];

  const toInputDate = (isoDate?: string) =>
    isoDate ? isoDate.split("T")[0] : "";

  const toISODate = (date: string) => new Date(date).toISOString();

  return (
    <form id="editLearnerForm" onSubmit={formik.handleSubmit}>
      <div className="overflow-y-scroll h-[55vh]">
        <p className="text-md font-semibold mb-2">Child Information</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-2">
          <FormInput
            label="Full Name *"
            name={`kid_name`}
            error={formik.errors?.kid_name}
            value={formik?.values?.kid_name}
            onChange={formik.handleChange}
          />

          <FormInput
            type="date"
            label="D.O.B *"
            name={`birth_date`}
            error={formik.errors?.birth_date}
            value={toInputDate(formik?.values?.birth_date)}
            onChange={formik.handleChange}
          />

          <FormInput
            label="Diagnosis *"
            name={`daigonsis`}
            error={formik.errors?.daigonsis}
            value={formik?.values?.daigonsis}
            onChange={formik.handleChange}
          />

          <FormSelect
            label="Gender *"
            name={`gender`}
            error={formik.errors?.gender}
            value={formik?.values?.gender}
            onChange={formik.handleChange}
            options={[
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
            ]}
          />
        </div>

        <p className="text-md font-semibold my-4">Funding & Insurance</p>

        <FormInput
          label="Insurance Company"
          name={`insurance_company`}
          value={formik.values?.insurance_company}
          error={formik.errors?.insurance_company}
          onChange={formik.handleChange}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-2">
          <FormInput
            label="Insurance ID"
            name={`insurance_id`}
            error={formik.errors.insurance_id}
            value={formik?.values?.insurance_id}
            onChange={formik.handleChange}
          />

          <FormInput
            label="PMI"
            name={`insurance_pmi`}
            value={formik?.values?.insurance_pmi}
            error={formik.errors?.insurance_pmi}
            onChange={formik.handleChange}
          />
        </div>
        <p className="text-md font-semibold my-4">Guardian Information</p>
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
            disabled={true}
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
          name="address"
          className="mt-2"
          value={formik.values?.address}
          error={formik.errors?.address}
          onChange={formik.handleChange}
        />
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
    </form>
  );
}
