import {useState} from 'react';
import {BadgeCheck, ArrowRight, Menu, X} from 'lucide-react';
import {NOKOS_CATALOG, NokosPackage} from './data/nokosCatalog';
import {CatalogSection} from './components/CatalogSection';
import {CapabilityBento} from './components/CapabilityBento';
import {CaseStudiesSection} from './components/CaseStudiesSection';
import {OrderConfigurator} from './components/OrderConfigurator';

const HERO_METRICS = [
  {
    value: '1.420+',
    label: 'Akun bisnis terverifikasi resmi sejak 2024',
  },
  {
    value: '< 45 Detik',
    label: 'Rata-rata pengiriman kode OTP nomor kosong',
  },
  {
    value: '99,4%',
    label: 'Tingkat persetujuan lencana centang biru',
  },
  {
    value: '4 Negara',
    label: 'Kode area (+62, +65, +60, +1) siap aktivasi',
  },
];

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    NOKOS_CATALOG[3].id,
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const selectedPackage: NokosPackage =
    NOKOS_CATALOG.find((item) => item.id === selectedPackageId) ?? NOKOS_CATALOG[0];

  const scrollToOrder = () => {
    const el = document.getElementById('cara-order');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
    setMobileMenuOpen(false);
  };

  const handleSelectPackage = (pkg: NokosPackage) => {
    setSelectedPackageId(pkg.id);
    scrollToOrder();
  };

  const handleRecommendPackage = (packageId: string) => {
    setSelectedPackageId(packageId);
    scrollToOrder();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar Contract: Exact 3 Zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            VeriNokos
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
          >
            <a
              href="#katalog"
              className="transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Katalog Nomor
            </a>
            <a
              href="#centang-biru"
              className="transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Centang Biru
            </a>
            <a
              href="#studi-kasus"
              className="transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Studi Kasus
            </a>
            <a
              href="#cara-order"
              className="transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Cara Order
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToOrder}
              className="hidden min-h-10 cursor-pointer items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 md:inline-flex"
            >
              Pesan Sekarang
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="border-t border-slate-200 bg-white px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a
                href="#katalog"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Katalog Nomor
              </a>
              <a
                href="#centang-biru"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Centang Biru
              </a>
              <a
                href="#studi-kasus"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Studi Kasus
              </a>
              <a
                href="#cara-order"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Cara Order
              </a>
              <button
                type="button"
                onClick={scrollToOrder}
                className="mt-2 min-h-11 w-full cursor-pointer rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white"
              >
                Pesan Sekarang
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero Section: 2-Column Split with items-stretch */}
        <section className="bg-slate-50 pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-medium text-blue-700">
                  Nomor Kosong Terdedikasi · Verifikasi Resmi Meta Business
                </p>

                <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-slate-900 [text-wrap:balance]">
                  Nokos WhatsApp bersih dengan aktivasi centang biru resmi
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Kami menyediakan nomor kosong SIM non-VoIP khusus satu entitas bisnis
                  sekaligus pendampingan verifikasi lencana centang biru dan Display Name
                  resmi di WhatsApp Business.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#katalog"
                    className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>Pilih Nomor & Paket</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#studi-kasus"
                    className="inline-flex min-h-12 items-center px-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Lihat Bukti Verifikasi
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-72 overflow-hidden rounded-xl border border-slate-200 bg-white">
                  {!heroImageFailed ? (
                    <img
                      src="/src/assets/images/hero_verified_business_1796269160239.jpg"
                      alt="Ponsel bisnis menampilkan profil WhatsApp terverifikasi centang biru di atas meja kerja modern"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImageFailed(true)}
                      className="h-full w-full object-cover lg:h-full"
                    />
                  ) : (
                    <div className="flex h-full min-h-72 flex-col items-center justify-center bg-slate-100 p-8 text-center">
                      <BadgeCheck
                        className="h-12 w-12 text-blue-700"
                        aria-hidden="true"
                      />
                      <p className="mt-3 text-base font-semibold text-slate-900">
                        Profil Bisnis WhatsApp Terverifikasi
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Proof Strip below Hero Split */}
            <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="p-6">
                  <p className="font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CatalogSection
          selectedPackageId={selectedPackage.id}
          onSelectPackage={handleSelectPackage}
        />

        <CapabilityBento onRecommendPackage={handleRecommendPackage} />

        <CaseStudiesSection />

        <OrderConfigurator
          selectedPackage={selectedPackage}
          onSelectPackageId={setSelectedPackageId}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-base font-bold text-slate-900">
              VeriNokos
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Penyedia nomor kosong WhatsApp bersih dan pendampingan verifikasi resmi
              Meta Business di Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#katalog" className="hover:text-slate-900">
              Katalog Nomor
            </a>
            <a href="#centang-biru" className="hover:text-slate-900">
              Centang Biru
            </a>
            <a href="#studi-kasus" className="hover:text-slate-900">
              Studi Kasus
            </a>
            <a href="#cara-order" className="hover:text-slate-900">
              Pemesanan
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl border-t border-slate-100 px-6 pt-6 text-xs text-slate-500 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 VeriNokos Indonesia. Seluruh hak cipta dilindungi.</p>
          <p>Layanan operasional Senin–Sabtu, 08.00–21.00 WIB.</p>
        </div>
      </footer>
    </div>
  );
}
