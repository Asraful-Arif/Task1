

import { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from '@tanstack/react-table';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import Table from '../components/Table';



const mockTransactions = [
  { id: 1, date: '2026-06-10', amount: 2500, status: 'Paid' },
  { id: 2, date: '2026-06-09', amount: 1200, status: 'Pending' },
  { id: 3, date: '2026-06-08', amount: 3400, status: 'Failed' },
  { id: 4, date: '2026-06-07', amount: 890, status: 'Paid' },
  { id: 5, date: '2026-06-06', amount: 5600, status: 'Paid' },
  { id: 6, date: '2026-06-05', amount: 450, status: 'Pending' },
  { id: 7, date: '2026-06-04', amount: 2100, status: 'Failed' },
  { id: 8, date: '2026-06-03', amount: 7800, status: 'Paid' },
];


const statusConfig = {
  Paid: { bg: 'bg-green-100 dark:bg-green-900', text: 'text-green-800 dark:text-green-200' },
  Pending: { bg: 'bg-yellow-100 dark:bg-yellow-900', text: 'text-yellow-800 dark:text-yellow-200' },
  Failed: { bg: 'bg-red-100 dark:bg-red-900', text: 'text-red-800 dark:text-red-200' },
};

export default function Transactions() {
 
  const [searchInput, setSearchInput] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');

  
  const filteredData = useMemo(() => {
    let result = mockTransactions;

    // Status filter
    if (selectedStatus !== 'All') {
      result = result.filter((item) => item.status === selectedStatus);
    }

    
    if (searchInput) {
      result = result.filter((item) =>
        item.date.includes(searchInput) ||
        item.amount.toString().includes(searchInput)
      );
    }

    return result;
  }, [searchInput, selectedStatus]);


  const columns = [
    {
      accessorKey: 'date',
      header: 'Date',
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: 'amount',
      header: 'Amount',
      cell: (info) => `${info.getValue().toLocaleString()} BDT`,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (info) => {
        const status = info.getValue();
        const config = statusConfig[status];
        return (
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}>
            {status}
          </span>
        );
      },
    },
  ];

  

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Transactions</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Transaction History</p>
      </div>

      {/* Search এবং Filter */}
      <div className="space-y-4">
        {/* Search Box */}
        <div className="relative ">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Date/Amount"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className=" pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        
        <div className="flex gap-2 flex-wrap">
          {['All', 'Paid', 'Pending', 'Failed'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedStatus === status
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

     
     <Table columns={columns} data={mockTransactions}/>
    </div>
  );
}
