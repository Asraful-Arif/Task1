import { Zap, ZapIcon, LayoutDashboardIcon, Users, User, CreditCard, History} from 'lucide-react'
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'


const iconMap = {
  LayoutDashboardIcon: LayoutDashboardIcon,
  Users: Users,
  User: User,
  CreditCard: CreditCard,
  History: History
}

const sideBerItems = [
  {
    id:"1",
    name:"Dashboard",
    icon:"LayoutDashboardIcon",
    label:"dashboard",
    active:true,
    badge:"new",
    path:"/"
  },
  {
    id: "2",
    name:"Users",
    icon: "Users",
    label: "users",
    active: false,
    path:"/users"

  },
  
  {
    id: "3",
    name:"Subscription",
    icon: "CreditCard",
    label: "subscription",
    active: false,
    path:"/subscription"
  },
  {
    id: "4",
    name:"Transactions",
    icon: "History", 
    label: "transactions", 
    active: false,
    path:"/transactions"
  }
]


const Sideber = () => {
  const navigate = useNavigate()
  const location = useLocation()
  return (
    <div className='w-16  md:w-56 lg:w-72 transition duration-300 ease-in-out bg-white/80 dark:bg-slate-500/80 backdrop-blur-xl flex flex-col border-r border-slate-400/50 dark:border-slate-600 relative z-10'>
      
      <div className='p-6 border-b border-slate-400 dark:border-slate-200'>
        <div className='flex justify-center items-center space-x-2'>
          <div className='w-10 h-10 bg-linear-to-r from-blue-500 to-purple-500 flex justify-center items-center rounded-lg shadow-xl'>
            <ZapIcon/>
          </div>
          <div className='hidden md:flex flex-col justify-center'>
            <h1 className='text-xl font-bold text-slate-700 dark:text-white'>SamWorld</h1>
            <p className='text-sm text-slate-400 dark:text-slate-200'>Admin panel</p>
          </div>
        </div>
      </div>
      
      <nav className='flex-1 space-y-3 overflow-y-hidden'>
       {
        sideBerItems.map((item) => {
          const IconComponent = iconMap[item.icon]
           const isActive = location.pathname === item.path
          return(
            <div key={item.id} onClick={() =>navigate(item.path )} >
              
            <button className={`w-full flex justify-between items-center p-3 rounded-lg transition ease-in-out duration-300 ${
                    isActive 
                      ? 'bg-slate-300 dark:bg-slate-700 shadow-md' // 
                      : 'hover:bg-slate-200 dark:hover:bg-slate-600'  
                  }`}>
              <div className='flex justify-center items-center space-x-3'>
                <IconComponent size={20} />
                <span className='hidden md:inline text-xl font-semibold text-slate-700 dark:text-slate-100'>{item.name}</span>
                {
                  item.badge && (
                    <span className=' hidden md:inline p-1 bg-linear-to-r from-blue-500 to-purple-500 text-sm rounded-lg '>{item.badge}</span>
                
                  )
                }
              </div>
            </button>
          </div>
          )

        })
       }
      </nav>
     
      <div className='p-4 border-t  border-slate-400 dark:border-slate-200'>
        <div className='flex space-x-2 justify-center items-center'>
          <div className='w-10 h-10 rounded-lg '>
            <img src=" /image/1.jpg" alt="user" className='w-8 h-8 rounded-full'/>
          </div>
          <div className=' hidden lg:flex flex-col justify-center  '>
            <h1 className='text-xl font-bold text-slate-700 dark:text-white'>Asraful Arif</h1>
            <p className='text-sm text-slate-400 dark:text-slate-200'>Administretor</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sideber