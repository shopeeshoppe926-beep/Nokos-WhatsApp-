export type ServiceCategory = 'nokos-fresh' | 'centang-biru' | 'api-bisnis';

export interface NokosPackage {
  id: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  country: string;
  dialCode: string;
  samplePrefixes: string[];
  priceIdr: number;
  durationLabel: string;
  otpWarranty: string;
  slaDelivery: string;
  summary: string;
  deliverables: string[];
}

export interface CaseStudy {
  id: string;
  metric: string;
  company: string;
  sector: string;
  clientName: string;
  clientRole: string;
  beforeText: string;
  outcomeText: string;
}

export interface EligibilityCriterion {
  id: string;
  label: string;
  detail: string;
}

export const NOKOS_CATALOG: NokosPackage[] = [
  {
    id: 'nokos-id-dedicated',
    title: 'Nokos Indonesia Fresh +62',
    category: 'nokos-fresh',
    categoryLabel: 'Nokos Fresh OTP',
    country: 'Indonesia',
    dialCode: '+62',
    samplePrefixes: ['851-7940', '852-1834', '813-9024', '857-4418'],
    priceIdr: 45000,
    durationLabel: 'Aktif 30 hari · Perpanjangan fleksibel',
    otpWarranty: 'Garansi OTP masuk 100%',
    slaDelivery: 'Aktivasi 1–3 menit',
    summary:
      'Nomor kosong SIM fisik bersih khusus WhatsApp & WhatsApp Business, belum pernah terdaftar sebelumnya sehingga minim risiko blokir awal.',
    deliverables: [
      '1 nomor +62 non-VoIP khusus untuk satu akun',
      'Kode OTP dikirim langsung via SMS atau panggilan suara',
      'Penggantian nomor gratis jika OTP gagal dalam 10 menit',
    ],
  },
  {
    id: 'nokos-sg-premium',
    title: 'Nokos Singapura Bisnis +65',
    category: 'nokos-fresh',
    categoryLabel: 'Nokos Fresh OTP',
    country: 'Singapura',
    dialCode: '+65',
    samplePrefixes: ['8124', '8391', '9042', '8765'],
    priceIdr: 135000,
    durationLabel: 'Aktif 90 hari · Khusus lintas negara',
    otpWarranty: 'Garansi OTP & re-verifikasi',
    slaDelivery: 'Aktivasi 5 menit',
    summary:
      'Pilihan ideal untuk brand ekspor, agen properti, dan layanan regional Asia Tenggara yang membutuhkan kredibilitas nomor Singapura.',
    deliverables: [
      'Nomor +65 bersih siap taut ke Meta Business',
      'Mendukung pesan OTP berulang untuk pindah perangkat',
      'Bebas riwayat spam atau daftar hitam operator',
    ],
  },
  {
    id: 'nokos-my-retail',
    title: 'Nokos Malaysia Niaga +60',
    category: 'nokos-fresh',
    categoryLabel: 'Nokos Fresh OTP',
    country: 'Malaysia',
    dialCode: '+60',
    samplePrefixes: ['11-2840', '12-7731', '16-4920', '18-9104'],
    priceIdr: 85000,
    durationLabel: 'Aktif 60 hari',
    otpWarranty: 'Garansi OTP masuk 100%',
    slaDelivery: 'Aktivasi 3 menit',
    summary:
      'Nomor khusus pasar Malaysia dan Brunei untuk toko online serta tim layanan pelanggan lintas batas.',
    deliverables: [
      'Nomor +60 terdedikasi non-daur ulang',
      'Kompatibel dengan WhatsApp Business versi terbaru',
      'Panduan pengamanan verifikasi dua langkah (2FA)',
    ],
  },
  {
    id: 'paket-centang-biru-umkm',
    title: 'Nokos + Aktivasi Centang Biru Meta Verified',
    category: 'centang-biru',
    categoryLabel: 'Nokos + Centang Biru',
    country: 'Indonesia',
    dialCode: '+62',
    samplePrefixes: ['851-8801', '812-6640', '858-3092'],
    priceIdr: 890000,
    durationLabel: 'Proses 3–5 hari kerja',
    otpWarranty: 'Pendampingan sampai lencana aktif',
    slaDelivery: 'Setup hari yang sama',
    summary:
      'Paket lengkap dari nomor kosong +62 bersih hingga pengajuan lencana centang biru resmi pada profil WhatsApp Business Anda.',
    deliverables: [
      '1 nomor +62 bersih terdedikasi siap verifikasi',
      'Audit & penyelarasan profil bisnis sesuai standar Meta',
      'Pengajuan Display Name resmi dan lencana centang biru',
    ],
  },
  {
    id: 'paket-centang-biru-korporat',
    title: 'Nokos + Official Business Account (OBA) API',
    category: 'api-bisnis',
    categoryLabel: 'Business API',
    country: 'Indonesia',
    dialCode: '+62',
    samplePrefixes: ['811-9400', '812-8020', '851-5521'],
    priceIdr: 2450000,
    durationLabel: 'Proses 5–7 hari kerja',
    otpWarranty: 'Garansi pengajuan ulang tanpa biaya',
    slaDelivery: 'Kickoff 2 jam setelah berkas lengkap',
    summary:
      'Integrasi WhatsApp Cloud API resmi dengan lencana centang biru tanpa menampilkan nomor mentah di header obrolan pelanggan.',
    deliverables: [
      'Nomor bisnis +62 khusus Cloud API & Meta Business Manager',
      'Verifikasi dokumen NIB/SIUP dan kepemilikan domain email',
      'Setup Display Name tampil di atas header chat pelanggan',
    ],
  },
  {
    id: 'nokos-us-global',
    title: 'Nokos Amerika Serikat SaaS +1',
    category: 'api-bisnis',
    categoryLabel: 'Business API',
    country: 'Amerika Serikat',
    dialCode: '+1',
    samplePrefixes: ['415-890', '646-712', '312-904', '206-541'],
    priceIdr: 175000,
    durationLabel: 'Aktif 90 hari · Siap Cloud API',
    otpWarranty: 'Garansi OTP SMS & Voice',
    slaDelivery: 'Aktivasi 5 menit',
    summary:
      'Nomor tetap kode area AS untuk produk digital, SaaS global, dan notifikasi transaksi otomatis lintas benua.',
    deliverables: [
      'Nomor +1 area code pilihan (SF, NYC, Chicago, Seattle)',
      'Siap dihubungkan ke Meta Cloud API atau webhook CRM',
      'Isolasi penuh satu nomor untuk satu entitas bisnis',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-karya-niaga',
    metric: '+62% Rasio Balas Pelanggan dalam 30 Hari',
    company: 'Karya Niaga Logistik',
    sector: 'Ekspedisi B2B · Jakarta',
    clientName: 'Raka Pratama',
    clientRole: 'Head of Customer Operations',
    beforeText:
      'Sebelumnya pesan konfirmasi resi sering dianggap spam karena memakai nomor biasa yang gonta-ganti.',
    outcomeText:
      'Setelah beralih ke nomor +62 terdedikasi dan lencana centang biru resmi, tingkat balasan pelanggan naik 62% dalam sebulan pertama.',
  },
  {
    id: 'cs-selaras-klinik',
    metric: '0% Pemblokiran Nomor Selama 8 Bulan Kampanye',
    company: 'Klinik Gigi Selaras',
    sector: 'Layanan Kesehatan · Bandung',
    clientName: 'drg. Nadia Kusuma',
    clientRole: 'Operational Director',
    beforeText:
      'Akun admin reservasi sempat terblokir dua kali saat mengirim pengingat jadwal kontrol harian.',
    outcomeText:
      'Dengan nomor fresh terverifikasi dan Display Name resmi di WhatsApp Business API, 14.000 pengingat jadwal terkirim tanpa kendala blokir.',
  },
  {
    id: 'cs-loka-roastery',
    metric: 'Centang Biru Aktif dalam 5 Hari Kerja',
    company: 'Loka Roastery Nusantara',
    sector: 'Ritel & Grosir Kopi · Surabaya',
    clientName: 'Bagus Wijaya',
    clientRole: 'Founder & Managing Partner',
    beforeText:
      'Pengajuan mandiri sebelumnya dua kali ditolak karena ketidaksesuaian nama entitas di Business Manager.',
    outcomeText:
      'Tim VeriNokos menata ulang dokumen domain dan Display Name sehingga lencana centang biru disetujui pada pengajuan pertama.',
  },
];

export const ELIGIBILITY_CRITERIA: EligibilityCriterion[] = [
  {
    id: 'bm-verified',
    label: 'Akun Meta Business Manager aktif',
    detail: 'Memiliki akses admin ke Business Manager atau siap dibuatkan dari awal.',
  },
  {
    id: 'domain-email',
    label: 'Domain situs & email bisnis resmi',
    detail: 'Misalnya halo@namabisnis.co.id atau situs aktif dengan informasi perusahaan.',
  },
  {
    id: 'legal-doc',
    label: 'Dokumen usaha (NIB / SIUP / NPWP)',
    detail: 'Digunakan khusus untuk verifikasi tingkat Official Business Account (API).',
  },
  {
    id: 'brand-presence',
    label: 'Jejak publik atau liputan merek',
    detail: 'Minimal 3–5 tautan artikel media, direktori bisnis, atau profil publik konsisten.',
  },
];

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateSampleNumber(dialCode: string, prefixes: string[]): string {
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)] ?? '851-7900';
  const tail = String(Math.floor(1000 + Math.random() * 9000));
  return `${dialCode} ${prefix}-${tail}`;
}
