import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, GraduationCap, LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { logoutStudent } from "../api/studentAuthApi";
import { clearStudent } from "../redux/slices/studentAuthSlice";
import Footer from "./Footer";

const companyUrl =
  import.meta.env.VITE_COMPANY_WEBSITE_URL || "https://networx256.com";

const navClass = ({ isActive }) =>
  `text-sm font-semibold transition ${
    isActive ? "text-blue-700" : "text-slate-600 hover:text-blue-700"
  }`;

export default function AcademyLayout({ children }) {
  const student = useSelector((state) => state.studentAuth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logoutStudent();
      toast.success("Logged out successfully");
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      dispatch(clearStudent());
      setLoggingOut(false);
      navigate("/courses", { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div
          //  className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
        >
          <Link to="/" className="flex items-center gap-3 text-blue-700">
            <div className="rounded-xl bg-blue-50 p-2">
              <GraduationCap size={27} />
            </div>

            <div>
              <div className="font-extrabold tracking-tight">
                Learning Academy
              </div>
              <div className="text-xs text-slate-500">
                by Networx Technologies
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <NavLink to="/courses" className={navClass}>
              Courses
            </NavLink>

            <NavLink to="/upcoming-batches" className={navClass}>
              Batch Scheduled
            </NavLink>

            {/* <NavLink to="/quizzes" className={navClass}>
              Quizzes
            </NavLink> */}
            <NavLink to="/assessments" className={navClass}>
              Assessment Portal
            </NavLink>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            {student ? (
              <>
                <Link
                  to="/student/dashboard"
                  className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-50"
                >
                  Student Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  <LogOut size={16} />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            ) : (
              // <Link to="/student/login" className="academy-button-outline">
              //   Student Login
              // </Link>
              <Link
                to="/student/login"
                className="group inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
              >
                <span className="flex flex-col text-left">
                  <span>Student Login</span>
                  <span className="text-xs font-normal text-slate-400">
                    Access your student portal
                  </span>
                </span>
              </Link>
              // <Link
              //   to="/student/login"
              //   className="group inline-flex items-center gap-3 rounded-xl border border-blue-700 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-800 hover:bg-blue-50 hover:text-blue-800 hover:shadow-md"
              // >
              //   <span className="flex flex-col text-left">
              //     <span>Student Login</span>
              //     <span className="text-xs font-normal text-slate-400">
              //       Access your student portal
              //     </span>
              //   </span>
              // </Link>
            )}

            <a
              href={companyUrl}
              className="group inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors duration-300 group-hover:bg-blue-100 group-hover:text-blue-700">
                <ArrowLeft
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </span>

              <span className="flex flex-col text-left">
                <span>Back to Networx Technologies</span>
                <span className="text-xs font-normal text-slate-400">
                  Visit our main website
                </span>
              </span>
            </a>
          </div>
        </div>

        <nav className="flex justify-center gap-5 border-t border-slate-100 py-3 md:hidden">
          <NavLink to="/courses" className={navClass}>
            Courses
          </NavLink>

          <NavLink to="/upcoming-batches" className={navClass}>
            Batches
          </NavLink>

          {/* <NavLink to="/quizzes" className={navClass}>
            Quizzes
          </NavLink> */}
          <NavLink to="/assessments" className={navClass}>
            Assessment Portal
          </NavLink>

          {student && (
            <NavLink to="/student/dashboard" className={navClass}>
              Dashboard
            </NavLink>
          )}
        </nav>
      </header>

      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
