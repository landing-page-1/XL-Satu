import React from "react";
import { Phone } from "lucide-react";
import { createWaLink } from "@/data/content";
import CheckAreaForm from "@/components/CheckAreaForm";

export default function CtaBanner() {
  const formattedWa = "0878-7410-3003";

  return (
    <section id="cek-area" className="w-full bg-white py-24">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-blue-700 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-emerald-500 opacity-20 blur-3xl pointer-events-none"></div>
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-blue-500 opacity-20 blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-5">
              <span className="px-4 py-1.5 rounded-full bg-emerald-500 text-slate-900 text-xs font-extrabold uppercase inline-block shadow-sm">
                Layanan Pengecekan Area Gratis
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Mau Cek Jangkauan Area atau Tanya Promo Terbaik?
              </h2>
              <p className="text-base md:text-lg text-blue-100 max-w-xl leading-relaxed">
                Tim sales partner mandiri kami siap mengecek titik kover Fiber/FWA di lokasi Anda dalam hitungan menit tanpa ribet.
              </p>

              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 bg-slate-900/50 border border-white/15 rounded-2xl px-5 py-4 backdrop-blur-sm">
                <div>
                  <span className="text-[10px] text-blue-200 font-bold uppercase tracking-wider block">
                    Hotline Sales WhatsApp (Yanti)
                  </span>
                  <a
                    href={createWaLink(
                      "Halo Sales XL SATU, saya mau cek jangkauan area pemasangan"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="cek_area_hotline"
                    className="text-2xl font-extrabold text-white hover:text-emerald-300 transition-colors inline-flex items-center gap-2 mt-0.5"
                  >
                    <Phone size={20} className="text-emerald-400" />
                    {formattedWa}
                  </a>
                </div>
                <div className="sm:border-l sm:border-white/15 sm:pl-5">
                  <span className="text-xs text-emerald-300 flex items-center gap-1.5 font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none"></span>
                    Fast Response Setiap Hari
                  </span>
                  <span className="text-xs text-blue-100 block mt-0.5">
                    08:00 – 21:00 WIB
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CheckAreaForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
