import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { Bell, Search, UserPlus, Send, ArrowLeft, Phone, Video, Smile, Paperclip, X, Check, Users, LogOut } from "lucide-react";

const initialFriends = [
  { id: 1, name: "Aarav Sharma", online: true, unread: 0, messages: [
    { me: false, text: "Hey! How was your day?", time: "6:05 PM" },
    { me: true, text: "Pretty good, just finished work.", time: "6:08 PM" },
    { me: false, text: "Are we still on for tonight?", time: "6:12 PM" },
  ] },
  { id: 2, name: "Sita Rai", online: true, unread: 0, messages: [{ me: true, text: "Sent you the files.", time: "3:40 PM" }] },
  { id: 3, name: "Bikash Thapa", online: false, unread: 0, messages: [{ me: false, text: "See you tomorrow!", time: "Yesterday" }] },
];
const initialRequests = [{ id: 10, name: "Nisha Gurung" }, { id: 11, name: "Rohan KC" }];
const colors = ["bg-rose-500", "bg-amber-500", "bg-emerald-600", "bg-sky-600", "bg-fuchsia-600"];

const iconBtn = "p-2 rounded-full text-slate-500 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600";

function Avatar({ user }) {
  return (
    <div className="relative shrink-0">
      <div className={`grid h-11 w-11 place-items-center rounded-2xl font-semibold text-white ${colors[user.id % colors.length]}`}>
        {user.isGroup ? <Users size={20} /> : user.name[0]}
      </div>
      {user.online && <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500" />}
    </div>
  );
}

export default function ChatApp() {
  const navigate = useNavigate();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [friends, setFriends] = useState(initialFriends);
  const [requests, setRequests] = useState(initialRequests);
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [newName, setNewName] = useState("");
  const [panel, setPanel] = useState(null); // "add" | "bell" | "group" | null
  const [groupName, setGroupName] = useState("");
  const [members, setMembers] = useState([]);
  const [showEmoji, setShowEmoji] = useState(false);
  const [typing, setTyping] = useState({}); // { chatId: name of who is typing }

  const active = friends.find((f) => f.id === activeId);
  const shown = friends.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()));
  const update = (id, fn) => setFriends((list) => list.map((f) => (f.id === id ? fn(f) : f)));
  const toggle = (name) => setPanel(panel === name ? null : name);

  const openChat = (id) => {
    setActiveId(id);
    setDraft("");
    setShowEmoji(false);
    update(id, (f) => ({ ...f, unread: 0 }));
  };

  const logout = async () => {
    setLoggingOut(true);
    try {
      await api.post("/logout");
      navigate("/login", { replace: true });
    } catch {
      alert("Logout failed. Please try again.");
      setLoggingOut(false);
    }
  };

  const createGroup = () => {
    if (!groupName.trim() || members.length < 2) return;
    const id = Date.now();
    setFriends((list) => [{ id, name: groupName.trim(), isGroup: true, members, online: false, unread: 0, messages: [] }, ...list]);
    setGroupName("");
    setMembers([]);
    setPanel(null);
    openChat(id);
  };

  const toggleMember = (name) =>
    setMembers((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));

  // Demo only: fakes the other person typing and replying. Replace with socket events.
  const fakeReply = (chat) => {
    const from = chat.isGroup ? chat.members[0] : chat.name;
    setTyping((t) => ({ ...t, [chat.id]: from }));
    setTimeout(() => {
      const time = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      setTyping((t) => ({ ...t, [chat.id]: null }));
      update(chat.id, (f) => ({ ...f, messages: [...f.messages, { me: false, from, text: "Got it 👍", time }] }));
    }, 2000);
  };

  const send = () => {
    if (!draft.trim()) return;
    setShowEmoji(false);
    const time = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    update(activeId, (f) => ({ ...f, messages: [...f.messages, { me: true, text: draft.trim(), time }] }));
    setDraft("");
    fakeReply(active);
  };

  // Shows the file locally. To really send it, upload it to your backend first.
  const sendFile = (e) => {
    const file = e.target.files[0];
    e.target.value = ""; // allows picking the same file again
    if (!file) return;
    const time = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const attachment = { name: file.name, url: URL.createObjectURL(file), isImage: file.type.startsWith("image/") };
    update(activeId, (f) => ({ ...f, messages: [...f.messages, { me: true, text: "", file: attachment, time }] }));
    fakeReply(active);
  };

  const addFriend = (name, id = Date.now()) => {
    if (!name.trim()) return;
    setFriends((list) => [...list, { id, name: name.trim(), online: false, unread: 0, messages: [] }]);
  };

  const answer = (req, accept) => {
    if (accept) addFriend(req.name, req.id);
    setRequests((list) => list.filter((r) => r.id !== req.id));
  };

  return (
    <div className="flex h-dvh bg-white text-slate-900">
      {/* Sidebar */}
      <aside className={`${active ? "hidden md:flex" : "flex"} w-full flex-col border-r border-slate-200 md:w-80 md:shrink-0`}>
        <header className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">Chats</h1>
          <div className="flex gap-1">
            <button aria-label="New group" className={iconBtn} onClick={() => toggle("group")}><Users size={20} /></button>
            <button aria-label="Add friend" className={iconBtn} onClick={() => toggle("add")}><UserPlus size={20} /></button>
            <button aria-label="Notifications" className={`${iconBtn} relative`} onClick={() => toggle("bell")}>
              <Bell size={20} />
              {requests.length > 0 && (
                <span className="absolute right-0 top-0 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">{requests.length}</span>
              )}
            </button>
            <button aria-label="Log out" title="Log out" className={iconBtn} onClick={() => setConfirmLogout(true)}><LogOut size={20} /></button>
          </div>
        </header>

        {panel === "add" && (
          <div className="mx-4 mb-3 flex gap-2">
            <input autoFocus value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Friend's username"
              className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-indigo-600" />
            <button onClick={() => { addFriend(newName); setNewName(""); setPanel(null); }}
              className="rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700">Add</button>
          </div>
        )}

        {panel === "group" && (
          <div className="mx-4 mb-3 space-y-2 rounded-2xl bg-indigo-50 p-3 text-sm">
            <input autoFocus value={groupName} onChange={(e) => setGroupName(e.target.value)} placeholder="Group name"
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-indigo-600" />
            <div className="max-h-40 space-y-1 overflow-y-auto">
              {friends.filter((f) => !f.isGroup).map((f) => (
                <label key={f.id} className="flex items-center gap-2 py-1">
                  <input type="checkbox" checked={members.includes(f.name)} onChange={() => toggleMember(f.name)} className="accent-indigo-600" />
                  {f.name}
                </label>
              ))}
            </div>
            <button onClick={createGroup} disabled={!groupName.trim() || members.length < 2}
              className="w-full rounded-xl bg-indigo-600 py-2 font-medium text-white disabled:opacity-50">Create group (pick 2 or more)</button>
          </div>
        )}

        {panel === "bell" && (
          <div className="mx-4 mb-3 space-y-2 rounded-2xl bg-indigo-50 p-3">
            {requests.length === 0 && <p className="text-sm text-slate-500">No new notifications.</p>}
            {requests.map((r) => (
              <div key={r.id} className="flex items-center gap-2 text-sm">
                <p className="min-w-0 flex-1 truncate"><b>{r.name}</b> wants to connect</p>
                <button aria-label="Accept" onClick={() => answer(r, true)} className="rounded-full bg-indigo-600 p-1.5 text-white"><Check size={14} /></button>
                <button aria-label="Decline" onClick={() => answer(r, false)} className="rounded-full bg-white p-1.5 text-slate-500"><X size={14} /></button>
              </div>
            ))}
          </div>
        )}

        <label className="mx-4 mb-2 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-slate-400">
          <Search size={16} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search friends"
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none" />
        </label>

        <ul className="flex-1 overflow-y-auto px-2">
          {shown.map((f) => (
            <li key={f.id}>
              <button onClick={() => openChat(f.id)}
                className={`flex w-full items-center gap-3 rounded-2xl p-2 text-left ${f.id === activeId ? "bg-indigo-50" : "hover:bg-slate-50"}`}>
                <Avatar user={f} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{f.name}</p>
                  <p className={`truncate text-sm ${typing[f.id] ? "text-indigo-600" : "text-slate-500"}`}>
                    {typing[f.id] ? "typing..." : f.messages.at(-1)?.file?.name ?? f.messages.at(-1)?.text ?? "Say hello"}
                  </p>
                </div>
                {f.unread > 0 && <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs text-white">{f.unread}</span>}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Conversation */}
      <main className={`${active ? "flex" : "hidden md:flex"} min-w-0 flex-1 flex-col bg-slate-50`}>
        {!active ? (
          <p className="m-auto text-slate-400">Pick a friend to start chatting.</p>
        ) : (
          <>
            <header className="flex items-center gap-3 border-b border-slate-200 bg-white p-3">
              <button aria-label="Back" className={`${iconBtn} md:hidden`} onClick={() => setActiveId(null)}><ArrowLeft size={20} /></button>
              <Avatar user={active} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{active.name}</p>
                <p className="truncate text-xs text-slate-500">
                  {active.isGroup ? `You, ${active.members.join(", ")}` : active.online ? "Online" : "Offline"}
                </p>
              </div>
              <button aria-label="Voice call" className={iconBtn}><Phone size={20} /></button>
              <button aria-label="Video call" className={iconBtn}><Video size={20} /></button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {active.messages.map((m, i) => (
                <div key={i} className={`flex ${m.me ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] wrap-break-word rounded-2xl px-4 py-2 md:max-w-[60%] ${m.me ? "rounded-br-sm bg-indigo-600 text-white" : "rounded-bl-sm border border-slate-200 bg-white"}`}>
                    {active.isGroup && !m.me && <p className="text-xs font-semibold text-indigo-600">{m.from}</p>}
                    {m.file?.isImage && <img src={m.file.url} alt={m.file.name} className="max-h-60 rounded-xl" />}
                    {m.file && !m.file.isImage && (
                      <a href={m.file.url} download={m.file.name} className="flex items-center gap-2 text-sm underline">
                        <Paperclip size={16} className="shrink-0" />{m.file.name}
                      </a>
                    )}
                    {m.text && <p className="text-sm">{m.text}</p>}
                    <p className={`mt-1 text-right text-[10px] ${m.me ? "text-indigo-200" : "text-slate-400"}`}>{m.time}</p>
                  </div>
                </div>
              ))}
              {typing[active.id] && (
                <div role="status" className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex gap-1 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3 py-3">
                    {[0, 150, 300].map((d) => (
                      <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </span>
                  {typing[active.id]} is typing
                </div>
              )}
            </div>

            <footer className="flex items-center gap-1 border-t border-slate-200 bg-white p-3">
              <label className={`${iconBtn} cursor-pointer focus-within:outline`} title="Attach file">
                <Paperclip size={20} />
                <input type="file" aria-label="Attach file" onChange={sendFile} className="sr-only" />
              </label>
              <div className="relative">
                <button aria-label="Emoji" className={iconBtn} onClick={() => setShowEmoji(!showEmoji)}><Smile size={20} /></button>
                {showEmoji && (
                  <div className="absolute bottom-12 left-0 z-10 grid w-52 grid-cols-5 gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
                    {["😀", "😂", "😊", "😍", "😎", "😢", "😡", "👍", "🙏", "👏", "🎉", "🔥", "❤️", "🤔", "😴"].map((emoji) => (
                      <button key={emoji} className="rounded-lg p-1 text-xl hover:bg-slate-100" onClick={() => setDraft((d) => d + emoji)}>{emoji}</button>
                    ))}
                  </div>
                )}
              </div>
              <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && send()}
                placeholder="Type a message" className="min-w-0 flex-1 rounded-full bg-slate-100 px-4 py-2.5 text-sm outline-indigo-600" />
              <button aria-label="Send" onClick={send} className="rounded-full bg-indigo-600 p-2.5 text-white hover:bg-indigo-700"><Send size={18} /></button>
            </footer>
          </>
        )}
      </main>

      {confirmLogout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => !loggingOut && setConfirmLogout(false)}
          onKeyDown={(e) => e.key === "Escape" && !loggingOut && setConfirmLogout(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="logout-title" onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs rounded-3xl bg-white p-6 text-center shadow-xl">
            <h2 id="logout-title" className="text-lg font-bold">Log out?</h2>
            <p className="mt-1 text-sm text-slate-500">Are you sure you want to log out?</p>
            <div className="mt-5 flex gap-3">
              <button autoFocus disabled={loggingOut} onClick={() => setConfirmLogout(false)}
                className="flex-1 rounded-xl border border-slate-300 py-2.5 text-sm font-medium hover:bg-slate-50 disabled:opacity-50">
                Cancel
              </button>
              <button disabled={loggingOut} onClick={logout}
                className="flex-1 rounded-xl bg-rose-600 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-60">
                {loggingOut ? "Logging out..." : "Log out"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}