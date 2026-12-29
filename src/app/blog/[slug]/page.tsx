import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AdBanner } from "@/components/AdBanner";
import { formatKoreanDate, getLocalInfoData } from "@/lib/local-info";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  const posts = getAllPosts();
  if (posts.length === 0) {
    return [{ slug: "_empty" }];
  }
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title:
        slug === "_empty"
          ? "블로그 | 성남시 생활 정보"
          : "글을 찾을 수 없습니다 | 성남시 생활 정보",
    };
  }

  const postUrl = `/blog/${encodeURIComponent(post.slug)}/`;

  return {
    title: `${post.title} | 성남시 생활 정보 블로그`,
    description: post.summary,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      url: postUrl,
      siteName: "성남시 생활 정보",
      locale: "ko_KR",
      type: "article",
      ...(post.date ? { publishedTime: post.date } : {}),
    },
  };
}

function MapPinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CalendarIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2.5" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function ArrowLeftIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white shadow-[0_6px_16px_-4px_rgba(29,99,220,0.45)]">
      <MapPinIcon className="h-5 w-5" />
    </span>
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const data = getLocalInfoData();

  if (!post) {
    if (slug === "_empty") {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F2F6FC] px-4 text-center text-[#0F172A]">
          <div className="glass-stat-shadow max-w-md rounded-[24px] border border-[#DAE6F5] bg-white p-10">
            <h1 className="text-xl font-bold tracking-[-0.02em]">
              아직 등록된 블로그 글이 없습니다
            </h1>
            <p className="mt-2 text-sm text-[#5A7088]">
              곧 유용한 성남시 생활 정보 글이 업데이트될 예정입니다.
            </p>
            <div className="mt-6">
              <Link
                href="/blog/"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1D63DC] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#174FB3]"
              >
                블로그 목록으로 이동
              </Link>
            </div>
          </div>
        </div>
      );
    }
    notFound();
  }

  const matchedItem = data.items.find(
    (entry) =>
      entry.name &&
      (post.title.includes(entry.name) || post.content.includes(entry.name))
  );
  const sourceLink =
    matchedItem?.link && matchedItem.link.trim() !== ""
      ? matchedItem.link.trim()
      : "https://www.data.go.kr";
  const isSourceExternal = /^https?:\/\//.test(sourceLink);
  const lastUpdatedDate = post.date || data.lastUpdated;
  const siteUrl = "https://my-local-info-a8e.pages.dev";
  const postCanonicalUrl = `${siteUrl}/blog/${encodeURIComponent(post.slug)}/`;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date || undefined,
    dateModified: lastUpdatedDate || undefined,
    description: post.summary,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postCanonicalUrl,
    },
    author: {
      "@type": "Organization",
      name: "성남시 생활 정보",
    },
    publisher: {
      "@type": "Organization",
      name: "성남시 생활 정보",
    },
  };

  const postBreadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "홈",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "블로그",
        item: `${siteUrl}/blog/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: postCanonicalUrl,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(postBreadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* 상단 고정 글래스 내비게이션 */}
      <nav
        aria-label="상단 메뉴"
        className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[0.95rem] font-bold tracking-[-0.02em] text-[#0F172A]"
          >
            <BrandMark />
            <span>성남시 생활 정보</span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/blog/"
              className="rounded-full bg-[#EBF3FF] px-3 py-1.5 text-sm font-semibold text-[#1D56B8] ring-1 ring-inset ring-[#C6DDFC] sm:px-3.5"
            >
              블로그
            </Link>
            <Link
              href="/about/"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-[#EBF3FF] hover:text-[#1D56B8] sm:px-3.5"
            >
              소개
            </Link>
            <Link
              href="/"
              className="rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:border-[#BFD6F6] hover:bg-[#F3F8FF] hover:text-[#1D56B8] sm:px-3.5"
            >
              홈
            </Link>
          </div>
        </div>
      </nav>

      {/* 글 헤더 */}
      <header className="relative overflow-hidden border-b border-[#DAE6F5] bg-gradient-to-br from-[#E7F1FF] via-[#F4F8FF] to-[#E5F6FA]">
        <div
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#60A5FA]/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            {post.category && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FF] px-3.5 py-1.5 text-xs font-bold text-[#1D56B8] ring-1 ring-inset ring-[#C6DDFC]">
                <span
                  className="h-2 w-2 rounded-full bg-[#1D63DC]"
                  aria-hidden="true"
                />
                {post.category}
              </span>
            )}
            {post.date && (
              <time
                dateTime={post.date}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tabular-nums text-[#334155] shadow-sm backdrop-blur-sm"
              >
                <CalendarIcon className="h-3.5 w-3.5 text-[#1D63DC]" />
                {formatKoreanDate(post.date)}
              </time>
            )}
            {lastUpdatedDate && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E3F3] bg-white/85 px-3.5 py-1.5 text-xs font-semibold tabular-nums text-[#334155] shadow-sm backdrop-blur-sm">
                <span
                  className="h-2 w-2 rounded-full bg-[#10B981]"
                  aria-hidden="true"
                />
                최종 업데이트: {lastUpdatedDate}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.25] tracking-[-0.035em] text-[#0F172A] sm:text-4xl">
            {post.title}
          </h1>

          {post.summary && (
            <p className="mt-4 max-w-2xl text-[0.98rem] leading-[1.7] text-[#475569] sm:text-lg">
              {post.summary}
            </p>
          )}

          {post.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200/80"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* 글 본문 */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <article className="card-shadow-benefit overflow-hidden rounded-[26px] bg-white ring-1 ring-[#DAE6F5]">
          <div
            className="h-2 w-full bg-gradient-to-r from-[#1D63DC] via-[#2563EB] to-[#06B6D4]"
            aria-hidden="true"
          />

          <div className="p-6 sm:p-10">
            <div className="prose prose-slate max-w-none prose-headings:font-extrabold prose-headings:tracking-[-0.025em] prose-headings:text-[#0F172A] prose-a:font-semibold prose-a:text-[#1D56B8] prose-a:underline-offset-4 prose-strong:text-[#0F172A] prose-blockquote:border-[#1D63DC] prose-blockquote:bg-[#F4F8FD] prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-xl">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {post.content}
              </ReactMarkdown>
            </div>

            <AdBanner className="mt-8" />

            {/* 원문 출처 링크 영역 */}
            <section
              aria-labelledby="source-reference-heading"
              className="mt-10 rounded-2xl border border-[#D7E6F6] bg-[#F4F8FD] p-5"
            >
              <h2
                id="source-reference-heading"
                className="text-sm font-bold text-[#0F172A]"
              >
                원문 출처
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {matchedItem ? `${matchedItem.name} · ` : ""}
                <a
                  href={sourceLink}
                  target={isSourceExternal ? "_blank" : undefined}
                  rel={isSourceExternal ? "noopener noreferrer" : undefined}
                  className="font-semibold text-[#1D56B8] underline decoration-[#9BC0F0] underline-offset-4 hover:text-[#154391]"
                >
                  {sourceLink === "#"
                    ? "원문 링크 준비 중 (공공데이터포털 기반)"
                    : sourceLink}
                </a>
              </p>
            </section>

            {/* AI 생성 정보 공개 안내 */}
            <aside className="mt-4 rounded-2xl border border-[#E7DDFC] bg-[#F8F5FF] p-5 text-sm leading-relaxed text-[#475569]">
              <p>
                이 글은 공공데이터포털(data.go.kr)의 정보를 바탕으로 AI가
                작성하였습니다. 정확한 내용은 원문 링크를 통해 확인해주세요.
              </p>
            </aside>

            <div className="mt-8 border-t border-slate-100 pt-7">
              <Link
                href="/blog/"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#334155] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFD6F6] hover:bg-[#F4F8FD] hover:text-[#1D56B8]"
              >
                <ArrowLeftIcon className="h-4 w-4" />
                블로그 목록으로 돌아가기
              </Link>
            </div>
          </div>
        </article>
      </main>

      {/* 하단 푸터 */}
      <footer className="mt-auto border-t border-[#D6E4F2] bg-white/75 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-8 text-sm text-[#475569] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1">
            <p className="font-bold text-[#0F172A]">성남시 생활 정보</p>
            <p>
              데이터 출처:{" "}
              <a
                href="https://www.data.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D56B8] underline decoration-[#9BC0F0] underline-offset-4 hover:text-[#154391]"
              >
                {data.source}
              </a>
            </p>
          </div>
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D4E3F3] bg-[#F4F8FD] px-3.5 py-1.5 text-xs font-semibold tabular-nums text-[#334155]">
            <span
              className="h-2 w-2 rounded-full bg-[#10B981]"
              aria-hidden="true"
            />
            마지막 업데이트: {formatKoreanDate(data.lastUpdated)}
          </p>
        </div>
      </footer>
    </div>
  );
}
