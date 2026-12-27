import { toast } from "react-toastify";

export const notify = {
  success: (message) => toast.success(message),
  info: (message) => toast.info(message),
  error: (err, fallback = "Something went wrong") =>
    toast.error(
      typeof err === "string" ? err : err?.response?.data?.message || fallback
    ),
};