// import { CalendarDays } from "lucide-react";
// export default function Batches() {
//   return (
//     <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
//       <div className="inline-flex rounded-xl bg-academy-100 p-3 text-academy-700">
//         <CalendarDays />
//       </div>
//       <h1 className="mt-4 text-3xl font-extrabold">Upcoming Batches</h1>
//       <p className="mt-2 text-slate-500">
//         Upcoming training schedules will be loaded from your Laravel API.
//       </p>
//       <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
//         <p className="font-semibold">Batch API integration is the next step.</p>
//       </div>
//     </section>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Monitor,
  Repeat,
  Search,
  SearchX,
  Users,
  X,
} from "lucide-react";
import PageHeader from "../components/common/PageHeader";
// NOTE: adjust this import to match your real batch API file / function name.
import { getBatches } from "../api/batchApi";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN").format(Number(price) || 0);

const parseDate = (date) => {
  if (!date) return null;

  const [year, month, day] = String(date).slice(0, 10).split("-").map(Number);

  if (!year) return null;

  return new Date(year, month - 1, day);
};

const formatDate = (date) => {
  const parsed = parseDate(date);

  if (!parsed) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
};

const formatTime = (time) => {
  if (!time) return "";

  const [hours, minutes] = String(time).split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes));

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusStyle = (status) => {
  const styles = {
    "Enrolling Open": "bg-emerald-50 text-emerald-700 ring-emerald-200",
    "Filling Fast": "bg-orange-50 text-orange-700 ring-orange-200",
    "Few Seats Left": "bg-orange-50 text-orange-700 ring-orange-200",
    "Coming Soon": "bg-blue-50 text-blue-700 ring-blue-200",
    "Sold Out": "bg-red-50 text-red-700 ring-red-200",
  };

  return styles[status] || "bg-slate-50 text-slate-700 ring-slate-200";
};

const SkeletonCard = () => (
  <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white p-6">
    <div className="flex gap-4">
      <div className="h-16 w-16 rounded-xl bg-slate-200" />
      <div className="flex-1 space-y-3 pt-1">
        <div className="h-3 w-24 rounded bg-slate-200" />
        <div className="h-5 w-3/4 rounded bg-slate-200" />
      </div>
    </div>
    <div className="mt-6 space-y-3">
      <div className="h-3 w-full rounded bg-slate-200" />
      <div className="h-3 w-5/6 rounded bg-slate-200" />
      <div className="h-3 w-2/3 rounded bg-slate-200" />
    </div>
    <div className="mt-6 h-10 w-full rounded-lg bg-slate-200" />
  </div>
);

const Detail = ({ icon: Icon, children }) => (
  <p className="flex items-start gap-2.5 text-[13px] leading-5 text-slate-600">
    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#eff6ff] text-[#2563eb]">
      <Icon size={14} />
    </span>
    <span className="min-w-0">{children}</span>
  </p>
);

const BatchCard = ({ batch }) => {
  const isSoldOut = batch.status === "Sold Out";
  const hasDiscount = Number(batch.discounted_fee) > 0;

  const start = parseDate(batch.start_date);
  const month = start
    ? new Intl.DateTimeFormat("en-IN", { month: "short" }).format(start)
    : "TBA";
  const day = start ? String(start.getDate()).padStart(2, "0") : "--";

  const courseName = batch.course_name ?? batch.course?.course_name ?? "";

  const timing =
    batch.class_start_time && batch.class_end_time
      ? `${formatTime(batch.class_start_time)} - ${formatTime(
          batch.class_end_time,
        )}`
      : "";

  const mode =
    batch.location && batch.mode !== "Online"
      ? `${batch.mode} - ${batch.location}`
      : batch.mode;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2563eb]/40 hover:shadow-[0_24px_48px_-16px_rgba(37,99,235,0.3)]">
      <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#2563eb] to-[#60a5fa] transition-transform duration-500 group-hover:scale-x-100" />

      {/* Header */}
      <div className="bg-gradient-to-b from-[#eff6ff] to-white px-6 pb-3 pt-6">
        <div className="flex items-start gap-4">
          {/* Date tile */}
          <div className="flex h-[68px] w-[60px] shrink-0 flex-col overflow-hidden rounded-xl border border-[#2563eb]/20 bg-white text-center shadow-sm">
            <span className="bg-[#2563eb] py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              {month}
            </span>
            <span className="flex flex-1 items-center justify-center text-[22px] font-extrabold leading-none text-slate-900">
              {day}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            {batch.status && (
              <span
                className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${getStatusStyle(
                  batch.status,
                )}`}
              >
                {batch.status}
              </span>
            )}

            <h3 className="m-0 mt-2 line-clamp-2 text-[18px] font-bold leading-[26px] tracking-tight text-slate-900 transition-colors group-hover:text-[#2563eb]">
              {batch.batch_name}
            </h3>
          </div>
        </div>

        {courseName && (
          <p className="m-0 mt-3 truncate text-[12px] font-semibold uppercase tracking-wide text-[#2563eb]">
            {courseName}
          </p>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 space-y-3 px-6 pb-5 pt-3">
        {batch.start_date && (
          <Detail icon={CalendarDays}>
            Starts{" "}
            <strong className="font-semibold text-slate-900">
              {formatDate(batch.start_date)}
            </strong>
          </Detail>
        )}

        {timing && (
          <Detail icon={Clock}>
            <strong className="font-semibold text-slate-900">{timing}</strong>
          </Detail>
        )}

        {batch.class_days && (
          <Detail icon={Repeat}>
            <strong className="font-semibold text-slate-900">
              {batch.class_days}
            </strong>
          </Detail>
        )}

        {mode && (
          <Detail icon={Monitor}>
            <strong className="font-semibold text-slate-900">{mode}</strong>
          </Detail>
        )}

        {batch.available_seats !== undefined &&
          batch.available_seats !== null && (
            <Detail icon={Users}>
              <strong className="font-semibold text-slate-900">
                {batch.available_seats}
              </strong>
              {batch.total_seats ? ` of ${batch.total_seats}` : ""} seats
              available
            </Detail>
          )}
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
        <div>
          {hasDiscount ? (
            <p className="m-0 flex items-end gap-2">
              <span className="text-[20px] font-extrabold leading-none text-[#2563eb]">
                Rs. {formatPrice(batch.discounted_fee)}
              </span>
              <span className="text-[12px] text-slate-400 line-through">
                Rs. {formatPrice(batch.fee)}
              </span>
            </p>
          ) : (
            <p className="m-0 text-[20px] font-extrabold leading-none text-[#2563eb]">
              Rs. {formatPrice(batch.fee)}
            </p>
          )}
        </div>

        <Link
          to={`/upcoming-batches/${batch.slug}`}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-2.5 text-[12px] font-bold text-white shadow-sm transition-all duration-300 hover:shadow-md ${
            isSoldOut
              ? "bg-slate-500 hover:bg-slate-600"
              : "bg-[#2563eb] hover:bg-[#1d4ed8]"
          }`}
        >
          {isSoldOut ? "View Batch" : "View & Enroll"}
          <ArrowRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
};

export default function Batches() {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");

  useEffect(() => {
    let cancelled = false;

    const fetchBatches = async () => {
      try {
        setLoading(true);

        const response = await getBatches();
        const items = Array.isArray(response?.data) ? response.data : [];

        if (!cancelled) {
          setBatches(items);
        }
      } catch (error) {
        console.error("Failed to fetch batches:", error);

        if (!cancelled) {
          setBatches([]);
          toast.error(
            error?.response?.data?.message ||
              "Unable to load upcoming batches. Please try again later.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchBatches();

    return () => {
      cancelled = true;
    };
  }, []);

  // Statuses that actually exist in the data
  const statuses = useMemo(
    () => ["All", ...new Set(batches.map((b) => b.status).filter(Boolean))],
    [batches],
  );

  const filteredBatches = useMemo(() => {
    const q = query.trim().toLowerCase();

    return batches.filter((batch) => {
      const matchesStatus = status === "All" || batch.status === status;
      const matchesQuery =
        !q ||
        [
          batch.batch_name,
          batch.course_name ?? batch.course?.course_name,
          batch.mode,
          batch.location,
        ]
          .filter(Boolean)
          .some((text) => String(text).toLowerCase().includes(q));

      return matchesStatus && matchesQuery;
    });
  }, [batches, query, status]);

  const clearFilters = () => {
    setQuery("");
    setStatus("All");
  };

  const hasBatches = !loading && batches.length > 0;

  return (
    <>
      <PageHeader title="Upcoming Batches" />

      <section className="bg-slate-50 pb-[80px] pt-8">
        <div className="mx-auto w-full max-w-[1170px] px-[15px]">
          {/* Intro */}
          <div className="mx-auto max-w-[760px] text-center">
            <span className="mb-2 inline-block text-[11px] font-bold uppercase tracking-[1.5px] text-[#2563eb]">
              Join a Batch
            </span>

            <h1 className="mb-3 text-[28px] font-extrabold leading-[1.2] tracking-tight text-slate-900 md:text-[38px]">
              Upcoming Training Batches
            </h1>

            <p className="m-0 text-[14px] leading-[25px] text-slate-500 md:text-[15px]">
              Pick the batch that fits your schedule and reserve your seat
              before it fills up.
            </p>
          </div>

          {/* Search + status filter */}
          {hasBatches && (
            <div className="mx-auto mt-8 max-w-[620px]">
              <div className="relative">
                <Search
                  size={20}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search batches by name, course or mode..."
                  className="w-full rounded-full border border-slate-200 bg-white py-3.5 pr-12 text-[15px] text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#2563eb] focus:ring-4 focus:ring-[#2563eb]/15"
                  style={{ paddingLeft: "3.25rem" }}
                />

                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {statuses.length > 2 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {statuses.map((item) => (
                    <button
                      key={item}
                      onClick={() => setStatus(item)}
                      className={`rounded-full border px-4 py-1.5 text-[13px] font-semibold transition ${
                        status === item
                          ? "border-[#2563eb] bg-[#2563eb] text-white shadow-sm"
                          : "border-slate-200 bg-white text-slate-600 hover:border-[#2563eb]/40 hover:text-[#2563eb]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Result count */}
          {hasBatches && (
            <div className="mb-5 mt-10 flex items-center justify-between border-b border-slate-200 pb-3">
              <p className="m-0 text-sm text-slate-500">
                Showing{" "}
                <span className="font-bold text-slate-900">
                  {filteredBatches.length}
                </span>{" "}
                {filteredBatches.length === 1 ? "batch" : "batches"}
              </p>

              {(query || status !== "All") && (
                <button
                  onClick={clearFilters}
                  className="text-sm font-semibold text-[#2563eb] transition hover:text-[#1d4ed8]"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}

          {/* Loading skeleton */}
          {loading && (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          )}

          {/* No batches at all */}
          {!loading && batches.length === 0 && (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-20 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#dbeafe] text-[#2563eb]">
                <CalendarDays size={30} />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                No Upcoming Batches
              </h3>

              <p className="mx-auto mt-2 max-w-[460px] text-sm leading-6 text-slate-500">
                No batch is scheduled right now. Contact us and we will let you
                know when the next batch starts.
              </p>

              <Link
                to="/contact"
                className="mt-5 inline-flex rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1d4ed8]"
              >
                Contact Us
              </Link>
            </div>
          )}

          {/* Batches exist, but filters match nothing */}
          {hasBatches && filteredBatches.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#dbeafe] text-[#2563eb]">
                <SearchX size={30} />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                No matching batches
              </h3>

              <p className="mx-auto mt-2 max-w-[420px] text-sm leading-6 text-slate-500">
                Try a different search word or status.
              </p>

              <button
                onClick={clearFilters}
                className="mt-5 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1d4ed8]"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Batch grid */}
          {!loading && filteredBatches.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredBatches.map((batch) => (
                <BatchCard key={batch.id} batch={batch} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
