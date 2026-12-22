import { Link } from "react-router-dom";
export default function Login() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold">Student Login</h1>
        <p className="mt-2 text-slate-500">
          Sign in to access your learning dashboard.
        </p>
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">
          Authentication will be connected to your existing Laravel Sanctum API.
          No authentication code has been changed yet.
        </div>
        <Link
          to="/courses"
          className="mt-6 block text-center text-sm font-semibold text-academy-700 hover:underline"
        >
          Browse courses without logging in
        </Link>
      </div>
    </section>
  );
}
