import { Messages } from "@/components";
import {
  useGetAllParentsListQuery,
  useGetAllTherapistsQuery,
} from "@/services";
import { useMemo } from "react";

interface Person {
  id: number;
  image: string;
  name: string;
  profession: string;
  email: string;
}
export default function MessagesIndex() {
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

  const allData = useMemo(() => {
    return [...(newData || []), ...(newParentList || [])];
  }, [newData, newParentList]);

  return <Messages brandColor="#00A4FF" people={allData} />;
}
