import { useEffect } from "react";
import Navber from "./components/Navber";
import Sideber from "./components/Sideber";

import Dashboard from "./Pages/Dashboard";
import User from "./Pages/User";

import { useSelector } from "react-redux";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import UserProfile from "./components/UserProfile";
import Subscription from "./Pages/Subscription";
import Transjection from "./Pages/Transjection";

const App = () => {
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-red-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="flex h-screen overflow-hidden">
        <Sideber />
        <div className="flex-1 flex flex-col overflow-hidden ">
          <Navber />
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/users" element={<User />} />

              <Route path="/subscription" element={<Subscription />} />
              <Route path="/transactions" element={<Transjection />} />
              <Route path="/user-profile/:id" element={<UserProfile />} />
            </Routes>
            <Toaster position="top-center" richColors />
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
