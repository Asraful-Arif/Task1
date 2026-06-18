import React, { useState } from 'react';
import { Check, X, Download, AlertCircle } from 'lucide-react';
import BillingTable from '../components/BillingTable';



export default function Subscription() {
  
  const currentPlan = {
    name: 'Professional',
    price: 299,
    status: 'active',
    renewalDate: '2026-07-12',
    features: ['Unlimited Users', 'Priority Support', 'Advanced Analytics', 'Custom Integrations']
  };


  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 99,
      description: 'For individuals and small teams',
      features: [
        { name: 'Up to 5 Users', included: true },
        { name: 'Basic Support', included: true },
        { name: 'Standard Analytics', included: false },
        { name: 'Custom Integrations', included: false },
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 299,
      description: 'Perfect for growing businesses and power users',
      features: [
        { name: 'Unlimited Users', included: true },
        { name: 'Priority Support', included: true },
        { name: 'Advanced Analytics', included: true },
        { name: 'Custom Integrations', included: false },
      ],
      current: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 999,
      description: 'For large-scale organizations with advanced needs',
      features: [
        { name: 'Unlimited Users', included: true },
        { name: 'Dedicated Support', included: true },
        { name: 'Advanced Analytics', included: true },
        { name: 'Custom Integrations', included: true },
      ]
    }
  ];

  const [selectedPlan, setSelectedPlan] = useState('professional');

  const handleUpgrade = (planId) => {
    alert(`${planId} Initializing payment process...`);
   
  };

  return (
    <div className="p-6 bg-linear-to-br  dark:bg-gray-900 min-h-screen">
     
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Subscription</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Control Your Subscription and see Billing</p>
      </div>

     
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8 border-l-4 border-green-500">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Current Plan</h2>
            <p className="text-4xl font-bold text-gray-900 dark:text-white mt-2">{currentPlan.name}</p>
            <p className="text-2xl text-gray-900 dark:text-white font-semibold mt-2">${currentPlan.price}<span className="text-lg text-gray-600 dark:text-gray-400">/month</span></p>
            
            <div className="mt-4">
              <span className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
                 Active
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-3">Included Features</h3>
            <ul className="space-y-2">
              {currentPlan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold">Next billing date:</span> {new Date(currentPlan.renewalDate).toLocaleDateString('en-US')}
          </p>
        </div>
      </div>

      {/* Plans Comparison */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Available Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-all ${
                plan.current ? 'ring-2 ring-slate-500 transform scale-105' : ''
              }`}
            >
              
              <div className={`p-6 ${plan.current ? 'bg-blue-50 dark:bg-blue-900' : 'bg-gray-50 dark:bg-gray-700'}`}>
                {plan.current && (
                  <div className="mb-3">
                    <span className="inline-block bg-slate-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Current Plan
                    </span>
                  </div>
                )}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{plan.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{plan.description}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-4">
                  ${plan.price}
                  <span className="text-lg text-gray-600 dark:text-gray-400">/month</span>
                </p>
              </div>

              {/* Features List */}
              <div className="p-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 mr-3 shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300 dark:text-gray-600 mr-3 shrink-0 mt-0.5" />
                      )}
                      <span className={feature.included ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400 dark:text-gray-500'}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button
                  onClick={() => handleUpgrade(plan.id)}
                  disabled={plan.current}
                  className={`w-full mt-6 py-2 px-4 rounded-lg font-semibold transition-all ${
                    plan.current
                      ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                      : 'bg-green-400 hover:bg-blue-700 text-white'
                  }`}
                >
                  {plan.current ? 'Current Plan' : plan.price > currentPlan.price ? 'Upgrade Now' : 'Downgrade'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Billing History Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Billing History</h2>
        <BillingTable />
      </div>
    </div>
  );
}
