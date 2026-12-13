import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageSquare, Clock, ShieldCheck, Headset, User, MapPin } from "lucide-react";
import { waNumber } from "@/data/content";

export default function Footer() {
  const formattedWa = "0878-7410-3003";

  return (
    <footer className="w-full bg-slate-100 text-slate-800 pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl overflow-hidden shadow-sm shrink-0">
                <Image 
                  src="/icon.svg" 
                  alt="Internet Cepat ID" 
                  width={36}
                  height={36}
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-lg font-extrabold text-slate-900">Internet Cepat <span className="text-blue-600">ID</span></span>
                <span className="text-[10px] text-slate-500 font-semibold tracking-wide">Partner Penjualan Internet Rumah XL Satu</span>
              </div>
            </div>
            <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
              Layanan konsultasi dan pendaftaran mandiri internet rumah cepat & stabil XL SATU Fiber (FTTH) dan XL SATU Lite (FWA) dengan kuota keluarga tanpa ribet.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-200 text-slate-800 font-semibold text-xs border border-slate-300">
                <Headset size={16} className="text-blue-600" />
                <span>Respon Cepat via WhatsApp {formattedWa}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Pilihan Paket</h3>
            <ul className="space-y-3 text-sm text-slate-600 font-medium">
              <li><Link href="/#paket-ftth" className="hover:text-blue-600 transition-colors">XL SATU Fiber (FTTH)</Link></li>
              <li><Link href="/#paket-fwa" className="hover:text-blue-600 transition-colors">XL SATU Lite (FWA)</Link></li>
              <li><Link href="/#paket-ftth" className="hover:text-blue-600 transition-colors">Paket Gamer & Streamer</Link></li>
              <li><Link href="/#keunggulan" className="hover:text-blue-600 transition-colors">Bonus Kuota HP Keluarga</Link></li>
              <li><Link href="/#cek-area" className="hover:text-blue-600 transition-colors">Cek Area Coverage</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Bantuan & Legal</h3>
            <ul className="space-y-3 text-sm text-slate-600 font-medium">
              <li><Link href="/#cara-daftar" className="hover:text-blue-600 transition-colors">Prosedur Registrasi Mandiri</Link></li>
              <li><Link href="/#faq" className="hover:text-blue-600 transition-colors">FAQ Seputar XL SATU</Link></li>
              <li><Link href="/kebijakan-privasi" className="hover:text-blue-600 transition-colors">Kebijakan Privasi</Link></li>
              <li><Link href="/syarat-ketentuan" className="hover:text-blue-600 transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link href="/tentang-kami" className="hover:text-blue-600 transition-colors">Tentang Kami / Disclaimer</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-6">Kontak Sales</h3>
            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <User size={18} className="text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 mb-1">Nama Sales</p>
                  <p className="font-medium">Yanti</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageSquare size={18} className="text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 mb-1">WhatsApp Konsultasi</p>
                  <a
                    href={`https://wa.me/${waNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="footer_wa"
                    className="hover:text-blue-600 font-medium transition-colors"
                  >
                    {formattedWa}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 mb-1">Jam Operasional Sales</p>
                  <p className="font-medium">Setiap Hari: 08.00 - 21.00 WIB</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 mb-1">Alamat Kantor</p>
                  <p className="font-medium leading-relaxed">
                    Jl. H. R. Rasuna Said No. 11–12 Blok X5, RT.7/RW.2, Kuningan Tim., Kec. Setiabudi, Kota Jakarta Selatan, DKI Jakarta 12950
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 mb-1">Verifikasi Layanan</p>
                  <p className="font-medium">Pendaftaran Terdaftar, Aman & Terpercaya</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
            <strong className="text-slate-600">Disclaimer:</strong> Website Internet Cepat ID (internet-cepat.id) dikelola oleh Partner Penjualan Mandiri / Agen Pemasaran Terdaftar untuk membantu proses informasi, cek jangkauan jaringan, dan pendaftaran paket internet rumah XL SATU. Website ini BUKAN website resmi dari PT XL Axiata Tbk. Seluruh logo, merek dagang, dan nama produk XL SATU dimiliki sepenuhnya oleh PT XL Axiata Tbk.
          </p>
          <p className="text-xs text-slate-400 font-medium shrink-0">
            © 2026 Internet Cepat ID. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
