import { useEffect, useRef, useState } from "react";
import { Edit2, Upload } from "lucide-react";
import { FormInput, useToastContext } from "@/components";
import { UpdateIcon } from "@/assets/svgIcons";
import { useGetProfileQuery, useUpdateUserDataMutation } from "@/services";
import { preventDefault } from "@fullcalendar/core/internal";
import { useDispatch, useSelector } from "react-redux";
import { loggedIn } from "@/redux/slices/authSlice";

export default function ProfileTab() {
  const fileRef = useRef<HTMLInputElement>(null);
  const dispatch = useDispatch();
  const userToken = useSelector((state: any) => state?.auth?.token);
  const [avatar, setAvatar] = useState<any>(null);
  const [initialValues, setInitialValues] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
  });
  const { data, refetch } = useGetProfileQuery();
  const [updateUserData, { isLoading: updateUserLoading }] =
    useUpdateUserDataMutation();
  const toast = useToastContext();
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatar(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setInitialValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateData = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      e.preventDefault();
      const formData = new FormData();
      formData.append(
        "name",
        (initialValues?.first_name || "") +
          " " +
          (initialValues?.last_name || ""),
      );
      formData.append("email", initialValues?.email);
      formData.append("number", initialValues?.phone_number);
      formData.append("role_id", data?.payload?.role_id);
      formData.append("file", avatar ? avatar : "");
      const resp = await updateUserData({
        id: data?.payload?.id,
        formData,
      }).unwrap();
      if (resp?.success === true) {
        toast.success("User profile update successfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  useEffect(() => {
    if (data?.payload) {
      const [firstName, ...rest] = data?.payload?.name?.split(" ");
      const lastName = rest.join(" ");
      setInitialValues({
        first_name: firstName,
        last_name: lastName,
        email: data?.payload?.email,
        phone_number: data?.payload?.number,
      });
      if (data?.payload?.image) {
        setAvatar(data?.payload?.image);
      }
      dispatch(
        loggedIn({
          user: data?.payload,
          token: userToken,
        }),
      );
    }
  }, [data]);

  return (
    <div className="bg-white rounded-[16px] p-6 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Profile Information</h2>
          <p className="text-sm text-gray-500">
            Update your profile information
          </p>
        </div>

        <button
          className="flex items-center gap-2 border px-4 py-2 rounded-md text-sm hover:bg-gray-50"
          onClick={(e: any) => handleUpdateData(e)}
          disabled={updateUserLoading}
        >
          <UpdateIcon className="w-4 h-4" fill="black" />
          {updateUserLoading ? "Edit profile.." : "Edit Profile"}
        </button>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-6 mb-8">
        <div className="w-25 h-25 rounded-full bg-pink-600 flex items-center justify-center overflow-hidden">
          {typeof avatar === "string" ? (
            <img
              src={avatar}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          ) : typeof avatar !== "string" ? (
            <img
              src={avatar ? URL?.createObjectURL(avatar) : ""}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-white text-xl font-semibold">Jm</span>
          )}
        </div>

        <div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageChange}
          />
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-2 border px-4 py-2 rounded-md text-sm hover:bg-gray-50"
          >
            <Upload size={16} />
            Change Photo
          </button>
          <p className="text-xs text-gray-400 mt-1">
            JPG, GIF or PNG. Max size 2MB.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <FormInput
            name="first_name"
            value={initialValues?.first_name}
            label="First Name"
            onChange={handleChange}
          />
        </div>

        <div>
          <FormInput
            name="last_name"
            value={initialValues?.last_name}
            label="Last Name"
            onChange={handleChange}
          />
        </div>

        <div>
          <FormInput
            name="email"
            value={initialValues?.email}
            type="email"
            label="Email"
            disabled
          />
        </div>

        <div>
          <FormInput
            name="phone_number"
            value={initialValues?.phone_number}
            label="Phone Number"
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
}
