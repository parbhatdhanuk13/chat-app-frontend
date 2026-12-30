import { LogOut, UserRound, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/api";
import { Link, useNavigate } from "react-router-dom";
import socket from "../api/socketApi";

export default function UserPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [currentUser, setcurrentUser] = useState({});

  const getUsers = async () => {
    try {
      const response = await api.get("/users");
      if (response) {
        setUsers(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const me = async () => {
    try {
      const response = await api.get("/me");
      if (response) {
        setcurrentUser(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/logout");
      socket.disconnect();
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
    me();
  }, []);

  return (
    <div className="min-h-dvh bg-indigo-600">
      {/* Top Header */}
      <header className="border-b border-indigo-500 bg-indigo-600">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Welcome {currentUser?.username}!
            </h1>
            <p className="mt-1 text-sm text-indigo-100">
              Connect and chat with your friends.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-6 py-8">
        {/* Friends Heading */}
        <div className="mb-5">
          <h2 className="text-xl font-bold text-white">All Friends</h2>
          <p className="mt-1 text-sm text-indigo-100">
            Your friends are listed below.
          </p>
        </div>

        {/* User List */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          <div className="max-h-[65vh] divide-y divide-slate-100 overflow-y-auto">
            {users?.map((user) => (
              <>
                <Link
                  to={`/chat`}
                  state={{
                    ...user,
                    currentUserId: currentUser.id,
                  }}
                >
                  <div
                    key={user?.id}
                    className="flex items-center gap-4 px-5 py-4 transition hover:bg-indigo-50"
                  >
                    {/* Avatar */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                      <UserRound size={23} />
                    </div>

                    {/* User Details */}
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-slate-900">
                        {user.name}
                      </h3>
                      <p className="mt-1 truncate text-sm text-slate-500">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </Link>
              </>
            ))}

            {users.length === 0 && (
              <div className="py-12 text-center text-sm text-slate-400">
                No friends found.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
