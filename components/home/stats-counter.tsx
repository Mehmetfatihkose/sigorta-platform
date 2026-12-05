"use client";

import React from "react";
import { Award, Users, Building2, Headphones } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

const ICONS = [Award, Users, Building2, Headphones];

export function StatsCounter() {
  const { stats } = useAdminStore();
  return (
    <section className="bg-white border-b border-slate-200 py-10 lg:py-12 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={index}
                className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-blue-300 hover:bg-white hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {stat.prefix}{stat.value}{stat.suffix}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-slate-500 hidden sm:block">
                    {stat.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
