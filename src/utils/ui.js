/*
|--------------------------------------------------------------------------
| Shared display helpers (formatting + small view utilities)
|--------------------------------------------------------------------------
| Pure functions only. No API calls and no state.
*/

export const toArray = (value) => (Array.isArray(value) ? value : []);

// Items can be plain text or objects, always return text
export const toText = (item) =>
  typeof item === "string" ? item : (item?.title ?? item?.name ?? "");

export const toList = (value) =>
  Array.isArray(value) ? value.map(toText).filter(Boolean) : [];

export const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN").format(Number(price) || 0);

// Works for "2026-10-09" and "2026-10-09T00:00:00.000000Z"
export const formatDate = (date) => {
  if (!date) return "";

  const [year, month, day] = String(date).slice(0, 10).split("-").map(Number);

  if (!year) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
};

export const dateValue = (date) => {
  if (!date) return Number.MAX_SAFE_INTEGER;

  const [year, month, day] = String(date).slice(0, 10).split("-").map(Number);

  if (!year) return Number.MAX_SAFE_INTEGER;

  return new Date(year, month - 1, day).getTime();
};

export const formatTime = (time) => {
  if (!time) return "";

  const [hours, minutes] = String(time).split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes));

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatTiming = (start, end) =>
  start && end ? `${formatTime(start)} - ${formatTime(end)}` : "";

export const formatDuration = (seconds) => {
  if (
    seconds === null ||
    seconds === undefined ||
    !Number.isFinite(Number(seconds))
  ) {
    return "";
  }

  const totalSeconds = Math.floor(Number(seconds));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  }

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
};

export const initials = (name = "") =>
  String(name)
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

// Case-insensitive "does any field contain every word of the query"
export const matchesQuery = (query, ...fields) => {
  const words = String(query || "")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return true;

  const haystack = fields
    .flat()
    .filter((value) => value !== null && value !== undefined)
    .join(" ")
    .toLowerCase();

  return words.every((word) => haystack.includes(word));
};

/*
| Wire colours: each course category gets one conductor colour, taken
| from the blue/teal family of the academy palette. Same category = same colour everywhere.
*/
const WIRES = [
  { solid: "#2563eb", soft: "#eaf1ff", ink: "#1d4ed8" },
  { solid: "#0d9488", soft: "#e0f5f2", ink: "#0b6b62" },
  { solid: "#4f46e5", soft: "#ecebff", ink: "#3730a3" },
  { solid: "#0284c7", soft: "#e1f3fd", ink: "#075985" },
];

export const wireFor = (text = "") => {
  let hash = 0;
  const value = String(text || "network");

  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }

  return WIRES[hash % WIRES.length];
};

// Batch status -> chip class + whether it reads as "good news"
export const statusChip = (status) => {
  const map = {
    "Enrolling Open": "chip chip-ok",
    "Filling Fast": "chip chip-warn",
    "Few Seats Left": "chip chip-warn",
    "Coming Soon": "chip chip-link",
    "Sold Out": "chip chip-bad",
  };

  return map[status] || "chip";
};

export const seatsPercent = (batch) => {
  const total = Number(batch?.total_seats);
  const available = Number(batch?.available_seats);

  if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(available)) {
    return 0;
  }

  return Math.min(100, Math.max(0, (available / total) * 100));
};

export const hasDiscount = (batch) =>
  batch?.discounted_fee !== null &&
  batch?.discounted_fee !== undefined &&
  Number(batch?.discounted_fee) > 0;

// 5400 -> "1h 30m", 2700 -> "45m"
export const formatHours = (seconds) => {
  const total = Math.floor(Number(seconds) || 0);

  if (total <= 0) return "";

  const hours = Math.floor(total / 3600);
  const minutes = Math.round((total % 3600) / 60);

  if (hours > 0) return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;

  return `${Math.max(minutes, 1)}m`;
};
