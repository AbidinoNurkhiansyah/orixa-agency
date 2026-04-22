import Image from "next/image";
import orixaLogo from "@/assets/images/orixa-logo.png";
import { Roboto } from "next/font/google";
import { ScrollArea } from "@/components/ui/scroll-area";

const roboto = Roboto({
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

interface ContractA4PreviewProps {
  job: any;
  contractData: any;
}

export function ContractA4Preview({ job, contractData }: ContractA4PreviewProps) {
  return (
    <div className="bg-white dark:bg-[#12121a] border-b p-6 md:p-8">
      <h4 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
        Pratinjau Draf Kontrak
      </h4>

      <ScrollArea className="h-[500px] w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-[#0a0a0f] p-2 sm:p-4 md:p-8 shadow-inner">
        {/* Kertas A4 Simulation */}
        <div
          className={`max-w-[800px] w-full mx-auto bg-white p-5 sm:p-8 md:p-12 shadow-md border border-slate-200 break-words ${roboto.className}`}
        >
          <div className="border-b-[3px] border-slate-900 pb-4 md:pb-6 mb-6 md:mb-8 relative flex flex-col md:flex-row items-center gap-4 md:gap-6 md:text-left text-center">
            <div className="shrink-0 hidden md:block">
              <Image
                src={orixaLogo}
                alt="Orixa Logo"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-3 mb-1">
                <div className="shrink-0 md:hidden block mb-1">
                  <Image
                    src={orixaLogo}
                    alt="Orixa Logo"
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>
                <h2 className="text-md sm:text-xl font-sans font-black text-slate-900 uppercase tracking-widest leading-tight">
                  PT Orixa Digital Agency
                </h2>
              </div>
              <h3 className="text-[10px] sm:text-[11px] font-sans font-bold text-slate-500 uppercase tracking-widest mb-1">
                Penyedia Jasa Kampanye Digital Profesional
              </h3>
              <p className="text-[9px] sm:text-[10px] font-sans text-slate-400 max-w-[250px] md:max-w-none mx-auto md:mx-0">
                Jl. Teknologi No. 8, Jakarta Selatan 12345 • Telepon:
                (021) 555-1234
              </p>
            </div>
            <div className="w-full md:w-auto md:border-l md:border-slate-300 md:pl-5 shrink-0 mt-3 md:mt-0 pt-3 md:pt-0 border-t border-slate-100 md:border-t-0 flex flex-col md:items-end items-center">
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                Surat Perjanjian
              </p>
              <p className="text-xs sm:text-sm font-mono text-slate-900 font-bold tracking-widest bg-slate-100 px-3 py-1 border border-slate-200 w-full md:w-auto text-center md:text-right break-all">
                {contractData.contract_number}
              </p>
              <p className="text-[9px] sm:text-[10px] text-slate-500 font-medium mt-1.5">
                Tanggal Surat:{" "}
                <span className="font-bold text-slate-700">
                  {contractData.created_at
                    ? new Date(
                        contractData.created_at,
                      ).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "-"}
                </span>
              </p>
            </div>
          </div>

          <div className="font-sans text-xs sm:text-[13px] leading-relaxed text-slate-800 space-y-5 md:space-y-6 text-justify">
            <p>
              Pada hari ini,{" "}
              <strong>
                {contractData.created_at
                  ? new Date(contractData.created_at).toLocaleDateString(
                      "id-ID",
                      {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )
                  : new Date().toLocaleDateString("id-ID", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
              </strong>
              , dalam sistem manajemen elektronik sah, kami yang bertanda
              tangan di bawah ini bersepakat untuk mengikatkan diri ke
              dalam Perjanjian Kerjasama (selanjutnya disebut
              "Perjanjian") antara pihak-pihak berikut:
            </p>

            <div className="bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col md:flex-row gap-1 sm:gap-2">
                <span className="font-bold md:w-[160px] shrink-0 text-slate-900">
                  PIHAK PERTAMA
                </span>
                <div className="flex-1 text-slate-700">
                  <span className="font-bold text-slate-900">
                    PT Orixa Digital Agency
                  </span>
                  <br />
                  <span className="text-[10px] sm:text-xs">
                    Bertindak selaku penyedia layanan/pelaksana manajerial
                    kampanye digital.
                  </span>
                </div>
              </div>
              <div className="border-t border-slate-200/60"></div>
              <div className="flex flex-col md:flex-row gap-1 sm:gap-2">
                <span className="font-bold md:w-[160px] shrink-0 text-slate-900">
                  PIHAK KEDUA
                </span>
                <div className="flex-1 text-slate-700">
                  <span className="font-bold text-slate-900 uppercase">
                    {job.client?.username || "Client / Mitra"}
                  </span>
                  <br />
                  <span className="text-[10px] sm:text-xs">
                    Bertindak selaku entitas pengiklan pemberi
                    kerja/klien.
                  </span>
                </div>
              </div>
            </div>

            <p>
              Kedua belah pihak dalam kedudukan yang setara untuk
              selanjutnya sepakat terikat pada klausul-klausul berikut:
            </p>

            <div className="pl-3 sm:pl-4 border-l-2 border-slate-900 space-y-4 sm:space-y-5 mt-4 sm:mt-6">
              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">
                  Pasal 1: Lingkup Pekerjaan
                </h4>
                <p className="mt-1">
                  Pihak Pertama berkewajiban mengeksekusi kampanye
                  pemasaran digital bertajuk{" "}
                  <strong>"{job.title}"</strong> dengan rincian teknis
                  operasional (Scope of Work) sesuai yang didefinisikan
                  sebagai berikut:
                </p>
                
                <div className="mt-2 p-3 bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-[13px] space-y-3">
                   <div>
                      <span className="font-bold block mb-1">A. Latar Belakang & Objektif Kampanye:</span>
                      <span className="italic whitespace-pre-wrap">
                        {job.campaign_about || job.description || "Tidak diberikan deskripsi spesifik latar belakang."}
                      </span>
                   </div>
                   <div className="border-t border-slate-200/60 pt-3">
                      <span className="font-bold block mb-1">B. Rincian Penugasan (Scope of Work):</span>
                      <span className="italic whitespace-pre-wrap">
                        {job.sow || "Merujuk arahan tertulis lebih lanjut dari Pihak Kedua."}
                      </span>
                   </div>
                   <div className="border-t border-slate-200/60 pt-3">
                      <span className="font-bold block mb-2">C. Ketentuan Targeting Kreator (KPI):</span>
                      <ul className="list-disc pl-4 space-y-1">
                        <li><strong>Niche/Kategori:</strong> {job.niche || "General"}</li>
                        <li><strong>Demografi Gender:</strong> {
                          (() => {
                            const target = job.gender_target?.toLowerCase() || "all";
                            const labels: Record<string, string> = {
                              male: "Laki-laki Spesifik",
                              female: "Perempuan Spesifik",
                              female_hijab: "Perempuan (Berhijab)",
                              female_non_hijab: "Perempuan (Non-Hijab)",
                              all: "Bebas / Semua Gender",
                            };
                            return labels[target] || "Bebas / Semua Gender";
                          })()
                        }</li>
                        <li><strong>Rentang Usia:</strong> {job.age_min ? `${job.age_min} - ${job.age_max} Tahun` : "Bebas Terbuka"}</li>
                        <li><strong>Stratifikasi Tier:</strong> {
                           job.influencer_categories && job.influencer_categories.length > 0
                           ? job.influencer_categories.map((c: any) => `${c.name} (Kuantitas: ${c.count} slot)`).join(', ')
                           : `Minimum ${(job.min_followers || 0).toLocaleString()} Pengikut per Kreator`
                        }</li>
                      </ul>
                   </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">
                  Pasal 2: Timeline Pelaksanaan
                </h4>
                <p className="mt-1">
                  Masa berlaku operasional pekerjaan ini akan diaktifkan
                  secara otomatis terhitung sejak tanggal{" "}
                  <strong>
                    {job.start_date
                      ? new Date(job.start_date).toLocaleDateString(
                          "id-ID",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )
                      : "ditentukan"}
                  </strong>{" "}
                  hingga target kelulusan{" "}
                  <strong>
                    {job.end_date
                      ? new Date(job.end_date).toLocaleDateString(
                          "id-ID",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )
                      : "Selesai"}
                  </strong>
                  . Keterlambatan di luar kesepakatan tertulis dapat
                  ditinjau sebagai *Wanprestasi*.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">
                  Pasal 3: Kompensasi Finansial & Ekstra
                </h4>
                <p className="mt-1">
                  Pihak Kedua berkewajiban melunasi honorarium jasa
                  kampanye kepada Pihak Pertama senilai total{" "}
                  <strong>
                    Rp{" "}
                    {new Intl.NumberFormat("id-ID").format(
                      job.total_amount,
                    )}
                  </strong>
                  , di mana kewajiban uang muka (Down Payment/DP) senilai
                  minimum{" "}
                  <strong>
                    Rp{" "}
                    {new Intl.NumberFormat("id-ID").format(
                      job.dp_amount || 0,
                    )}
                  </strong>{" "}
                  harus dibayarkan sebelum tahap eksekusi diberlakukan.
                </p>

                <div className="mt-2 p-3 bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-[13px]">
                   <span className="font-bold block mb-1">Kompensasi / Benefit Tambahan (Non-Tunai):</span>
                   {job.benefits && job.benefits.length > 0 ? (
                     <ul className="list-disc pl-4 space-y-1 mt-1">
                       {job.benefits.map((benefit: any, i: number) => (
                         <li key={i}>{benefit}</li>
                       ))}
                     </ul>
                   ) : (
                     <span className="italic block mt-1">Tidak ada kompensasi material dan/atau produk tambahan di luar honorarium pokok (fee tunai) yang disepakati.</span>
                   )}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">
                  Pasal 4: Hak & Kewajiban
                </h4>
                <p className="mt-1">
                  Setiap cetak biru maupun finalisasi material iklan yang
                  diproduksi sepenuhnya sah untuk ditayangkan sebagai aset
                  Pihak Kedua. Namun demikian, Pihak Pertama memiliki hak
                  penuh mengatur regulasi di mana hak tayang tersebut
                  berlaku. Kegagalan pelunasan termin tagihan berakibat
                  pada penarikan mutlak seluruh Hak Intelektual konten.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">
                  Pasal 5: Force Majeure & Pembatalan
                </h4>
                <p className="mt-1">
                  Pembatalan sepihak tanpa alasan <em>Force Majeure</em>{" "}
                  (Bencana alam, regulasi negara mendadak) sesudah
                  persetujuan digital dibubuhkan, secara teknis akan
                  membekukan seluruh uang muka (Down Payment) yang telah
                  masuk ke dalam sistem kas PT Orixa Digital Agency tanpa
                  opsi pengembalian <em>(No Refund Policy)</em>.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">
                  Pasal 6: Penyelesaian Perselisihan
                </h4>
                <p className="mt-1">
                  Semua perselisihan yang mungkin timbul akibat penafsiran
                  dan pelaksanaan Perjanjian ini akan diselesaikan secara
                  musyawarah untuk mufakat. Apabila tidak tercapai
                  kesepakatan, kedua belah pihak sepakat untuk
                  menyelesaikannya sesuai kaidah hukum yang berlaku di
                  wilayah domisili Pihak Pertama.
                </p>
              </div>
            </div>

            <div className="mt-8 sm:mt-12 text-center text-[8px] sm:text-[10px] text-slate-400 font-sans tracking-tight sm:tracking-widest border-t pt-4 uppercase">
              Sebagai Pratinjau Antarmuka. Hasil Dokumen Cetak (PDF)
              Menggunakan Standar Hukum Yang Sama Dengan Stempel
              Terenkripsi Sistem Orixa.
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
