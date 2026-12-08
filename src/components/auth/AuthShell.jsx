import Topology from "../common/Topology";
import { LogoMark } from "../common/ui";

/*
| Two-column frame for login and register: a brand panel on large
| screens, the form always visible and centred on small ones.
*/
export default function AuthShell({ title, subtitle, children, footer, wide = false }) {
  return (
    <div className="grid min-h-[calc(100vh-64px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="on-dark relative hidden overflow-hidden bg-[var(--ink)] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-2.5">
          <LogoMark size={36} />
          <span className="font-display text-[18px] font-bold text-white">Learning Academy</span>
        </div>

        <div>
          <Topology className="mx-auto h-auto w-full max-w-[460px]" />
          <h2 className="mt-8 max-w-[18ch] text-[34px] leading-[1.1] text-white">
            Your lessons, quizzes and results in one place
          </h2>
          <p className="mt-3 max-w-[40ch] text-[16px] leading-7 text-white/70">
            Sign in to take timed quizzes and pick up your video lessons where you left off.
          </p>
        </div>

        <div className="cable absolute inset-x-0 bottom-0" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i /><i />
        </div>
      </aside>

      <section className="flex items-center justify-center px-4 py-10 sm:px-8 sm:py-14">
        <div className={`w-full ${wide ? "max-w-[560px]" : "max-w-[440px]"}`}>
          <div className="surface p-6 sm:p-8">
            <h1 className="text-[30px]">{title}</h1>
            <p className="mt-2 text-[15px] text-[var(--mute)]">{subtitle}</p>
            {children}
          </div>
          {footer && <p className="mt-5 text-center text-[15px] text-[var(--ink-2)]">{footer}</p>}
        </div>
      </section>
    </div>
  );
}
