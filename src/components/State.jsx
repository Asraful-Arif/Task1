import { TrendingDown, TrendingUp } from "lucide-react";
import React from "react";

const State = ({
  icon: Icon,
  title,
  value,
  percentage,
  isPositive = true,
  color = "bg-blue-500",
}) => {
  return (
    <div className="bg-white border border-slate-300 dark:border-slate-500 flex flex-col px-5 py-4  rounded-lg dark:bg-slate-800">
      <div className="flex justify-between items-center">
        <div className="flex flex-col ">
          <p className="text-sm text-slate-600 dark:text-slate-300">{title}</p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {value}
          </h1>
        </div>
        <div className={`${color} p-2 rounded-full`}>
          <Icon className="text-white " size={24} />
        </div>
      </div>
      <div className="flex justify-center items-center space-x-2">
        <div
          className={`flex ${isPositive ? "text-green-400" : "text-red-500"}`}
        >
          {isPositive ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
          <span>{percentage} vs Last month</span>
        </div>
      </div>
      <div className="w-full h-2 bg-slate-300 rounded-full">
        <div
          className={`${color} h-2 rounded-full`}
          style={{ width: `${Math.min(percentage * 10, 100)}%` }}
        ></div>
      </div>
    </div>
  );
};

export default State;
