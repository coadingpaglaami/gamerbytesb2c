'use client'

import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, MessageSquare, Minus, User } from 'lucide-react';
import { AI_BASE_API_URL, BASE_API_URL } from '@/utils/static';
import { getTokens, getUserData } from '@/utils/cookies';
import { useUserNotification } from '@/context/UserNotificationContext';


export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentMode, setCurrentMode] = useState('ai');
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const user = getUserData();
  const token = getTokens().access_token;
  const shouldScrollRef = useRef(true);

  const { showMessage } = useUserNotification();

  // Simplified and more reliable scroll function
  const scrollToBottom = () => {
    if (messagesContainerRef.current && shouldScrollRef.current) {
      // Use requestAnimationFrame for smoother scrolling
      requestAnimationFrame(() => {
        if (messagesContainerRef.current) {
          messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
        }
      });
    }
  };

  // Detect if user is manually scrolling
  const handleScroll = () => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
      const isAtBottom = Math.abs(scrollHeight - clientHeight - scrollTop) < 10;
      shouldScrollRef.current = isAtBottom;
    }
  };

  // Scroll when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Scroll when opening or minimizing
  useEffect(() => {
    if (isOpen && !isMinimized) {
      shouldScrollRef.current = true;
      scrollToBottom();
    }
  }, [isOpen, isMinimized]);

  // Load AI chat history when component mounts or switches to AI mode
  useEffect(() => {
    if (currentMode === 'ai' && messages.length === 0) {
      loadAIChatHistory();
    }
  }, [currentMode]);

  const loadAIChatHistory = async () => {
    setIsLoadingHistory(true);
    try {
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${BASE_API_URL}api/history/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Can't get history: ${response.status}`);
      }

      const data = await response.json();
      const historyMessages = [];

      if (data && data.length > 0) {
        data.forEach(chat => {
          historyMessages.unshift({
            id: `bot-${chat.id}`,
            content: chat.ai_response,
            timestamp: new Date().toISOString(),
            isBot: true,
            mode: 'ai',
            chat_id: chat.id
          });
          
          historyMessages.unshift({
            id: `user-${chat.id}`,
            content: chat.query,
            timestamp: new Date().toISOString(),
            isBot: false,
            mode: 'ai',
            chat_id: chat.id
          });
        });
      } else {
        historyMessages.push({
          id: 1,
          content: "Hello! I'm your AI assistant. How can I help you today?",
          timestamp: new Date().toISOString(),
          isBot: true,
          mode: 'ai'
        });
      }

      setMessages(historyMessages);
      shouldScrollRef.current = true;
    } catch (error) {
      console.error('Error loading chat history:', error);
      setMessages([{
        id: 1,
        content: "Hello! I'm your AI assistant. How can I help you today?",
        timestamp: new Date().toISOString(),
        isBot: true,
        mode: 'ai'
      }]);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const fetchAndUpdateHumanMessages = async () => {
    try {
      const humanMessages = await fetchHumanMessages();
      
      // Check if there are actual changes before updating
      if (JSON.stringify(humanMessages) !== JSON.stringify(messages)) {
        // Only auto-scroll if user was at bottom
        setMessages(humanMessages);
      }
    } catch (error) {
      console.error('Error fetching human messages:', error);
    }
  };

  const fetchHumanMessages = async () => {
    try {
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${BASE_API_URL}api/user/messages/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Can't get messages: ${response.status}`);
      }

      const data = await response.json();
      const currentUserEmail = getUserData().email;

      const humanMessages = data
        .map(msg => {
          const isMessageFromUser = msg.sender_email === currentUserEmail;

          return {
            id: msg.id,
            content: msg.content,
            timestamp: msg.timestamp,
            isBot: !isMessageFromUser,
            mode: 'human',
            originalData: msg,
          };
        })
        .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

      return humanMessages;
    } catch (error) {
      console.error('Error fetching human messages:', error);
      return [];
    }
  };

  const sendHumanMessage = async (message) => {
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${BASE_API_URL}api/user/message/send/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ content: message })
    });

    if (!response.ok) {
      throw new Error(`Human support API error: ${response.status}`);
    }

    return await response.json();
  };

  const sendAIMessage = async (message) => {
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${BASE_API_URL}api/query/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ query: message })
    });

    if (!response.ok) {
      throw new Error(`AI API error: ${response.status}`);
    }

    return await response.json();
  };

  const handleSendMessage = async () => {
    if(!getTokens().access_token){
      return showMessage("error", "Please login first");
    }
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: `temp-user-${Date.now()}`,
      content: inputMessage,
      timestamp: new Date().toISOString(),
      isBot: false,
      mode: currentMode
    };
    
    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputMessage;
    setInputMessage('');
    setIsLoading(true);
    shouldScrollRef.current = true;

    try {
      if (currentMode === 'ai') {
        const data = await sendAIMessage(currentInput);

        const botResponse = {
          id: `bot-${data.chat_id}`,
          content: data.ai_response,
          timestamp: new Date().toISOString(),
          isBot: true,
          mode: 'ai',
          chat_id: data.chat_id
        };
        
        setMessages(prev => prev.map(msg => 
          msg.id === userMessage.id 
            ? { ...msg, id: `user-${data.chat_id}`, chat_id: data.chat_id }
            : msg
        ));
        
        setMessages(prev => [...prev, botResponse]);
      } else {
        const data = await sendHumanMessage(currentInput);
        setMessages(prev => prev.map(msg =>
          msg.id === userMessage.id ? { ...msg, id: data.id } : msg
        ));
      }
    } catch (error) {
      console.error('Error sending message:', error);

      const errorResponse = {
        id: `error-${Date.now()}`,
        content: currentMode === 'ai'
          ? "I'm having trouble connecting right now. Please try again shortly."
          : "Unable to send message to support. Please try again.",
        timestamp: new Date().toISOString(),
        isBot: true,
        mode: currentMode
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const switchToHumanSupport = async () => {
    if(!getTokens().access_token){
      return showMessage("error", "Please login first");
    }
    setIsLoading(true);
    try {
      const humanMessages = await fetchHumanMessages();

      if (humanMessages.length > 0) {
        setMessages(humanMessages);
      } else {
        setMessages([{
          id: Date.now(),
          content: "You're now connected to human support. Please describe your issue and our team will assist you shortly.",
          timestamp: new Date().toISOString(),
          isBot: true,
          mode: 'human'
        }]);
      }

      setCurrentMode('human');
      shouldScrollRef.current = true;
    } catch (error) {
      console.error('Error switching to human support:', error);
      setMessages([{
        id: Date.now(),
        content: "Unable to connect to human support. Please try again later.",
        timestamp: new Date().toISOString(),
        isBot: true,
        mode: 'human'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const switchToAIMode = () => {
    setCurrentMode('ai');
    setMessages([]);
    shouldScrollRef.current = true;
    loadAIChatHistory();
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  useEffect(() => {
    let intervalId;

    if (isOpen && currentMode === 'human') {
      fetchAndUpdateHumanMessages();
      intervalId = setInterval(fetchAndUpdateHumanMessages, 2000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isOpen, currentMode, token]);

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <div className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 w-60 sm:w-72">
          <div className="flex justify-between items-center px-3 py-2 bg-gray-900 h-16 sm:h-20 rounded-t-lg">
            <div className="flex items-center gap-2 justify-center">
              {currentMode === 'ai' ? (
                <Bot size={28} className="text-blue-400 sm:size-[35px]" />
              ) : (
                <User size={28} className="text-green-400 sm:size-[35px]" />
              )}
              <span className="font-medium text-white text-sm sm:text-base">
                {currentMode === 'ai' ? 'AI Assistant' : 'Human Support'}
              </span>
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
                  setCurrentMode('ai');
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

      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-4 sm:right-4 sm:top-auto z-50 flex items-end justify-center sm:block">
          <div
            className="fixed inset-0 bg-[black]/50 sm:hidden"
            onClick={() => {
              setIsOpen(false);
              setCurrentMode('ai');
            }}
          />

          <div className="bg-gray-800 rounded-lg sm:rounded-xl border border-gray-700 flex flex-col h-[85vh] sm:h-[45rem] w-full sm:w-[35rem] max-w-full sm:max-w-none mx-auto sm:mx-0 relative z-10 max-h-[70vh]">
            <div className="flex justify-between items-center px-4 py-3 bg-gray-900 rounded-t-lg shrink-0">
              <div className="flex items-center gap-2">
                {currentMode === 'ai' ? (
                  <Bot className="text-blue-400 size-5 sm:size-6" />
                ) : (
                  <User className="text-green-400 size-5 sm:size-6" />
                )}
                <span className="font-medium text-white text-sm sm:text-base">
                  {currentMode === 'ai' ? 'AI Assistant' : 'Human Support'}
                </span>
                {currentMode === 'human' && (
                  <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                    Live
                  </span>
                )}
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
                    setCurrentMode('ai');
                  }}
                  className="text-gray-400 hover:text-white p-1"
                >
                  <X size={16} className="sm:size-[18px]" />
                </button>
              </div>
            </div>

            <div 
              ref={messagesContainerRef}
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 min-h-0"
            >
              {isLoadingHistory ? (
                <div className="flex justify-center items-center h-full">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-blue-400 animate-bounce"></div>
                    <div className="w-3 h-3 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-3 h-3 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg p-3 text-sm ${message.isBot
                        ? message.mode === 'ai'
                          ? 'bg-gray-700 text-gray-100'
                          : 'bg-green-700 text-gray-100'
                        : 'bg-blue-600 text-white'
                        }`}
                    >
                      <p className="text-xs sm:text-sm">{message.content}</p>
                      <p
                        className={`text-[10px] sm:text-xs mt-1 ${message.isBot
                          ? message.mode === 'ai'
                            ? 'text-gray-400'
                            : 'text-green-300'
                          : 'text-blue-200'
                          }`}
                      >
                        {message.mode === 'human' && (
                          <div className='flex mt-2 justify-between gap-4'>
                            <span className="text-[8px] uppercase">
                            {formatTime(message.timestamp)}
                          </span>
                            <span className="text-[8px] uppercase">
                            {message.isBot ? 'Support' : 'You'}
                          </span>
                          </div>
                        )}
                      </p>
                    </div>
                  </div>
                ))
              )}

              {(isLoading && currentMode === 'ai') &&(
                <div className="flex justify-start">
                  <div className={`max-w-[85%] rounded-lg p-3 text-sm ${currentMode === 'ai' ? 'bg-gray-700' : 'bg-green-700'
                    } text-gray-100`}>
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

            <div className="p-3 border-t border-gray-700 bg-gray-800 shrink-0">
              <div className="relative">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                  placeholder={currentMode === 'ai' ? "Ask AI assistant..." : "Message human support..."}
                  disabled={isLoading}
                  className="w-full bg-gray-700 text-white rounded-lg py-2 px-3 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50 resize-none"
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

              {currentMode === 'ai' ? (
                <button
                  onClick={switchToHumanSupport}
                  disabled={isLoading}
                  className="w-full mt-2 text-xs text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1 py-1 disabled:opacity-50"
                >
                  <User size={12} className="sm:size-[14px]" />
                  Need human help?
                </button>
              ) : (
                <button
                  onClick={switchToAIMode}
                  disabled={isLoading}
                  className="w-full mt-2 text-xs text-orange-400 hover:text-orange-300 flex items-center justify-center gap-1 py-1 disabled:opacity-50"
                >
                  <Bot size={12} className="sm:size-[14px]" />
                  Switch back to AI assistant
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}