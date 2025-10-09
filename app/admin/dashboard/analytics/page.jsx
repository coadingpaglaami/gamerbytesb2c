'use client'
import React, { useEffect, useState } from 'react';
import { FiArrowUpRight, FiUsers, FiShoppingBag, FiGlobe } from 'react-icons/fi';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { getTokens } from '@/utils/cookies';
import { BASE_API_URL } from '@/utils/static';
 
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
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = getTokens().access_token;
 
  const fetchAnalytics = async (filter) => {
    try {
      setLoading(true);
      const response = await fetch(
        `${BASE_API_URL}api/dashboard/analytics/?filter=${filter}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      const data = await response.json();
      setAnalyticsData(data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => {
    fetchAnalytics(timeRange);
  }, [timeRange]);
 
  if (loading || !analyticsData) {
    return (
      <div className="bg-gray-900 min-h-screen p-6 text-white flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }
 
  // User Growth Data
  const userGrowthData = {
    labels: analyticsData.user_growth.growth_data.map(item => item.period),
    datasets: [
      {
        label: 'New Users',
        data: analyticsData.user_growth.growth_data.map(item => item.count),
        backgroundColor: '#41E3E6',
        borderRadius: 6
      }
    ]
  };
 
  // Order Statistics Data
  const orderStats = analyticsData.order_statistics;
  const totalOrders = orderStats.completed + orderStats.pending + orderStats.processing + orderStats.cancelled;
  const orderStatsData = {
    labels: ['Completed', 'Pending', 'Processing', 'Cancelled'],
    datasets: [
      {
        data: [
          totalOrders > 0 ? Math.round((orderStats.completed / totalOrders) * 100) : 0,
          totalOrders > 0 ? Math.round((orderStats.pending / totalOrders) * 100) : 0,
          totalOrders > 0 ? Math.round((orderStats.processing / totalOrders) * 100) : 0,
          totalOrders > 0 ? Math.round((orderStats.cancelled / totalOrders) * 100) : 0
        ],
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
  const customerSeg = analyticsData.customer_segmentation;
  const totalCustomers = customerSeg.new + customerSeg.returning;
  const customerSegData = {
    labels: ['New Customers', 'Returning Customers'],
    datasets: [
      {
        data: [
          totalCustomers > 0 ? Math.round((customerSeg.new / totalCustomers) * 100) : 0,
          totalCustomers > 0 ? Math.round((customerSeg.returning / totalCustomers) * 100) : 0
        ],
        backgroundColor: [
          '#41E3E6',
          '#963EC8'
        ],
        borderWidth: 0
      }
    ]
  };
 
  // Top Selling Products
  const topProducts = analyticsData.top_products.map(product => ({
    name: product.title,
    category: product.rating,
    sold: product.quantity_sold
  }));
 
  // Customers by Location
  const customersByLocation = analyticsData.customer_by_country;
 
  // Calculate growth percentage
  const growthData = analyticsData.user_growth.growth_data;
  const currentCount = growthData[growthData.length - 1]?.count || 0;
  const previousCount = growthData[growthData.length - 2]?.count || 0;
  const growthPercentage = previousCount > 0
    ? Math.round(((currentCount - previousCount) / previousCount) * 100)
    : 0;
 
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
                <p className="text-2xl font-bold mr-3">{analyticsData.user_growth.total}</p>
                <div className={`flex items-center ${growthPercentage >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  <FiArrowUpRight className="mr-1" />
                  <span>{Math.abs(growthPercentage)}% {growthPercentage >= 0 ? 'growth' : 'decline'}</span>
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
              {topProducts.length > 0 ? topProducts.map((product, index) => (
                <div key={index} className="flex justify-between items-center p-3 hover:bg-gray-700 rounded-lg transition">
                  <div>
                    <p className="font-medium !text-sm">{product.name}</p>
                    <p className="text-sm text-gray-400">{product.category}</p>
                  </div>
                  <div className="bg-[#41E3E6]/10 text-[#41E3E6] px-3 py-1 rounded-full text-sm">
                    {product.sold} sold
                  </div>
                </div>
              )) : (
                <p className="text-gray-400 text-sm">No products data available</p>
              )}
            </div>
          </div>
 
          {/* Customers by Location */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="!text-lg font-semibold">Customers by Location</h2>
              <FiGlobe className="text-[#41E3E6]" />
            </div>
            <div className="space-y-3">
              {customersByLocation.length > 0 ? customersByLocation.map((location, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-700 rounded-lg transition">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center mr-3">
                      <span className="text-xs">{location.country?.substring(0, 2) || 'N/A'}</span>
                    </div>
                    <span>{location.country || 'Unknown'}</span>
                  </div>
                  <span className="font-medium">{location.count?.toLocaleString() || 0}</span>
                </div>
              )) : (
                <p className="text-gray-400 text-sm">No location data available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default AnalyticsDashboard;