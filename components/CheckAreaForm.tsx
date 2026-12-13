"use client";

import React, { useState } from "react";
import { MapPin, MessageSquare, ArrowRight } from "lucide-react";
import { createWaLink } from "@/data/content";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export default function CheckAreaForm() {
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [service, setService] = useState("Rekomendasi Sesuai Area Saya");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedArea = area.trim();
    const trimmedName = name.trim();

    if (!trimmedArea) {
      setError("Mohon isi kelurahan, kecamatan, atau kota lokasi pemasangan.");
      return;
    }

    setError("");

    const message = [
      "Halo Sales XL SATU (Yanti), saya ingin cek jangkauan area pemasangan.",
      trimmedName ? `Nama: ${trimmedName}` : null,
      `Lokasi/Area: ${trimmedArea}`,
      `Pilihan Layanan: ${service}`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = createWaLink(message);

    if (typeof window !== "undefined") {
      let adAttribution: Record<string, string> = {};
      try {
        const raw = sessionStorage.getItem("ic_ad_attribution");
        if (raw) {
          adAttribution = JSON.parse(raw) as Record<string, string>;
        }
      } catch {
        adAttribution = {};
      }

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "whatsapp_click",
        whatsapp_url: waUrl,
        link_text: "Cek Jangkauan Area via WhatsApp",
        cta_location: "cek_area_form",
        service_interest: service,
        area_query: trimmedArea,
        ...adAttribution,
      });

      const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
      const waLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_WA_LABEL;
      if (adsId && waLabel && typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: `${adsId}/${waLabel}`,
        });
      }
    }

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-white text-slate-900 p-6 sm:p-7 rounded-2xl shadow-xl border border-slate-100">
      <div className="flex items-center gap-2.5 mb-1">
        <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
          <MapPin size={18} />
        </div>
        <h3 className="text-lg font-extrabold text-slate-900">
          Cek Jangkauan Area Sekarang
        </h3>
      </div>
      <p className="text-xs text-slate-500 mb-5">
        Masukkan lokasi Anda untuk pengecekan jaringan Fiber FTTH atau 5G FWA gratis.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        <div>
          <label
            htmlFor="cek-area-name"
            className="block text-xs font-bold text-slate-700 mb-1"
          >
            Nama Anda (Opsional)
          </label>
          <input
            id="cek-area-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Budi Santoso"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="cek-area-location"
            className="block text-xs font-bold text-slate-700 mb-1"
          >
            Kelurahan / Kecamatan / Kota <span className="text-rose-600">*</span>
          </label>
          <input
            id="cek-area-location"
            type="text"
            value={area}
            onChange={(e) => {
              setArea(e.target.value);
              if (error) setError("");
            }}
            placeholder="Contoh: Setiabudi, Jakarta Selatan"
            aria-invalid={Boolean(error)}
            className={`w-full px-3.5 py-2.5 rounded-xl border bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:bg-white transition-all ${
              error
                ? "border-rose-400 focus:ring-rose-500"
                : "border-slate-200 focus:ring-blue-500"
            }`}
          />
          {error && (
            <p className="text-xs font-medium text-rose-600 mt-1">{error}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="cek-area-service"
            className="block text-xs font-bold text-slate-700 mb-1"
          >
            Pilihan Layanan
          </label>
          <select
            id="cek-area-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          >
            <option value="Rekomendasi Sesuai Area Saya">
              Rekomendasi Sesuai Area Saya
            </option>
            <option value="XL SATU Fiber (FTTH)">XL SATU Fiber (FTTH)</option>
            <option value="XL SATU 5G FWA (Tanpa Kabel)">
              XL SATU 5G FWA (Tanpa Kabel)
            </option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-900/20 transition-all hover:scale-[1.01] flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <MessageSquare className="w-5 h-5 text-emerald-100 shrink-0" />
          <span>Cek Area via WhatsApp Sekarang</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </form>

      <div className="mt-3 text-center">
        <a
          href={createWaLink(
            "Halo Sales XL SATU, saya mau tanya paket internet dan cek jangkauan lokasi saya"
          )}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="cek_area_direct_link"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
        >
          Atau chat langsung tanpa isi form
        </a>
      </div>
    </div>
  );
}
