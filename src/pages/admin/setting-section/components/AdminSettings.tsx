import { dummyUser } from "@/assets/icons";
import { MainLogo } from "@/assets/images";
import { Button, FormInput, FormTextarea, useToastContext } from "@/components";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import {
  useGetSettingsDataQuery,
  useUpdateSettingDataMutation,
} from "@/services";
import { Upload, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

export default function AdminSettings() {
  const toast = useToastContext();
  const [UpdateSettingData] = useUpdateSettingDataMutation();
  const { data, refetch } = useGetSettingsDataQuery();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [inputValues, setInputValues] = useState({
    starter_plan_price: "",
    professional_plan_price: "",
    heading: "",
    description: "",
    unit_price: "",
  });
  const [logo, setLogo] = useState<any>("");

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogo(file);
    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  };
  const handleChange = (e: any) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputValues((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e: any) => {
    try {
      e.preventDefault();

      const formData = new FormData();
      formData.append("heading", inputValues?.heading);
      formData.append("description", inputValues?.description);
      formData.append("file", logo);
      formData.append("unit_price", inputValues?.unit_price);
      formData.append("starter_plan_price", inputValues?.starter_plan_price);
      formData.append(
        "professional_plan_price",
        inputValues?.professional_plan_price,
      );
      const resp = await UpdateSettingData(formData).unwrap();
      if (resp?.success === true) {
        toast.success("Admin settings update successfully");
        refetch();
        setPreview("");
      }
    } catch (error: any) {
      const errorMessage = error?.message || "Error while update setting";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (data?.payload) {
      setInputValues(data?.payload);
      setLogo(data?.payload?.logo || "");
      setPreview("");
    }
  }, [data]);
  return (
    <>
      <div className="bg-white p-5 rounded-lg">
        <p className="text-xl font-semibold ">Admin Settings</p>
        <p className="text-sm text-gray-500">Update admin dashboard settings</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-3 mt-5">
          <FormInput
            name="starter_plan_price"
            value={inputValues?.starter_plan_price}
            label="Starter plan price*"
            type="number"
            onChange={handleChange}
          />
          <FormInput
            name="professional_plan_price"
            value={inputValues?.professional_plan_price}
            label="Professional plan price*"
            type="number"
            onChange={handleChange}
          />
          <FormInput
            name="unit_price"
            label="Unit price*"
            value={inputValues?.unit_price}
            type="number"
            onChange={handleChange}
          />
        </div>
        <div className="mt-3">
          <FormTextarea
            name="heading"
            value={inputValues?.heading}
            label="Heading*"
            onChange={handleChange}
          />
        </div>
        <div className="mt-3">
          <FormTextarea
            name="description"
            value={inputValues?.description}
            label="Description*"
            onChange={handleChange}
          />
        </div>
        <div className="flex items-center flex-wrap justify-between border-b border-gray-300 pb-3 mt-3">
          <div>
            <p className="font-semibold text-lg">Admin Logo*</p>
            <p className="font-medium text-xs text-gray-400">
              Supported Formats (JPG, PNG, SVG, JPEG, WEBP)
            </p>
          </div>
          <div className="flex justify-start items-start   rounded-md">
            {preview ? (
              <div className="relative">
                <img
                  src={preview}
                  alt="preview"
                  className="h-full object-contain w-35 h-20! rounded"
                />
                <p
                  className="absolute -top-1 -right-5"
                  onClick={() => setPreview(null)}
                >
                  {" "}
                  <X className="text-red-600 cursor-pointer" size={20} />
                </p>
              </div>
            ) : (
              <img src={GetFullImageUrl(logo, MainLogo)} alt="" />
            )}
          </div>
          <div>
            <Button
              variant="outline"
              className="rounded-lg font-medium font-dm py-2"
              onClick={handleUploadClick}
              leftIcon={<Upload className="w-4 h-4" />}
            >
              Upload
            </Button>

            <input
              type="file"
              ref={fileInputRef}
              accept="image/png,image/jpeg,image/jpg,image/svg+xml,image/webp"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        </div>
        <div className="text-end mt-3">
          <Button
            className="rounded-lg font-medium font-dm"
            onClick={handleSubmit}
          >
            Update
          </Button>
        </div>
      </div>
    </>
  );
}
