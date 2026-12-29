import type { Metadata } from "next";
import Link from "next/link";
import { formatKoreanDate, getLocalInfoData } from "@/lib/local-info";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "블로그 | 성남시 생활 정보",
  description:
    "성남시 지역 행사·축제 소식과 지원금·혜택 정보를 쉽게 정리해 전해드리는 블로그입니다.",
};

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

function ArrowRightIcon({ className = "w-4 h-4" }: { className?: string }) {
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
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

export default function BlogListPage() {
  const posts = getAllPosts();
  const data = getLocalInfoData();

  return (
    <div className="flex min-h-screen flex-col text-[#0F172A]">
      {/* 상단 고정 글래스 내비게이션 */}
      <nav
        aria-label="상단 메뉴"
        className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[0.95rem] font-bold tracking-[-0.02em] text-[#0F172A]"
          >
            <BrandMark />
            <span>성남시 생활 정보</span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/#events"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-[#F3EEFF] hover:text-[#6D28D9] sm:px-3.5"
            >
              행사·축제
            </Link>
            <Link
              href="/#benefits"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-[#E6F6F8] hover:text-[#0B6F79] sm:px-3.5"
            >
              지원금·혜택
            </Link>
            <Link
              href="/blog/"
              aria-current="page"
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
          </div>
        </div>
      </nav>

      {/* 히어로 헤더 */}
      <header className="relative overflow-hidden border-b border-[#DAE6F5] bg-gradient-to-br from-[#E7F1FF] via-[#F4F8FF] to-[#E5F6FA]">
        <div
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[#60A5FA]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-8 h-64 w-64 rounded-full bg-[#38BDF8]/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C6DDFC] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#1D56B8] shadow-[0_4px_14px_-4px_rgba(29,99,220,0.2)] backdrop-blur-sm">
                <span
                  className="h-2 w-2 rounded-full bg-[#1D63DC]"
                  aria-hidden="true"
                />
                우리 동네 생활 가이드
              </span>
              <h1 className="text-3xl font-extrabold leading-[1.2] tracking-[-0.035em] text-[#0F172A] sm:text-4xl">
                블로그
              </h1>
              <p className="mt-3 max-w-xl text-[0.96rem] leading-[1.7] text-[#475569]">
                성남시의 행사·축제와 지원금·혜택 정보를 알기 쉽게 정리한
                생활 정보 글을 모아볼 수 있습니다.
              </p>
            </div>

            <span className="inline-flex w-fit items-center rounded-full bg-white/85 px-4 py-1.5 text-xs font-bold tabular-nums text-[#1D56B8] ring-1 ring-inset ring-[#C6DDFC] backdrop-blur-sm">
              전체 {posts.length}편
            </span>
          </div>
        </div>
      </header>

      {/* 블로그 목록 */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        {posts.length === 0 ? (
          <div className="glass-stat-shadow mx-auto max-w-xl rounded-[24px] border border-[#DAE6F5] bg-white p-10 text-center">
            <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF3FF] text-[#1D63DC]">
              <CalendarIcon className="h-6 w-6" />
            </span>
            <h2 className="text-lg font-bold tracking-[-0.02em] text-[#0F172A]">
              아직 등록된 블로그 글이 없습니다
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A7088]">
              곧 유용한 성남시 생활 정보 글이 이곳에 업로드될 예정입니다.
            </p>
            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1D63DC] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(29,99,220,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#174FB3]"
              >
                메인으로 돌아가기
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${encodeURIComponent(post.slug)}/`}
                className="group block h-full rounded-[22px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63DC] focus-visible:ring-offset-2"
              >
                <article className="card-shadow-benefit relative flex h-full flex-col overflow-hidden rounded-[22px] bg-white ring-1 ring-[#DAE6F5] transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:ring-[#93BDF2]">
                  <div
                    className="h-1.5 w-full bg-gradient-to-r from-[#1D63DC] via-[#2563EB] to-[#06B6D4]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      {post.category ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FF] px-3 py-1 text-xs font-semibold text-[#1D56B8] ring-1 ring-inset ring-[#C6DDFC]">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#1D63DC]"
                            aria-hidden="true"
                          />
                          {post.category}
                        </span>
                      ) : (
                        <span />
                      )}
                      {post.date && (
                        <time
                          dateTime={post.date}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums text-[#5A7088]"
                        >
                          <CalendarIcon className="h-3.5 w-3.5 text-[#1D63DC]" />
                          {formatKoreanDate(post.date)}
                        </time>
                      )}
                    </div>

                    <h2 className="mb-2.5 text-[1.22rem] font-bold leading-snug tracking-[-0.025em] text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
                      {post.title}
                    </h2>

                    <p className="mb-5 text-[0.93rem] leading-[1.68] text-[#475569]">
                      {post.summary}
                    </p>

                    {post.tags.length > 0 && (
                      <div className="mb-5 flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto flex items-center justify-end border-t border-slate-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#059669] px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_16px_-4px_rgba(5,150,105,0.45)] transition-all duration-200 group-hover:bg-[#047857]">
                        글 읽기
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* 하단 푸터 */}
      <footer className="mt-auto border-t border-[#D6E4F2] bg-white/75 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-[#475569] sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
