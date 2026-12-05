import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Clock,
  User,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Share2,
  Tag,
  BookOpen,
  CheckCircle2,
  Phone,
} from "lucide-react";
import { BLOG_POSTS, AGENCY_INFO, INSURANCE_PRODUCTS } from "@/lib/constants";
import { constructMetadata, getArticleSchema } from "@/lib/seo-config";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Yazı Bulunamadı",
    };
  }

  return constructMetadata({
    title: `${post.title} (2026 Güncel Rehber)`,
    description: post.shortDesc,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    image: post.image,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = getArticleSchema(post);
  const relatedProductObjects = INSURANCE_PRODUCTS.filter((p) =>
    post.relatedProducts.includes(p.slug) || post.relatedProducts.includes(p.id)
  );
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Article Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Breadcrumb */}
      <div className="bg-slate-100 border-b border-slate-200 py-3">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Sigorta Rehberi", href: "/blog" },
              { label: post.title },
            ]}
          />
        </div>
      </div>

      {/* Article Header & Main Content */}
      <article className="py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Top Category Badge */}
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-bold text-xs uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTimeMinutes} dakika okuma süresi
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          {/* Short Lead Summary */}
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed border-l-4 border-blue-600 pl-4 py-1 font-medium">
            {post.shortDesc}
          </p>

          {/* Author Box Bar (E-E-A-T Signals) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-blue-600 text-white font-bold text-base flex items-center justify-center shadow-md">
                {post.author.name[0]}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-slate-900">{post.author.name}</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-xs text-slate-500">{post.author.role}</p>
                <p className="text-[11px] text-blue-600 font-semibold">{post.author.credentials}</p>
              </div>
            </div>

            <div className="text-right text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Yayın: {new Date(post.publishedAt).toLocaleDateString("tr-TR")}</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Son Güncelleme: {new Date(post.updatedAt).toLocaleDateString("tr-TR")}
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[16/9] border border-slate-200">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 900px"
              priority
            />
          </div>

          {/* Article Main Body Text */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-6 text-slate-800 leading-relaxed">
            <div className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-blue-600 prose-table:text-sm prose-th:bg-slate-100 prose-th:p-3 prose-td:p-3 prose-td:border-b prose-td:border-slate-100 whitespace-pre-line text-sm sm:text-base">
              {post.content}
            </div>

            {/* Tags */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1 mr-1">
                <Tag className="w-3.5 h-3.5" />
                Etiketler:
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Products CTA Box */}
          {relatedProductObjects.length > 0 && (
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-3xl p-8 text-white space-y-6 shadow-2xl border border-slate-800">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-amber-300" />
                <div>
                  <h3 className="text-xl font-bold">
                    Bu Konuda En Uygun Teklifi Almak İster Misiniz?
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    6 sigorta şirketinin güncel fiyat havuzunu 15 dakikada tarıyoruz.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedProductObjects.map((prod) => (
                  <div
                    key={prod.slug}
                    className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-between"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-white">{prod.title}</h4>
                      <p className="text-xs text-slate-300">{prod.startingPriceEstimate || "Karşılaştırmalı Fiyat"}</p>
                    </div>
                    <Link href={`/teklif-al?product=${prod.slug}`}>
                      <Button size="sm" variant="primary" className="text-xs font-bold">
                        Teklif Al
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Read Next Posts */}
          {otherPosts.length > 0 && (
            <div className="space-y-6 pt-6">
              <h3 className="text-xl font-bold text-slate-900">
                İlginizi Çekebilecek Diğer Rehberler
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {otherPosts.map((op) => (
                  <Link
                    key={op.slug}
                    href={`/blog/${op.slug}`}
                    className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-400 hover:shadow-md transition-all space-y-2 block"
                  >
                    <span className="text-[11px] font-bold text-blue-600 uppercase">
                      {op.category}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
                      {op.title}
                    </h4>
                    <span className="text-[11px] text-slate-400 block pt-1">
                      {op.readTimeMinutes} dk okuma →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </article>
    </div>
  );
}
