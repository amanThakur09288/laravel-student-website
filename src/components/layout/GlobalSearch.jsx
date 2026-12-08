import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, CalendarDays, ClipboardCheck, CornerDownLeft, Search, X } from "lucide-react";
import { getCourses } from "../../api/courseApi";
import { getBatches } from "../../api/batchApi";
import { getQuizzes } from "../../api/quizApi";
import { matchesQuery, formatDate } from "../../utils/ui";

/*
| Search across courses, batches and quizzes from anywhere.
| Data is requested the first time the dialog opens, then reused.
*/

const GROUPS = [
  { key: "course", label: "Courses", icon: BookOpen },
  { key: "batch", label: "Batches", icon: CalendarDays },
  { key: "quiz", label: "Quizzes", icon: ClipboardCheck },
];

const quickLinks = [
  { key: "q-courses", group: "course", title: "Browse all courses", to: "/courses" },
  { key: "q-batches", group: "batch", title: "See upcoming batches", to: "/upcoming-batches" },
  { key: "q-quizzes", group: "quiz", title: "Practice with quizzes", to: "/quizzes" },
];

export default function GlobalSearch({ open, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const [query, setQuery] = useState("");
  const [data, setData] = useState({ courses: [], batches: [], quizzes: [] });
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);

  // Load once, the first time the dialog opens
  useEffect(() => {
    if (!open || loaded || loading) return;

    let cancelled = false;
    setLoading(true);

    Promise.allSettled([getCourses(), getBatches(), getQuizzes()]).then(
      ([courses, batches, quizzes]) => {
        if (cancelled) return;

        const items = (result) =>
          result.status === "fulfilled" && Array.isArray(result.value?.data)
            ? result.value.data
            : [];

        setData({
          courses: items(courses),
          batches: items(batches),
          quizzes: items(quizzes),
        });
        setLoaded(true);
        setLoading(false);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [open, loaded, loading]);

  // Focus input on open, lock page scroll, reset on close
  useEffect(() => {
    if (!open) return undefined;

    setQuery("");
    setActive(0);

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);

    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(timer);
    };
  }, [open]);

  const results = useMemo(() => {
    const text = query.trim();

    if (!text) return quickLinks;

    const courses = data.courses
      .filter((c) =>
        matchesQuery(text, c.course_name, c.category, c.level, c.short_description),
      )
      .slice(0, 5)
      .map((c) => ({
        key: `c-${c.id}`,
        group: "course",
        title: c.course_name,
        meta: [c.category, c.level].filter(Boolean).join(" · "),
        to: `/courses/${c.slug}`,
      }));

    const batches = data.batches
      .filter((b) =>
        matchesQuery(
          text,
          b.batch_name,
          b.course?.course_name,
          b.instructor_name,
          b.mode,
          b.short_description,
        ),
      )
      .slice(0, 5)
      .map((b) => ({
        key: `b-${b.id}`,
        group: "batch",
        title: b.course?.course_name || b.batch_name,
        meta: [b.batch_name, b.start_date ? `Starts ${formatDate(b.start_date)}` : ""]
          .filter(Boolean)
          .join(" · "),
        to: `/upcoming-batches/${b.slug}`,
      }));

    const quizzes = data.quizzes
      .filter((qz) => matchesQuery(text, qz.title, qz.description))
      .slice(0, 5)
      .map((qz) => ({
        key: `q-${qz.id}`,
        group: "quiz",
        title: qz.title,
        meta: qz.duration_minutes ? `${qz.duration_minutes} min` : "",
        to: `/quizzes/${qz.id}`,
      }));

    return [...courses, ...batches, ...quizzes];
  }, [query, data]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (item) => {
    if (!item) return;
    onClose();
    navigate(item.to);
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(results[active]);
    }
  };

  if (!open) return null;

  // Keep result rows grouped but navigable with one running index
  let runningIndex = -1;
  const grouped = GROUPS.map((group) => ({
    ...group,
    items: results.filter((item) => item.group === group.key),
  })).filter((group) => group.items.length > 0);

  return (
    <div
      className="fade-in fixed inset-0 z-[100] flex items-start justify-center bg-[rgba(11,26,47,0.55)] px-3 pt-[8vh] sm:pt-[12vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search courses, batches and quizzes"
        onKeyDown={onKeyDown}
        className="pop-in flex max-h-[78vh] w-full max-w-[640px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-20px_rgba(11,26,47,0.6)]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--line)] px-4">
          <Search size={20} aria-hidden="true" className="shrink-0 text-[var(--mute)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search courses, batches, quizzes"
            aria-label="Search"
            className="h-14 min-w-0 flex-1 border-0 bg-transparent text-[17px] text-[var(--ink)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[var(--mute)] hover:bg-[var(--line-2)]"
          >
            <X size={18} />
          </button>
        </div>

        <div ref={listRef} className="thin-scroll overflow-y-auto p-2">
          {loading && !loaded && (
            <p className="px-3 py-6 text-center text-[14px] text-[var(--mute)]">Loading...</p>
          )}

          {loaded && query.trim() && results.length === 0 && (
            <div className="px-3 py-8 text-center">
              <p className="font-semibold text-[var(--ink)]">Nothing found for "{query.trim()}"</p>
              <p className="mt-1 text-[14px] text-[var(--mute)]">
                Try a course name, a topic like "web", or an instructor.
              </p>
            </div>
          )}

          {grouped.map((group) => {
            const Icon = group.icon;

            return (
              <div key={group.key} className="mb-1">
                <p className="px-3 pb-1 pt-2 text-[13px] font-semibold text-[var(--mute)]">
                  {group.label}
                </p>

                {group.items.map((item) => {
                  runningIndex += 1;
                  const index = runningIndex;
                  const selected = index === active;

                  return (
                    <button
                      key={item.key}
                      type="button"
                      data-index={index}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => go(item)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border-0 px-3 py-2.5 text-left ${
                        selected ? "bg-[var(--link-soft)]" : "bg-transparent"
                      }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--paper)] text-[var(--ink-2)]">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-[var(--ink)]">
                          {item.title}
                        </span>
                        {item.meta && (
                          <span className="block truncate text-[13px] text-[var(--mute)]">
                            {item.meta}
                          </span>
                        )}
                      </span>
                      {selected && (
                        <CornerDownLeft size={15} aria-hidden="true" className="shrink-0 text-[var(--link)]" />
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="hidden items-center gap-4 border-t border-[var(--line)] bg-[var(--paper)] px-4 py-2 text-[12.5px] text-[var(--mute)] sm:flex">
          <span>Up and down to move</span>
          <span>Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
