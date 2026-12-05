"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  CarFront, ShieldAlert, HeartPulse, Activity,
  Home as HomeIcon, Building2, Briefcase, Plane,
  ArrowRight, Shield, Truck, ShieldPlus,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

const iconMap: Record<string, React.ElementType> = {
  CarFront, ShieldAlert, HeartPulse, Activity,
  Home: HomeIcon, Building2, Briefcase, Plane, Truck, ShieldPlus, Shield,
};

export function InsuranceProductsGrid() {
  const { products } = useAdminStore();
  const displayProducts = products.slice(0, 8);

  return (
    <section className="bg-slate-50 py-24 lg:py-32 border-b border-slate-100 relative overflow-hidden">
      <div className="absolute inset-0 light-grid-lines pointer-events-none opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-4"
            >
              Sigorta Branşları
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight"
            >
              İhtiyacınıza Uygun
              <br />Güvence Çözümleri
            </motion.h2>
          </div>
          <Link
            href="/sigorta"
            className="inline-flex items-center space-x-2 text-sm font-bold text-blue-600 hover:text-blue-700 group shrink-0"
          >
            <span>Tüm Ürünleri İncele</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayProducts.map((product, i) => {
            const Icon = iconMap[product.icon] || Shield;
            const tag = product.mandatory ? "Zorunlu" : product.popular ? "Popüler" : null;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  {product.image && (
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                  <div className="absolute bottom-3 left-3 w-9 h-9 rounded-xl bg-white shadow-md flex items-center justify-center text-blue-600">
                    <Icon className="w-[18px] h-[18px]" />
                  </div>

                  {tag && (
                    <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                      product.mandatory ? "bg-orange-500 text-white" : "bg-white text-blue-800"
                    }`}>
                      {tag}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1.5">
                    {product.categoryName}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors leading-snug">
                    {product.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 flex-1">
                    {product.shortDesc}
                  </p>
                </div>

                {/* Footer */}
                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/sigorta/${product.slug}`}
                    className="text-xs font-bold text-slate-400 hover:text-blue-600 flex items-center space-x-1 transition-colors"
                  >
                    <span>Detaylar</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                  <Link
                    href={`/teklif-al?product=${product.slug}`}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-900 group-hover:bg-blue-600 text-white text-xs font-bold transition-colors duration-300"
                  >
                    Teklif Al
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
