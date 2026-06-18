import { Edit, Plus, Search, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import AddUser from "../components/AddUser";
import EditUser from "../components/EditUser";
import StatusFilter from "../components/StatusFilter";
import Table from "../components/Table";
import { toast } from "sonner";

const User = () => {
  const navigate = useNavigate();
  const [ordersData, setOrdersData] = useState([
    {
      id: "#1",
      date: "18 May 2026",
      name: "Dude Dude",
      email: "user@gmail.com",
      status: "Deactivated",
      role: "Customer",
    },
    {
      id: "#2",
      date: "19 May 2026",
      name: "John Doe",
      email: "john.doe@example.com",
      status: "Active",
      role: "Admin",
    },
    {
      id: "#3",
      date: "20 May 2026",
      name: "Sarah Chis",
      email: "sarah.c@gmail.com",
      status: "Pending",
      role: "Vendor",
    },
    {
      id: "#4",
      date: "22 May 2026",
      name: "Alex Rahman",
      email: "alex.rahman@yahoo.com",
      status: "Active",
      role: "Customer",
    },
    {
      id: "#5",
      date: "25 May 2026",
      name: "Emily Blunt",
      email: "emily.b@outlook.com",
      status: "Deactivated",
      role: "Moderator",
    },
    {
      id: "#6",
      date: "01 June 2026",
      name: "Michael Chang",
      email: "m.chang@company.com",
      status: "Active",
      role: "Manager",
    },
    {
      id: "#7",
      date: "03 June 2026",
      name: "Sophia Khan",
      email: "sophia.khan@hotmail.com",
      status: "Suspended",
      role: "Customer",
    },
    {
      id: "#8",
      date: "05 June 2026",
      name: "David Miller",
      email: "david.m@gmail.com",
      status: "Active",
      role: "Support",
    },
    {
      id: "#9",
      date: "08 June 2026",
      name: "Lisa Anderson",
      email: "lisa.a@techcorp.com",
      status: "Pending",
      role: "Developer",
    },
    {
      id: "#10",
      date: "10 June 2026",
      name: "Kabir Ahmed",
      email: "kabir.ahmed@gmail.com",
      status: "Active",
      role: "Customer",
    },
    {
      id: "#11",
      date: "11 June 2026",
      name: "Jessica Taylor",
      email: "jess.taylor@live.com",
      status: "Deactivated",
      role: "Editor",
    },
  ]);

  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const handleAdduser = (formData) => {
    const newID = `#${ordersData.length + 1}`;
    const today = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const newUser = {
      id: newID,
      date: today,
      name: formData.name,
      email: formData.email,
      status: formData.status,
      role: formData.role,
    };
    setOrdersData((prev) => [...prev, newUser]);
    setIsAddUserOpen(false);
  };

  const [isEditUserOpen, setIsEditUserOpen] = useState(false);
  const [selectedUserForEdit, setSelectedUserForEdit] = useState(null);
  const handleEditUser = (userId, formData) => {
    setOrdersData((prev) =>
      prev.map((user) =>
        user.id === userId ? { ...user, ...formData } : user,
      ),
    );
    setIsEditUserOpen(false);
    setSelectedUserForEdit(null);
  };
  const handleOpenEditModal = (user) => {
    setSelectedUserForEdit(user);
    setIsEditUserOpen(true);
  };
  const handleDeleteUser = (userId) => {
   
      const userToDelete = ordersData.find((user) => user.id === userId)
       toast(`Delete ${userToDelete.name}?`, {
      description: "Are you sure to delete this user",
      action: {
        label: "Delete",
        onClick: () => {
          setOrdersData((prev) => prev.filter((user) => user.id !== userId));
          toast.success(`${userToDelete.name} User Deleted SuccessFully`);
        },
      },
      cancel: {
        label: "Cancel",
        onClick: () => {},
      },
    });
    
  };

  const handleRowClick = (user) => {
    const cleanId = user.id.replace("#", "");
    navigate(`/user-profile/${cleanId}`, { state: { user } });
  };

  useEffect(() => {
    localStorage.setItem("usersData", JSON.stringify(ordersData));
  }, [ordersData]);

  const [sorting, setSorting] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  const filteredData = useMemo(() => {
    if (searchData.trim() !== "") {
      return ordersData.filter(
        (user) =>
          user.name.toLowerCase().includes(searchData.toLowerCase()) ||
          user.email.toLowerCase().includes(searchData.toLowerCase()),
      );
    }

    if (statusFilter === "All") return ordersData;
    return ordersData.filter(
      (user) => user.status.toLowerCase() === statusFilter.toLowerCase(),
    );
  }, [statusFilter, searchData, ordersData]);

  const columns = useMemo(
    () => [
      {
        accessorKey: "id",
        header: () => <div className="text-center">ID</div>,
        cell: (info) => <div className="text-center">{info.getValue()}</div>,
        size: 100,
      },
      {
        accessorKey: "name",
        header: () => <div className="text-center">Name</div>,
        cell: (info) => (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-semibold shrink-0">
              {info.getValue().substring(0, 2).toUpperCase()}
            </div>

            <span className="text-slate-900 dark:text-slate-200">
              {info.getValue()}
            </span>
          </div>
        ),
        size: 100,
      },
      {
        accessorKey: "email",
        header: "Emial",
        size: 200,
      },
      {
        accessorKey: "date",
        header: () => <div className="text-center">Date</div>,
        cell: (info) => <div className="text-center">{info.getValue()}</div>,
        size: 120,
      },
      {
        accessorKey: "status",
        header: () => <div className="text-center">Status</div>,
        cell: (info) => {
          const status = info.getValue();
          const statusColor = {
            Active:
              "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
            Pending:
              "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
            Deactivated:
              "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
            Suspended:
              "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
          };
          return (
            <div className="flex justify-center">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  statusColor[status] || "bg-gray-100 text-gray-800"
                }`}
              >
                {status}
              </span>
            </div>
          );
        },
        size: 120,
      },
      {
        accessorKey: "role",
        header: () => <div className="text-center">Role</div>,
        cell: (info) => <div className="text-center">{info.getValue()}</div>,
        size: 120,
      },
      {
        id: "actions",
        header: () => <div className="text-center">Action</div>,
        cell: (info) => {
          const user = info.row.original;
          return (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-2"
            >
              <button
                onClick={() => handleOpenEditModal(user)}
                className="p-2 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition"
                title="Edit User"
              >
                <Edit size={16} />
              </button>

              <button
                onClick={() => handleDeleteUser(user.id)}
                className="p-2 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-800 transition"
                title="Delete User"
              >
                <Trash2 size={16} />
              </button>
            </div>
          );
        },
        size: 100,
      },
    ],
    [],
  );

  return (
    <div className="bg-white dark:bg-slate-900 dark:text-white m-2 p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-6">
          <div className="relative flex">
            <button>
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
            </button>
            <input
              type="text"
              placeholder="Search Name/Email..."
              value={searchData}
              onChange={(e) => setSearchData(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-300 dark:focus:ring-slate-200"
            />
          </div>

          <StatusFilter
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            isFilterOpen={isFilterOpen}
            setIsFilterOpen={setIsFilterOpen}
          />
          <button
            onClick={() => setIsAddUserOpen(true)}
            className="border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-300 whitespace-nowrap"
          >
            <Plus size={18} /> Add
          </button>
        </div>

        <div>
          <Table columns={columns} data={filteredData} />
        </div>
      </div>

      <AddUser
        isOpen={isAddUserOpen}
        onClose={() => setIsAddUserOpen(false)}
        onAddUser={handleAdduser}
      />
      <EditUser
        isOpen={isEditUserOpen}
        onClose={() => setIsEditUserOpen(false)}
        onEditUser={handleEditUser}
        userData={selectedUserForEdit}
      />
    </div>
  );
};

export default User;
