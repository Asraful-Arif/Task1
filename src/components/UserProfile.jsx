// Pages/UserProfile.jsx
import { ArrowLeft, Mail } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const UserProfile = () => {
  const { userId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  let user = location.state?.user;

  if (!user) {
    const ordersData = JSON.parse(localStorage.getItem("usersData")) || [];
    console.log("All users from localStorage:", ordersData);

    user = ordersData.find((u) => u.id === userId || u.id === `#${userId}`);
    console.log("Found user:", user);
  }

  if (!user) {
    return <div className="p-4 text-center font-semibold">User not found</div>;
  }

  return (
    <div className="bg-white dark:bg-slate-900 dark:text-white m-2 p-6 border border-slate-200 dark:border-slate-700 rounded-lg">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-blue-600 hover:text-blue-700"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <div className="flex items-center gap-6 mb-8">
        <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold">
          {user.name ? user.name.substring(0, 2).toUpperCase() : "US"}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-slate-500">{user.role}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
          <label className="text-slate-600 dark:text-slate-400 text-sm">
            Email
          </label>
          <div className="flex items-center gap-2 mt-2">
            <Mail size={18} className="text-blue-500" />
            <span>{user.email}</span>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
          <label className="text-slate-600 dark:text-slate-400 text-sm">
            Status
          </label>
          <div className="mt-2">
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                user.status === "Active"
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {user.status}
            </span>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
          <label className="text-slate-600 dark:text-slate-400 text-sm">
            Role
          </label>
          <p className="mt-2 font-semibold">{user.role}</p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
          <label className="text-slate-600 dark:text-slate-400 text-sm">
            Joined Date
          </label>
          <p className="mt-2 font-semibold">{user.date}</p>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
