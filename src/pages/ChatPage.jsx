
import { useEffect, useState } from "react";
import {
  Send,
  Paperclip,
  Phone,
  MoreVertical,
  ArrowLeft,
  UserRound,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/api";
import socket from "../api/socketApi";

export default function ChatSection() {
  const location = useLocation();
  const navigate = useNavigate();

  const userData = location.state;

  const receiverId = userData?.id;
  const currentUserId = userData?.currentUserId;

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // Avoid duplicate messages when history and socket events overlap
  const addMessages = (incoming) => {
    setMessages((prev) => {
      const combined = [...prev, ...incoming];

      const unique = Array.from(
        new Map(combined.map((msg) => [msg.id, msg])).values()
      );

      return unique.sort(
        (a, b) =>
          new Date(a.createdAt) - new Date(b.createdAt)
      );
    });
  };

  // Fetch old messages and listen for new messages
  useEffect(() => {
    if (!receiverId || !currentUserId) return;

    const handleReceive = (newMessage) => {
      const isCurrentConversation =
        (String(newMessage.senderId) === String(currentUserId) &&
          String(newMessage.receiverId) === String(receiverId)) ||
        (String(newMessage.senderId) === String(receiverId) &&
          String(newMessage.receiverId) === String(currentUserId));

      if (isCurrentConversation) {
        addMessages([newMessage]);
      }
    };

    const handleError = (error) => {
      console.log("Socket message error:", error);
    };

    // Listen before fetching history to avoid missing new messages
    socket.on("message:receive", handleReceive);
    socket.on("message:error", handleError);

    if (!socket.connected) {
      socket.connect();
    }

    const getMessages = async () => {
      try {
        const response = await api.get(`/messages/${receiverId}`);

        if (response.data.success) {
          addMessages(response.data.messages);
        }
      } catch (error) {
        console.log("Fetch messages error:", error);
      }
    };

    getMessages();

    return () => {
      socket.off("message:receive", handleReceive);
      socket.off("message:error", handleError);
    };
  }, [receiverId, currentUserId]);

  // Send message through Socket.IO
  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim() || !receiverId) return;

    socket.emit("message:send", {
      receiverId,
      message: message.trim(),
    });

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
              className="rounded-lg p-2 text-white hover:bg-indigo-500 md:hidden"
            >
              <ArrowLeft size={22} />
            </button>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-indigo-600">
              <UserRound size={23} />
            </div>

            <div className="min-w-0">
              <h2 className="truncate font-semibold text-white">
                {userData?.username || userData?.name || "Chat User"}
              </h2>

              <p className="text-xs text-indigo-200">
                Chat conversation
              </p>
            </div>

          </div>

          <div className="flex items-center gap-2 text-white sm:gap-4">
            <button className="rounded-lg p-2 hover:bg-indigo-500">
              <Phone size={20} />
            </button>

            <button className="rounded-lg p-2 hover:bg-indigo-500">
              <MoreVertical size={20} />
            </button>
          </div>

        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-hidden bg-indigo-50">
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col">

          <div className="flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-6">

            <p className="text-center text-xs font-medium text-indigo-400">
              Today
            </p>

            {messages.map((msg) => {
              const isMine =
                String(msg.senderId) === String(currentUserId);

              return (
                <div
                  key={msg.id}
                  className={`flex ${
                    isMine ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[70%] ${
                      isMine
                        ? "rounded-br-sm bg-indigo-600 text-white"
                        : "rounded-bl-sm border border-indigo-100 bg-white text-slate-800"
                    }`}
                  >
                    <p className="wrap-break-word text-sm leading-relaxed">
                      {msg.message}
                    </p>

                    <p
                      className={`mt-1 text-right text-[10px] ${
                        isMine
                          ? "text-indigo-200"
                          : "text-slate-400"
                      }`}
                    >
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}

                      {isMine && " ✓"}
                    </p>
                  </div>
                </div>
              );
            })}

            {messages.length === 0 && (
              <p className="py-10 text-center text-sm text-indigo-400">
                No messages yet. Start a conversation!
              </p>
            )}

          </div>
        </div>
      </main>

      {/* Input */}
      <footer className="shrink-0 border-t border-indigo-100 bg-white">
        <div className="mx-auto w-full max-w-5xl px-3 py-3 sm:px-6 sm:py-4">

          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 sm:gap-3"
          >
            <button
              type="button"
              className="shrink-0 rounded-full p-2 text-indigo-400 hover:bg-indigo-50 hover:text-indigo-600"
            >
              <Paperclip size={21} />
            </button>

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="min-w-0 flex-1 rounded-full bg-indigo-50 px-4 py-3 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button
              type="submit"
              disabled={!message.trim() || !receiverId}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={18} />
            </button>
          </form>

        </div>
      </footer>

    </div>
  );
}
