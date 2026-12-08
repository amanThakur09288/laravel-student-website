import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  X,
} from "lucide-react";
import { LogoMark } from "../common/ui";
import { initials } from "../../utils/ui";

const links = [
  { to: "/courses", label: "Courses" },
  { to: "/upcoming-batches", label: "Batches" },
  { to: "/quizzes", label: "Quizzes" },
];

const desktopLink = ({ isActive }) =>
  `relative rounded-lg px-3 py-2 text-[15px] font-semibold no-underline transition-colors ${
    isActive
      ? "text-[var(--ink)] after:absolute after:inset-x-3 after:-bottom-[15px] after:h-[3px] after:rounded-full after:bg-[var(--link)]"
      : "text-[var(--ink-2)] hover:text-[var(--ink)]"
  }`;

const drawerLink = ({ isActive }) =>
  `flex min-h-[48px] items-center rounded-xl px-4 text-[17px] font-semibold no-underline ${
    isActive ? "bg-[var(--link-soft)] text-[var(--link-d)]" : "text-[var(--ink)]"
  }`;

export default function SiteHeader({
  student,
  loggingOut,
  onLogout,
  onOpenSearch,
  companyUrl,
}) {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menus whenever the route changes
  useEffect(() => {
    setDrawerOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  // Close the account menu on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Lock scroll while the mobile drawer is open
  useEffect(() => {
    if (!drawerOpen) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen]);

  const name = student?.name || student?.username || "Student";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-white/95 backdrop-blur">
      <div className="wrap flex h-[64px] items-center gap-3 sm:gap-5">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 no-underline" aria-label="Learning Academy home">
          <LogoMark />
          <span className="leading-tight">
            <span className="font-display block text-[17px] font-bold text-[var(--ink)]">
              Learning Academy
            </span>
            <span className="hidden text-[12px] text-[var(--mute)] sm:block">
              Network Technologies
            </span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={desktopLink}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="flex h-[44px] cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-3 text-[14px] text-[var(--mute)] hover:border-[#b7c4db] md:w-[220px] lg:w-[260px]"
          >
            <Search size={18} aria-hidden="true" />
            <span className="hidden flex-1 text-left md:block">Search</span>
            <kbd className="hidden rounded border border-[var(--line)] bg-white px-1.5 text-[12px] font-semibold text-[var(--mute)] lg:block">
              Ctrl K
            </kbd>
          </button>

          {student ? (
            <div className="relative hidden sm:block" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((previous) => !previous)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                className="flex h-[44px] cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--line)] bg-white pl-1.5 pr-2.5 hover:border-[#b7c4db]"
              >
                <span className="flex h-[32px] w-[32px] items-center justify-center rounded-lg bg-[var(--ink)] text-[13px] font-bold text-white">
                  {initials(name)}
                </span>
                <span className="hidden max-w-[110px] truncate text-[14px] font-semibold text-[var(--ink)] md:block">
                  {name.split(" ")[0]}
                </span>
                <ChevronDown size={16} aria-hidden="true" className="text-[var(--mute)]" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="pop-in absolute right-0 top-[calc(100%+8px)] w-[240px] overflow-hidden rounded-xl border border-[var(--line)] bg-white shadow-[0_20px_40px_-18px_rgba(11,26,47,0.45)]"
                >
                  <div className="border-b border-[var(--line-2)] px-4 py-3">
                    <p className="m-0 truncate font-semibold text-[var(--ink)]">{name}</p>
                    {student?.email && (
                      <p className="m-0 truncate text-[13px] text-[var(--mute)]">{student.email}</p>
                    )}
                  </div>
                  <Link
                    role="menuitem"
                    to="/student/dashboard"
                    className="flex min-h-[46px] items-center gap-3 px-4 text-[15px] font-semibold text-[var(--ink)] no-underline hover:bg-[var(--paper)]"
                  >
                    <LayoutDashboard size={17} aria-hidden="true" />
                    Student dashboard
                  </Link>
                  <button
                    role="menuitem"
                    type="button"
                    onClick={onLogout}
                    disabled={loggingOut}
                    className="flex min-h-[46px] w-full cursor-pointer items-center gap-3 border-0 border-t border-[var(--line-2)] bg-transparent px-4 text-left text-[15px] font-semibold text-[var(--bad)] hover:bg-[var(--paper)] disabled:opacity-60"
                  >
                    <LogOut size={17} aria-hidden="true" />
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/student/login" className="btn btn-ghost">
                Student login
              </Link>
              <Link to="/student/register" className="btn btn-primary">
                Create account
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[10px] border border-[var(--line)] bg-white text-[var(--ink)] lg:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Mobile and tablet drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[90] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div
            className="fade-in absolute inset-0 bg-[rgba(11,26,47,0.55)]"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          <div className="absolute inset-y-0 right-0 flex w-[min(86vw,360px)] flex-col bg-white shadow-2xl" style={{ animation: "fade 0.15s ease-out" }}>
            <div className="flex h-[64px] shrink-0 items-center justify-between border-b border-[var(--line)] px-4">
              <span className="font-display text-[17px] font-bold text-[var(--ink)]">Menu</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[10px] border-0 bg-transparent text-[var(--ink)]"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3" aria-label="Mobile">
              <NavLink to="/" end className={drawerLink}>
                Home
              </NavLink>
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} className={drawerLink}>
                  {link.label}
                </NavLink>
              ))}
              {student && (
                <NavLink to="/student/dashboard" className={drawerLink}>
                  Student dashboard
                </NavLink>
              )}

              <a
                href={companyUrl}
                className="mt-2 flex min-h-[48px] items-center gap-2 rounded-xl px-4 text-[16px] font-semibold text-[var(--mute)] no-underline"
              >
                Company website
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </nav>

            <div className="shrink-0 border-t border-[var(--line)] p-4">
              {student ? (
                <>
                  <p className="m-0 mb-3 truncate text-[14px] text-[var(--mute)]">
                    Signed in as <strong className="text-[var(--ink)]">{name}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={onLogout}
                    disabled={loggingOut}
                    className="btn btn-outline btn-block"
                  >
                    <LogOut size={17} aria-hidden="true" />
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </>
              ) : (
                <div className="grid gap-2.5">
                  <Link to="/student/register" className="btn btn-primary btn-block">
                    Create account
                  </Link>
                  <Link to="/student/login" className="btn btn-outline btn-block">
                    Student login
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
