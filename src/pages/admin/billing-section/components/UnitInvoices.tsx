import React, { useState } from "react";
import UnitInvoicesTable from "./UnitInvoicesTable";
import { useGetUnitInvoicesListQuery } from "@/services";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatDate } from "date-fns";

export default function UnitInvoices() {
  const navigate = useNavigate();
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };
  const [searchValue, setSearchValue] = useState("");
  const [fromDate, setFromDate] = useState(getTodayDate());
  const [toDate, setToDate] = useState(getTomorrowDate());

  const { data } = useGetUnitInvoicesListQuery(
    {
      from: fromDate,
      to: toDate,
      page: 1,
      limit: 10,
    },
    { skip: !toDate },
  );
  const newData =
    data?.payload?.records?.map((val: any) => {
      return {
        invoiceId: val?.id,
        learner: val?.session?.child?.kid_name,
        therapist: val?.session?.therapist?.name,
        units: val?.units,
        unitPrice: val?.unit_price,
        status: val?.session?.status?.toLowerCase(),
        totalAmount: val?.total_amount,
        start_date: formatDate(val?.start_date, "yyyy-MM-dd"),
        end_date: formatDate(val?.end_date, "yyyy-MM-dd"),
      };
    }) ?? [];
  return (
    <>
      <div>
        <div>
          <UnitInvoicesTable
            invoices={newData}
            setSearchValue={setSearchValue}
            setFromDateValue={setFromDate}
            setToDateValue={setToDate}
          />
        </div>
      </div>
    </>
  );
}
