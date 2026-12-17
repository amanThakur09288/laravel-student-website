// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import toast from "react-hot-toast";

// import { getBatch } from "../api/batchApi";

// const formatPrice = (price) =>
//   new Intl.NumberFormat("en-IN").format(Number(price) || 0);

// const formatDate = (date) => {
//   if (!date) return "";

//   const [year, month, day] = String(date).slice(0, 10).split("-");

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   }).format(new Date(year, month - 1, day));
// };

// const formatTime = (time) => {
//   if (!time) return "";

//   const [hours, minutes] = String(time).split(":");
//   const date = new Date();
//   date.setHours(Number(hours), Number(minutes));

//   return date.toLocaleTimeString("en-IN", {
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// };

// const getStatusStyle = (status) => {
//   const styles = {
//     "Enrolling Open": "bg-emerald-50 text-emerald-700 border-emerald-200",
//     "Filling Fast": "bg-orange-50 text-orange-700 border-orange-200",
//     "Few Seats Left": "bg-orange-50 text-orange-700 border-orange-200",
//     "Coming Soon": "bg-blue-50 text-blue-700 border-blue-200",
//     "Sold Out": "bg-red-50 text-red-700 border-red-200",
//   };

//   return styles[status] || "bg-slate-50 text-slate-700 border-slate-200";
// };

// const toArray = (value) => (Array.isArray(value) ? value : []);

// const InfoItem = ({ icon, label, value }) => (
//   <div className="flex items-start gap-3">
//     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
//       <span className="text-xl">{icon}</span>
//     </div>

//     <div className="min-w-0">
//       <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//         {label}
//       </p>
//       <p className="mt-1 text-sm font-bold text-slate-800">
//         {value || "Not specified"}
//       </p>
//     </div>
//   </div>
// );

// const SectionTitle = ({ eyebrow, title, description }) => (
//   <div className="mb-7">
//     {eyebrow && (
//       <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
//         {eyebrow}
//       </p>
//     )}

//     <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//       {title}
//     </h2>

//     {description && (
//       <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500 sm:text-base">
//         {description}
//       </p>
//     )}
//   </div>
// );

// /* Curriculum accordion */

// const CurriculumItem = ({ module, index }) => {
//   const [open, setOpen] = useState(index === 0);
//   const topics = toArray(module?.topics);

//   return (
//     <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-md">
//       <button
//         type="button"
//         onClick={() => setOpen((previous) => !previous)}
//         className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-blue-50/40 sm:px-6"
//         aria-expanded={open}
//       >
//         <div className="flex min-w-0 items-center gap-4">
//           <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-extrabold text-[#2563EB]">
//             {String(index + 1).padStart(2, "0")}
//           </span>

//           <span className="min-w-0">
//             <span className="block font-bold text-slate-900">
//               {module?.title}
//             </span>

//             <span className="mt-1 block text-xs text-slate-400">
//               {topics.length} learning topics
//             </span>
//           </span>
//         </div>

//         <span
//           className={`shrink-0 text-xl text-[#2563EB] transition-transform duration-300 ${
//             open ? "rotate-180" : ""
//           }`}
//         >
//           ⌄
//         </span>
//       </button>

//       {open && (
//         <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-5 sm:px-6">
//           {module?.description && (
//             <p className="mb-4 text-sm leading-7 text-slate-600">
//               {module.description}
//             </p>
//           )}

//           {topics.length > 0 && (
//             <ul className="grid gap-3 sm:grid-cols-2">
//               {topics.map((topic, topicIndex) => (
//                 <li
//                   key={topicIndex}
//                   className="flex items-start gap-3 text-sm text-slate-600"
//                 >
//                   <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#2563EB]">
//                     ✓
//                   </span>
//                   <span>{topic}</span>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// /* FAQ accordion */

// const FaqItem = ({ faq, index }) => {
//   const [open, setOpen] = useState(index === 0);

//   return (
//     <div className="border-b border-slate-100 last:border-b-0">
//       <button
//         type="button"
//         onClick={() => setOpen((previous) => !previous)}
//         className="flex w-full items-center justify-between gap-5 py-5 text-left"
//         aria-expanded={open}
//       >
//         <span className="font-semibold text-slate-800">{faq?.question}</span>

//         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xl font-medium text-[#2563EB]">
//           {open ? "−" : "+"}
//         </span>
//       </button>

//       {open && (
//         <div className="whitespace-pre-line pb-5 pr-8 text-sm leading-7 text-slate-500">
//           {faq?.answer}
//         </div>
//       )}
//     </div>
//   );
// };

// /* Main page */

// const BatchDetails = () => {
//   const { slug } = useParams();

//   const [batch, setBatch] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let cancelled = false;

//     const fetchBatch = async () => {
//       try {
//         setLoading(true);

//         const response = await getBatch(slug);

//         if (!cancelled) {
//           setBatch(response?.data ?? null);
//         }
//       } catch (error) {
//         console.error("Failed to fetch batch:", error);

//         if (!cancelled) {
//           setBatch(null);

//           toast.error(
//             error?.response?.data?.message || "Unable to load batch details.",
//           );
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     };

//     fetchBatch();

//     return () => {
//       cancelled = true;
//     };
//   }, [slug]);

//   /* Loading */

//   if (loading) {
//     return (
//       <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
//         <div className="text-center">
//           <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-[#2563EB]" />

//           <p className="mt-4 text-sm font-medium text-slate-500">
//             Loading batch details...
//           </p>
//         </div>
//       </section>
//     );
//   }

//   /* Not found */

//   if (!batch) {
//     return (
//       <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
//         <div className="max-w-md text-center">
//           <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-3xl">
//             📚
//           </div>

//           <h1 className="mt-6 text-3xl font-extrabold text-slate-900">
//             Batch Not Found
//           </h1>

//           <p className="mt-3 text-slate-500">
//             The training batch you are looking for could not be found.
//           </p>

//           <Link
//             to="/upcoming-batches"
//             className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
//           >
//             View Batch Scheduled
//           </Link>
//         </div>
//       </section>
//     );
//   }

//   /* Prepare data */

//   const isSoldOut = batch.status === "Sold Out";

//   const hasDiscount =
//     batch.discounted_fee !== null &&
//     batch.discounted_fee !== undefined &&
//     Number(batch.discounted_fee) > 0;

//   const classTiming =
//     batch.class_start_time && batch.class_end_time
//       ? `${formatTime(batch.class_start_time)} - ${formatTime(
//           batch.class_end_time,
//         )}`
//       : "";

//   const learningOutcomes = toArray(batch.learning_outcomes);
//   const curriculum = toArray(batch.curriculum);
//   const prerequisites = toArray(batch.prerequisites);
//   const whoShouldJoin = toArray(batch.who_should_join);
//   const faqs = toArray(batch.faqs);
//   const paymentInfo = toArray(batch.payment_info);

//   const instructorInitials = (batch.instructor_name || "")
//     .split(" ")
//     .filter(Boolean)
//     .map((name) => name[0])
//     .slice(0, 2)
//     .join("")
//     .toUpperCase();

//   return (
//     <div className="min-h-screen bg-slate-50">
//       {/* BREADCRUMB */}

//       <section className="border-b border-slate-200 bg-white">
//         <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
//           <nav aria-label="Breadcrumb">
//             <ol className="flex flex-wrap items-center gap-2 text-sm">
//               <li>
//                 <Link
//                   to="/"
//                   className="text-slate-500 transition hover:text-[#2563EB]"
//                 >
//                   Home
//                 </Link>
//               </li>

//               <li className="text-slate-300">/</li>

//               <li>
//                 <Link
//                   to="/upcoming-batches"
//                   className="text-slate-500 transition hover:text-[#2563EB]"
//                 >
//                   Batch Scheduled
//                 </Link>
//               </li>

//               <li className="text-slate-300">/</li>

//               <li className="max-w-[250px] truncate font-semibold text-slate-800">
//                 {batch.batch_name}
//               </li>
//             </ol>
//           </nav>
//         </div>
//       </section>

//       {/* HERO */}

//       <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#172554] via-[#1D4ED8] to-[#2563EB]">
//         <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-2xl" />
//         <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-300/10 blur-2xl" />

//         <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
//           <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-3">
//             {/* Hero content */}

//             <div className="lg:col-span-2">
//               <div className="flex flex-wrap gap-3">
//                 <span
//                   className={`rounded-full border px-4 py-2 text-xs font-bold ${getStatusStyle(
//                     batch.status,
//                   )}`}
//                 >
//                   {batch.status}
//                 </span>

//                 <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
//                   {batch.mode}
//                 </span>
//               </div>

//               <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-blue-200">
//                 {batch.batch_name}
//               </p>

//               <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
//                 {batch.course?.course_name}
//               </h1>

//               {batch.short_description && (
//                 <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
//                   {batch.short_description}
//                 </p>
//               )}

//               <div className="mt-8 flex flex-wrap gap-3">
//                 {batch.start_date && (
//                   <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur">
//                     📅 {formatDate(batch.start_date)}
//                   </div>
//                 )}

//                 {batch.duration_text && (
//                   <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur">
//                     ⏱ {batch.duration_text}
//                   </div>
//                 )}

//                 {batch.instructor_name && (
//                   <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur">
//                     👨‍🏫 {batch.instructor_name}
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Price card */}

//             <div className="lg:col-span-1">
//               <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-blue-950/20 sm:p-7">
//                 <p className="text-sm font-semibold text-slate-500">
//                   Course Fee
//                 </p>

//                 {hasDiscount ? (
//                   <div className="mt-3 flex flex-wrap items-end gap-3">
//                     <span className="text-3xl font-extrabold text-[#2563EB]">
//                       Rs. {formatPrice(batch.discounted_fee)}
//                     </span>

//                     <span className="pb-1 text-sm text-slate-400 line-through">
//                       Rs. {formatPrice(batch.fee)}
//                     </span>
//                   </div>
//                 ) : (
//                   <p className="mt-3 text-3xl font-extrabold text-[#2563EB]">
//                     Rs. {formatPrice(batch.fee)}
//                   </p>
//                 )}

//                 {batch.offer_text && (
//                   <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm font-medium leading-6 text-amber-700">
//                     🎁 {batch.offer_text}
//                   </div>
//                 )}

//                 <div className="mt-6 flex items-center justify-between border-b border-slate-100 pb-4 text-sm">
//                   <span className="text-slate-500">Seats available</span>

//                   <strong className="font-bold text-slate-900">
//                     {batch.available_seats} / {batch.total_seats}
//                   </strong>
//                 </div>

//                 <Link
//                   to="/contact"
//                   className={`mt-6 flex w-full items-center justify-center rounded-xl px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg ${
//                     isSoldOut
//                       ? "bg-slate-500 hover:bg-slate-600"
//                       : "bg-[#2563EB] hover:bg-blue-700"
//                   }`}
//                 >
//                   {isSoldOut ? "Join Waitlist" : "Enroll Now"}
//                 </Link>

//                 <p className="mt-4 text-center text-xs text-slate-400">
//                   Secure your seat before the batch fills.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* QUICK INFO */}

//       <section className="border-b border-slate-200 bg-white">
//         <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-100 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:px-8">
//           <div className="py-6 sm:px-6">
//             <InfoItem
//               icon="📅"
//               label="Start Date"
//               value={formatDate(batch.start_date)}
//             />
//           </div>

//           <div className="py-6 sm:px-6">
//             <InfoItem icon="⏰" label="Class Timing" value={classTiming} />
//           </div>

//           <div className="py-6 sm:px-6">
//             <InfoItem icon="🎓" label="Duration" value={batch.duration_text} />
//           </div>

//           <div className="py-6 sm:px-6">
//             <InfoItem
//               icon="💻"
//               label="Learning Mode"
//               value={
//                 batch.location && batch.mode !== "Online"
//                   ? `${batch.mode} - ${batch.location}`
//                   : batch.mode
//               }
//             />
//           </div>
//         </div>
//       </section>

//       {/* MAIN CONTENT */}

//       <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//         <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-10">
//           <div className="space-y-14 lg:col-span-2">
//             {/* Course overview */}

//             <section>
//               <SectionTitle
//                 eyebrow="About the Course"
//                 title="Course Overview"
//               />

//               <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-8">
//                 <p className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
//                   {batch.course_description || batch.short_description}
//                 </p>

//                 {batch.batch_overview && (
//                   <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
//                     <h3 className="font-bold text-slate-900">
//                       About This Batch
//                     </h3>

//                     <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-600">
//                       {batch.batch_overview}
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </section>

//             {/* Learning outcomes */}

//             {learningOutcomes.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Your Benefits"
//                   title="What You Will Learn"
//                   description="By the end of this training, you will be able to:"
//                 />

//                 <div className="grid gap-4 sm:grid-cols-2">
//                   {learningOutcomes.map((outcome, index) => (
//                     <div
//                       key={index}
//                       className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
//                     >
//                       <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-[#2563EB]">
//                         ✓
//                       </span>

//                       <p className="text-sm leading-7 text-slate-600">
//                         {outcome}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             )}

//             {/* Curriculum */}

//             {curriculum.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Course Content"
//                   title="Curriculum"
//                   description="A practical, project-focused curriculum designed to take you from fundamentals to real-world implementation."
//                 />

//                 <div className="space-y-4">
//                   {curriculum.map((module, index) => (
//                     <CurriculumItem key={index} module={module} index={index} />
//                   ))}
//                 </div>
//               </section>
//             )}

//             {/* Instructor */}

//             {batch.instructor_name && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Meet Your Instructor"
//                   title="Learn From Industry Experience"
//                 />

//                 <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-8">
//                   <div className="flex flex-col gap-5 sm:flex-row">
//                     <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-3xl font-extrabold text-white shadow-lg shadow-blue-200">
//                       {instructorInitials}
//                     </div>

//                     <div className="min-w-0">
//                       <h3 className="text-xl font-extrabold text-slate-900">
//                         {batch.instructor_name}
//                       </h3>

//                       {batch.instructor_designation && (
//                         <p className="mt-1 text-sm font-semibold text-[#2563EB]">
//                           {batch.instructor_designation}
//                         </p>
//                       )}

//                       {batch.instructor_experience && (
//                         <p className="mt-3 text-sm font-semibold text-slate-700">
//                           {batch.instructor_experience}
//                         </p>
//                       )}

//                       {batch.instructor_bio && (
//                         <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
//                           {batch.instructor_bio}
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </section>
//             )}

//             {/* Prerequisites */}

//             {prerequisites.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Before You Start"
//                   title="Prerequisites"
//                 />

//                 <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
//                   <ul className="space-y-4">
//                     {prerequisites.map((item, index) => (
//                       <li
//                         key={index}
//                         className="flex items-start gap-3 text-sm leading-7 text-slate-600"
//                       >
//                         <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-[#2563EB]">
//                           ✓
//                         </span>

//                         {item}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </section>
//             )}

//             {/* Who should join */}

//             {whoShouldJoin.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Is This For You?"
//                   title="Who Should Join?"
//                 />

//                 <div className="grid gap-4 sm:grid-cols-2">
//                   {whoShouldJoin.map((person, index) => (
//                     <div
//                       key={index}
//                       className="rounded-2xl border border-slate-200/80 bg-white p-5 text-sm leading-7 text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
//                     >
//                       {person}
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             )}

//             {/* FAQs */}

//             {faqs.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Need Help?"
//                   title="Frequently Asked Questions"
//                 />

//                 <div className="rounded-2xl border border-slate-200/80 bg-white px-5 shadow-sm sm:px-7">
//                   {faqs.map((faq, index) => (
//                     <FaqItem key={index} faq={faq} index={index} />
//                   ))}
//                 </div>
//               </section>
//             )}
//           </div>

//           {/* SIDEBAR */}

//           <aside className="lg:col-span-1">
//             <div className="space-y-5 lg:sticky lg:top-24">
//               {/* Enrollment card */}

//               <div className="rounded-3xl bg-gradient-to-br from-[#172554] via-[#1D4ED8] to-[#2563EB] p-7 text-white shadow-xl shadow-blue-900/15">
//                 <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl">
//                   🎓
//                 </div>

//                 <p className="text-sm font-semibold text-blue-100">
//                   Ready to start?
//                 </p>

//                 <h3 className="mt-2 text-2xl font-extrabold">
//                   Reserve Your Seat
//                 </h3>

//                 <p className="mt-3 text-sm leading-7 text-blue-100">
//                   Join this batch and start building practical skills with
//                   instructor-led training.
//                 </p>

//                 <Link
//                   to="/contact"
//                   className="mt-7 flex w-full justify-center rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-[#1D4ED8] transition hover:-translate-y-0.5 hover:bg-blue-50"
//                 >
//                   {isSoldOut ? "Contact for Waitlist" : "Enroll Now"}
//                 </Link>
//               </div>

//               {/* Payment */}

//               {paymentInfo.length > 0 && (
//                 <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
//                   <h3 className="font-extrabold text-slate-900">
//                     Payment Information
//                   </h3>

//                   <ul className="mt-5 space-y-4">
//                     {paymentInfo.map((item, index) => (
//                       <li
//                         key={index}
//                         className="flex gap-3 text-sm leading-7 text-slate-600"
//                       >
//                         <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-[#2563EB]">
//                           ✓
//                         </span>

//                         {item}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Training support */}

//               {(batch.live_class_info ||
//                 batch.recorded_class_info ||
//                 batch.doubt_support) && (
//                 <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
//                   <h3 className="font-extrabold text-slate-900">
//                     Training Support
//                   </h3>

//                   <div className="mt-5 space-y-5 text-sm text-slate-600">
//                     {batch.live_class_info && (
//                       <div>
//                         <p className="font-bold text-slate-800">Live Classes</p>

//                         <p className="mt-1 leading-7">
//                           {batch.live_class_info}
//                         </p>
//                       </div>
//                     )}

//                     {batch.recorded_class_info && (
//                       <div>
//                         <p className="font-bold text-slate-800">
//                           Recorded Classes
//                         </p>

//                         <p className="mt-1 leading-7">
//                           {batch.recorded_class_info}
//                         </p>
//                       </div>
//                     )}

//                     {batch.doubt_support && (
//                       <div>
//                         <p className="font-bold text-slate-800">
//                           Doubt Support
//                         </p>

//                         <p className="mt-1 leading-7">{batch.doubt_support}</p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </aside>
//         </div>
//       </main>

//       {/* FINAL CTA */}

//       <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#1D4ED8] to-[#2563EB]">
//         <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/10 blur-2xl" />

//         <div className="relative mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-16 lg:px-8">
//           <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
//             Ready to Start Your Learning Journey?
//           </h2>

//           <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
//             Seats are limited. Contact our team today to secure your place in
//             the upcoming batch.
//           </p>

//           <Link
//             to="/contact"
//             className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-sm font-extrabold text-[#1D4ED8] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
//           >
//             Contact Us
//           </Link>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default BatchDetails;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { getBatch } from "../api/batchApi";
import EnrollButton from "../components/common/EnrollButton";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN").format(Number(price) || 0);

const formatDate = (date) => {
  if (!date) return "";

  const [year, month, day] = String(date).slice(0, 10).split("-").map(Number);

  if (!year || !month || !day) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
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
    "Enrolling Open": "bg-emerald-50 text-emerald-700 border-emerald-200",
    "Filling Fast": "bg-orange-50 text-orange-700 border-orange-200",
    "Few Seats Left": "bg-orange-50 text-orange-700 border-orange-200",
    "Coming Soon": "bg-blue-50 text-blue-700 border-blue-200",
    "Sold Out": "bg-red-50 text-red-700 border-red-200",
  };

  return styles[status] || "bg-slate-50 text-slate-700 border-slate-200";
};

const toArray = (value) => (Array.isArray(value) ? value : []);

const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
      <span className="text-xl">{icon}</span>
    </div>

    <div className="min-w-0">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-bold text-slate-800">
        {value || "Not specified"}
      </p>
    </div>
  </div>
);

const SectionTitle = ({ eyebrow, title, description }) => (
  <div className="mb-7">
    {eyebrow && (
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
        {eyebrow}
      </p>
    )}

    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
      {title}
    </h2>

    {description && (
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500 sm:text-base">
        {description}
      </p>
    )}
  </div>
);

/* Curriculum accordion */

const CurriculumItem = ({ module, index }) => {
  const [open, setOpen] = useState(index === 0);
  const topics = toArray(module?.topics);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-md">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-blue-50/40 sm:px-6"
        aria-expanded={open}
      >
        <div className="flex min-w-0 items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-extrabold text-[#2563EB]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="min-w-0">
            <span className="block font-bold text-slate-900">
              {module?.title}
            </span>

            <span className="mt-1 block text-xs text-slate-400">
              {topics.length} learning topics
            </span>
          </span>
        </div>

        <span
          className={`shrink-0 text-xl text-[#2563EB] transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </button>

      {open && (
        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-5 sm:px-6">
          {module?.description && (
            <p className="mb-4 text-sm leading-7 text-slate-600">
              {module.description}
            </p>
          )}

          {topics.length > 0 && (
            <ul className="grid gap-3 sm:grid-cols-2">
              {topics.map((topic, topicIndex) => (
                <li
                  key={topicIndex}
                  className="flex items-start gap-3 text-sm text-slate-600"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#2563EB]">
                    ✓
                  </span>

                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

/* FAQ accordion */

const FaqItem = ({ faq, index }) => {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="border-b border-slate-100 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center justify-between gap-5 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-semibold text-slate-800">{faq?.question}</span>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xl font-medium text-[#2563EB]">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="whitespace-pre-line pb-5 pr-8 text-sm leading-7 text-slate-500">
          {faq?.answer}
        </div>
      )}
    </div>
  );
};

/* Main page */

const BatchDetails = () => {
  const { slug } = useParams();

  const [batch, setBatch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchBatch = async () => {
      try {
        setLoading(true);

        const response = await getBatch(slug);

        if (!cancelled) {
          setBatch(response?.data ?? null);
        }
      } catch (error) {
        console.error("Failed to fetch batch:", error);

        if (!cancelled) {
          setBatch(null);

          toast.error(
            error?.response?.data?.message || "Unable to load batch details.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchBatch();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  /* Loading */

  if (loading) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-[#2563EB]" />

          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading batch details...
          </p>
        </div>
      </section>
    );
  }

  /* Not found */

  if (!batch) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-3xl">
            📚
          </div>

          <h1 className="mt-6 text-3xl font-extrabold text-slate-900">
            Batch Not Found
          </h1>

          <p className="mt-3 text-slate-500">
            The training batch you are looking for could not be found.
          </p>

          <Link
            to="/upcoming-batches"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            View Batch Scheduled
          </Link>
        </div>
      </section>
    );
  }

  /* Prepare data */

  const isSoldOut = batch.status === "Sold Out";

  const hasDiscount =
    batch.discounted_fee !== null &&
    batch.discounted_fee !== undefined &&
    Number(batch.discounted_fee) > 0;

  const classTiming =
    batch.class_start_time && batch.class_end_time
      ? `${formatTime(batch.class_start_time)} - ${formatTime(
          batch.class_end_time,
        )}`
      : "";

  const learningOutcomes = toArray(batch.learning_outcomes);
  const curriculum = toArray(batch.curriculum);
  const prerequisites = toArray(batch.prerequisites);
  const whoShouldJoin = toArray(batch.who_should_join);
  const faqs = toArray(batch.faqs);
  const paymentInfo = toArray(batch.payment_info);

  const instructorInitials = (batch.instructor_name || "")
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // Use the course relationship ID when available, otherwise use course_id.
  const courseId = batch.course?.id ?? batch.course_id;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* BREADCRUMB */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-slate-500 transition hover:text-[#2563EB]"
                >
                  Home
                </Link>
              </li>

              <li className="text-slate-300">/</li>

              <li>
                <Link
                  to="/upcoming-batches"
                  className="text-slate-500 transition hover:text-[#2563EB]"
                >
                  Batch Scheduled
                </Link>
              </li>

              <li className="text-slate-300">/</li>

              <li className="max-w-[250px] truncate font-semibold text-slate-800">
                {batch.batch_name}
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* HERO */}

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#172554] via-[#1D4ED8] to-[#2563EB]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-300/10 blur-2xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-3">
            {/* Hero content */}

            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-3">
                <span
                  className={`rounded-full border px-4 py-2 text-xs font-bold ${getStatusStyle(
                    batch.status,
                  )}`}
                >
                  {batch.status}
                </span>

                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
                  {batch.mode}
                </span>
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-blue-200">
                {batch.batch_name}
              </p>

              <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                {batch.course?.course_name}
              </h1>

              {batch.short_description && (
                <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                  {batch.short_description}
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                {batch.start_date && (
                  <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur">
                    📅 {formatDate(batch.start_date)}
                  </div>
                )}

                {batch.duration_text && (
                  <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur">
                    ⏱ {batch.duration_text}
                  </div>
                )}

                {batch.instructor_name && (
                  <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur">
                    👨‍🏫 {batch.instructor_name}
                  </div>
                )}
              </div>
            </div>

            {/* Price card */}

            <div className="lg:col-span-1">
              <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-blue-950/20 sm:p-7">
                <p className="text-sm font-semibold text-slate-500">
                  Course Fee
                </p>

                {hasDiscount ? (
                  <div className="mt-3 flex flex-wrap items-end gap-3">
                    <span className="text-3xl font-extrabold text-[#2563EB]">
                      Rs. {formatPrice(batch.discounted_fee)}
                    </span>

                    <span className="pb-1 text-sm text-slate-400 line-through">
                      Rs. {formatPrice(batch.fee)}
                    </span>
                  </div>
                ) : (
                  <p className="mt-3 text-3xl font-extrabold text-[#2563EB]">
                    Rs. {formatPrice(batch.fee)}
                  </p>
                )}

                {batch.offer_text && (
                  <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm font-medium leading-6 text-amber-700">
                    🎁 {batch.offer_text}
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between border-b border-slate-100 pb-4 text-sm">
                  <span className="text-slate-500">Seats available</span>

                  <strong className="font-bold text-slate-900">
                    {batch.available_seats} / {batch.total_seats}
                  </strong>
                </div>

                {isSoldOut ? (
                  <Link
                    to="/contact"
                    className="mt-6 flex w-full items-center justify-center rounded-xl bg-slate-500 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-slate-600"
                  >
                    Join Waitlist
                  </Link>
                ) : courseId ? (
                  <EnrollButton
                    courseId={courseId}
                    batchId={batch.id}
                    className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
                  />
                ) : (
                  <p className="mt-6 rounded-xl bg-amber-50 p-3 text-center text-sm text-amber-700">
                    Enrollment is currently unavailable. Please contact us.
                  </p>
                )}

                <p className="mt-4 text-center text-xs text-slate-400">
                  Secure your seat before the batch fills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK INFO */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-100 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="py-6 sm:px-6">
            <InfoItem
              icon="📅"
              label="Start Date"
              value={formatDate(batch.start_date)}
            />
          </div>

          <div className="py-6 sm:px-6">
            <InfoItem icon="⏰" label="Class Timing" value={classTiming} />
          </div>

          <div className="py-6 sm:px-6">
            <InfoItem icon="🎓" label="Duration" value={batch.duration_text} />
          </div>

          <div className="py-6 sm:px-6">
            <InfoItem
              icon="💻"
              label="Learning Mode"
              value={
                batch.location && batch.mode !== "Online"
                  ? `${batch.mode} - ${batch.location}`
                  : batch.mode
              }
            />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}

      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-10">
          <div className="space-y-14 lg:col-span-2">
            {/* Course overview */}

            <section>
              <SectionTitle
                eyebrow="About the Course"
                title="Course Overview"
              />

              <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-8">
                <p className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
                  {batch.course_description || batch.short_description}
                </p>

                {batch.batch_overview && (
                  <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                    <h3 className="font-bold text-slate-900">
                      About This Batch
                    </h3>

                    <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-600">
                      {batch.batch_overview}
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Learning outcomes */}

            {learningOutcomes.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Your Benefits"
                  title="What You Will Learn"
                  description="By the end of this training, you will be able to:"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  {learningOutcomes.map((outcome, index) => (
                    <div
                      key={index}
                      className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-[#2563EB]">
                        ✓
                      </span>

                      <p className="text-sm leading-7 text-slate-600">
                        {outcome}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Curriculum */}

            {curriculum.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Course Content"
                  title="Curriculum"
                  description="A practical, project-focused curriculum designed to take you from fundamentals to real-world implementation."
                />

                <div className="space-y-4">
                  {curriculum.map((module, index) => (
                    <CurriculumItem key={index} module={module} index={index} />
                  ))}
                </div>
              </section>
            )}

            {/* Instructor */}

            {batch.instructor_name && (
              <section>
                <SectionTitle
                  eyebrow="Meet Your Instructor"
                  title="Learn From Industry Experience"
                />

                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-8">
                  <div className="flex flex-col gap-5 sm:flex-row">
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-3xl font-extrabold text-white shadow-lg shadow-blue-200">
                      {instructorInitials}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-xl font-extrabold text-slate-900">
                        {batch.instructor_name}
                      </h3>

                      {batch.instructor_designation && (
                        <p className="mt-1 text-sm font-semibold text-[#2563EB]">
                          {batch.instructor_designation}
                        </p>
                      )}

                      {batch.instructor_experience && (
                        <p className="mt-3 text-sm font-semibold text-slate-700">
                          {batch.instructor_experience}
                        </p>
                      )}

                      {batch.instructor_bio && (
                        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
                          {batch.instructor_bio}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Prerequisites */}

            {prerequisites.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Before You Start"
                  title="Prerequisites"
                />

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                  <ul className="space-y-4">
                    {prerequisites.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-7 text-slate-600"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-[#2563EB]">
                          ✓
                        </span>

                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Who should join */}

            {whoShouldJoin.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Is This For You?"
                  title="Who Should Join?"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  {whoShouldJoin.map((person, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-slate-200/80 bg-white p-5 text-sm leading-7 text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                    >
                      {person}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* FAQs */}

            {faqs.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Need Help?"
                  title="Frequently Asked Questions"
                />

                <div className="rounded-2xl border border-slate-200/80 bg-white px-5 shadow-sm sm:px-7">
                  {faqs.map((faq, index) => (
                    <FaqItem key={index} faq={faq} index={index} />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* SIDEBAR */}

          <aside className="lg:col-span-1">
            <div className="space-y-5 lg:sticky lg:top-24">
              {/* Enrollment card */}

              <div className="rounded-3xl bg-gradient-to-br from-[#172554] via-[#1D4ED8] to-[#2563EB] p-7 text-white shadow-xl shadow-blue-900/15">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl">
                  🎓
                </div>

                <p className="text-sm font-semibold text-blue-100">
                  Ready to start?
                </p>

                <h3 className="mt-2 text-2xl font-extrabold">
                  Reserve Your Seat
                </h3>

                <p className="mt-3 text-sm leading-7 text-blue-100">
                  Join this batch and start building practical skills with
                  instructor-led training.
                </p>

                {isSoldOut ? (
                  <Link
                    to="/contact"
                    className="mt-7 flex w-full justify-center rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-[#1D4ED8] transition hover:-translate-y-0.5 hover:bg-blue-50"
                  >
                    Contact for Waitlist
                  </Link>
                ) : courseId ? (
                  <EnrollButton
                    courseId={courseId}
                    batchId={batch.id}
                    className="mt-7 flex w-full justify-center rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-[#1D4ED8] transition hover:-translate-y-0.5 hover:bg-blue-50"
                  />
                ) : (
                  <Link
                    to="/contact"
                    className="mt-7 flex w-full justify-center rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-[#1D4ED8] transition hover:bg-blue-50"
                  >
                    Contact Us to Enroll
                  </Link>
                )}
              </div>

              {/* Payment */}

              {paymentInfo.length > 0 && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                  <h3 className="font-extrabold text-slate-900">
                    Payment Information
                  </h3>

                  <ul className="mt-5 space-y-4">
                    {paymentInfo.map((item, index) => (
                      <li
                        key={index}
                        className="flex gap-3 text-sm leading-7 text-slate-600"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-[#2563EB]">
                          ✓
                        </span>

                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Training support */}

              {(batch.live_class_info ||
                batch.recorded_class_info ||
                batch.doubt_support) && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                  <h3 className="font-extrabold text-slate-900">
                    Training Support
                  </h3>

                  <div className="mt-5 space-y-5 text-sm text-slate-600">
                    {batch.live_class_info && (
                      <div>
                        <p className="font-bold text-slate-800">Live Classes</p>

                        <p className="mt-1 leading-7">
                          {batch.live_class_info}
                        </p>
                      </div>
                    )}

                    {batch.recorded_class_info && (
                      <div>
                        <p className="font-bold text-slate-800">
                          Recorded Classes
                        </p>

                        <p className="mt-1 leading-7">
                          {batch.recorded_class_info}
                        </p>
                      </div>
                    )}

                    {batch.doubt_support && (
                      <div>
                        <p className="font-bold text-slate-800">
                          Doubt Support
                        </p>

                        <p className="mt-1 leading-7">{batch.doubt_support}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>

      {/* FINAL CTA */}

      <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#1D4ED8] to-[#2563EB]">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/10 blur-2xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-16 lg:px-8">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            Ready to Start Your Learning Journey?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Seats are limited. Contact our team today to secure your place in
            the upcoming batch.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-sm font-extrabold text-[#1D4ED8] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BatchDetails;
