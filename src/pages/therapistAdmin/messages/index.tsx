import React, { useMemo } from "react";
import { Messages } from "@/components";
import { useGetAllParentsListQuery } from "@/services";

const MessagePage = () => {
  const { data: parentList } = useGetAllParentsListQuery();

  const newParentList = useMemo(
    () =>
      parentList?.payload?.records?.map((val: any) => {
        return {
          id: Number(val?.id),
          image: val?.image,
          name: val?.name,
          profession: val?.role?.name,
          email: val?.email,
        };
      }),
    [parentList],
  );
  return <Messages brandColor="#00a687" people={newParentList} />;
};

export default MessagePage;
