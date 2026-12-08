import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { LogoMark } from "../common/ui";

const col = "m-0 list-none space-y-2.5 p-0 text-[15px]";
const linkClass = "text-white/75 no-underline hover:text-white";

export default function SiteFooter({ companyUrl }) {
  return (
    <footer className="on-dark mt-auto bg-[var(--ink)] text-white">
      <div className="cable" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i />
      </div>

      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark size={36} />
            <span className="font-display text-[18px] font-bold text-white">Learning Academy</span>
          </div>
          <p className="mt-4 max-w-[34ch] text-[15px] leading-6 text-white/70">
            Practical IT training from Network Technologies: live batches, recorded lessons and
            quizzes to check what you learned.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-[15px] text-white">Learn</h2>
          <ul className={col}>
            <li><Link className={linkClass} to="/courses">Courses</Link></li>
            <li><Link className={linkClass} to="/upcoming-batches">Upcoming batches</Link></li>
            <li><Link className={linkClass} to="/quizzes">Quizzes</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-[15px] text-white">Students</h2>
          <ul className={col}>
            <li><Link className={linkClass} to="/student/login">Student login</Link></li>
            <li><Link className={linkClass} to="/student/register">Create account</Link></li>
            <li><Link className={linkClass} to="/student/dashboard">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-[15px] text-white">Network Technologies</h2>
          <ul className={col}>
            <li>
              <a className={`${linkClass} inline-flex items-center gap-1`} href={companyUrl}>
                Company website <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                className={`${linkClass} inline-flex items-center gap-1`}
                href="https://www.facebook.com/networx256/"
                target="_blank"
                rel="noreferrer"
              >
                Facebook <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
            <li><Link className={linkClass} to="/contact">Contact us</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap py-5 text-[13.5px] text-white/60">
          © {new Date().getFullYear()} Network Technologies Learning Academy
        </div>
      </div>
    </footer>
  );
}
