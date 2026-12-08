import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, Check, SearchX } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Brand mark: three linked nodes                                      */
/* ------------------------------------------------------------------ */
export const LogoMark = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="11" fill="#0b1a2f" />
    <path
      d="M12 27 20 13l8 14M12 27h16"
      stroke="#93c5fd"
      strokeWidth="2"
      strokeLinejoin="round"
      fill="none"
    />
    <circle cx="20" cy="13" r="3.6" fill="#60a5fa" />
    <circle cx="12" cy="27" r="3.2" fill="#fff" />
    <circle cx="28" cy="27" r="3.2" fill="#fff" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Breadcrumbs                                                         */
/* ------------------------------------------------------------------ */
export const Breadcrumbs = ({ items, dark = false }) => (
  <nav aria-label="Breadcrumb">
    <ol
      className={`m-0 flex list-none flex-wrap items-center gap-1 p-0 text-[13.5px] ${
        dark ? "text-white/70" : "text-[var(--mute)]"
      }`}
    >
      {items.map((item, index) => {
        const last = index === items.length - 1;

        return (
          <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1">
            {item.to && !last ? (
              <Link
                to={item.to}
                className={`rounded no-underline ${
                  dark ? "text-white/80 hover:text-white" : "hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={last ? "page" : undefined}
                className={`truncate ${last ? (dark ? "text-white" : "text-[var(--ink)]") : ""}`}
                style={{ maxWidth: 260 }}
              >
                {item.label}
              </span>
            )}
            {!last && <ChevronRight size={14} aria-hidden="true" className="shrink-0 opacity-60" />}
          </li>
        );
      })}
    </ol>
  </nav>
);

/* ------------------------------------------------------------------ */
/* Section heading used on detail pages                                */
/* ------------------------------------------------------------------ */
export const SectionHeading = ({ title, description, id }) => (
  <div className="mb-5">
    <h2 id={id} className="text-[24px] sm:text-[28px]">
      {title}
    </h2>
    {description && (
      <p className="mt-2 max-w-[62ch] text-[15px] text-[var(--mute)]">{description}</p>
    )}
  </div>
);

/* ------------------------------------------------------------------ */
/* Accordion row                                                       */
/* ------------------------------------------------------------------ */
export const Disclosure = ({
  title,
  lead,
  meta,
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="surface overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        className="flex min-h-[56px] w-full cursor-pointer items-center gap-3 border-0 bg-transparent px-4 py-3 text-left sm:px-5"
      >
        {lead}
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-[var(--ink)]">{title}</span>
          {meta && <span className="mt-0.5 block text-[13px] text-[var(--mute)]">{meta}</span>}
        </span>
        <ChevronDown
          size={20}
          aria-hidden="true"
          className={`shrink-0 text-[var(--mute)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="border-t border-[var(--line-2)] bg-[#fafbfd] px-4 py-4 sm:px-5">
          {children}
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Check list                                                          */
/* ------------------------------------------------------------------ */
export const CheckList = ({ items, columns = false }) => (
  <ul
    className={`m-0 grid list-none gap-3 p-0 ${columns ? "sm:grid-cols-2" : ""}`}
  >
    {items.map((item, index) => (
      <li key={index} className="flex items-start gap-3 text-[15px] leading-6 text-[var(--ink-2)]">
        <span className="mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[var(--ok-soft)] text-[var(--ok)]">
          <Check size={12} strokeWidth={3} aria-hidden="true" />
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

/* ------------------------------------------------------------------ */
/* Loading + empty states                                              */
/* ------------------------------------------------------------------ */
export const Spinner = ({ label = "Loading..." }) => (
  <div className="py-16 text-center" role="status">
    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-[3px] border-[var(--line)] border-t-[var(--link)]" />
    <p className="mt-4 text-sm text-[var(--mute)]">{label}</p>
  </div>
);

export const CardSkeletons = ({ count = 6 }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
    {Array.from({ length: count }).map((_, index) => (
      <div key={index} className="surface overflow-hidden">
        <div className="skeleton h-[132px] rounded-none" />
        <div className="space-y-3 p-5">
          <div className="skeleton h-5 w-3/4" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-5/6" />
          <div className="skeleton mt-4 h-10 w-full" />
        </div>
      </div>
    ))}
  </div>
);

export const EmptyState = ({ icon: Icon = SearchX, title, text, action }) => (
  <div className="surface mx-auto max-w-[560px] px-6 py-12 text-center">
    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--link-soft)] text-[var(--link)]">
      <Icon size={26} aria-hidden="true" />
    </div>
    <h3 className="text-[20px]">{title}</h3>
    {text && <p className="mx-auto mt-2 max-w-[44ch] text-[15px] text-[var(--mute)]">{text}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export const ErrorState = ({ title, text, onRetry }) => (
  <div className="mx-auto max-w-[560px] rounded-[14px] border border-[#f3c6c3] bg-[var(--bad-soft)] px-6 py-10 text-center">
    <h3 className="text-[20px] text-[#a52621]">{title}</h3>
    {text && <p className="mt-2 text-[15px] text-[#a52621]">{text}</p>}
    {onRetry && (
      <button type="button" onClick={onRetry} className="btn btn-primary mt-6">
        Try again
      </button>
    )}
  </div>
);

/* ------------------------------------------------------------------ */
/* Search + filter toolbar pieces                                      */
/* ------------------------------------------------------------------ */
export const FilterSelect = ({ label, value, onChange, options }) => (
  <label className="block min-w-0">
    <span className="mb-1 block text-[13px] font-semibold text-[var(--ink-2)]">{label}</span>
    <select
      className="field"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
);

export const Segmented = ({ label, value, onChange, options }) => (
  <div role="group" aria-label={label} className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
    {options.map((option) => {
      const active = option.value === value;

      return (
        <button
          key={option.value}
          type="button"
          aria-pressed={active}
          onClick={() => onChange(option.value)}
          className={`min-h-[40px] shrink-0 cursor-pointer rounded-full border px-4 text-[14px] font-semibold transition ${
            active
              ? "border-[var(--ink)] bg-[var(--ink)] text-white"
              : "border-[var(--line)] bg-white text-[var(--ink-2)] hover:border-[#9aa9c2]"
          }`}
        >
          {option.label}
        </button>
      );
    })}
  </div>
);
