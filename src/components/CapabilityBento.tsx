import {useState} from 'react';
import {BadgeCheck, CheckSquare, Square, ArrowRight} from 'lucide-react';
import {ELIGIBILITY_CRITERIA} from '../data/nokosCatalog';

interface CapabilityBentoProps {
  onRecommendPackage: (packageId: string) => void;
}

export function CapabilityBento({onRecommendPackage}: CapabilityBentoProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([
    'bm-verified',
    'domain-email',
  ]);
  const [imageFailed, setImageFailed] = useState(false);

  const toggleCriteria = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const score = checkedIds.length;
  const recommendation =
    score >= 3
      ? {
          status: 'Siap Pengajuan Centang Biru Resmi',
          detail:
            'Profil bisnis Anda sudah memenuhi syarat utama Meta. Gunakan paket Official Business Account (OBA) API untuk hasil paling cepat.',
          packageId: 'paket-centang-biru-korporat',
          buttonLabel: 'Pilih Paket OBA API',
        }
      : score >= 1
      ? {
          status: 'Cocok untuk Paket Meta Verified UMKM',
          detail:
            'Anda dapat langsung memakai nomor kosong +62 baru yang dipasangkan dengan pendampingan setup Meta Verified.',
          packageId: 'paket-centang-biru-umkm',
          buttonLabel: 'Pilih Paket Meta Verified',
        }
      : {
          status: 'Mulai dari Nomor Kosong Fresh +62',
          detail:
            'Amankan nomor WhatsApp Business bersih terlebih dahulu sebelum melengkapi dokumen verifikasi bisnis.',
          packageId: 'nokos-id-dedicated',
          buttonLabel: 'Pilih Nokos Fresh +62',
        };

  return (
    <section id="centang-biru" className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700">
            Mekanisme & Standar Verifikasi
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
            Empat tahapan terstruktur menuju akun WhatsApp Business bercentang biru
          </h2>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Marquee Col-Span-2 Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-2">
            <div className="grid h-full grid-cols-1 md:grid-cols-2">
              <div className="flex flex-col justify-between p-8">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    01. Penyediaan Nomor Bersih Terdedikasi
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Bukan nomor virtual gratisan yang dipakai bergantian. Setiap nomor
                    diambil dari SIM fisik operator resmi dengan riwayat nol spam agar
                    lolos pemeriksaan awal sistem anti-penyalahgunaan Meta.
                  </p>
                </div>

                <div className="mt-8 space-y-5 border-t border-slate-100 pt-6">
                  <div>
                    <h4 className="text-base font-semibold text-slate-900">
                      02. Penyelarasan Meta Business Manager
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      Mencocokkan nama legal perusahaan, domain situs web, dan alamat
                      email agar tidak ditolak otomatis saat proses peninjauan.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-slate-900">
                      03. Persetujuan Display Name & Lencana Biru
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      Pengajuan resmi lencana centang biru sehingga nama merek Anda
                      tampil jelas di atas jendela obrolan pelanggan.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative min-h-64 bg-slate-100">
                {!imageFailed ? (
                  <img
                    src="/src/assets/images/bento_verification_studio_1796269160788.jpg"
                    alt="Tampilan dashboard verifikasi bisnis pada laptop dan ponsel"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center bg-slate-100 p-8 text-center">
                    <BadgeCheck
                      className="h-10 w-10 text-blue-700"
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      Sistem Verifikasi Meta Business & WhatsApp API
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Eligibility Checker (Col-Span-1) */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-8">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                04. Cek Kelayakan Centang Biru
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Centang komponen yang sudah dimiliki bisnis Anda untuk melihat rekomendasi
                jalur verifikasi tercepat.
              </p>

              <div className="mt-6 space-y-3">
                {ELIGIBILITY_CRITERIA.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleCriteria(item.id)}
                      aria-pressed={isChecked}
                      className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                        isChecked
                          ? 'border-blue-600 bg-blue-50/40'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <p className="text-sm font-medium text-slate-900">{item.label}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                          {item.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Hasil Kesiapan</span>
                <span className="font-mono tabular-nums">{score}/4 Kriteria Terpenuhi</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-900">
                {recommendation.status}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {recommendation.detail}
              </p>
              <button
                type="button"
                onClick={() => onRecommendPackage(recommendation.packageId)}
                className="mt-4 flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>{recommendation.buttonLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
