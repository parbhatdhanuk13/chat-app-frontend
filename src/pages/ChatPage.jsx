import { useState } from "react";
import { Send, Paperclip, Phone, MoreVertical, ArrowLeft } from "lucide-react";

export default function ChatSection() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hey! How are you?",
      sender: "other",
      time: "10:30 AM",
    },
    {
      id: 2,
      text: "I'm good! What about you?",
      sender: "me",
      time: "10:31 AM",
    },
    {
      id: 3,
      text: "I'm doing great. Let's catch up!",
      sender: "other",
      time: "10:32 AM",
    },
  ]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: message.trim(),
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
  };

  return (
    <div className="flex flex-col h-150 w-full max-w-3xl mx-auto bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <button className="md:hidden">
            <ArrowLeft size={20} />
          </button>

          <div className="relative">
            <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
              JD
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
          </div>

          <div>
            <h2 className="font-semibold text-gray-900">John Doe</h2>
            <p className="text-xs text-green-600">Online</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-gray-500">
          <button className="hover:text-blue-600">
            <Phone size={20} />
          </button>
          <button className="hover:text-blue-600">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 bg-gray-50 space-y-4">
        <p className="text-center text-xs text-gray-400">Today</p>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.sender === "me" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                msg.sender === "me"
                  ? "bg-blue-600 text-white rounded-br-sm"
                  : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm"
              }`}
            >
              <p className="text-sm wrap-break-word">{msg.text}</p>

              <p
                className={`text-[10px] text-right mt-1 ${
                  msg.sender === "me" ? "text-blue-100" : "text-gray-400"
                }`}
              >
                {msg.time}
                {msg.sender === "me" && " ✓✓"}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <form
        onSubmit={sendMessage}
        className="flex items-center gap-3 p-4 border-t border-gray-200 bg-white"
      >
        <button type="button" className="text-gray-400 hover:text-blue-600">
          <Paperclip size={21} />
        </button>

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-3 text-sm bg-gray-100 rounded-full outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          disabled={!message.trim()}
          className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
