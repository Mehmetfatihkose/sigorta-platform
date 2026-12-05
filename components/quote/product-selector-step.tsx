"use client";

import React from "react";
import Image from "next/image";
import {
  CarFront, ShieldAlert, HeartPulse, Activity,
  Home, Building2, Briefcase, Plane, ShieldPlus, Truck,
  CheckCircle2, Shield,
} from "lucide-react";
import { INSURANCE_PRODUCTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  CarFront:   <CarFront   className="w-5 h-5" />,
  ShieldAlert:<ShieldAlert className="w-5 h-5" />,
  HeartPulse: <HeartPulse  className="w-5 h-5" />,
  Activity:   <Activity    className="w-5 h-5" />,
  Home:       <Home        className="w-5 h-5" />,
  Building2:  <Building2   className="w-5 h-5" />,
  Briefcase:  <Briefcase   className="w-5 h-5" />,
  Plane:      <Plane       className="w-5 h-5" />,
  ShieldPlus: <ShieldPlus  className="w-5 h-5" />,
  Truck:      <Truck       className="w-5 h-5" />,
};

interface ProductSelectorStepProps {
  selectedProduct: string;
  onSelect: (productId: string) => void;
}

export function ProductSelectorStep({ selectedProduct, onSelect }: ProductSelectorStepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center max-w-lg mx-auto">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
          Hangi Sigorta İçin Teklif Almak İstiyorsunuz?
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Güvence almak istediğiniz sigorta türünü seçin.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {INSURANCE_PRODUCTS.map((product) => {
          const isSelected = selectedProduct === product.id || selectedProduct === product.slug;
          const icon = iconMap[product.icon] ?? <Shield className="w-5 h-5" />;

          return (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelect(product.id)}
              className={cn(
                "group relative flex flex-col rounded-2xl border-2 overflow-hidden text-left transition-all duration-200",
                isSelected
                  ? "border-blue-600 shadow-lg ring-2 ring-blue-600/20"
                  : "border-slate-200 hover:border-slate-300 hover:shadow-md"
              )}
            >
              {/* Photo */}
              <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-100">
                    <Shield className="w-8 h-8 text-slate-300" />
                  </div>
                )}

                {/* Dark overlay */}
                <div className={cn(
                  "absolute inset-0 transition-opacity duration-200",
                  isSelected ? "bg-blue-900/50" : "bg-slate-900/30 group-hover:bg-slate-900/20"
                )} />

                {/* Selected checkmark */}
                {isSelected && (
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center shadow-md">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                )}

                {/* Tag badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {product.mandatory && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-orange-500 text-white leading-none">
                      Zorunlu
                    </span>
                  )}
                  {!product.mandatory && product.popular && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-400 text-amber-900 leading-none">
                      Popüler
                    </span>
                  )}
                </div>

                {/* Icon pill at bottom */}
                <div className={cn(
                  "absolute bottom-2 left-2 flex items-center space-x-1.5 px-2 py-1 rounded-lg backdrop-blur-sm text-white text-[10px] font-bold",
                  isSelected ? "bg-blue-600/90" : "bg-slate-900/70"
                )}>
                  {icon}
                </div>
              </div>

              {/* Text */}
              <div className={cn(
                "p-3 transition-colors duration-200",
                isSelected ? "bg-blue-50" : "bg-white group-hover:bg-slate-50"
              )}>
                <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-0.5 truncate">
                  {product.categoryName}
                </div>
                <div className={cn(
                  "text-xs font-bold leading-snug line-clamp-2 transition-colors",
                  isSelected ? "text-blue-700" : "text-slate-900"
                )}>
                  {product.title}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
