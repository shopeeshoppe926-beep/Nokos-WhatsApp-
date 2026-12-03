import {useMemo, useState} from 'react';
import {Check, Search, ArrowRight} from 'lucide-react';
import {
  NOKOS_CATALOG,
  NokosPackage,
  ServiceCategory,
  formatIdr,
} from '../data/nokosCatalog';

interface CatalogSectionProps {
  selectedPackageId: string;
  onSelectPackage: (pkg: NokosPackage) => void;
}

const CATEGORY_TABS: Array<{id: 'all' | ServiceCategory; label: string}> = [
  {id: 'all', label: 'Semua Layanan'},
  {id: 'nokos-fresh', label: 'Nokos Fresh OTP'},
  {id: 'centang-biru', label: 'Nokos + Centang Biru'},
  {id: 'api-bisnis', label: 'Business API'},
];

const COUNTRY_FILTERS = [
  'Semua Negara',
  'Indonesia',
  'Singapura',
  'Malaysia',
  'Amerika Serikat',
];

export function CatalogSection({
  selectedPackageId,
  onSelectPackage,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ServiceCategory>('all');
  const [activeCountry, setActiveCountry] = useState<string>('Semua Negara');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPackages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return NOKOS_CATALOG.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchCountry =
        activeCountry === 'Semua Negara' || item.country === activeCountry;
      const matchQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.country.toLowerCase().includes(query) ||
        item.dialCode.includes(query) ||
        item.summary.toLowerCase().includes(query);
      return matchCategory && matchCountry && matchQuery;
    });
  }, [activeCategory, activeCountry, searchQuery]);

  return (
    <section
      id="katalog"
      className="border-t border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">
              Katalog Nomor & Paket Verifikasi
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Pilih nomor kosong atau paket aktivasi centang biru sesuai kebutuhan bisnis
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            Seluruh nomor berasal dari jalur SIM non-VoIP bersih dan siap diuji coba
            pengiriman OTP sebelum pembayaran penuh.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-10 flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori layanan"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-10 cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kode negara atau paket..."
                aria-label="Cari kode negara atau paket"
                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none sm:w-56"
              />
            </div>

            <label className="sr-only" htmlFor="country-filter">
              Filter negara
            </label>
            <select
              id="country-filter"
              value={activeCountry}
              onChange={(e) => setActiveCountry(e.target.value)}
              className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-blue-600 focus:outline-none"
            >
              {COUNTRY_FILTERS.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Catalog List */}
        {filteredPackages.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
            <p className="text-base font-semibold text-slate-900">
              Tidak ada paket yang cocok dengan pencarian Anda
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Coba atur ulang filter negara atau kata kunci pencarian untuk melihat seluruh
              layanan yang tersedia.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setActiveCountry('Semua Negara');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => {
              const isSelected = pkg.id === selectedPackageId;
              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/30'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>{pkg.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {pkg.dialCode} {pkg.country}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-900">
                      {pkg.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pkg.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                      {pkg.deliverables.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
                          {formatIdr(pkg.priceIdr)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {pkg.durationLabel}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                      <span>{pkg.otpWarranty}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pkg.slaDelivery}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg)}
                      className={`mt-5 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                        isSelected
                          ? 'bg-blue-700 text-white hover:bg-blue-800'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <span>{isSelected ? 'Paket Dipilih — Lanjut Order' : 'Pilih Paket Ini'}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
