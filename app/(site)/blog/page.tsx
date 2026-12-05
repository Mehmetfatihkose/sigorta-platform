import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Calendar,
  Clock,
  User,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { BLOG_POSTS, AGENCY_INFO } from "@/lib/constants";
import { constructMetadata } from "@/lib/seo-config";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = constructMetadata({
  title: "Sigorta Rehberi & Sektörel Uzman Yazıları 2026",
  description:
    "Kasko İMM, Tamamlayıcı Sağlık vergi indirimi, DASK-Konut farkları ve Trafik basamak sistemi hakkında lisanslı sigorta uzmanlarımızın hazırladığı güncel rehberler.",
  path: "/blog",
  keywords: [
    "sigorta rehberi",
    "kasko İMM nedir",
    "tamamlayıcı sağlık vergi indirimi",
    "DASK konut sigortası farkı",
    "trafik basamak sistemi",
    "sigorta blog",
  ],
});

export default function BlogIndexPage() {
  const featuredPost = BLOG_POSTS[0];
  const otherPosts = BLOG_POSTS.slice(1);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-slate-900 border-b border-slate-800 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Sigorta Rehberi & Blog" }]} />
        </div>
      </div>

      {/* Hero Header with Background Image */}
      <section className="relative bg-[#091528] text-white py-20 lg:py-28 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1600&auto=format&fit=crop&q=80"
            alt="Sigorta Rehberi ve Bilgi Merkezi"
            fill
            priority
            className="object-cover object-center opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091528] via-[#091528]/85 to-[#091528]/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091528] via-transparent to-[#091528]" />
        </div>
        <div className="absolute inset-0 corporate-grid-lines pointer-events-none opacity-25 z-0" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-blue-300 backdrop-blur-sm">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>SEGEM Lisanslı Uzman Görüşleri & YMYL Rehberler</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
            Sigorta Rehberi & Bilgi Merkezi
          </h1>

          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            Haklarınızı, teminat detaylarını, vergi avantajlarını ve doğru poliçe seçiminin püf noktalarını bağımsız sigorta uzmanlarımızın kaleminden öğrenin.
          </p>
        </div>
      </section>

      {/* Main Blog Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Featured Large Post */}
          {featuredPost && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-full">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    priority
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-blue-600 text-white font-bold text-xs uppercase tracking-wider shadow">
                      Öne Çıkan Rehber
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="font-semibold text-blue-600">{featuredPost.category}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {featuredPost.readTimeMinutes} dk okuma
                      </span>
                    </div>

                    <Link href={`/blog/${featuredPost.slug}`}>
                      <h2 className="text-2xl font-black text-slate-900 hover:text-blue-600 transition-colors leading-snug">
                        {featuredPost.title}
                      </h2>
                    </Link>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {featuredPost.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center font-bold text-blue-600">
                        {featuredPost.author.name[0]}
                      </div>
                      <span>{featuredPost.author.name}</span>
                    </div>

                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                    >
                      <span>Yazıyı Oku</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid of Other Posts */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Tüm Sigorta Rehberleri
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherPosts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-sm text-white font-bold text-[11px]">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-3 text-[11px] text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.publishedAt).toLocaleDateString("tr-TR")}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTimeMinutes} dk
                        </span>
                      </div>

                      <Link href={`/blog/${post.slug}`}>
                        <h3 className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                        {post.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-medium">
                      {post.author.name}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                    >
                      <span>Devamını Oku</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
