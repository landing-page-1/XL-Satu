import React from "react";
import Image from "next/image";
import { Camera, CheckCircle2, Quote } from "lucide-react";
import { installationDocs } from "@/data/content";

export default function DocumentationTestimonials() {
  return (
    <section id="dokumentasi" className="w-full bg-slate-50 py-20 md:py-24">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Camera size={15} />
            Dokumentasi Lapangan &amp; Ulasan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Dokumentasi Pemasangan &amp; Testimoni
          </h2>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Bukti pengerjaan instalasi teknisi di lapangan serta pengalaman pelanggan setelah jaringan XL SATU aktif di rumah maupun tempat usaha.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {installationDocs.map((item) => {
            const badgeStyle =
              item.badgeTone === "emerald"
                ? "bg-emerald-100 text-emerald-800"
                : "bg-blue-100 text-blue-800";

            return (
              <article
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 flex flex-col"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none" />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${badgeStyle}`}
                    >
                      <CheckCircle2 size={14} />
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-slate-900 leading-snug mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <blockquote className="mt-auto bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="flex items-start gap-2.5">
                      <Quote
                        size={18}
                        className="text-blue-600 shrink-0 mt-0.5"
                      />
                      <div className="space-y-2">
                        <p className="text-sm text-slate-700 italic leading-relaxed">
                          &ldquo;{item.testimonial.quote}&rdquo;
                        </p>
                        <footer className="pt-1 border-t border-slate-200/70">
                          <div className="text-xs font-bold text-slate-900">
                            {item.testimonial.author}
                          </div>
                          <div className="text-[11px] font-medium text-slate-500">
                            {item.testimonial.location}
                          </div>
                        </footer>
                      </div>
                    </div>
                  </blockquote>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
