import { useEffect, useRef, useState } from "react";
import { Upload, MapPin, BadgeAlert } from "lucide-react";
import { Button, FormInput } from "@/components";
import { ClinicLogo } from "@/assets/svgIcons";

export default function ClinicGeneralTab({
  data,
  initialValues,
  setInitialValues,
  setClinicLogo,
}: any) {
  const fileRef = useRef<HTMLInputElement>(null);

  const [logo, setLogo] = useState<string | null>(null);

  const onLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogo(URL.createObjectURL(file));
      setClinicLogo(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setInitialValues((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    setLogo(data?.logo);
  }, [data]);

  return (
    <div className="space-y-6 mt-6">
      {/* Clinic Logo Card */}
      <div className="bg-white rounded-xl shadow p-6">
        <div className="border border-gray-300 rounded-xl p-5">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-[#E9F5FE66] flex items-center justify-center">
              <ClinicLogo className=" w-4 h-4" fill="#1E89DD" />
            </div>
            <div>
              <h3 className="font-semibold text-md">Clinic Logo</h3>
              <p className="text-sm text-gray-500">
                Upload your clinic's logo. Recommended size: 200x200px
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="w-28 h-28 border-2 border-[#D1D5DC] rounded-xl flex items-center justify-center bg-[#F9FAFB] overflow-hidden">
              {logo ? (
                <img src={logo} className="w-full h-full object-cover" />
              ) : (
                <div className="text-center text-gray-400 text-xs">
                  <Upload className="mx-auto mb-1" size={24} />
                  No logo
                </div>
              )}
            </div>

            <div>
              <input
                type="file"
                hidden
                ref={fileRef}
                accept="image/*"
                onChange={onLogoChange}
              />
              <button
                onClick={() => fileRef.current?.click()}
                className="flex items-center gap-2 border px-4 py-2 font-md font-medium rounded-md text-sm hover:bg-gray-50"
              >
                <Upload size={16} />
                Upload Logo
              </button>
              <p className="text-xs text-gray-400 mt-1">
                JPG, GIF or PNG. Max size 2MB.
              </p>
            </div>
          </div>
        </div>
        <div className="border border-gray-300 rounded-xl p-6 mt-4">
          <div className="flex items-start gap-3 mb-6">
            <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center">
              <BadgeAlert className="text-orange-600" size={18} />
            </div>
            <div>
              <h3 className="font-semibold text-md">Basic Information</h3>
              <p className="text-sm text-gray-500">
                Your clinic's primary contact information
              </p>
            </div>
          </div>

          <div>
            <FormInput
              name="name"
              value={initialValues?.name}
              onChange={handleChange}
              label="Clinic Name"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 my-3 gap-6">
            <div>
              <FormInput
                name="email"
                value={initialValues?.email}
                disabled
                onChange={handleChange}
                label="Email"
              />
            </div>

            <div>
              <FormInput
                name="phone"
                value={initialValues?.phone}
                onChange={handleChange}
                label="Phone Number"
              />
            </div>
          </div>
          <div>
            <FormInput
              name="website"
              value={initialValues?.website}
              onChange={handleChange}
              label="Website"
            />
          </div>
        </div>
        <div className="border border-gray-300 rounded-xl mt-4 p-5">
          <div className="flex items-start gap-3 mb-6">
            <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center">
              <MapPin className="text-purple-600" size={18} />
            </div>
            <div>
              <h3 className="font-semibold">Address</h3>
              <p className="text-sm text-gray-500">
                Physical location of your clinic
              </p>
            </div>
          </div>

          <div>
            <FormInput
              name="address"
              value={initialValues?.address}
              onChange={handleChange}
              label="Clinic Name"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-3 gap-6">
            <div>
              <FormInput
                name="city"
                value={initialValues?.city}
                onChange={handleChange}
                label="City"
              />
            </div>

            <div>
              <FormInput
                name="state"
                value={initialValues?.state}
                onChange={handleChange}
                label="State"
              />
            </div>
            <div>
              <FormInput
                name="zip_code"
                value={initialValues?.zip_code}
                onChange={handleChange}
                label="Zip Code"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
