import React from "react";
import { Mail, BadgeCheck, Calendar, RefreshCw, Award } from "lucide-react";
import { refresh } from "@/assets/icons";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatDate } from "@/utils/dateUtils";
import { useToastContext } from "@/components";
import {
  useCancelledInviteMutation,
  useResendInviteMutation,
} from "@/services";
import Pagination from "@/components/ui/Pagination";

type Invitation = {
  id: number;
  name: string;
  email: string;
  therapiest_certification: string;
  created_at: string;
  invited_by: string;
  user?: any;
};

type Props = {
  invitations: Invitation[];
  refetch?: any;
  setPage?: any;
  totalPages?: number | any;
  page?: number;
  isLoading?: boolean;
};

const InvitationSkeleton = () => {
  return (
    <div className="space-y-4">
      {[...Array(2)].map((_, i) => (
        <div
          key={i}
          className="border border-gray-300 rounded-lg p-4 flex flex-wrap gap-3 items-center justify-between animate-pulse"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gray-200" />

            <div className="space-y-2">
              <div className="h-4 w-32 bg-gray-200 rounded" />
              <div className="h-3 w-40 bg-gray-200 rounded" />

              <div className="flex gap-2 mt-1">
                <div className="h-3 w-24 bg-gray-200 rounded" />
                <div className="h-3 w-16 bg-gray-200 rounded" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="h-9 w-24 bg-gray-200 rounded-lg" />
            <div className="h-4 w-12 bg-gray-200 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default function PendingInvitations({
  invitations,
  refetch,
  page,
  setPage,
  totalPages,
  isLoading,
}: Props) {
  const toast = useToastContext();
  const [resendInvite] = useResendInviteMutation();
  const [cancelledInvite] = useCancelledInviteMutation();
  const handleResendInvite = async (val: any) => {
    try {
      const payload = {
        email: val,
      };
      const resp = await resendInvite(payload).unwrap();
      if (resp?.success === true) {
        toast.success("Resend invite sucessfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };
  const handleCancel = async (val: any) => {
    try {
      const payload = {
        email: val,
      };
      const resp = await cancelledInvite(payload).unwrap();
      if (resp?.success === true) {
        toast.success("Cancel invite sucessfully");
        refetch();
      }
    } catch (error: any) {
      const errorMessage = error?.message || error?.data?.message;
      toast.error(errorMessage);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-semibold">Pending Invitations</h2>
          {invitations?.length > 0 && (
            <p className="text-gray-500 text-sm">
              {invitations?.length} therapists awaiting response
            </p>
          )}
        </div>

        <StatusBadge text="pending" />
      </div>
      {isLoading ? (
        <InvitationSkeleton />
      ) : invitations?.length > 0 ? (
        <div className="space-y-4">
          {invitations?.map((inv) => (
            <div
              key={inv.id}
              className="border border-gray-300 rounded-lg p-4 flex flex-wrap gap-3 items-center justify-between hover:bg-gray-50 transition"
            >
              <div className="flex items-center gap-4 ">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-pink-50 text-pink-500">
                  <Mail size={20} color="#DE1567" />
                </div>
                <div>
                  <h3 className="text-[14px] font-semibold">{inv?.name}</h3>
                  <p className="text-xs text-gray-500">{inv?.email}</p>

                  <div className="flex items-center gap-1 mt-1 text-sm text-gray-600">
                    <Calendar size={12} />
                    <span className=" text-xs mt-[1px]">
                      Invited {formatDate(inv?.created_at, "mmm d")}
                    </span>

                    <span className="mx-1">•</span>

                    <span className=" text-xs">
                      by {inv?.user?.name || "Admin"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleResendInvite(inv?.email)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#00A4FF] text-white text-sm font-medium rounded-lg transition"
                >
                  <img src={refresh} alt="" />
                  Resend
                </button>

                <button
                  onClick={() => handleCancel(inv.email)}
                  className="text-red-500 text-sm font-medium hover:underline"
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center">
          <p className="text-md text-gray-500 ">No Pending Invitations</p>
        </div>
      )}
      {totalPages > 1 && (
        <Pagination
          page={page || 1}
          totalPages={totalPages}
          setPage={setPage}
        />
      )}
    </div>
  );
}
