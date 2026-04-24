import { DownloadIcon } from "@/assets/svgIcons";
import { Button, DataTable } from "@/components";
import { useGetSingleInvoiceDetailQuery } from "@/services";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function InvoiceDetail({ invoiceId }: any) {
  const { data } = useGetSingleInvoiceDetailQuery({
    id: invoiceId,
  });

  const InvoiceDetail: any = [
    {
      id: data?.payload?.id,
      description: data?.payload?.child?.daigonsis,
      total:
        Number(data?.payload?.number_of_sessions) *
        Number(data?.payload?.rate_per_session),
      amount: data?.payload?.rate_per_session,
      sessions: data?.payload?.number_of_sessions,
    },
  ];
  const columns: any = [
    {
      name: "Description",
      selector: (row: any) => row.description,
      sortable: true,
      minWidth: "220px",
    },
    {
      name: "Sessions",
      selector: (row: any) => row.sessions,
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "Rate",
      selector: (row: any) => row.amount,
      sortable: true,
      minWidth: "120px",
      cell: (row: any) => (
        <span className="font-semibold text-gray-900">{row.amount}</span>
      ),
    },
    {
      name: "Total",
      selector: (row: any) => row.total,
      sortable: true,
      minWidth: "120px",
    },
  ];

  type InvoiceStatus = "paid" | "pending" | "overdue";

  const getStatusBadge = (status: InvoiceStatus) => {
    const styles: Record<InvoiceStatus, string> = {
      paid: "bg-green-100 text-green-800",
      pending: "bg-orange-100 text-orange-800",
      overdue: "bg-red-100 text-red-800",
    };

    return styles[status];
  };

  const status = data?.payload?.status?.toLowerCase() as InvoiceStatus;

  const formattedDate = new Date(data?.payload?.start_date)
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .replace(",", "");
  const formattedDueDate = new Date(data?.payload?.due_date)
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .replace(",", "");

  const handleDownloadPDF = () => {
    if (!data?.payload) return;

    const doc = new jsPDF();

    const {
      id,
      start_date,
      due_date,
      status,
      fundind_source,
      number_of_sessions,
      rate_per_session,
      child,
    } = data.payload;

    const total = Number(number_of_sessions) * Number(rate_per_session);

    // Title
    doc.setFontSize(18);
    doc.text("Invoice Details", 14, 20);

    // Meta info
    doc.setFontSize(11);
    doc.text(`Invoice ID: ${id}`, 14, 30);
    doc.text(`Issue Date: ${formattedDate}`, 14, 36);
    doc.text(`Due Date: ${formattedDueDate}`, 14, 42);
    doc.text(`Status: ${status}`, 14, 48);
    doc.text(`Funding Source: ${fundind_source}`, 14, 54);

    // Table
    autoTable(doc, {
      startY: 65,
      head: [["Description", "Sessions", "Rate", "Total"]],
      body: [
        [
          child?.daigonsis,
          number_of_sessions,
          `$${rate_per_session}`,
          `$${total}`,
        ],
      ],
    });

    // Total amount
    const finalY = (doc as any).lastAutoTable.finalY || 80;
    doc.setFontSize(13);
    doc.text(`Total Amount: $${total}`, 14, finalY + 10);

    // Save file
    doc.save(`invoice-${id}.pdf`);
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 bg-[#F9FAFB] rounded-lg p-5">
        <div>
          <p className="text-[#626262] font-medium text-md">Issue Date</p>
          <p className="text-[#1F1F1F] text-md">{formattedDate}</p>
        </div>
        <div>
          <p className="text-[#626262] font-medium text-md">Due Date</p>
          <p className="text-[#1F1F1F] text-md">{formattedDueDate}</p>
        </div>
        <div>
          <p className="text-[#626262] font-medium text-md">Status</p>
          <p
            className={`${getStatusBadge(data?.payload?.status?.toLowerCase())} text-center w-fit px-2 rounded-full py-0.5 text-sm`}
          >
            {status}
          </p>
        </div>
        <div>
          <p className="text-[#626262] font-medium text-md">Funding Source</p>
          <p className="text-[#1F1F1F] text-md">
            {data?.payload?.fundind_source}
          </p>
        </div>
      </div>
      <div className="my-2">
        <p className="text-md mb-2">Services</p>
        <div className="border rounded-lg border border-gray-300">
          <DataTable
            columns={columns}
            data={InvoiceDetail}
            pagination={false}
            paginationPerPage={10}
            className="border-0 shadow-none"
          />
          <div className="bg-blue-50 py-3 rounded-md px-1">
            <p className="text-md text-[#1F1F1F] text-end flex gap-3 justify-end">
              Total Amount{" "}
              <span className="font-bold text-lg text-[#1F1F1F]">
                ${" "}
                {Number(data?.payload?.number_of_sessions) *
                  Number(data?.payload?.rate_per_session)}
              </span>
            </p>
          </div>
        </div>
        <div className="text-end mt-3">
          <Button
            className="font-medium rounded-lg font-dm font-medium"
            leftIcon={<DownloadIcon fill="white" className="w-4 h-4" />}
            onClick={handleDownloadPDF}
          >
            Download PDF
          </Button>
        </div>
      </div>
    </>
  );
}
