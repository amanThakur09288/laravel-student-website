import { Link, useLocation } from "react-router-dom";

const routeNames = {
  "upcoming-batches": "Course Schedule",
  services: "Services",
  "web-development": "Web Development",
  infrastructure: "Infrastructure / Network",
  cloud: "Cloud",
  security: "Security",
  training: "Training",
  consulting: "Consulting",
  contact: "Contact",
};

const Chevron = () => (
  <svg
    className="mx-[6px] h-[8px] w-[8px] shrink-0 text-[#777] md:mx-[8px]"
    viewBox="0 0 8 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1.5 1.5L6 6l-4.5 4.5" />
  </svg>
);

const PageHeader = ({ title }) => {
  const location = useLocation();
  const pathParts = location.pathname.split("/").filter(Boolean);

  const breadcrumbs = pathParts.map((part, index) => ({
    label:
      routeNames[part] ||
      decodeURIComponent(part)
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()),
    path: `/${pathParts.slice(0, index + 1).join("/")}`,
  }));

  return (
    <section className="border-b-[3px] border-[#dcdbd7] bg-[url('/images/page-title-head.png')] bg-repeat">
      <div className="mx-auto w-full max-w-[1170px] px-[15px]">
        {/* Mobile: breadcrumb on top, title below. Desktop: title left, breadcrumb right */}
        <div className="flex flex-col-reverse items-start gap-0 md:flex-row md:justify-between md:gap-8">
          {/* Title (-mb lets the blue underline sit on the grey border) */}
          <div className="-mb-[3px] min-w-0">
            <h1 className="m-0 break-words border-b-[3px] border-[#727CB6] pb-[12px] pt-[6px] text-[20px] font-semibold uppercase leading-[26px] text-[#676767] md:pb-[17px] md:pt-[20px] md:text-[24px] md:leading-[30px]">
              {title}
            </h1>
          </div>

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 flex-wrap items-center pt-[14px] text-[12px] leading-[20px] text-[#888] md:justify-end md:pt-[22px] md:text-[13px]"
          >
            <span>You are here:</span>
            <Link
              to="/"
              className="ml-[8px] text-[#5b73b8] hover:text-[#505B95]"
            >
              Home
            </Link>

            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <div key={item.path} className="flex items-center">
                  <Chevron />
                  {isLast ? (
                    <span>{item.label}</span>
                  ) : (
                    <Link
                      to={item.path}
                      className="text-[#5b73b8] hover:text-[#505B95]"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
// import { Link, useLocation } from "react-router-dom";
// import { ChevronRight, Home } from "lucide-react";

// const routeNames = {
//   "upcoming-batches": "Upcoming Batches",
//   services: "Services",
//   "web-development": "Web Development",
//   infrastructure: "Infrastructure / Network",
//   cloud: "Cloud",
//   security: "Security",
//   training: "Training",
//   consulting: "Consulting",
//   contact: "Contact",
// };

// // Slim breadcrumb bar. If `title` is passed, it is used as the last crumb
// // (handy for pages like /courses/some-slug).
// const PageHeader = ({ title }) => {
//   const location = useLocation();
//   const pathParts = location.pathname.split("/").filter(Boolean);

//   const breadcrumbs = pathParts.map((part, index) => ({
//     label:
//       routeNames[part] ||
//       decodeURIComponent(part)
//         .replace(/-/g, " ")
//         .replace(/\b\w/g, (c) => c.toUpperCase()),
//     path: `/${pathParts.slice(0, index + 1).join("/")}`,
//   }));

//   if (title && breadcrumbs.length > 0) {
//     breadcrumbs[breadcrumbs.length - 1].label = title;
//   }

//   return (
//     <section className="bg-slate-50">
//       <div className="mx-auto w-full max-w-[1170px] px-[15px]">
//         <nav
//           aria-label="Breadcrumb"
//           className="flex flex-wrap items-center justify-start gap-1.5 pb-0 pt-5 text-left text-[13px] text-slate-500"
//         >
//           <Link
//             to="/"
//             className="inline-flex items-center gap-1.5 font-medium text-[#2563eb] transition-colors hover:text-[#1d4ed8]"
//           >
//             <Home size={14} />
//             Home
//           </Link>

//           {breadcrumbs.map((item, index) => {
//             const isLast = index === breadcrumbs.length - 1;

//             return (
//               <span key={item.path} className="inline-flex items-center gap-1.5">
//                 <ChevronRight size={14} className="text-slate-400" />

//                 {isLast ? (
//                   <span
//                     aria-current="page"
//                     className="max-w-[240px] truncate font-semibold text-slate-800"
//                   >
//                     {item.label}
//                   </span>
//                 ) : (
//                   <Link
//                     to={item.path}
//                     className="font-medium text-[#2563eb] transition-colors hover:text-[#1d4ed8]"
//                   >
//                     {item.label}
//                   </Link>
//                 )}
//               </span>
//             );
//           })}
//         </nav>
//       </div>
//     </section>
//   );
// };

// export default PageHeader;
