'use client'
import React, { useState, useEffect } from 'react';
import { FiMessageSquare, FiUserCheck, FiTrendingUp, FiPlus, FiSearch, FiChevronDown, FiEdit, FiTrash2, FiSave, FiX, FiClock } from 'react-icons/fi';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function ChatbotTraining() {
  const [category, setCategory] = useState('');
  const [context, setContext] = useState('');
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [keywords, setKeywords] = useState('');
  const [conversations, setConversations] = useState([]);
  const [previousConversations, setPreviousConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previousLoading, setPreviousLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    category: '',
    context: '',
    question: '',
    response: '',
    keywords: ''
  });

  // Sample data for charts
  const conversationData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Conversations',
        data: [120, 190, 170, 220, 180, 250],
        backgroundColor: '#41E3E6',
        borderRadius: 6
      }
    ]
  };

  // Fetch training conversations (simulated)
  const fetchConversations = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Sample data - in real app, this would come from your API
      const sampleConversations = [
        {
          id: 1,
          user: "Do you offer bulk pricing?",
          bot: "Yes! Bulk discounts are available. Want a custom quote?",
          category: "Pricing",
          context: "Wholesale",
          keywords: "bulk, pricing, discount, wholesale",
          date: "2023-10-15"
        },
        {
          id: 2,
          user: "Can I get a product catalog?",
          bot: "Sure! Click here to view or download our full catalog.",
          category: "Information",
          context: "Product",
          keywords: "catalog, products, download",
          date: "2023-10-14"
        },
        {
          id: 3,
          user: "Is shipping available to Europe?",
          bot: "Absolutely! We ship globally including Europe.",
          category: "Shipping",
          context: "International",
          keywords: "shipping, europe, international",
          date: "2023-10-13"
        },
        {
          id: 4,
          user: "What's your return policy?",
          bot: "We offer 30-day returns. Here are the details...",
          category: "Policy",
          context: "Returns",
          keywords: "return, policy, refund",
          date: "2023-10-12"
        }
      ];
      
      setConversations(sampleConversations);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch previous conversation history (simulated)
  const fetchPreviousConversations = async () => {
    setPreviousLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Sample previous conversation data
      const samplePreviousConversations = [
        {
          id: 101,
          user: "How do I place a wholesale order?",
          bot: "You can place wholesale orders through our portal or contact our sales team directly.",
          timestamp: "2 hours ago",
          status: "resolved",
          sentiment: "positive"
        },
        {
          id: 102,
          user: "What's the minimum order quantity?",
          bot: "Our minimum order quantity is 50 units per product. Would you like to discuss specifics?",
          timestamp: "5 hours ago",
          status: "resolved",
          sentiment: "neutral"
        },
        {
          id: 103,
          user: "Do you have product customization options?",
          bot: "Yes, we offer various customization options. Let me connect you with our customization specialist.",
          timestamp: "1 day ago",
          status: "in progress",
          sentiment: "positive"
        },
        {
          id: 104,
          user: "I need help with my recent order #12345",
          bot: "I'll look up your order details. Can you please provide your email associated with the order?",
          timestamp: "2 days ago",
          status: "unresolved",
          sentiment: "negative"
        },
        {
          id: 105,
          user: "Are your products eco-friendly?",
          bot: "Yes, we prioritize sustainability. Our products are made from recycled materials and we follow eco-friendly manufacturing processes.",
          timestamp: "3 days ago",
          status: "resolved",
          sentiment: "positive"
        }
      ];
      
      setPreviousConversations(samplePreviousConversations);
    } catch (error) {
      console.error('Error fetching previous conversations:', error);
    } finally {
      setPreviousLoading(false);
    }
  };

  useEffect(() => {
    fetchConversations();
    fetchPreviousConversations();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Simulate API call to add training data
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newConversation = {
        id: Date.now(),
        user: question,
        bot: response,
        category,
        context,
        keywords,
        date: new Date().toISOString().split('T')[0]
      };
      
      setConversations(prev => [newConversation, ...prev]);
      
      // Reset form
      setQuestion('');
      setResponse('');
      setKeywords('');
      setCategory('');
      setContext('');
      
    } catch (error) {
      console.error('Error adding training data:', error);
    }
  };

  const handleEdit = (conversation) => {
    setEditingId(conversation.id);
    setEditData({
      category: conversation.category,
      context: conversation.context,
      question: conversation.user,
      response: conversation.bot,
      keywords: conversation.keywords || ''
    });
  };

  const handleSaveEdit = async () => {
    try {
      // Simulate API call to update
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setConversations(prev => prev.map(conv => 
        conv.id === editingId 
          ? {
              ...conv,
              category: editData.category,
              context: editData.context,
              user: editData.question,
              bot: editData.response,
              keywords: editData.keywords
            }
          : conv
      ));
      
      setEditingId(null);
      setEditData({
        category: '',
        context: '',
        question: '',
        response: '',
        keywords: ''
      });
      
    } catch (error) {
      console.error('Error updating conversation:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      // Simulate API call to delete
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setConversations(prev => prev.filter(conv => conv.id !== id));
      
    } catch (error) {
      console.error('Error deleting conversation:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData({
      category: '',
      context: '',
      question: '',
      response: '',
      keywords: ''
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved': return 'bg-green-500/20 text-green-400';
      case 'in progress': return 'bg-yellow-500/20 text-yellow-400';
      case 'unresolved': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive': return '😊';
      case 'negative': return '😞';
      default: return '😐';
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen p-6">
      <div className="max-w-[1920px] mx-auto">
        <h4 className="text-2xl font-bold mb-8">Chatbot Training & Analytics</h4>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="flex justify-between items-start gap-4">
              <div>
                <p className="text-gray-400 text-sm">Total Conversations</p>
                <p className="text-2xl font-bold mt-1">342</p>
              </div>
              <div className="p-3 bg-[#41E3E6]/20 rounded-lg text-[#41E3E6]">
                <FiMessageSquare size={24} />
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm">Qualified Leads</p>
                <p className="text-2xl font-bold mt-1">67</p>
              </div>
              <div className="p-3 bg-[#41E3E6]/20 rounded-lg text-[#41E3E6]">
                <FiUserCheck size={24} />
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm">Conversion Rate</p>
                <p className="text-2xl font-bold mt-1">20%</p>
              </div>
              <div className="p-3 bg-[#41E3E6]/20 rounded-lg text-[#41E3E6]">
                <FiTrendingUp size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Training Form */}
          <div className="lg:col-span-2 bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h5 className="text-lg font-semibold">Add Training Data</h5>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc]">
                <FiPlus /> Add Sample
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                  <div className="relative">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md appearance-none focus:outline-none focus:ring-1 focus:ring-[#41E3E6] pr-8"
                    >
                      <option value="">Select category</option>
                      <option value="Pricing">Pricing</option>
                      <option value="Shipping">Shipping</option>
                      <option value="Product">Product</option>
                      <option value="Support">Support</option>
                    </select>
                    <FiChevronDown className="absolute right-3 top-3 text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Context</label>
                  <div className="relative">
                    <select
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md appearance-none focus:outline-none focus:ring-1 focus:ring-[#41E3E6] pr-8"
                    >
                      <option value="">Select context</option>
                      <option value="Wholesale">Wholesale</option>
                      <option value="Retail">Retail</option>
                      <option value="International">International</option>
                      <option value="Returns">Returns</option>
                    </select>
                    <FiChevronDown className="absolute right-3 top-3 text-gray-400" />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">Question/intent</label>
                <div className="bg-gray-700 p-4 rounded-lg border border-gray-600">
                  <p className="text-gray-400 text-sm mb-2">🧑‍💼 User:</p>
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Enter customer question or intent..."
                    className="w-full px-3 py-2 bg-gray-800 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">AI response</label>
                <div className="bg-gray-700 p-4 rounded-lg border border-gray-600">
                  <p className="text-gray-400 text-sm mb-2">🤖 AI:</p>
                  <textarea
                    value={response}
                    onChange={(e) => setResponse(e.target.value)}
                    placeholder="Enter the AI response..."
                    rows={3}
                    className="w-full px-3 py-2 bg-gray-800 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">Keywords (comma-separated)</label>
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="pricing, wholesale, bulk, discount..."
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600"
                >
                  Test Response
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc] font-medium"
                >
                  Add Training Data
                </button>
              </div>
            </form>

            <hr className='mt-7'/>

            {/* Training Data History */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-4">
                <h5 className="text-md font-medium">Training Data History</h5>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <FiSearch className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search conversations..."
                      className="pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
                    />
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#41E3E6] mx-auto"></div>
                  <p className="mt-2 text-gray-400">Loading training data...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {conversations.map(conv => (
                    <div key={conv.id} className="bg-gray-700 p-4 rounded-lg">
                      {editingId === conv.id ? (
                        // Edit Mode
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-1">Category</label>
                              <select
                                value={editData.category}
                                onChange={(e) => setEditData({...editData, category: e.target.value})}
                                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded text-white"
                              >
                                <option value="Pricing">Pricing</option>
                                <option value="Shipping">Shipping</option>
                                <option value="Product">Product</option>
                                <option value="Support">Support</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-1">Context</label>
                              <select
                                value={editData.context}
                                onChange={(e) => setEditData({...editData, context: e.target.value})}
                                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded text-white"
                              >
                                <option value="Wholesale">Wholesale</option>
                                <option value="Retail">Retail</option>
                                <option value="International">International</option>
                                <option value="Returns">Returns</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">User Question</label>
                            <input
                              type="text"
                              value={editData.question}
                              onChange={(e) => setEditData({...editData, question: e.target.value})}
                              className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded text-white"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">AI Response</label>
                            <textarea
                              value={editData.response}
                              onChange={(e) => setEditData({...editData, response: e.target.value})}
                              rows={2}
                              className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded text-white"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Keywords</label>
                            <input
                              type="text"
                              value={editData.keywords}
                              onChange={(e) => setEditData({...editData, keywords: e.target.value})}
                              className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded text-white"
                            />
                          </div>

                          <div className="flex justify-end gap-2">
                            <button
                              onClick={handleCancelEdit}
                              className="px-3 py-1 bg-gray-600 text-gray-300 rounded hover:bg-gray-500"
                            >
                              <FiX size={16} />
                            </button>
                            <button
                              onClick={handleSaveEdit}
                              className="px-3 py-1 bg-[#41E3E6] text-gray-900 rounded hover:bg-[#38c9cc]"
                            >
                              <FiSave size={16} />
                            </button>
                          </div>
                        </div>
                      ) : (
                        // View Mode
                        <>
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#41E3E6] flex items-center justify-center text-gray-900 text-xs">
                              U
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">User: {conv.user}</p>
                              <div className="flex items-start gap-3 mt-2">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#963EC8] flex items-center justify-center text-white text-xs">
                                  AI
                                </div>
                                <p>AI: {conv.bot}</p>
                              </div>
                              <div className="flex gap-3 mt-3">
                                <span className="text-xs bg-gray-600 px-2 py-1 rounded">{conv.category}</span>
                                <span className="text-xs bg-gray-600 px-2 py-1 rounded">{conv.context}</span>
                                {conv.keywords && (
                                  <span className="text-xs bg-gray-600 px-2 py-1 rounded">
                                    Keywords: {conv.keywords}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-end gap-2 mt-3">
                            <button
                              onClick={() => handleEdit(conv)}
                              className="p-1 text-[#41E3E6] hover:bg-[#41E3E6]/20 rounded"
                            >
                              <FiEdit size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(conv.id)}
                              className="p-1 text-red-400 hover:bg-red-400/20 rounded"
                            >
                              <FiTrash2 size={16} />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Previous conversation history */}
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h5 className="text-lg font-semibold">Recent Conversations</h5>
              <FiClock className="text-[#41E3E6]" size={20} />
            </div>

            {previousLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#41E3E6] mx-auto"></div>
                <p className="mt-2 text-gray-400 text-sm">Loading conversations...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {previousConversations.map(conv => (
                  <div key={conv.id} className="bg-gray-700 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#41E3E6] flex items-center justify-center text-gray-900 text-xs">
                        U
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{conv.user}</p>
                        <div className="flex items-start gap-3 mt-2">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#963EC8] flex items-center justify-center text-white text-xs">
                            AI
                          </div>
                          <p className="text-sm">{conv.bot}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}