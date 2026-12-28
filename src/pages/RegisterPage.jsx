import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, MessageCircle, Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";
import api from "../api/api";

const fields = [
  { name: "username", label: "Username", type: "text", icon: User, placeholder: "yourname", autoComplete: "username", minLength: 3 },
  { name: "email", label: "Email", type: "email", icon: Mail, placeholder: "you@example.com", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", icon: Lock, placeholder: "At least 8 characters", autoComplete: "new-password", minLength: 8 },
  { name: "confirmPassword", label: "Confirm password", type: "password", icon: Lock, placeholder: "Type it again", autoComplete: "new-password" },
];

const RegisterPage = () => {
  const [data, setData] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const { confirmPassword, ...user } = data;
      await api.post("/register", user);
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-indigo-600 p-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl rounded-bl-sm bg-indigo-600 text-white">
          <MessageCircle size={24} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Create your account</h2>
        <p className="mb-6 mt-1 text-sm text-slate-500">Sign up to start chatting.</p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {fields.map(({ label, icon: Icon, ...input }) => (
            <label key={input.name} className="block text-sm font-medium text-slate-700">
              {label}
              <div className="mt-1.5 flex items-center gap-3 rounded-xl border border-slate-300 px-3 text-slate-400 focus-within:border-indigo-600 focus-within:ring-4 focus-within:ring-indigo-100">
                <Icon size={18} />
                <input
                  {...input}
                  value={data[input.name]}
                  onChange={handleChange}
                  type={visible[input.name] ? "text" : input.type}
                  required
                  className="min-w-0 flex-1 bg-transparent py-3 font-normal text-slate-900 outline-none"
                />
                {input.type === "password" && (
                  <button
                    type="button"
                    onClick={() => setVisible((v) => ({ ...v, [input.name]: !v[input.name] }))}
                    aria-label={`${visible[input.name] ? "Hide" : "Show"} ${label.toLowerCase()}`}
                    className="hover:text-slate-700"
                  >
                    {visible[input.name] ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                )}
              </div>
            </label>
          ))}

          {error && (
            <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-indigo-600 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;