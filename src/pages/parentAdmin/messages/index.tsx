import React, { useMemo } from "react";
import { Messages } from "@/components";
import { useGetAllTherapistsQuery } from "@/services";

const ParentMessages: React.FC = () => {
  const {
    data,
    refetch,
    isLoading: TherapistLoading,
  } = useGetAllTherapistsQuery({
    page: 1,
    limit: 100,
    status: "",
    name: "",
    therapiest_role: "",
  });
  console.log(data, "jfkghfkljgklf");
  const newData = useMemo(
    () =>
      data?.payload?.records?.map((val: any) => {
        return {
          id: Number(val?.id),
          image: val?.image,
          name: val?.name,
          profession: val?.role?.name,
          email: val?.email,
        };
      }),
    [data],
  );
  return <Messages brandColor="#9820a7" people={newData} />;
};

export default ParentMessages;
