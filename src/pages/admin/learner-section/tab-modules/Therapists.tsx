import React from "react";
import { UserMinus } from "lucide-react";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { useRemoveChildTherapistMutation } from "@/services";
import { useToastContext } from "@/components";

export default function Therapists({ data, refetchDetail }: any) {
  const [removeChildTherapist] = useRemoveChildTherapistMutation();
  const toast = useToastContext();
  const handleRemove = async (id: any) => {
    try {
      const payload = {
        child_id: data?.learner?.id,
        therapist_id: id,
      };
      const resp = await removeChildTherapist(payload).unwrap();
      if (resp?.success === true) {
        toast.success("Therapist remove successfully");
        refetchDetail();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };
  return (
    <div className="lg:p-4 md:p-4 p-2">
      <h2 className="text-md font-semibold mb-4">
        Assigned Therapists ({data?.therapist?.length})
      </h2>
      {data?.therapist?.length > 0 ? (
        <div className="space-y-4">
          {data?.therapist?.map((therapist: any) => (
            <div
              key={therapist.id}
              className="flex items-center flex-wrap justify-between border border-gray-300 rounded-lg lg:p-4 p-2"
            >
              <div className="flex items-center gap-4">
                <img
                  src={GetFullImageUrl(therapist.image, dummyUser)}
                  alt={therapist.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-sm flex items-center gap-2">
                    {therapist.name}
                    {therapist?.role && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-black font-medium select-none">
                        {therapist.role}
                      </span>
                    )}
                  </p>
                  <p className="text-gray-600 text-sm">{therapist.email}</p>
                  <p className="text-gray-500 text-xs">
                    {therapist.sessions || 1} sessions with this learner
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="flex items-center gap-3 text-[#E7000B]"
                onClick={() => handleRemove(therapist?.id)}
              >
                <UserMinus size={18} />
                Remove
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center lg:mt-30 mt-25 mt-10">
          <p className="text-md  text-gray-500">Therapist not found</p>
        </div>
      )}
    </div>
  );
}
