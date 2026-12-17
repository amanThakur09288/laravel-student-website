import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Award,
  BadgeCheck,
  CalendarDays,
  GraduationCap,
  LoaderCircle,
  ShieldCheck,
  ShieldX,
} from "lucide-react";
import api from "../api/axios";

export default function VerifyCertificate() {
  const { token } = useParams();

  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const verify = async () => {
      setLoading(true);
      setError("");
      setCertificate(null);

      try {
        const response = await api.get(
          `/public/certificates/${encodeURIComponent(token)}`,
        );

        if (active) {
          setCertificate(response.data?.data ?? null);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.status === 404
              ? "This certificate could not be found."
              : "Unable to verify this certificate right now. Please try again.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (token) verify();

    return () => {
      active = false;
    };
  }, [token]);

  const valid = certificate?.valid === true;

  return (
    <main className="min-h-[70vh] bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <Award size={34} />
          </div>

          <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
            Learning Academy
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Certificate Verification
          </h1>
          <p className="mt-2 text-slate-600">
            Verify the authenticity of a Learning Academy certificate.
          </p>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {loading ? (
            <div className="flex flex-col items-center px-6 py-16 text-slate-600">
              <LoaderCircle
                className="mb-4 animate-spin text-blue-600"
                size={36}
              />
              <p>Verifying certificate...</p>
            </div>
          ) : error ? (
            <div className="px-6 py-12 text-center">
              <ShieldX className="mx-auto mb-4 text-red-500" size={48} />
              <h2 className="text-xl font-bold text-slate-900">
                Verification Unavailable
              </h2>
              <p className="mt-2 text-slate-600">{error}</p>
            </div>
          ) : (
            <>
              <div
                className={`flex items-center gap-3 px-6 py-5 ${
                  valid ? "bg-emerald-50" : "bg-red-50"
                }`}
              >
                {valid ? (
                  <BadgeCheck className="text-emerald-600" size={34} />
                ) : (
                  <ShieldX className="text-red-600" size={34} />
                )}

                <div>
                  <h2
                    className={`text-lg font-bold ${
                      valid ? "text-emerald-800" : "text-red-800"
                    }`}
                  >
                    {valid ? "Certificate Verified" : "Certificate Not Valid"}
                  </h2>
                  <p
                    className={`text-sm ${
                      valid ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    {valid
                      ? "This certificate is recorded as issued."
                      : "This certificate has been revoked or is not valid."}
                  </p>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div>
                  <p className="text-sm text-slate-500">Certificate Number</p>
                  <p className="mt-1 text-xl font-bold tracking-wider text-slate-900">
                    {certificate.certificate_number}
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex gap-3">
                    <GraduationCap className="mt-1 shrink-0 text-blue-600" />
                    <div>
                      <p className="text-sm text-slate-500">Student Name</p>
                      <p className="font-semibold text-slate-900">
                        {certificate.student_name || "—"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Award className="mt-1 shrink-0 text-blue-600" />
                    <div>
                      <p className="text-sm text-slate-500">Course Name</p>
                      <p className="font-semibold text-slate-900">
                        {certificate.course_name || "—"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CalendarDays className="mt-1 shrink-0 text-blue-600" />
                    <div>
                      <p className="text-sm text-slate-500">Completion Date</p>
                      <p className="font-semibold text-slate-900">
                        {certificate.completion_date || "—"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CalendarDays className="mt-1 shrink-0 text-blue-600" />
                    <div>
                      <p className="text-sm text-slate-500">Issue Date</p>
                      <p className="font-semibold text-slate-900">
                        {certificate.issue_date || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-5">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <ShieldCheck size={18} className="text-blue-600" />
                    Issued by Learning Academy
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    Networx Technologies
                  </p>
                </div>
              </div>
            </>
          )}
        </section>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="font-semibold text-blue-700 hover:text-blue-800"
          >
            Back to Learning Academy
          </Link>
        </div>
      </div>
    </main>
  );
}
