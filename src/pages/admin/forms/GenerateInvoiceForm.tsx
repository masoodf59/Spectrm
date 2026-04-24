import { receiptGenerate } from "@/assets/images";
import { Button, FormInput, FormSelect, useToastContext } from "@/components";
import { useCreateInvoiceMutation, useGetAllLearnersQuery } from "@/services";
import { Formik, Form } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  learner_id: Yup.string().required("Learner is required"),
  start_date: Yup.date().required("Start date is required"),
  end_date: Yup.date().required("End date is required"),
  number_of_sessions: Yup.number()
    .required("Number of sessions is required")
    .positive()
    .integer(),
  rate_per_session: Yup.number()
    .required("Rate per session is required")
    .positive(),
  fundind_source: Yup.string().required("Funding source is required"),
  due_date: Yup.date().required("Due date is required"),
});

export default function GenerateInvoiceForm({ setOpen, refetch }: any) {
  const [createInvoice, { isLoading }] = useCreateInvoiceMutation();
  const toast = useToastContext();
  const { data } = useGetAllLearnersQuery({
    limit: 20,
    page: 1,
    status: "",
    name: "",
  });

  const learnerOptions =
    data?.payload?.records?.map((learner: any) => ({
      label: learner?.kid_name,
      value: learner?.id,
    })) || [];

  return (
    <Formik
      initialValues={{
        learner_id: "",
        start_date: "",
        end_date: "",
        number_of_sessions: "",
        rate_per_session: "",
        fundind_source: "",
        due_date: "",
      }}
      validationSchema={validationSchema}
      onSubmit={async (values, { resetForm }) => {
        try {
          const payload = {
            learner_id: values?.learner_id,
            start_date: values?.start_date,
            end_date: values?.end_date,
            number_of_sessions: Number(values?.number_of_sessions),
            rate_per_session: Number(values?.rate_per_session),
            fundind_source: values?.fundind_source,
            due_date: values?.due_date,
          };

          const resp = await createInvoice(payload).unwrap();
          if (resp?.success == true) {
            resetForm();
            toast.success("Invoice generate successfully");
            setOpen(false);
            refetch();
          }
        } catch (error) {
          console.error("Invoice creation failed:", error);
        }
      }}
    >
      {({ values, handleChange, errors }) => {
        const subtotal =
          Number(values?.number_of_sessions || 0) *
          Number(values?.rate_per_session || 0);

        return (
          <Form className="h-[78vh] overflow-y-scroll scrollbar-hide">
            <FormSelect
              name="learner_id"
              value={values?.learner_id}
              onChange={handleChange}
              options={learnerOptions}
              label="Learner *"
              placeholder="Select learner"
              error={errors?.learner_id}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 my-2">
              <FormInput
                name="start_date"
                type="date"
                label="Start Date *"
                value={values?.start_date}
                error={errors?.start_date}
                onChange={handleChange}
              />
              <FormInput
                name="end_date"
                type="date"
                label="End Date *"
                value={values?.end_date}
                error={errors?.end_date}
                onChange={handleChange}
              />
            </div>

            <div className="mt-2">
              <FormInput
                name="number_of_sessions"
                type="number"
                label="Number of Sessions *"
                error={errors?.number_of_sessions}
                value={values?.number_of_sessions}
                onChange={handleChange}
              />
            </div>

            <div className="mt-2">
              <FormInput
                name="rate_per_session"
                type="number"
                value={values?.rate_per_session}
                error={errors?.rate_per_session}
                onChange={handleChange}
                label="Rate per Session *"
              />
            </div>

            <div className="mt-2">
              <FormSelect
                name="fundind_source"
                error={errors?.fundind_source}
                options={[
                  { label: "Self Funded", value: "self" },
                  { label: "Government", value: "government" },
                  { label: "Insurance", value: "insurance" },
                ]}
                value={values?.fundind_source}
                onChange={handleChange}
                label="Funding Source *"
                placeholder="Select funding source"
              />
            </div>

            <div className="mt-2">
              <FormInput
                name="due_date"
                type="date"
                label="Due Date *"
                value={values?.due_date}
                error={errors?.due_date}
                onChange={handleChange}
              />
            </div>

            <div className="flex items-center justify-between my-3">
              <p className="text-md text-gray-600">Subtotal</p>
              <p className="text-md text-gray-800">${subtotal?.toFixed(2)}</p>
            </div>

            <hr className="text-gray-200" />

            <div className="flex items-center justify-between my-3">
              <p className="text-md font-semibold text-gray-600">Total</p>
              <p className="text-md font-medium text-gray-800">
                ${subtotal?.toFixed(2)}
              </p>
            </div>

            <div className="flex items-center justify-end gap-5 mt-5">
              <p
                className="text-red-600 font-medium text-md cursor-pointer"
                onClick={() => {
                  setOpen(false);
                }}
              >
                Cancel
              </p>

              <button
                type="submit"
                disabled={isLoading}
                className="!bg-[#00A4FF] rounded-lg font-medium w-fit flex items-center gap-2 px-3 py-3 text-white"
              >
                <img src={receiptGenerate} alt="" />
                {isLoading ? "Generating..." : "Generate Invoice"}
              </button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
