import React from "react";
import { Filter } from "lucide-react";

const StatusFilter = ({ statusFilter, setStatusFilter, isFilterOpen, setIsFilterOpen }) => {
  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsFilterOpen(!isFilterOpen)}
        className="border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-300 whitespace-nowrap"
      >
        <Filter size={18} /> Filter: <span className="font-semibold text-slate-500">{statusFilter}</span>
      </button>

      {/* ফিল্টার অপশন লিস্ট (Dropdown) */}
      {isFilterOpen && (
        <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-20 py-1 overflow-hidden">
          {["All", "Active", "Inactive", "Pending", "Deactivated", "Suspended"].map((status) => (
            <button
              key={status}
              onClick={() => {
                setStatusFilter(status);
                setIsFilterOpen(false); 
              }}
              className={`w-full text-left px-4 py-2.5 text-sm transition hover:bg-slate-100 dark:hover:bg-slate-700/50 ${
                statusFilter === status
                  ? "bg-slate-50 dark:bg-slate-950/40 text-slate-500 dark:text-slate-200 font-medium"
                  : "text-slate-700 dark:text-slate-300"
              }`}
            >
              {status === "All" ? "All Status" : status}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default StatusFilter;