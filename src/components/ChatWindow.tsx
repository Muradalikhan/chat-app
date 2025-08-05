import React, { useState, useEffect, useRef } from "react";

type Message = {
  id: number;
  text: string;
  sender: string;
  time: string;
};

type Conversation = {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unreadCount: number;
  messages: Message[];
};

type ChatWindowProps = {
  conversation?: Conversation;
  onSendMessage: (text: string) => void;
};

const ChatWindow: React.FC<ChatWindowProps> = ({ conversation, onSendMessage }) => {
  const [input, setInput] = useState("");
  const endOfMessagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: "auto" });
    }
  }, [conversation?.messages.length, conversation?.id]);

  if (!conversation) {
    return (
      <section className="flex-1 flex flex-col h-full">
        <div className="p-4 border-b border-gray-300 font-bold text-lg bg-white">No Conversation Selected</div>
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <span className="text-gray-400">Select a conversation to start chatting</span>
        </div>
      </section>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput("");
  };

  return (
    <section className="flex-1 flex flex-col h-full">
      <div className="flex items-center p-4 border-b border-gray-300 bg-white">
        <img src={conversation.avatar} alt={conversation.name} className="w-10 h-10 rounded-full mr-3 border border-gray-300" />
        <span className="font-bold text-lg">{conversation.name}</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-2">
        {conversation.messages.length === 0 ? (
          <div className="text-gray-400 text-center mt-8">No messages yet</div>
        ) : (
          conversation.messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-lg shadow text-sm break-words ${msg.sender === "me" ? "bg-blue-500 text-white rounded-br-none" : "bg-white text-gray-800 border rounded-bl-none"}`}
              >
                {msg.text}
                <div className="text-xs text-gray-300 mt-1 text-right">{msg.time}</div>
              </div>
            </div>
          ))
        )}
        <div ref={endOfMessagesRef} />
      </div>
      <form className="p-4 border-t border-gray-300 bg-white flex items-center" onSubmit={handleSubmit}>
        <input
          type="text"
          className="flex-1 border rounded px-3 py-2 mr-2 focus:outline-none focus:ring focus:border-blue-300"
          placeholder="Type your message..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!input.trim()}
        >
          Send
        </button>
      </form>
    </section>
  );
};

export default ChatWindow; 