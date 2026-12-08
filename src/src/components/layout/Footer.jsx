import {
  ArrowUpRight,
  Facebook,
  GraduationCap,
  Linkedin,
  Twitter,
} from "lucide-react";

const companyUrl =
  import.meta.env.VITE_COMPANY_WEBSITE_URL || "https://networx256.com";

const socialLinks = [
  {
    name: "Facebook",
    // href: "https://www.facebook.com/networx256/",
    icon: Facebook,
    hover: "hover:bg-[#1877F2]",
  },
  // Replace these URLs with the actual company profiles before enabling.
  {
    name: "Twitter",
    // href: "YOUR_TWITTER_URL",
    icon: Twitter,
    hover: "hover:bg-sky-500",
  },
  {
    name: "LinkedIn",
    // href: "YOUR_LINKEDIN_URL",
    icon: Linkedin,
    hover: "hover:bg-blue-700",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#101B35] text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2">
          {/* Academy Branding */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                <GraduationCap size={26} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  Learning Academy
                </h2>

                <p className="mt-1 text-sm text-blue-200">
                  by Networx Technologies
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              Learn, practice and build skills for your next opportunity through
              structured courses, video lessons and assessments.
            </p>
          </div>

          {/* Social */}
          <div className="md:justify-self-end">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Connect with us
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Follow Networx Technologies on social media.
            </p>

            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ name, href, icon: Icon, hover }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:text-white ${hover}`}
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Return to main website */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-bold text-white">
                Visit Networx Technologies
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Explore our main website and other services.
              </p>
            </div>

            <a
              href={companyUrl}
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#14264B] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-xl"
            >
              <span>Back to Networx Technologies</span>

              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 transition-all duration-300 group-hover:bg-blue-100">
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Learning Academy. Powered by Networx
            Technologies.
          </p>

          <p>Learn. Practice. Grow.</p>
        </div>
      </div>
    </footer>
  );
}
