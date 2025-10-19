"use client";

import { getTokens } from "@/utils/cookies";
import { BASE_API_URL } from "@/utils/static";
import { Bell, MessageSquare, X } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

export default function Header() {
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [activeAdmin, setActiveAdmin] = useState(null);
  const [replyContent, setReplyContent] = useState("");
  const [admins, setAdmins] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  // Refs for scroll management
  const messagesContainerRef = useRef(null);
  const shouldScrollRef = useRef(true);
  const isInitialLoadRef = useRef(true);

  const AUTH_TOKEN = getTokens().access_token;
  const API_BASE_URL = BASE_API_URL;

  // Detect if user is manually scrolling
  const handleScroll = () => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
      const isAtBottom = Math.abs(scrollHeight - clientHeight - scrollTop) < 10;
      shouldScrollRef.current = isAtBottom;
    }
  };

  // Improved scroll to bottom function
  const scrollToBottom = () => {
    if (messagesContainerRef.current && shouldScrollRef.current) {
      requestAnimationFrame(() => {
        if (messagesContainerRef.current) {
          messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
        }
      });
    }
  };

  // Scroll when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Fetch users/conversations list
  const fetchConversations = async () => {
    // Only show loading on initial fetch
    if (admins.length === 0) {
      setLoading(true);
    }
    
    try {
      const response = await fetch(
        `${API_BASE_URL}api/admin/users-conversations-list/`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) throw new Error("Can't get conversations");

      const data = await response.json();

      const transformedAdmins = data.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        avatar:
          "https://static.vecteezy.com/system/resources/previews/000/439/863/original/vector/users-icon.jpg",
        role: "User",
        online: true,
        lastMessage: user.last_message,
      }));

      setAdmins(transformedAdmins);
    } catch (error) {
      console.error("Error fetching conversations:", error);
    } finally {
      if (admins.length === 0) {
        setLoading(false);
      }
    }
  };

  // Fetch conversation messages for a specific user
  const fetchConversationMessages = async (userId, isBackgroundUpdate = false) => {
    // Only show loading on initial load
    if (!isBackgroundUpdate && isInitialLoadRef.current) {
      setLoading(true);
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}api/admin/conversation/${userId}/`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) throw new Error("Can't get messages");

      const data = await response.json();

      const transformedMessages = data.map((msg) => ({
        id: msg.id,
        content: msg.content,
        timestamp: msg.timestamp,
        sentByAdmin: msg.sender_email !== activeAdmin?.email,
        isRead: msg.is_read,
      }));

      // Check if there are actual changes before updating
      setMessages((prev) => {
        const prevIds = prev.map((m) => m.id).sort().join(',');
        const newIds = transformedMessages.map((m) => m.id).sort().join(',');
        
        // If IDs are the same, check content
        if (prevIds === newIds) {
          const prevContent = JSON.stringify(prev);
          const newContent = JSON.stringify(transformedMessages);
          
          if (prevContent === newContent) {
            return prev; // No changes, don't update
          }
        }
        
        // There are changes, update messages
        // If new messages added, scroll to bottom
        if (transformedMessages.length > prev.length) {
          shouldScrollRef.current = true;
        }
        
        return transformedMessages;
      });

      // Mark initial load as complete
      if (isInitialLoadRef.current) {
        isInitialLoadRef.current = false;
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      if (!isBackgroundUpdate && isInitialLoadRef.current) {
        setLoading(false);
        isInitialLoadRef.current = false;
      }
    }
  };

  // Send a reply message
  const handleSendReply = async () => {
    if (!activeAdmin || !replyContent.trim()) return;

    setSending(true);
    const messageContent = replyContent;
    setReplyContent("");
    
    // Enable auto-scroll for new message
    shouldScrollRef.current = true;

    try {
      const response = await fetch(`${API_BASE_URL}api/admin/message/send/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          receiver: activeAdmin.id,
          content: messageContent,
        }),
      });

      if (!response.ok) throw new Error("Failed to send message");

      const newMessage = await response.json();

      // Immediately add the new message
      setMessages((prev) => [
        ...prev,
        {
          id: newMessage.id || Date.now(),
          content: messageContent,
          timestamp: new Date().toISOString(),
          sentByAdmin: true,
        },
      ]);

      // Refresh conversations list in background
      fetchConversations();
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
      // Restore message content on error
      setReplyContent(messageContent);
    } finally {
      setSending(false);
    }
  };

  // Load conversations when modal opens
  useEffect(() => {
    if (messageModalOpen) {
      fetchConversations();
    }
  }, [messageModalOpen]);

  // Load messages when an admin is selected
  useEffect(() => {
    if (activeAdmin) {
      isInitialLoadRef.current = true;
      shouldScrollRef.current = true;
      fetchConversationMessages(activeAdmin.id);
    }
  }, [activeAdmin]);

  // Polling for new messages
  useEffect(() => {
    let intervalId;

    if (messageModalOpen && activeAdmin) {
      // Set up interval to fetch messages every 2 seconds
      intervalId = setInterval(() => {
        if (activeAdmin) {
          fetchConversations();
          fetchConversationMessages(activeAdmin.id, true);
        }
      }, 2000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [messageModalOpen, activeAdmin]);

  // Reset refs when modal closes
  useEffect(() => {
    if (!messageModalOpen) {
      isInitialLoadRef.current = true;
      shouldScrollRef.current = true;
    }
  }, [messageModalOpen]);

  return (
    <header className="">
      <div className="flex justify-between items-center border-b border-ash w-full p-2 px-5 sticky top-0 z-40">
        <h5 className="font-semibold">Dashboard Overview</h5>
        <div className="flex gap-4">
          <button
            onClick={() => {
              setMessageModalOpen(true);
            }}
            className="p-3 rounded-full bg-gradient-to-r from-[#963EC8] to-[#41E3E6]"
          >
            <MessageSquare size={15} fill="white" />
          </button>
        </div>
      </div>

      {messageModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-[black]/50 z-50 p-2 sm:p-4">
          <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h5 className="font-semibold text-white text-lg">Messages</h5>
              <X
                size="24"
                className="cursor-pointer text-white"
                onClick={() => {
                  setMessageModalOpen(false);
                  setActiveAdmin(null);
                  setReplyContent("");
                  setMessages([]);
                }}
              />
            </div>

            <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
              {/* Admin list */}
              <div
                className={`w-full md:w-1/3 p-2 sm:p-4 border-b md:border-r md:border-b-0 border-gray-700 ${
                  activeAdmin ? "hidden md:block" : "block"
                }`}
              >
                {loading && admins.length === 0 ? (
                  <div className="flex justify-center items-center h-full">
                    <p className="text-gray-400">Loading conversations...</p>
                  </div>
                ) : (
                  <ul className="space-y-2 sm:space-y-4">
                    {admins.map((admin) => (
                      <li
                        key={admin.id}
                        className={`cursor-pointer p-2 sm:p-3 rounded-lg ${
                          activeAdmin?.id === admin.id
                            ? "bg-gray-700"
                            : "hover:bg-gray-700"
                        }`}
                        onClick={() => setActiveAdmin(admin)}
                      >
                        <div className="flex items-center">
                          <div className="relative">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-600 flex items-center justify-center text-white">
                              {admin.avatar ? (
                                <img
                                  src="https://th.bing.com/th/id/R.1de9dd2741c157b37cffba33021dde34?rik=uafAPoJoClrBhw&pid=ImgRaw&r=0"
                                  alt={admin.name}
                                  className="w-full h-full rounded-full"
                                />
                              ) : (
                                admin.name.charAt(0)
                              )}
                            </div>
                          </div>
                          <div className="ml-3 flex-1">
                            <p className="text-white font-medium text-sm sm:text-base">
                              {admin.name}
                            </p>
                            <p className="text-xs text-gray-400 truncate">
                              {admin.lastMessage?.content.slice(0, 20)}...
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Messages */}
              <div
                className={`w-full md:w-2/3 p-2 sm:p-4 flex flex-col ${
                  activeAdmin ? "flex" : "hidden md:flex"
                }`}
              >
                {activeAdmin ? (
                  <>
                    <button
                      className="md:hidden flex items-center text-gray-400 mb-4"
                      onClick={() => setActiveAdmin(null)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-1"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Back to list
                    </button>

                    {/* Messages Area with scroll detection */}
                    <div 
                      ref={messagesContainerRef}
                      onScroll={handleScroll}
                      className="mb-4 h-[300px] sm:h-[400px] overflow-y-auto hide-scrollbar"
                    >
                      {loading && isInitialLoadRef.current ? (
                        <div className="flex justify-center items-center h-full">
                          <p className="text-gray-400">Loading messages...</p>
                        </div>
                      ) : messages.length === 0 ? (
                        <div className="flex justify-center items-center h-full">
                          <p className="text-gray-400">No messages yet</p>
                        </div>
                      ) : (
                        messages.map((message) => (
                          <div
                            key={message.id}
                            className={`mb-4 ${
                              !message.sentByAdmin ? "" : "text-right"
                            }`}
                          >
                            <div
                              className={`p-3 rounded-lg inline-block max-w-[85%] sm:max-w-[80%] ${
                                message.sentByAdmin
                                  ? "bg-gray-700"
                                  : "bg-blue-600"
                              }`}
                            >
                              <p className="text-white text-sm sm:text-base">
                                {message.content}
                              </p>
                              <p
                                className={`text-xs mt-1 ${
                                  message.sentByAdmin
                                    ? "text-gray-400"
                                    : "text-blue-200"
                                }`}
                              >
                                {formatTime(message.timestamp)}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="border-t border-gray-600 pt-4 mt-auto">
                      <textarea
                        placeholder="Your reply..."
                        rows="2"
                        className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 text-white text-sm sm:text-base"
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        disabled={sending}
                        onKeyPress={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            if (!sending && replyContent.trim()) {
                              handleSendReply();
                            }
                          }
                        }}
                      />
                      <button
                        className="mt-3 w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleSendReply}
                        disabled={sending || !replyContent.trim()}
                      >
                        {sending ? "Sending..." : "Send Reply"}
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <p className="text-gray-400">
                      Select a user to start chatting
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}