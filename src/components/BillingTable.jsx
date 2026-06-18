import { Download } from "lucide-react";
import { useState } from "react";
import Table from "../components/Table";
import { toast } from "sonner";

// Billing data
const billingData = [
  {
    id: "INV-001",
    date: "2026-06-12",
    description: "Professional Plan - Monthly",
    amount: 299,
    status: "paid",
    paidDate: "2026-06-12",
  },
  {
    id: "INV-002",
    date: "2026-05-12",
    description: "Professional Plan - Monthly",
    amount: 299,
    status: "paid",
    paidDate: "2026-05-12",
  },
  {
    id: "INV-003",
    date: "2026-04-12",
    description: "Professional Plan - Monthly",
    amount: 299,
    status: "paid",
    paidDate: "2026-04-13",
  },
  {
    id: "INV-004",
    date: "2026-03-12",
    description: "Professional Plan - Monthly",
    amount: 299,
    status: "paid",
    paidDate: "2026-03-12",
  },
  {
    id: "INV-005",
    date: "2026-02-12",
    description: "Starter Plan - Monthly",
    amount: 99,
    status: "paid",
    paidDate: "2026-02-12",
  },
  {
    id: "INV-006",
    date: "2026-01-12",
    description: "Starter Plan - Monthly",
    amount: 99,
    status: "paid",
    paidDate: "2026-01-12",
  },
];

export default function BillingTable() {
  const [sorting, setSorting] = useState([]);

  const columns = [
    {
      accessorKey: "id",
      header: "Invoice",
      cell: (info) => (
        <span className="font-semibold text-gray-900 dark:text-white">
          {info.getValue()}
        </span>
      ),
    },
    {
      accessorKey: "date",
      header: "Date",
      cell: (info) => {
        const date = new Date(info.getValue());
        const formattedDate = date.toLocaleDateString("en-US", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
        return (
          <span className="text-gray-700 dark:text-white">{formattedDate}</span>
        );
      },
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: (info) => (
        <span className="text-gray-700 dark:text-gray-300">
          {info.getValue()}
        </span>
      ),
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: (info) => (
        <span className="font-semibold text-gray-900 dark:text-white">
          ${info.getValue()}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: (info) => {
        const status = info.getValue();
        const statusStyles = {
          paid: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
          pending:
            "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
          failed: "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200",
        };
        return (
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${statusStyles[status]}`}
          >
            {status === "paid" && " Paid"}
            {status === "pending" && " Pending"}
            {status === "failed" && " Failed"}
          </span>
        );
      },
    },
    {
      id: "action",
      header: "Action",
      cell: (info) => (
        <button
          onClick={() =>{ handleDownload(info.row.original.id);
            toast(`Download started for ${info.row.original.id}`,
              {duration:3000,}
            )
          }
           
          }
          className="flex items-center text-slate-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
        >
          <Download className="w-4 h-4 mr-2" />
          Download
        </button>
      ),
    },
  ];

  const handleDownload = (invoiceId) => {
    toast(`${invoiceId}  download in process...`,{
      duration:3000
    });
  };

  return (
    <div className="space-y-4">
      <Table columns={columns} data={billingData} />
    </div>
  );
}
