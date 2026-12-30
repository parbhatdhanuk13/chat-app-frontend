import { useState } from "react";
import {
  Send,
  Paperclip,
  Phone,
  MoreVertical,
  ArrowLeft,
  UserRound,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ChatSection() {
  const location = useLocation();
  const navigate = useNavigate();

  const userData = location?.state;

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
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-indigo-600">
      {/* Header */}
      <header className="shrink-0 border-b border-indigo-500 bg-indigo-600">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="rounded-lg p-2 text-white transition hover:bg-indigo-500 md:hidden"
            >
              <ArrowLeft size={22} />
            </button>

            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-indigo-600">
              <UserRound size={23} />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-indigo-600 bg-green-400" />
            </div>

            <div className="min-w-0">
              <h2 className="truncate font-semibold text-white">
                {userData?.username || userData?.name || "Chat User"}
              </h2>
              <p className="text-xs text-indigo-200">Chat conversation</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-white sm:gap-4">
            <button className="rounded-lg p-2 transition hover:bg-indigo-500">
              <Phone size={20} />
            </button>

            <button className="rounded-lg p-2 transition hover:bg-indigo-500">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Chat Messages */}
      <main className="flex-1 overflow-hidden bg-indigo-50">
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col">
          <div className="flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-6">
            <p className="text-center text-xs font-medium text-indigo-400">
              Today
            </p>

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "me" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[70%] ${
                    msg.sender === "me"
                      ? "rounded-br-sm bg-indigo-600 text-white"
                      : "rounded-bl-sm border border-indigo-100 bg-white text-slate-800"
                  }`}
                >
                  <p className="wrap-break-word text-sm leading-relaxed">
                    {msg.text}
                  </p>

                  <p
                    className={`mt-1 text-right text-[10px] ${
                      msg.sender === "me" ? "text-indigo-200" : "text-slate-400"
                    }`}
                  >
                    {msg.time}
                    {msg.sender === "me" && " ✓✓"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Message Input */}
      <footer className="shrink-0 border-t border-indigo-100 bg-white">
        <div className="mx-auto w-full max-w-5xl px-3 py-3 sm:px-6 sm:py-4">
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 sm:gap-3"
          >
            <button
              type="button"
              className="shrink-0 rounded-full p-2 text-indigo-400 transition hover:bg-indigo-50 hover:text-indigo-600"
            >
              <Paperclip size={21} />
            </button>

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="min-w-0 flex-1 rounded-full bg-indigo-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500"
            />

            <button
              type="submit"
              disabled={!message.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </footer>
    </div>
  );
}
