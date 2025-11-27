"use client";
import React, { useState, useEffect } from "react";
import {
  FiMessageSquare,
  FiUserCheck,
  FiTrendingUp,
  FiPlus,
  FiSearch,
  FiChevronDown,
  FiEdit,
  FiTrash2,
  FiSave,
  FiX,
  FiClock,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { BASE_API_URL } from "@/utils/static";
import { getTokens } from "@/utils/cookies";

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
  const [category, setCategory] = useState("");
  const [context, setContext] = useState("");
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [keywords, setKeywords] = useState("");
  const [conversations, setConversations] = useState([]);
  const [previousConversations, setPreviousConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previousLoading, setPreviousLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    category: "",
    context: "",
    question: "",
    response: "",
    keywords: "",
  });

  // Pagination and search states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");

  // Stats from API
  const [totalConversations, setTotalConversations] = useState(0);
  const [qualifiedLeads, setQualifiedLeads] = useState(0);
  const [conversionRate, setConversionRate] = useState(0);

  const token = getTokens().access_token;

  // Sample data for charts
  const conversationData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Conversations",
        data: [120, 190, 170, 220, 180, 250],
        backgroundColor: "#41E3E6",
        borderRadius: 6,
      },
    ],
  };

  // Fetch data from API with pagination and search
  const fetchHistoryData = async (page = 1, search = "") => {
    setLoading(true);
    setPreviousLoading(true);

    try {
      if (!token) {
        throw new Error("No authentication token found");
      }

      // Build URL with pagination and search params
      let url = `${BASE_API_URL}api/admin/history/?page=${page}`;
      if (search) {
        url += `&search=${encodeURIComponent(search)}`;
      }

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Can't get history: ${response.status}`);
      }

      const convertedData = await response.json();

      const data = convertedData.results;

      // Set stats
      setTotalConversations(data.total_conversations || 0);
      setQualifiedLeads(data.qualified_leads || 0);
      setConversionRate(data.conversation_rate || 0);

      // Set pagination info
      if (data.total_training_data) {
        setTotalPages(Math.ceil(data.total_training_data / 10) || 1);
      }

      // Transform all_training_data to conversations format
      const formattedConversations = (data.all_training_data || []).map(
        (chat) => ({
          id: chat.id,
          user: chat.question || "Data missing",
          bot: chat.ai_response || "Data missing",
          category: chat.category || "Data missing",
          context: chat.context || "Data missing",
          keywords: Array.isArray(chat.keywords)
            ? chat.keywords.join(", ")
            : chat.keywords || "Data missing",
          date: chat.date || new Date().toISOString().split("T")[0],
        })
      );

      setConversations(formattedConversations);

      // Use recent_conversations for previous conversations section
      const formattedRecentConversations = (
        data.recent_conversations || []
      ).map((chat) => ({
        id: chat.id,
        user: chat.query || "Data missing",
        bot: chat.ai_response || "Data missing",
        timestamp: chat.timestamp || "Data missing",
        status: chat.status || "Data missing",
        sentiment: chat.sentiment || "neutral",
      }));

      setPreviousConversations(formattedRecentConversations);
    } catch (error) {
      console.error("Error fetching history data:", error);
    } finally {
      setLoading(false);
      setPreviousLoading(false);
    }
  };

  useEffect(() => {
    fetchHistoryData(currentPage, searchQuery);
  }, [currentPage, searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!category || !context || !question || !response) {
      return showMessage("error", "Please fill all inputs")
    }

    setSubmitting(true);

    try {
      if (!token) {
        throw new Error("No authentication token found");
      }

      // Convert keywords string to array
      const keywordsArray = keywords
        .split(",")
        .map((k) => k.trim())
        .filter((k) => k.length > 0);

      const requestBody = {
        category,
        context,
        question,
        ai_response: response,
        keywords: keywordsArray,
      };

      const apiResponse = await fetch(`${BASE_API_URL}api/train_data/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!apiResponse.ok) {
        throw new Error(`Failed to add training data: ${apiResponse.status}`);
      }

      const data = await apiResponse.json();

      // Reset form
      setQuestion("");
      setResponse("");
      setKeywords("");
      setCategory("");
      setContext("");

      // Refetch history to show updated data
      await fetchHistoryData(currentPage, searchQuery);
    } catch (error) {
      console.error("Error adding training data:", error);
    } finally {
      setSubmitting(false);
    }
  };



  const handleEdit = (conversation) => {
    setEditingId(conversation.id);
    setEditData({
      category: conversation.category,
      context: conversation.context,
      question: conversation.user,
      response: conversation.bot,
      keywords: conversation.keywords || "",
    });
  };

  const handleSaveEdit = async () => {
    if (!editData.category || !editData.context || !editData.keywords || !editData.question || !editData.response) {
      return showMessage("Please fill all the inputs")
    }

    setSubmitting(true);

    try {
      if (!token) {
        throw new Error("No authentication token found");
      }

      // Convert keywords string to array
      const keywordsArray = keywords
        .split(",")
        .map((k) => k.trim())
        .filter((k) => k.length > 0);

      const requestBody = {
        category: editData.category,
        context: editData.context,
        question: editData.question,
        ai_response: editData.response,
        keywords: editData.keywords,
      };

      const apiResponse = await fetch(`${BASE_API_URL}api/train_data/${editingId}/`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!apiResponse.ok) {
        throw new Error(`Failed to add training data: ${apiResponse.status}`);
      }

      const data = await apiResponse.json();

         setEditingId(null);
      setEditData({
        category: "",
        context: "",
        question: "",
        response: "",
        keywords: "",
      });

      // Refetch history to show updated data
      await fetchHistoryData(currentPage, searchQuery);
    } catch (error) {
      console.error("Error adding training data:", error);
    } finally {
      setSubmitting(false);
    }
    // try {
    //   // Simulate API call to update
    //   await new Promise((resolve) => setTimeout(resolve, 500));

    //   setConversations((prev) =>
    //     prev.map((conv) =>
    //       conv.id === editingId
    //         ? {
    //             ...conv,
    //             category: editData.category,
    //             context: editData.context,
    //             user: editData.question,
    //             bot: editData.response,
    //             keywords: editData.keywords,
    //           }
    //         : conv
    //     )
    //   );

    //   setEditingId(null);
    //   setEditData({
    //     category: "",
    //     context: "",
    //     question: "",
    //     response: "",
    //     keywords: "",
    //   });
    // } catch (error) {
    //   console.error("Error updating conversation:", error);
    // }
  };

  

  const handleDelete = async (id) => {
    try {
      // Simulate API call to delete
      await new Promise((resolve) => setTimeout(resolve, 500));

      setConversations((prev) => prev.filter((conv) => conv.id !== id));
    } catch (error) {
      console.error("Error deleting conversation:", error);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData({
      category: "",
      context: "",
      question: "",
      response: "",
      keywords: "",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "resolved":
        return "bg-green-500/20 text-green-400";
      case "in progress":
        return "bg-yellow-500/20 text-yellow-400";
      case "unresolved":
        return "bg-red-500/20 text-red-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case "positive":
        return "😊";
      case "negative":
        return "😞";
      default:
        return "😐";
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen p-6">
      <div className="max-w-[1920px] mx-auto">
        <h4 className="text-2xl font-bold mb-8">
          Chatbot Training & Analytics
        </h4>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="flex justify-between items-start gap-4">
              <div>
                <p className="text-gray-400 text-sm">Total Conversations</p>
                <p className="text-2xl font-bold mt-1">{totalConversations}</p>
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
                <p className="text-2xl font-bold mt-1">{qualifiedLeads}</p>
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
                <p className="text-2xl font-bold mt-1">
                  {conversionRate.toFixed(1)}%
                </p>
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
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Category
                  </label>
                  <div className="relative">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md appearance-none focus:outline-none focus:ring-1 focus:ring-[#41E3E6] pr-8"
                      required
                    >
                      <option value="">Select category</option>
                      <option value="Pricing">Pricing</option>
                      <option value="Shipping">Shipping</option>
                      <option value="Product">Product</option>
                      <option value="Support">Support</option>
                      <option value="FAQ">FAQ</option>
                    </select>
                    <FiChevronDown className="absolute right-3 top-3 text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Context
                  </label>
                  <div className="relative">
                    <select
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md appearance-none focus:outline-none focus:ring-1 focus:ring-[#41E3E6] pr-8"
                      required
                    >
                      <option value="">Select context</option>
                      <option value="Wholesale">Wholesale</option>
                      <option value="Retail">Retail</option>
                      <option value="International">International</option>
                      <option value="Returns">Returns</option>
                      <option value="B2C Only">B2C Only</option>
                    </select>
                    <FiChevronDown className="absolute right-3 top-3 text-gray-400" />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Question/intent
                </label>
                <div className="bg-gray-700 p-4 rounded-lg border border-gray-600">
                  <p className="text-gray-400 text-sm mb-2">🧑‍💼 User:</p>
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Enter customer question or intent..."
                    className="w-full px-3 py-2 bg-gray-800 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  AI response
                </label>
                <div className="bg-gray-700 p-4 rounded-lg border border-gray-600">
                  <p className="text-gray-400 text-sm mb-2">🤖 AI:</p>
                  <textarea
                    value={response}
                    onChange={(e) => setResponse(e.target.value)}
                    placeholder="Enter the AI response..."
                    rows={3}
                    className="w-full px-3 py-2 bg-gray-800 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-[#41E3E6]"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Keywords (comma-separated)
                </label>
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
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc] font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? "Adding..." : "Add Training Data"}
                </button>
              </div>
            </form>

            <hr className="mt-7" />

            {/* Training Data History */}
            <div className="mt-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <h5 className="text-md font-medium">Training Data History</h5>
                <form
                  onSubmit={handleSearch}
                  className="flex items-center gap-2 w-full sm:w-auto"
                >
                  <div className="relative flex-1 sm:flex-initial">
                    <FiSearch className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder="Search conversations..."
                      className="pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-[#41E3E6] w-full sm:w-64"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#41E3E6] text-gray-900 rounded-md hover:bg-[#38c9cc] font-medium whitespace-nowrap"
                  >
                    Search
                  </button>
                </form>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#41E3E6] mx-auto"></div>
                  <p className="mt-2 text-gray-400">Loading training data...</p>
                </div>
              ) : conversations.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  {searchQuery
                    ? "No results found for your search"
                    : "No training data available"}
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {conversations.map((conv) => (
                      <div key={conv.id} className="bg-gray-700 p-4 rounded-lg">
                        {editingId === conv.id ? (
                          // Edit Mode
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">
                                  Category
                                </label>
                                <select
                                  value={editData.category}
                                  onChange={(e) =>
                                    setEditData({
                                      ...editData,
                                      category: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded text-white"
                                >
                                  <option value="Pricing">Pricing</option>
                                  <option value="Shipping">Shipping</option>
                                  <option value="Product">Product</option>
                                  <option value="Support">Support</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">
                                  Context
                                </label>
                                <select
                                  value={editData.context}
                                  onChange={(e) =>
                                    setEditData({
                                      ...editData,
                                      context: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded text-white"
                                >
                                  <option value="Wholesale">Wholesale</option>
                                  <option value="Retail">Retail</option>
                                  <option value="International">
                                    International
                                  </option>
                                  <option value="Returns">Returns</option>
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-1">
                                User Question
                              </label>
                              <input
                                type="text"
                                value={editData.question}
                                onChange={(e) =>
                                  setEditData({
                                    ...editData,
                                    question: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded text-white"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-1">
                                AI Response
                              </label>
                              <textarea
                                value={editData.response}
                                onChange={(e) =>
                                  setEditData({
                                    ...editData,
                                    response: e.target.value,
                                  })
                                }
                                rows={2}
                                className="w-full px-3 py-1 bg-gray-600 border border-gray-500 rounded text-white"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-1">
                                Keywords
                              </label>
                              <input
                                type="text"
                                value={editData.keywords}
                                onChange={(e) =>
                                  setEditData({
                                    ...editData,
                                    keywords: e.target.value,
                                  })
                                }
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
                                  <span className="text-xs bg-gray-600 px-2 py-1 rounded">
                                    {conv.category}
                                  </span>
                                  <span className="text-xs bg-gray-600 px-2 py-1 rounded">
                                    {conv.context}
                                  </span>
                                  {conv.keywords &&
                                    conv.keywords !== "Data missing" && (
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

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <p className="text-sm text-gray-400">
                        Page {currentPage} of {totalPages}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="p-2 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <FiChevronLeft size={18} />
                        </button>

                        <div className="flex items-center gap-1">
                          {getPageNumbers().map((page, index) =>
                            page === "..." ? (
                              <span
                                key={`ellipsis-${index}`}
                                className="px-3 py-2 text-gray-400"
                              >
                                ...
                              </span>
                            ) : (
                              <button
                                key={page}
                                onClick={() => handlePageChange(page)}
                                className={`px-3 py-2 rounded ${
                                  currentPage === page
                                    ? "bg-[#41E3E6] text-gray-900 font-medium"
                                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                                }`}
                              >
                                {page}
                              </button>
                            )
                          )}
                        </div>

                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="p-2 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <FiChevronRight size={18} />
                        </button>
                      </div>
                    </div>
                  )}
                </>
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
                <p className="mt-2 text-gray-400 text-sm">
                  Loading conversations...
                </p>
              </div>
            ) : previousConversations.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm">
                No recent conversations
              </div>
            ) : (
              <div className="space-y-4">
                {previousConversations.map((conv) => (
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
