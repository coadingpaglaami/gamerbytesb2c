'use client'
import React, { useState } from 'react';
import { FiArrowUpRight, FiUsers, FiShoppingBag, FiGlobe } from 'react-icons/fi';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('weekly');

  // User Growth Data
  const userGrowthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'New Users',
        data: [4500, 5200, 6100, 7200, 8300, 9500, 11000],
        backgroundColor: '#41E3E6',
        borderRadius: 6
      }
    ]
  };

  // Order Statistics Data
  const orderStatsData = {
    labels: ['Completed', 'Pending', 'Processing', 'Cancelled'],
    datasets: [
      {
        data: [65, 15, 12, 8],
        backgroundColor: [
          '#41E3E6',
          '#963EC8',
          '#3B82F6',
          '#EF4444'
        ],
        borderWidth: 0
      }
    ]
  };

  // Customer Segmentation Data
  const customerSegData = {
    labels: ['New Customers', 'Returning Customers'],
    datasets: [
      {
        data: [45, 55],
        backgroundColor: [
          '#41E3E6',
          '#963EC8'
        ],
        borderWidth: 0
      }
    ]
  };

  // Top Selling Products
  const topProducts = [
    { name: 'Wireless Headphones', category: 'Electronics', sold: 145 },
    { name: 'Smart Watch', category: 'Wearables', sold: 982 },
  ];

  // Customers by Location
  const customersByLocation = [
    { country: 'United States', count: 24500 },
    { country: 'United Kingdom', count: 12800 },
    { country: 'Germany', count: 9800 },
    { country: 'France', count: 7600 },
    { country: 'Canada', count: 6200 }
  ];

  return (
    <div className="bg-gray-900 min-h-screen p-6 text-white">
      <div className="max-w-[1920px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="!text-2xl font-bold">Analytics Dashboard</h1>
          <div className="flex bg-gray-800 rounded-lg p-1">
            {['weekly', 'monthly', 'yearly'].map((range) => (
              <button
                key={range}
                className={`px-4 py-1 rounded-md text-sm ${timeRange === range ? 'bg-[#41E3E6] text-gray-900' : 'hover:bg-gray-700'}`}
                onClick={() => setTimeRange(range)}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* User Growth Section */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6 border border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h2 className="!text-lg font-semibold mb-1">User Growth</h2>
              <div className="flex items-center">
                <p className="text-2xl font-bold mr-3">78K</p>
                <div className="flex items-center text-green-500">
                  <FiArrowUpRight className="mr-1" />
                  <span>25% growth</span>
                </div>
              </div>
            </div>
          </div>
          <div className="h-64">
            <Bar
              data={userGrowthData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true,
                    grid: {
                      color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                      callback: function(value) {
                        return (value / 1000) + 'K';
                      }
                    }
                  },
                  x: {
                    grid: {
                      display: false
                    }
                  }
                },
                plugins: {
                  legend: {
                    display: false
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Order Statistics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h2 className="!text-lg font-semibold mb-6">Order Statistics</h2>
            <div className="flex flex-col md:flex-row items-center">
              <div className="w-48 h-48 md:mr-8 mb-6 md:mb-0">
                <Pie
                  data={orderStatsData}
                  options={{
                    plugins: {
                      legend: {
                        display: false
                      }
                    }
                  }}
                />
              </div>
              <div className="space-y-4">
                {orderStatsData.labels.map((label, index) => (
                  <div key={label} className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: orderStatsData.datasets[0].backgroundColor[index] }}
                    ></div>
                    <span className="text-sm text-gray-300 mr-2">{label}:</span>
                    <span className="text-sm font-medium">
                      {orderStatsData.datasets[0].data[index]}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Customer Segmentation */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h2 className="!text-lg font-semibold mb-6">Customer Segmentation</h2>
            <div className="flex flex-col md:flex-row items-center">
              <div className="w-48 h-48 md:mr-8 mb-6 md:mb-0">
                <Pie
                  data={customerSegData}
                  options={{
                    plugins: {
                      legend: {
                        display: false
                      }
                    }
                  }}
                />
              </div>
              <div className="space-y-4">
                {customerSegData.labels.map((label, index) => (
                  <div key={label} className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: customerSegData.datasets[0].backgroundColor[index] }}
                    ></div>
                    <span className="text-sm text-gray-300 mr-2">{label}:</span>
                    <span className="text-sm font-medium">
                      {customerSegData.datasets[0].data[index]}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Selling Products */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="!text-lg font-semibold">Top Selling Products</h2>
              <FiShoppingBag className="text-[#41E3E6]" />
            </div>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex justify-between items-center p-3 hover:bg-gray-700 rounded-lg transition">
                  <div>
                    <p className="font-medium !text-sm">{product.name}</p>
                    <p className="text-sm text-gray-400">{product.category}</p>
                  </div>
                  <div className="bg-[#41E3E6]/10 text-[#41E3E6] px-3 py-1 rounded-full text-sm">
                    {product.sold} sold
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Customers by Location */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="!text-lg font-semibold">Customers by Location</h2>
              <FiGlobe className="text-[#41E3E6]" />
            </div>
            <div className="space-y-3">
              {customersByLocation.map((location, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-700 rounded-lg transition">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center mr-3">
                      <span className="text-xs">{location.country.substring(0, 2)}</span>
                    </div>
                    <span>{location.country}</span>
                  </div>
                  <span className="font-medium">{location.count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;