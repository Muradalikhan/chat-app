import "./App.css";
import ChatWindow from "./components/ChatWindow";
import ChatList from "./components/ChatList";
import { useState } from "react";

const initialConversations = [
  {
    id: 1,
    name: "Alice",
    avatar: "https://ui-avatars.com/api/?name=Alice&background=random",
    lastMessage:
      "Hey, how are you? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
    time: "09:30 AM",
    unreadCount: 2,
    messages: [
      { id: 1, text: "Hey, how are you?", sender: "Alice", time: "09:30 AM" },
      {
        id: 2,
        text: "I'm good, thanks! How about you?",
        sender: "me",
        time: "09:31 AM",
      },
      { id: 3, text: "Doing well!", sender: "Alice", time: "09:32 AM" },
    ],
  },
  {
    id: 2,
    name: "Bob",
    avatar: "https://ui-avatars.com/api/?name=Bob&background=random",
    lastMessage: "Let's catch up later!",
    time: "08:15 AM",
    unreadCount: 0,
    messages: [
      { id: 1, text: "Let's catch up later!", sender: "Bob", time: "08:15 AM" },
      { id: 2, text: "Sure, ping me anytime.", sender: "me", time: "08:16 AM" },
    ],
  },
  {
    id: 3,
    name: "Charlie",
    avatar: "https://ui-avatars.com/api/?name=Charlie&background=random",
    lastMessage: "Sent the files.",
    time: "Yesterday",
    unreadCount: 5,
    messages: [
      { id: 1, text: "Sent the files.", sender: "Charlie", time: "Yesterday" },
      { id: 2, text: "Received, thanks!", sender: "me", time: "Yesterday" },
    ],
  },
  {
    id: 4,
    name: "Diana",
    avatar: "https://ui-avatars.com/api/?name=Diana&background=random",
    lastMessage: "Thank you!",
    time: "Monday",
    unreadCount: 0,
    messages: [
      { id: 1, text: "Thank you!", sender: "Diana", time: "Monday" },
      { id: 2, text: "You're welcome!", sender: "me", time: "Monday" },
    ],
  },
];

function App() {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(conversations[0].id);
  const selectedConversation = conversations.find((c) => c.id === selectedId);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;
    setConversations((prevConvs) =>
      prevConvs.map((conv) => {
        if (conv.id !== selectedId) return conv;
        const newMsg = {
          id: conv.messages.length + 1,
          text,
          sender: "me",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        return {
          ...conv,
          messages: [...conv.messages, newMsg],
          lastMessage: text,
          time: newMsg.time,
        };
      })
    );
  };

  return (
    <div className="flex h-[calc(100vh-64px)]">
      <ChatList
        conversations={conversations}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <ChatWindow
        conversation={selectedConversation}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}

export default App;
