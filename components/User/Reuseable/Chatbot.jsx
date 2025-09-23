'use client'

import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, MessageSquare, Minus } from 'lucide-react';
import { AI_BASE_API_URL } from '@/utils/static';


export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      content: "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: new Date().toISOString(),
      isBot: true
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      content: inputMessage,
      timestamp: new Date().toISOString(),
      isBot: false
    };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Make API call to the backend
      const response = await fetch(`${AI_BASE_API_URL}query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: "include",
        body: JSON.stringify({
          session_id: "helloworld123456",
          query: inputMessage
        })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      
      // Add bot response from API
      const botResponse = {
        id: Date.now() + 1,
        content: data.answer,
        timestamp: new Date().toISOString(),
        isBot: true
      };
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error fetching bot response:', error);
      
      // Fallback response in case of API failure
      const errorResponse = {
        id: Date.now() + 1,
        content: "I'm having trouble connecting right now. Please try again shortly.",
        timestamp: new Date().toISOString(),
        isBot: true
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <div className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 w-60 sm:w-72">
          <div className="flex justify-between items-center px-3 py-2 bg-gray-900 h-16 sm:h-20 rounded-t-lg">
            <div className="flex items-center gap-2 justify-center">
              <Bot size={28} className="text-blue-400 sm:size-[35px]" />
              <span className="font-medium text-white text-sm sm:text-base">AI Assistant</span>
            </div>
            <div className="flex gap-1">
              <button 
                onClick={() => setIsMinimized(false)}
                className="text-gray-400 hover:text-white p-1"
              >
                <MessageSquare size={18} className="sm:size-5" />
              </button>
              <button 
                onClick={() => {
                    setIsOpen(false)
                    setIsMinimized(false);
                }}
                className="text-gray-400 hover:text-white p-1"
              >
                <X size={20} className="sm:size-[23px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Chatbot Trigger Button */}
      {!isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-gradient-to-bl from-[#963EC8] to-[#41E3E6] p-2 sm:p-3 rounded-full shadow-lg hover:shadow-[#963EC8]/30 transition-all"
          >
            <Bot size={28} className="text-white sm:size-[35px]" />
          </button>
        </div>
      )}

      {/* Chatbot Modal */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-4 sm:right-4 sm:top-auto z-50 flex items-end justify-center sm:block">
          {/* Backdrop for mobile */}
          <div 
            className="fixed inset-0 bg-[black]/50 sm:hidden"
            onClick={() => setIsOpen(false)}
          />
          
          <div className="bg-gray-800 rounded-lg sm:rounded-xl border border-gray-700 flex flex-col h-[85vh] sm:h-[45rem] w-full sm:w-[35rem] max-w-full sm:max-w-none mx-auto sm:mx-0 relative z-10">
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3 bg-gray-900 rounded-t-lg">
              <div className="flex items-center gap-2">
                <Bot className="text-blue-400 size-5 sm:size-6" />
                <span className="font-medium text-white text-sm sm:text-base">AI Assistant</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsMinimized(true)}
                  className="text-gray-400 hover:text-white p-1"
                >
                  <Minus size={16} className="sm:size-[18px]" />
                </button>
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    setIsMinimized(false);
                  }}
                  className="text-gray-400 hover:text-white p-1"
                >
                  <X size={16} className="sm:size-[18px]" />
                </button>
              </div>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg p-3 text-sm ${message.isBot ? 'bg-gray-700 text-gray-100' : 'bg-blue-600 text-white'}`}
                  >
                    <p className="text-xs sm:text-sm">{message.content}</p>
                    <p className={`text-[10px] sm:text-xs mt-1 ${message.isBot ? 'text-gray-400' : 'text-blue-200'}`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-lg p-3 text-sm bg-gray-700 text-gray-100">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></div>
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-gray-700">
              <div className="relative">
                <textarea
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                  placeholder="Type a message..."
                  disabled={isLoading}
                  className="w-full bg-gray-700 text-white rounded-lg py-2 px-3 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
                  rows={1}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-blue-400 hover:text-blue-300 disabled:opacity-40"
                >
                  <Send size={16} className="sm:size-[18px]" />
                </button>
              </div>

              {/* Human Support */}
              <button
                onClick={() => {
                  setMessages(prev => [...prev, {
                    id: Date.now(),
                    content: "One moment while I connect you with a support agent...",
                    timestamp: new Date().toISOString(),
                    isBot: true
                  }]);
                }}
                className="w-full mt-2 text-xs text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1 py-1"
              >
                <MessageSquare size={12} className="sm:size-[14px]" />
                Need human help?
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}