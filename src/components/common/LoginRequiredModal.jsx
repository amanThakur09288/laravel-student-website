import { Link } from "react-router-dom";
const LoginRequiredModal = ({ open, onClose,text }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-required-title"
        className="relative w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl sm:p-9"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login popup"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500 transition hover:bg-slate-200"
        >
          ×
        </button>

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
          🔐
        </div>

        <h3
          id="login-required-title"
          className="mt-6 text-2xl font-bold text-slate-900"
        >
          Login Required
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-500">{text}</p>

        <div className="mt-7 space-y-3">
          <Link
            to="/student/login"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
          >
            Login to Continue →
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Maybe Later
          </button>
        </div>

        <p className="mt-5 text-xs text-slate-400">
          Networx Technologies Learning Academy
        </p>
      </div>
    </div>
  );
};
export default LoginRequiredModal;
