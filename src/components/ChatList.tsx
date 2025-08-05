import React, { useState } from "react";

type Conversation = {
    id: number;
    name: string;
    avatar: string;
    lastMessage: string;
    time: string;
    unreadCount: number;
};

type ChatListProps = {
    conversations: Conversation[];
    selectedId: number;
    onSelect: (id: number) => void;
};

const ChatList: React.FC<ChatListProps> = ({ conversations, selectedId, onSelect }) => {
    const [search, setSearch] = useState("");

    const filteredConversations = conversations.filter(conv =>
        conv.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <aside className="w-1/4 bg-gray-100 border-r border-gray-300 h-full flex flex-col">
            <div className="p-4 border-b border-gray-300 font-bold text-lg">Chats</div>
            <div className="p-2 border-b border-gray-200 bg-gray-100">
                <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search users..."
                    className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring focus:border-blue-300 bg-white"
                />
            </div>
            <div className="flex-1 overflow-y-auto p-2">
                {filteredConversations.length === 0 ? (
                    <div className="text-gray-400 text-center mt-8">No users found</div>
                ) : (
                    filteredConversations.map((conv) => (
                        <div
                            key={conv.id}
                            onClick={() => onSelect(conv.id)}
                            className={`flex items-center p-3 rounded cursor-pointer mb-2 transition-colors ${conv.id === selectedId ? "bg-blue-100 text-blue-700 font-semibold" : "hover:bg-gray-200"}`}
                        >
                            <img
                                src={conv.avatar}
                                alt={conv.name}
                                className="w-12 h-12 rounded-full object-cover mr-3 border border-gray-300"
                            />
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center">
                                    <span className="truncate">{conv.name}</span>
                                    <span className="text-xs text-gray-400 font-normal ml-2 whitespace-nowrap">{conv.time}</span>
                                </div>
                                <div className="flex items-center">
                                    <div className="text-sm text-gray-500 truncate font-normal mt-1 text-left">
                                        {conv.lastMessage}
                                    </div>
                                    {conv.unreadCount > 0 && (
                                        <span className="ml-auto bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-[24px] text-center">
                                            {conv.unreadCount}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </aside>
    );
};

export default ChatList; 