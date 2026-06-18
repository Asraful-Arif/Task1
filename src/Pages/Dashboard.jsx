import { DollarSign, Eye, ShoppingCart, Users } from 'lucide-react'
import BerChart from '../components/BerChart'
import DonutChart from '../components/DonutChart'
import OrderTable from '../components/OrderTable'
import State from '../components/State'

const states = [
    {
      icon: DollarSign,
      title: 'Total Revenue',
      value: '$124,563',
      percentage: 12.5,
      isPositive: true,
      color: 'bg-green-500'
    },
    {
      icon: Users,
      title: 'Active Users',
      value: '$8,549',
      percentage: 8.2,
      isPositive: true,
      color: 'bg-blue-500'
    },
    {
      icon: ShoppingCart,
      title: 'Total Orders',
      value: '$2,847',
      percentage: 15.3,
      isPositive: true,
      color: 'bg-purple-500'
    },
    {
      icon: Eye,
      title: 'Page Views',
      value: '$45,892',
      percentage: 2.1,
      isPositive: false,
      color: 'bg-orange-500'
    }
  ]

const Dashboard = () => {
  return (
     <div className='p-6 space-y-2 m-2'>
      
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2'>
        {states.map((state, index) => (
          <State key={index} {...state} />
        ))}
      </div>

      
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-2 '>
        
        <div className='lg:col-span-2'>
          <BerChart />
        </div>
        
     
        <div>
          <DonutChart />
        </div>
      </div>

      
      <div className='w-full'>
        <OrderTable />
      </div>
    </div>
  )
}

export default Dashboard