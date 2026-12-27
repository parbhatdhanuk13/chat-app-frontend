import { Link } from "react-router-dom";
import { MessageCircle, Users, Smile, Paperclip, Bell, Phone } from "lucide-react";

const features = [
  { icon: Users, title: "Group chats", text: "Bring your friends into one conversation." },
  { icon: Smile, title: "Emojis", text: "Say it with a smile when words aren't enough." },
  { icon: Paperclip, title: "File sharing", text: "Attach photos and documents to your messages." },
  { icon: Bell, title: "Notifications", text: "See new friend requests from the bell." },
  { icon: Phone, title: "Calls, coming soon", text: "Audio and video calling is on the way." },
];

const bubble = "max-w-[80%] rounded-2xl px-4 py-2 text-sm";

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-white text-slate-900">
      <header className="bg-indigo-600 text-white">
        <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
          <span className="flex items-center gap-2 text-lg font-bold">
            <MessageCircle size={22} /> ChatApp
          </span>
          <Link to="/login" className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50">
            Log in
          </Link>
        </nav>

        <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Your friends are one message away</h1>
            <p className="mt-4 max-w-md text-indigo-100">
              Chat one to one or in groups, share files and keep up with friend requests.
            </p>
            <Link to="/login" className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
              Start chatting
            </Link>
          </div>

          <div aria-hidden="true" className="space-y-3 rounded-3xl bg-slate-50 p-5 text-slate-900 shadow-2xl">
            <p className={`${bubble} w-fit rounded-bl-sm border border-slate-200 bg-white`}>Are we still on for tonight? 🍜</p>
            <p className={`${bubble} ml-auto w-fit rounded-br-sm bg-indigo-600 text-white`}>Yes! See you at 7.</p>
            <p className={`${bubble} w-fit rounded-bl-sm border border-slate-200 bg-white`}>Perfect 🎉</p>
          </div>
        </section>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-8 text-2xl font-bold">What you can do</h2>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl rounded-bl-sm bg-indigo-100 text-indigo-700">
                <Icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </main>

      <footer className="border-t border-slate-200 p-6 text-center text-sm text-slate-500">ChatApp</footer>
    </div>
  );
}