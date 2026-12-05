import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { getBreadcrumbSchema } from "@/lib/seo-config";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  const allItems = [{ label: "Ana Sayfa", href: "/" }, ...items];

  const schemaItems = allItems.map((item) => ({
    name: item.label,
    url: item.href || "",
  }));

  const breadcrumbJsonLd = getBreadcrumbSchema(schemaItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={`text-xs text-slate-500 ${className}`}>
        <ol className="flex items-center flex-wrap gap-1.5 list-none p-0 m-0">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;

            return (
              <li key={index} className="flex items-center gap-1.5">
                {index === 0 ? (
                  <Link
                    href="/"
                    className="flex items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors"
                    title="Ana Sayfa"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span className="sr-only">Ana Sayfa</span>
                  </Link>
                ) : null}

                {index > 0 && (
                  <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                )}

                {isLast ? (
                  <span className="font-semibold text-slate-800" aria-current="page">
                    {item.label}
                  </span>
                ) : item.href ? (
                  <Link
                    href={item.href}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span>{item.label}</span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
