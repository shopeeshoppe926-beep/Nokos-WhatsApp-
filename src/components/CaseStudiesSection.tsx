import {useState} from 'react';
import {BadgeCheck} from 'lucide-react';
import {CASE_STUDIES} from '../data/nokosCatalog';

export function CaseStudiesSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="studi-kasus"
      className="border-t border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Editorial Proof Image Column */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-72 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/case_study_retail_team_1796269161627.jpg"
                  alt="Tim operasional bisnis di Jakarta mengelola komunikasi pelanggan terverifikasi"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-72 flex-col items-center justify-center p-8 text-center">
                  <BadgeCheck className="h-10 w-10 text-blue-700" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-slate-700">
                    Implementasi WhatsApp Business Terverifikasi
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Quantified Outcomes Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-blue-700">
                Studi Kasus & Dampak Bisnis
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                Kepercayaan pelanggan meningkat saat nama merek tampil resmi dengan lencana biru
              </h2>
            </div>

            <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {CASE_STUDIES.map((study) => (
                <article key={study.id} className="py-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-semibold text-slate-900 tabular-nums">
                      {study.metric}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {study.company} <span aria-hidden="true">·</span> {study.sector}
                    </p>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {study.beforeText} {study.outcomeText}
                  </p>

                  <p className="mt-2.5 text-xs font-medium text-slate-800">
                    {study.clientName} — {study.clientRole}, {study.company}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
