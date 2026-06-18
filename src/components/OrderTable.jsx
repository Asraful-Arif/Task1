import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronDown, ChevronRight, ChevronUp } from "lucide-react";
import { useMemo, useState } from "react";
import Table from "../components/Table";

const OrderTable = () => {
  const ordersData = [
    {
      id: 1,
      orderId: "#ORD001",
      customer: "John Doe",
      product: "Laptop",
      amount: "$1,200",
      status: "Completed",
      date: "2024-01-15",
      avatar: "👨‍💼",
    },
    {
      id: 2,
      orderId: "#ORD002",
      customer: "Jane Smith",
      product: "iPhone 15",
      amount: "$999",
      status: "Pending",
      date: "2024-01-16",
      avatar: "👩‍💼",
    },
    {
      id: 3,
      orderId: "#ORD003",
      customer: "Mike Johnson",
      product: "Headphones",
      amount: "$299",
      status: "Processing",
      date: "2024-01-17",
      avatar: "👨‍💻",
    },
    {
      id: 4,
      orderId: "#ORD004",
      customer: "Sarah Williams",
      product: "Tablet",
      amount: "$599",
      status: "Completed",
      date: "2024-01-18",
      avatar: "👩‍🎓",
    },
    {
      id: 5,
      orderId: "#ORD005",
      customer: "Tom Brown",
      product: "Monitor",
      amount: "$450",
      status: "Cancelled",
      date: "2024-01-19",
      avatar: "👨‍🏫",
    },
    {
      id: 6,
      orderId: "#ORD006",
      customer: "Emily Davis",
      product: "Keyboard",
      amount: "$150",
      status: "Completed",
      date: "2024-01-20",
      avatar: "👩‍💻",
    },
    {
      id: 7,
      orderId: "#ORD006",
      customer: "Emily Davis",
      product: "Keyboard",
      amount: "$150",
      status: "Completed",
      date: "2024-01-20",
      avatar: "👩‍💻",
    },
    {
      id: 8,
      orderId: "#ORD006",
      customer: "Emily Davis",
      product: "Keyboard",
      amount: "$150",
      status: "Completed",
      date: "2024-01-20",
      avatar: "👩‍💻",
    },
    {
      id: 9,
      orderId: "#ORD006",
      customer: "Emily Davis",
      product: "Keyboard",
      amount: "$150",
      status: "Completed",
      date: "2024-01-20",
      avatar: "👩‍💻",
    },
    {
      id: 10,
      orderId: "#ORD006",
      customer: "Emily Davis",
      product: "Keyboard",
      amount: "$150",
      status: "Completed",
      date: "2024-01-20",
      avatar: "👩‍💻",
    },
  ];

  const [sorting, setSorting] = useState([]);
  const [pageIndex, setPageIndex] = useState(0); 

  const columns = useMemo(
    () => [
      { accessorKey: "orderId", header: "Order ID",size:50},
      {
        accessorKey: "customer",
        header: "Customer",
        cell: (info) => (
          <div  className="space-x-2">
            <span className="text-2xl">{info.row.original.avatar}</span>
            <span className="text-slate-900 dark:text-slate-200">
              {info.getValue()}
            </span>
          </div>
        ),
        size:120
      },
      { accessorKey: "product", header: "Product" , meta: { className: "hidden md:table-cell" },},
      { accessorKey: "amount", header: "Amount", meta: { className: "hidden md:table-cell" }, },
      {
        accessorKey: "status",
        header: "Status",
         meta: { className: "hidden sm:table-cell" },
        cell: (info) => {
          const status = info.getValue();
          const statusColor = {
            Completed:
              "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
            Pending:
              "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
            Processing:
              "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
            Cancelled:
              "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
          };
          return (
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[status]}`}
            >
              {status}
            </span>
          );
        },
      },
      { accessorKey: "date", header: "Date" },
    ],
    [],
  );
 

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 dark:border dark:border-slate-500">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Recent Orders
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Latest customer orders
          </p>
        </div>
        <button className="text-blue-500 hover:text-blue-700 font-semibold flex items-center space-x-1">
          <span>View all</span>
          <ChevronRight size={18} />
        </button>
      </div>

      
      <div>
        <Table columns={columns} data={ordersData} />
      </div>
    </div>
  );
};

export default OrderTable;
