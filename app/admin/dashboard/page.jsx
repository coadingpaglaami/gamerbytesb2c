// 'use client'

// import React, { useState } from 'react';
// import { FiActivity, FiDollarSign, FiShoppingBag, FiCheckCircle, FiUser, FiStar } from 'react-icons/fi';

// import { Bar, Line } from 'react-chartjs-2';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js';

// // Register ChartJS components
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend
// );

// export default function Dashboard() {
//   const [timeRange, setTimeRange] = useState('weekly');

//   // Sample data
//   const revenueData = [20, 40, 30, 50, 45, 60, 70, 78];
//   const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];

//   const activities = [
//     { type: 'order', user: 'Sundar Pichai', item: '', time: '2 Hours ago' },
//     { type: 'return', user: 'Sundar Pichai', item: 'Red Cola', time: '2 Hours ago' },
//     { type: 'review', user: 'Lucky', item: 'Cake', time: '2 Hours ago' },
//     { type: 'review', user: 'Lucky', item: 'HOT Chips', time: '3 Hours ago' },
//   ];

//   const bestSellers = [
//     { name: 'GamerBytes Energy (house brand)', sold: 312, revenue: 1254 },
//     { name: 'G-Fuel cans', sold: 124, revenue: 1254 },
//     { name: 'Red Bull gamer edition', sold: 455, revenue: 1254 },
//     { name: 'Hot chocolate kits', sold: 106, revenue: 1254 },
//   ];

//   return (
//     <div className='text-white'>
//       {/* Header with time range toggle */}
//       <div className='flex justify-end items-center mb-6'>
//         <div className='flex bg-gray-800 rounded-lg p-1'>
//           {['weekly', 'monthly', 'yearly'].map((range) => (
//             <button
//               key={range}
//               className={`px-3 py-1 rounded-md text-sm ${timeRange === range ? 'bg-primary' : 'hover:bg-gray-700'}`}
//               onClick={() => setTimeRange(range)}
//             >
//               {range.charAt(0).toUpperCase() + range.slice(1)}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Stats cards */}
//       <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
//         <StatCard
//           icon={<FiDollarSign size={24} />}
//           title="Total Income"
//           value="$12,500"
//           change="12% from last month"
//           positive
//         />
//         <StatCard
//           icon={<FiShoppingBag size={24} />}
//           title="Total Sales"
//           value="1,254"
//           change="8% from last month"
//           positive
//         />
//         <StatCard
//           icon={<FiCheckCircle size={24} />}
//           title="Order Completed"
//           value="98%"
//           change="2% from last month"
//           positive
//         />
//         <StatCard
//           icon={<FiUser size={24} />}
//           title="New Customers"
//           value="245"
//           change="5% from last month"
//           positive
//         />
//       </div>

//       {/* Main content area */}
//       <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6'>
//         {/* Revenue graph */}
//         <div className='lg:col-span-2 bg-gray-800 p-4 rounded-lg'>
//           <div className='flex justify-between items-start mb-4'>
//             <div>
//               <h5 className='text-lg font-semibold mb-1'>Revenue</h5>
//               <p className='text-2xl font-bold'>$78k</p>
//               <p className='text-green-500 text-sm'>15% Growth</p>
//             </div>
//           </div>

//           <div className='h-64'>
//             <Bar
//               data={{
//                 labels: months,
//                 datasets: [{
//                   label: 'Revenue',
//                   data: revenueData,
//                   backgroundColor: '#7C13B8',
//                   borderRadius: 10
//                 }]
//               }}
//               options={{
//                 responsive: true,
//                 maintainAspectRatio: false,
//                 scales: {
//                   y: {
//                     beginAtZero: true,
//                     ticks: {
//                       callback: function (value) {
//                         return '$' + value + 'k';
//                       }
//                     },
//                     grid: {
//                       color: 'rgba(255, 255, 255, 0.1)'
//                     }
//                   },
//                   x: {
//                     grid: {
//                       display: false
//                     }
//                   }
//                 },
//                 plugins: {
//                   legend: {
//                     display: false
//                   }
//                 }
//               }}
//             />
//           </div>
//         </div>

//         {/* Recent activity */}
//         <div className='bg-gray-800 p-4 rounded-lg'>
//           <h5 className='text-lg font-semibold mb-4'>Recent activity</h5>
//           <div className='space-y-4'>
//             {activities.map((activity, index) => (
//               <div key={index} className='flex items-start'>
//                 <div className={`p-2 rounded-full mr-3 ${getActivityColor(activity.type)}`}>
//                   {getActivityIcon(activity.type)}
//                 </div>
//                 <div>
//                   <p className='text-sm'>
//                     {getActivityText(activity)}
//                   </p>
//                   <p className='text-xs text-gray-400'>{activity.time}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Bottom section */}
//       <div className='grid grid-cols-1 lg:grid-cols-5 gap-6'>
//         {/* Best selling products - takes 3/5 (60%) on lg screens */}
//         <div className='lg:col-span-3 bg-gray-800 p-4 rounded-lg'>
//           <h5 className='text-lg font-semibold mb-4'>Best Selling Product</h5>
//           <div className='space-y-4'>
//             {bestSellers.map((product, index) => (
//               <div key={index} className='flex justify-between items-center'>
//                 <div>
//                   <p>{product.name}</p>
//                   <p className='text-sm text-gray-400'>{product.sold} Sold</p>
//                 </div>
//                 <p>${product.revenue}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Visitors graph - takes 2/5 (40%) on lg screens */}
//         <div className='lg:col-span-2 bg-gray-800 p-4 rounded-lg'>
//           <div className='flex justify-between items-center mb-4'>
//             <h5 className='text-lg font-semibold'>Visitors</h5>
//             <div className='text-sm'>
//               <span className='font-bold'>1,254</span> this week
//             </div>
//           </div>
//           <div className='h-72'>
//             <Line
//               data={{
//                 labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
//                 datasets: [{
//                   label: 'Visitors',
//                   data: [120, 190, 170, 220, 180, 250, 142],
//                   borderColor: '#7C13B8',
//                   backgroundColor: 'rgba(124, 19, 184, 0.1)',
//                   tension: 0.3,
//                   fill: true
//                 }]
//               }}
//               options={{
//                 responsive: true,
//                 maintainAspectRatio: false,
//                 scales: {
//                   y: {
//                     beginAtZero: true,
//                     grid: {
//                       color: 'rgba(255, 255, 255, 0.1)'
//                     }
//                   },
//                   x: {
//                     grid: {
//                       display: false
//                     }
//                   }
//                 },
//                 plugins: {
//                   legend: {
//                     display: false
//                   }
//                 }
//               }}
//             />
//           </div>
//           <div className='flex gap-2 justify-start items-center mt-4'>
//             <span className='p-2 rounded-full bg-green-500'></span>
//           <p className='!text-sm'>19 current visitors</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Helper component for stat cards
// function StatCard({ icon, title, value, change, positive }) {
//   return (
//     <div className='bg-gray-800 p-4 rounded-lg'>
//       <div className='flex justify-between'>
//         <div>
//           <p className='text-gray-400 text-sm'>{title}</p>
//           <p className='text-xl font-bold my-1'>{value}</p>
//           <p className={`text-xs ${positive ? 'text-green-500' : 'text-red-500'}`}>
//             {change}
//           </p>
//         </div>
//         <div className='p-2 bg-primary rounded-lg h-fit'>
//           {icon}
//         </div>
//       </div>
//     </div>
//   );
// }

// // Helper functions for activity items
// function getActivityIcon(type) {
//   switch (type) {
//     case 'order': return <FiShoppingBag size={16} />;
//     case 'return': return <FiActivity size={16} />;
//     case 'review': return <FiStar size={16} />;
//     default: return <FiActivity size={16} />;
//   }
// }

// function getActivityColor(type) {
//   switch (type) {
//     case 'order': return 'bg-blue-600';
//     case 'return': return 'bg-red-600';
//     case 'review': return 'bg-yellow-600';
//     default: return 'bg-gray-600';
//   }
// }

// function getActivityText(activity) {
//   switch (activity.type) {
//     case 'order':
//       return `New order received from ${activity.user}`;
//     case 'return':
//       return `${activity.user} returned ${activity.item}`;
//     case 'review':
//       return `New review from ${activity.user} on ${activity.item}`;
//     default:
//       return activity.text || '';
//   }
// }
"use client";

import React, { useEffect, useState } from "react";
import {
  FiDollarSign,
  FiShoppingBag,
  FiCheckCircle,
  FiUser,
} from "react-icons/fi";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { BASE_API_URL } from "@/utils/static";
import { getTokens } from "@/utils/cookies";

// Register ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [timeRange, setTimeRange] = useState("weekly");
  const [loading, setLoading] = useState(true);
  const access_token = getTokens().access_token;

  useEffect(() => {
    async function fetchDashboard() {
      setLoading(true);
      try {
        const res = await fetch(
          `${BASE_API_URL}api/dashboard/overview/?period=${timeRange}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${access_token}`,
              "Content-Type": "application/json",
            },
          }
        );
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error("Error fetching dashboard:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, [timeRange]);

  if (loading) return <p className="text-white">Loading...</p>;
  if (!data)
    return <p className="text-red-500">Failed to load dashboard data</p>;

  // Format chart data
  const revenueLabels = data?.revenue_trend?.map((item) =>
    new Date(item.period).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  );
  const revenueData = data?.revenue_trend?.map((item) => item.total_revenue);

  const visitorLabels = data?.visitors_trend?.map((item) =>
    new Date(item.period).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  );
  const visitorData = data?.visitors_trend?.map((item) => item.visitors);

  return (
    <div className="text-white">
      {/* Header with time range toggle */}
      <div className="flex justify-end items-center mb-6">
        <div className="flex bg-gray-800 rounded-lg p-1">
          {["weekly", "monthly", "yearly"].map((range) => (
            <button
              key={range}
              className={`px-3 py-1 rounded-md text-sm ${
                timeRange === range ? "bg-primary" : "hover:bg-gray-700"
              }`}
              onClick={() => setTimeRange(range)}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={<FiDollarSign size={24} />}
          title="Total Income"
          value={`$${data?.total_income?.toLocaleString()}`}
          positive
        />
        <StatCard
          icon={<FiShoppingBag size={24} />}
          title="Total Sales"
          value={data.total_sales}
          positive
        />
        <StatCard
          icon={<FiCheckCircle size={24} />}
          title="Orders Completed"
          value={data?.total_orders_completed}
          positive
        />
        <StatCard
          icon={<FiUser size={24} />}
          title="New Customers"
          value={data?.total_new_customers}
          positive
        />
      </div>

      {/* Main content area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Revenue graph */}
        <div className="lg:col-span-2 bg-gray-800 p-4 rounded-lg">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h5 className="text-lg font-semibold mb-1">Revenue</h5>
              <p className="text-2xl font-bold">
                ${data?.total_income?.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="h-64">
            <Bar
              data={{
                labels: revenueLabels,
                datasets: [
                  {
                    label: "Revenue",
                    data: revenueData,
                    backgroundColor: "#7C13B8",
                    borderRadius: 10,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: function (value) {
                        return "$" + value;
                      },
                    },
                    grid: { color: "rgba(255, 255, 255, 0.1)" },
                  },
                  x: { grid: { display: false } },
                },
                plugins: { legend: { display: false } },
              }}
            />
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-gray-800 p-4 rounded-lg">
          <h5 className="text-lg font-semibold mb-4">Recent Orders</h5>
          <div className="space-y-4">
            {data?.recent_activity?.recent_orders?.map((order) => (
              <div key={order.id} className="flex justify-between items-center">
                <div>
                  <p className="text-sm">#{order.order_number}</p>
                  <p className="text-xs text-gray-400">{order.user__email}</p>
                </div>
                <p className="text-sm font-semibold">${order.total_amount}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Best selling products */}
        <div className="lg:col-span-3 bg-gray-800 p-4 rounded-lg">
          <h5 className="text-lg font-semibold mb-4">Best Selling Products</h5>
          <div className="space-y-4">
            {data?.best_selling_products?.map((product) => (
              <div
                key={product.product__id}
                className="flex justify-between items-center"
              >
                <div>
                  <p>{product.product__title}</p>
                  <p className="text-sm text-gray-400">
                    {product.total_sold} Sold
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visitors graph */}
        <div className="lg:col-span-2 bg-gray-800 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-lg font-semibold">Visitors</h5>
          </div>
          <div className="h-72">
            <Line
              data={{
                labels: visitorLabels,
                datasets: [
                  {
                    label: "Visitors",
                    data: visitorData,
                    borderColor: "#7C13B8",
                    backgroundColor: "rgba(124, 19, 184, 0.1)",
                    tension: 0.3,
                    fill: true,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true,
                    grid: { color: "rgba(255, 255, 255, 0.1)" },
                  },
                  x: { grid: { display: false } },
                },
                plugins: { legend: { display: false } },
              }}
            />
          </div>
          <div className="flex gap-2 justify-start items-center mt-4">
            <span className="p-2 rounded-full bg-green-500"></span>
            <p className="!text-sm">{visitorData[visitorData.length-1]} total visitors</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// StatCard Component
function StatCard({ icon, title, value, change, positive }) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <div className="flex justify-between">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <p className="text-xl font-bold my-1">{value}</p>
          {change && (
            <p
              className={`text-xs ${
                positive ? "text-green-500" : "text-red-500"
              }`}
            >
              {change}
            </p>
          )}
        </div>
        <div className="p-2 bg-primary rounded-lg h-fit">{icon}</div>
      </div>
    </div>
  );
}
