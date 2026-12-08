import { CalendarDays } from "lucide-react";
export default function Batches() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="inline-flex rounded-xl bg-academy-100 p-3 text-academy-700">
        <CalendarDays />
      </div>
      <h1 className="mt-4 text-3xl font-extrabold">Upcoming Batches</h1>
      <p className="mt-2 text-slate-500">
        Upcoming training schedules will be loaded from your Laravel API.
      </p>
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="font-semibold">Batch API integration is the next step.</p>
      </div>
    </section>
  );
}
