'use client'

import { MessageSquare, X } from 'lucide-react'
import React, { useState } from 'react'

export default function Header() {
    const [messageModalOpen, setMessageModalOpen] = useState(false);
    const [activeAdmin, setActiveAdmin] = useState(null);
    const [replyContent, setReplyContent] = useState('');

    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleSendReply = () => {
        if (!activeAdmin || !replyContent.trim()) return;

        // In a real app, you would send this to your backend
        const newMessage = {
            id: Date.now(),
            content: replyContent,
            timestamp: new Date().toISOString(),
            sentByAdmin: false
        };

        // Update the messages for the active admin
        const updatedAdmins = admins.map(admin => {
            if (admin.id === activeAdmin.id) {
                return {
                    ...admin,
                    messages: [...admin.messages, newMessage]
                };
            }
            return admin;
        });

        setReplyContent('');
        // In a real app, you would update state with the new messages
        console.log("Message sent:", newMessage);
        console.log("Updated admins:", updatedAdmins);
    };

    const admins = [
        {
            id: 1,
            name: "John Doe",
            avatar: "https://static.vecteezy.com/system/resources/previews/000/439/863/original/vector-users-icon.jpg",
            role: "Support Manager",
            online: true,
            messages: [
                {
                    id: 1,
                    content: "Hello! How can I assist you today?",
                    timestamp: "2023-05-15T10:30:00",
                    sentByAdmin: true
                },
                {
                    id: 2,
                    content: "I'm having trouble with my account settings.",
                    timestamp: "2023-05-15T10:32:00",
                    sentByAdmin: false
                }
            ]
        },
        {
            id: 2,
            name: "Jane Smith",
            avatar: "https://static.vecteezy.com/system/resources/previews/000/439/863/original/vector-users-icon.jpg",
            role: "Billing Specialist",
            online: false,
            messages: [
                {
                    id: 1,
                    content: "Your recent payment was processed successfully.",
                    timestamp: "2023-05-14T14:15:00",
                    sentByAdmin: true
                }
            ]
        },
        {
            id: 3,
            name: "Mike Johnson",
            avatar: "https://static.vecteezy.com/system/resources/previews/000/439/863/original/vector-users-icon.jpg",
            role: "Technical Support",
            online: true,
            messages: [
                {
                    id: 1,
                    content: "Have you tried restarting the application?",
                    timestamp: "2023-05-13T09:45:00",
                    sentByAdmin: true
                },
                {
                    id: 2,
                    content: "Yes, but the issue persists.",
                    timestamp: "2023-05-13T09:50:00",
                    sentByAdmin: false
                },
                {
                    id: 3,
                    content: "Let me escalate this to our engineering team.",
                    timestamp: "2023-05-13T09:52:00",
                    sentByAdmin: true
                }
            ]
        }
    ];

    return (
        <header className=''>
            <div className='flex justify-between items-center border-b border-ash w-full p-2 px-5 sticky top-0 z-40'>
                <h5 className='font-semibold'>Dashboard Overview</h5>
                <button onClick={() => {
                    setMessageModalOpen(true);
                }} className='p-3 rounded-full bg-gradient-to-r from-[#963EC8] to-[#41E3E6]'><MessageSquare size={15} fill='white' /></button>
                
            </div>

            {messageModalOpen && (
                    <div className="fixed inset-0 flex items-center justify-center bg-[black]/50 z-[1000]">
                        <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-4xl w-full m-5">
                            <div className="flex justify-between items-center mb-4">
                                <h5 className="font-semibold text-white">Messages</h5>
                                <X
                                    size="20"
                                    className="cursor-pointer text-white"
                                    onClick={() => {
                                        setMessageModalOpen(false);
                                        setActiveAdmin(null);
                                        setReplyContent('');
                                    }}
                                />
                            </div>

                            <div className="flex">
                                {/* Admin list */}
                                <div className="w-1/3 p-4 border-r border-gray-700">
                                    <ul className="space-y-4">
                                        {admins.map(admin => (
                                            <li
                                                key={admin.id}
                                                className={`cursor-pointer p-3 rounded-lg ${activeAdmin?.id === admin.id ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
                                                onClick={() => setActiveAdmin(admin)}
                                            >
                                                <div className="flex items-center">
                                                    <div className="relative">
                                                        <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white">
                                                            {admin.avatar ? (
                                                                <img src={admin.avatar} alt={admin.name} className="w-full h-full rounded-full" />
                                                            ) : (
                                                                admin.name.charAt(0)
                                                            )}
                                                        </div>
                                                        {admin.online && (
                                                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
                                                        )}
                                                    </div>
                                                    <div className="ml-3">
                                                        <p className="text-white font-medium">{admin.name}</p>
                                                        <p className="text-xs text-gray-400">{admin.role}</p>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Messages */}
                                <div className="w-2/3 p-4">
                                    {activeAdmin ? (
                                        <>
                                            <div className="mb-6 h-[400px] overflow-y-auto hide-scrollbar">
                                                {activeAdmin.messages.map(message => (
                                                    <div
                                                        key={message.id}
                                                        className={`mb-4 ${message.sentByAdmin ? '' : 'text-right'}`}
                                                    >
                                                        <div
                                                            className={`p-4 rounded-lg inline-block max-w-[80%] ${message.sentByAdmin ? 'bg-gray-700' : 'bg-primary'}`}
                                                        >
                                                            <p className="text-white">{message.content}</p>
                                                            <p className={`text-xs mt-1 ${message.sentByAdmin ? 'text-gray-400' : 'text-gray-200'}`}>
                                                                {formatTime(message.timestamp)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="border-t border-gray-600 pt-4">
                                                <textarea
                                                    placeholder="Your reply..."
                                                    rows="3"
                                                    className="w-full p-3 rounded-lg border border-primary bg-gray-700 text-white"
                                                    value={replyContent}
                                                    onChange={(e) => setReplyContent(e.target.value)}
                                                />
                                                <button
                                                    className="mt-4 w-full py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                                                    onClick={handleSendReply}
                                                >
                                                    Send Reply
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="h-full flex items-center justify-center">
                                            <p className="text-gray-400">Select an admin to start chatting</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
        </header>
    )
}
