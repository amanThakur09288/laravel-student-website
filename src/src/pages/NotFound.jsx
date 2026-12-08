import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="px-5 py-24 text-center">
      <h1 className="text-4xl font-extrabold">404</h1>
      <p className="mt-3 text-slate-500">Page not found.</p>
      <Link to="/" className="mt-6 inline-block font-semibold text-academy-700">
        Return home
      </Link>
    </div>
  );
}
