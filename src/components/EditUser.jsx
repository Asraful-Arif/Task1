import { X } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"

const EditUser = ({isOpen,onClose,onEditUser,userData}) => {
   const navigate = useNavigate()
  const [formData,setFormData] = useState({
    name: "",
    email: "",
    status: "Active",
    role: "Customer",
  })
   useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || "",
        email: userData.email || "",
        status: userData.status || "Active",
        role: userData.role || "Customer",
      })
    }
  }, [userData, isOpen])
  const handleInputChange = (e) => {
    const {name,value} = e.target;
    setFormData((prev) =>({
      ...prev,
      [name]:value,
    }))

  }
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Please enter Your name and Email");
      return;
    }
    onEditUser(userData.id,formData)
    setFormData({
       name: "",
      email: "",
      status: "Active",
      role: "Customer",
    })

  
  }
  const handleCancel = () => {
  onClose();  
  
  
  setTimeout(() => {
    navigate("/users");  
  }, 300);
};
  if (!isOpen) return null;
  return (
    <div className='fixed inset-0 bg-slate-200 bg-opacity-50 flex items-center justify-center z-50'>
      <div className='bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 w-96 max-w-full mx-4'>
        <div className='flex justify-between items-center mb-4'>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
           Edit User
          </h2>
          <button
            onClick={handleCancel}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition"
          >
            <X size={24} />
          </button>
        </div>
        {/* Form */}
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter Name"
              className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition"
            /></div>
            <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="email@example.com"
              className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 dark:text-white transition"
            >
              <option value="Active" className='hover:bg-slate-200 hover:dark:bg-slate-100'> Active</option>
              <option value="Pending" className='hover:bg-slate-200 hover:dark:bg-slate-100'>Pending</option>
              <option value="Deactivated" className='hover:bg-slate-200 hover:dark:bg-slate-100'> Deactivated</option>
              <option value="Suspended" className='hover:bg-slate-200 hover:dark:bg-slate-100'>  Suspended</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              👨 Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition"
            >
              <option value="Customer"> Customer</option>
              <option value="Admin"> Admin</option>
              <option value="Vendor"> Moderator</option>
              <option value="Manager"> Manager</option>
              <option value="Support"> Support</option>
              <option value="Developer"> Developer</option>
              <option value="Editor"> Editor</option>
            </select>
          </div>
          <div className="flex gap-2 pt-4">
           
            <button
              type="submit"
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition duration-200 shadow-sm hover:shadow-md"
            >
              Edit Now
            </button>

            
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-medium py-2 rounded-lg transition duration-200"
            >
              Cancle
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditUser