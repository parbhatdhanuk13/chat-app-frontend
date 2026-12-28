import { Link } from "react-router-dom";
import { MessageCircle, Home } from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-indigo-600 p-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-xl">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl rounded-bl-sm bg-indigo-100 text-indigo-700">
          <MessageCircle size={28} />
        </div>
        <p className="mt-5 text-6xl font-bold text-indigo-600">404</p>
        <h1 className="mt-2 text-xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:ring-4 focus-visible:ring-indigo-200"
        >
          <Home size={16} />
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;