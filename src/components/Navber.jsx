import {
  Bell,
  Filter,
  Menu,
  Moon,
  Plus,
  Search,
  Settings,
  Sun,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../store/themeSlice.jsx";

const Navber = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);
  return (
    // left part
    <div className="p-2 bg-white/80 dark:bg-slate-600 rounded-lg shadow-2xl items-center 
   
    ">
      <div className="flex justify-between items-center ">
        <div className="flex justify-center items-center space-x-2">
          <div className="w-10 h-10 flex justify-center items-center text-slate-400 dark:text-slate-200">
            <button>
              <Menu className="" />
            </button>
          </div>
          <div className="hidden md:block">
            <div className="flex-1 justify-center items-center">
              <div className="flex flex-col">
                <h1 className="text-xl font-bold text-slate-700 dark:text-slate-200">
                  Dashboard
                </h1>
                <p className="text-sm text-slate-400 dark:text-slate-200">
                  Welcome back,Arifs here whats happening today
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* middle part */}
        <div className="relative hidden lg:flex justify-center items-center">
          <div>
            <button>
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-6 h-6 hidden lg:flex justify-center items-center text-slate-400 dark:text-slate-200" />
            </button>
            <input
              type="text"
              placeholder="Search anything"
              className="w-full pl-10 pr-4 py-1.5 placeholder:text-slate-400 placeholder:dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-300 focus:dark:ring-slate-200 focus:rounded-lg"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 hover:dark:bg-slate-200">
              <Filter className="w-4 h-4 flex justify-center items-center" />
            </button>
          </div>
        </div>
        {/* right side */}
        <div className=" flex space-x-4 justify-center items-center">
          <div className="relative flex space-x-2  rounded-lg p-2 justify-center items-center">
            <button>
              <Plus className="w-4 h-4 text-slate-900 dark:text-slate-300" />
            </button>
            <span className="dark:text-white">New</span>
          </div>
          <button onClick={() => dispatch(toggleTheme())}>
            {" "}
            {theme === "dark" ? (
              <Sun className="w-6 h-6 text-slate-200" />
            ) : (
              <Moon className="w-6 h-6 text-slate-800" />
            )}
          </button>
          {/* notification */}
          <div className="relative flex justify-center items-center">
            <button>
              <Bell className="w-6 h-6 text-slate-800 dark:text-slate-200" />
              <span className="absolute -top-1 w-4 h-4 flex justify-center items-center rounded-lg bg-red-500 text-white ">
                3
              </span>
            </button>
          </div>
          {/* setting */}
          <button>
            <Settings className="w-6 h-6 text-slate-800 dark:text-slate-200" />
          </button>
          {/* user profile */}
          <div className="hidden lg:flex p-2 ">
            <div className="flex justify-center items-center border border-slate-200 dark:border-slate-200 rounded-xl p-2 space-x-2">
              <img
                src="/image/1.jpg"
                alt="user"
                className="w-6 h-6 rounded-full"
              />
              <div className=" flex-col justify-center items-center hidden md:block">
                <h1 className="font-medium text-slate-700 dark:bg-slate-600 dark:text-white ">
                  Asraful Arif
                </h1>
                <p className="text-sm text-slate-400 dark:text-slate-300">
                  Adsministrator
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navber;
