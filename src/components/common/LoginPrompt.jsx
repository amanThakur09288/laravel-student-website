import { useEffect } from "react";
import { Lock } from "lucide-react";

/*
| "Please log in" dialog shown when a guest tries to watch a lesson or
| enroll. `onLogin` decides where to go, so the page keeps its routing.
*/
export default function LoginPrompt({
  open,
  onClose,
  onLogin,
  title = "Please log in to watch",
  text = "Sign in to your student account to access this video lesson and continue learning.",
}) {
  useEffect(() => {
    if (!open) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);

    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fade-in fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(13,27,62,0.6)] p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-prompt-title"
        className="pop-in w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--link-soft)] text-[var(--link-d)]">
          <Lock size={22} aria-hidden="true" />
        </div>

        <h3 id="login-prompt-title" className="text-[22px]">
          {title}
        </h3>

        <p className="mt-2 text-[15px] leading-7 text-[var(--ink-2)]">{text}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onLogin} className="btn btn-primary flex-1">
            Student login
          </button>
          <button type="button" onClick={onClose} className="btn btn-outline flex-1">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
