import {FormEvent, useEffect, useState} from 'react';
import {
  BadgeCheck,
  Check,
  Copy,
  RefreshCw,
  Trash2,
  KeyRound,
  ArrowRight,
} from 'lucide-react';
import {
  NOKOS_CATALOG,
  NokosPackage,
  formatIdr,
  generateSampleNumber,
} from '../data/nokosCatalog';

export interface ActiveOrder {
  id: string;
  packageId: string;
  packageTitle: string;
  reservedNumber: string;
  businessName: string;
  displayName: string;
  contactWhatsapp: string;
  businessUrl: string;
  priceIdr: number;
  status: 'Menunggu OTP' | 'OTP Terkirim' | 'Aktif Terverifikasi';
  otpCode: string | null;
  createdAt: string;
}

interface OrderConfiguratorProps {
  selectedPackage: NokosPackage;
  onSelectPackageId: (id: string) => void;
}

const STORAGE_KEY = 'verinokos_active_orders_v1';

export function OrderConfigurator({
  selectedPackage,
  onSelectPackageId,
}: OrderConfiguratorProps) {
  const [reservedNumber, setReservedNumber] = useState<string>(() =>
    generateSampleNumber(selectedPackage.dialCode, selectedPackage.samplePrefixes),
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [businessName, setBusinessName] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [contactWhatsapp, setContactWhatsapp] = useState('');
  const [businessUrl, setBusinessUrl] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const [orders, setOrders] = useState<ActiveOrder[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage parse error
    }
    return [];
  });

  useEffect(() => {
    setReservedNumber(
      generateSampleNumber(selectedPackage.dialCode, selectedPackage.samplePrefixes),
    );
  }, [selectedPackage]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota error
    }
  }, [orders]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleShuffleNumber = () => {
    setReservedNumber(
      generateSampleNumber(selectedPackage.dialCode, selectedPackage.samplePrefixes),
    );
  };

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (businessName.trim().length < 2) {
      nextErrors.businessName = 'Masukkan nama bisnis atau brand minimal 2 karakter.';
    }

    if (displayName.trim().length < 2) {
      nextErrors.displayName =
        'Masukkan nama tampilan resmi (Display Name) untuk profil WhatsApp.';
    }

    const cleanedPhone = contactWhatsapp.replace(/[\s\-()]/g, '');
    if (!/^(\+?\d{9,15})$/.test(cleanedPhone)) {
      nextErrors.contactWhatsapp =
        'Masukkan nomor WhatsApp PIC yang valid (contoh: 081234567890 atau +62812...).';
    }

    if (
      businessUrl.trim().length > 0 &&
      !/^(https?:\/\/)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(businessUrl.trim())
    ) {
      nextErrors.businessUrl =
        'Format tautan situs/sosmed tidak valid (contoh: https://namabisnis.id).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    setSubmitMessage(null);

    if (!validateForm()) return;

    const newOrder: ActiveOrder = {
      id: `VN-${Math.floor(10000 + Math.random() * 89999)}`,
      packageId: selectedPackage.id,
      packageTitle: selectedPackage.title,
      reservedNumber,
      businessName: businessName.trim(),
      displayName: displayName.trim(),
      contactWhatsapp: contactWhatsapp.trim(),
      businessUrl: businessUrl.trim() || 'Tidak disertakan',
      priceIdr: selectedPackage.priceIdr,
      status: 'Menunggu OTP',
      otpCode: null,
      createdAt: new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setReservedNumber(
      generateSampleNumber(selectedPackage.dialCode, selectedPackage.samplePrefixes),
    );
    setBusinessName('');
    setDisplayName('');
    setContactWhatsapp('');
    setBusinessUrl('');
    setErrors({});
    setSubmitMessage(
      `Pesanan ${newOrder.id} tercatat. Anda dapat langsung menguji pengiriman kode OTP di panel antrean aktivasi.`,
    );
  };

  const handleTriggerOtp = (orderId: string) => {
    const code = `${Math.floor(100 + Math.random() * 900)}-${Math.floor(
      100 + Math.random() * 900,
    )}`;
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? {...order, status: 'OTP Terkirim', otpCode: code}
          : order,
      ),
    );
  };

  const handleVerifyOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? {...order, status: 'Aktif Terverifikasi'} : order,
      ),
    );
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  return (
    <section id="cara-order" className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700">
            Pemesanan & Simulasi Aktivasi OTP
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
            Pesan nomor kosong dan ajukan verifikasi centang biru dalam satu langkah
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Form Pemesanan */}
          <form
            onSubmit={handleSubmitOrder}
            noValidate
            className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <label
                  htmlFor="package-select"
                  className="block text-xs font-medium text-slate-500"
                >
                  Paket Layanan Terpilih
                </label>
                <select
                  id="package-select"
                  value={selectedPackage.id}
                  onChange={(e) => onSelectPackageId(e.target.value)}
                  className="mt-1.5 w-full cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none sm:w-80"
                >
                  {NOKOS_CATALOG.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.title} — {formatIdr(pkg.priceIdr)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-500">Biaya Paket</p>
                <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  {formatIdr(selectedPackage.priceIdr)}
                </p>
              </div>
            </div>

            {/* Reserved Virtual Number Selector */}
            <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Alokasi Nomor Kosong ({selectedPackage.country})
                  </p>
                  <p className="mt-1 font-mono text-xl font-semibold tracking-tight text-slate-900 tabular-nums">
                    {reservedNumber}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShuffleNumber}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Acak Nomor</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(reservedNumber, 'draft-number')}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    {copiedKey === 'draft-number' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="businessName"
                  className="block text-sm font-medium text-slate-800"
                >
                  Nama Legal Bisnis / Brand
                </label>
                <input
                  id="businessName"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Contoh: PT Karya Niaga Digital"
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
                {errors.businessName && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.businessName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="displayName"
                  className="block text-sm font-medium text-slate-800"
                >
                  Display Name Centang Biru
                </label>
                <input
                  id="displayName"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Contoh: Karya Niaga Official"
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
                {errors.displayName && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.displayName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contactWhatsapp"
                  className="block text-sm font-medium text-slate-800"
                >
                  Nomor WhatsApp PIC (Penerima Konfirmasi)
                </label>
                <input
                  id="contactWhatsapp"
                  type="tel"
                  value={contactWhatsapp}
                  onChange={(e) => setContactWhatsapp(e.target.value)}
                  placeholder="081234567890"
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
                {errors.contactWhatsapp && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.contactWhatsapp}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="businessUrl"
                  className="block text-sm font-medium text-slate-800"
                >
                  Situs Web atau Instagram Bisnis (Opsional)
                </label>
                <input
                  id="businessUrl"
                  type="url"
                  value={businessUrl}
                  onChange={(e) => setBusinessUrl(e.target.value)}
                  placeholder="https://karyaniaga.co.id"
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
                {errors.businessUrl && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.businessUrl}</p>
                )}
              </div>
            </div>

            {submitMessage && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50 p-3.5 text-sm text-blue-900"
              >
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                <span>{submitMessage}</span>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Garansi OTP gagal: nomor langsung diganti tanpa biaya tambahan.
              </p>
              <button
                type="submit"
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>Kunci Nomor & Buat Pesanan</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* Right: Live Activation & OTP Inbox Tracker */}
          <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Antrean Nomor & Kotak Masuk OTP
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Simulasi terima kode OTP dan status pengajuan centang biru
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                {orders.length} Pesanan
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                <KeyRound className="h-8 w-8 text-slate-300" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-slate-700">
                  Belum ada nomor yang dipesan
                </p>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
                  Isi formulir di sebelah kiri untuk memesan nomor kosong dan mencoba
                  penerimaan kode OTP secara langsung.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-4 overflow-y-auto max-h-[520px] pr-1">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-slate-500">
                          <span className="font-mono">{order.id}</span>{' '}
                          <span aria-hidden="true">·</span> {order.createdAt}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900">
                          {order.displayName}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteOrder(order.id)}
                        aria-label={`Hapus pesanan ${order.id}`}
                        className="cursor-pointer rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
                      <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {order.reservedNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(order.reservedNumber, order.id)}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
                      >
                        {copiedKey === order.id ? 'Tersalin' : 'Salin Nomor'}
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="text-slate-600">{order.packageTitle}</span>
                      <span
                        className={`font-medium ${
                          order.status === 'Aktif Terverifikasi'
                            ? 'text-blue-700'
                            : order.status === 'OTP Terkirim'
                            ? 'text-emerald-700'
                            : 'text-slate-600'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    {order.otpCode && (
                      <div className="mt-3 flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2">
                        <span className="text-xs text-slate-500">Kode OTP WhatsApp</span>
                        <span className="font-mono text-base font-semibold tracking-wider text-slate-900 tabular-nums">
                          {order.otpCode}
                        </span>
                      </div>
                    )}

                    <div className="mt-3 flex flex-wrap gap-2">
                      {order.status === 'Menunggu OTP' && (
                        <button
                          type="button"
                          onClick={() => handleTriggerOtp(order.id)}
                          className="min-h-9 flex-1 cursor-pointer rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                        >
                          Minta Kode OTP
                        </button>
                      )}

                      {order.status === 'OTP Terkirim' && (
                        <button
                          type="button"
                          onClick={() => handleVerifyOrder(order.id)}
                          className="min-h-9 flex-1 cursor-pointer rounded-md bg-blue-700 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                        >
                          Konfirmasi & Ajukan Centang Biru
                        </button>
                      )}

                      {order.status === 'Aktif Terverifikasi' && (
                        <div className="flex w-full items-center gap-1.5 text-xs font-medium text-blue-700">
                          <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Nomor aktif & berkas centang biru masuk antrean Meta</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
