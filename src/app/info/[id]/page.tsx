import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatKoreanDate,
  formatPeriodText,
  formatShortPeriod,
  getLocalInfoById,
  getLocalInfoData,
} from "@/lib/local-info";

interface DetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  const data = getLocalInfoData();
  return data.items.map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({
  params,
}: DetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const item = getLocalInfoById(id);

  if (!item) {
    return {
      title: "정보를 찾을 수 없습니다 | 성남시 생활 정보",
    };
  }

  return {
    title: `${item.name} | 성남시 생활 정보`,
    description: item.summary,
  };
}

function CalendarIcon({ className = "w-5 h-5" }: { className?: string }) {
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

function UsersIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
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

export default async function LocalInfoDetailPage({ params }: DetailPageProps) {
  const { id } = await params;
  const data = getLocalInfoData();
  const item = data.items.find((entry) => entry.id === id);

  if (!item) {
    notFound();
  }

  const isEvent = item.category === "행사";
  const isExternal = item.link.startsWith("http");
  const periodLabel = formatShortPeriod(item.startDate, item.endDate);
  const fullText = item.description ?? item.summary;
  const paragraphs = fullText
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="flex min-h-screen flex-col text-[#0F172A]">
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

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:border-[#BFD6F6] hover:bg-[#F3F8FF] hover:text-[#1D56B8]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            목록으로
          </Link>
        </div>
      </nav>

      {/* 상세 히어로 */}
      <header className="relative overflow-hidden border-b border-[#DAE6F5] bg-gradient-to-br from-[#E7F1FF] via-[#F4F8FF] to-[#E5F6FA]">
        <div
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
          aria-hidden="true"
        />
        <div
          className={`pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full blur-3xl ${
            isEvent ? "bg-[#C4B5FD]/30" : "bg-[#67E8F9]/30"
          }`}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-8 h-64 w-64 rounded-full bg-[#60A5FA]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-tight ${
                isEvent
                  ? "bg-[#F3EEFF] text-[#6D28D9] ring-1 ring-inset ring-[#E2D6FA]"
                  : "bg-[#E6F6F8] text-[#0B6F79] ring-1 ring-inset ring-[#C4E7EC]"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isEvent ? "bg-[#7C3AED]" : "bg-[#0E8A96]"
                }`}
                aria-hidden="true"
              />
              {item.category}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 text-sm font-bold tabular-nums text-[#0F172A] shadow-sm backdrop-blur-sm">
              {periodLabel}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.2] tracking-[-0.035em] text-[#0F172A] sm:text-4xl lg:text-[2.6rem]">
            {item.name}
          </h1>

          <p className="mt-4 max-w-2xl text-[0.98rem] leading-[1.7] text-[#475569] sm:text-lg">
            {item.summary}
          </p>
        </div>
      </header>

      {/* 상세 본문 */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <article
          className={`overflow-hidden rounded-[26px] bg-white ring-1 ${
            isEvent
              ? "card-shadow-event ring-[#E7DDFC]"
              : "card-shadow-benefit ring-[#D1ECF0]"
          }`}
        >
          <div
            className={`h-2 w-full ${
              isEvent
                ? "bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#C084FC]"
                : "bg-gradient-to-r from-[#0E8A96] via-[#06B6D4] to-[#38BDF8]"
            }`}
            aria-hidden="true"
          />

          <div className="space-y-9 p-6 sm:p-10">
            {/* 핵심 정보 (기간, 장소, 대상) */}
            <section aria-labelledby="info-meta-heading">
              <h2 id="info-meta-heading" className="sr-only">
                기본 정보
              </h2>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div
                  className={`rounded-2xl border p-4 sm:p-5 ${
                    isEvent
                      ? "border-[#ECE4FC] bg-[#FAF7FF]"
                      : "border-[#D7EEF2] bg-[#F3FBFD]"
                  }`}
                >
                  <div className="mb-2.5 flex items-center gap-2">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white shadow-sm ${
                        isEvent
                          ? "text-[#7C3AED] ring-1 ring-[#EAE1FC]"
                          : "text-[#0E8A96] ring-1 ring-[#D4ECF0]"
                      }`}
                    >
                      <CalendarIcon className="h-4 w-4" />
                    </span>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      기간
                    </dt>
                  </div>
                  <dd className="text-base font-bold leading-snug tracking-tight tabular-nums text-[#0F172A] sm:text-[1.08rem]">
                    {formatPeriodText(item.startDate, item.endDate)}
                  </dd>
                </div>

                <div
                  className={`rounded-2xl border p-4 sm:p-5 ${
                    isEvent
                      ? "border-[#ECE4FC] bg-[#FAF7FF]"
                      : "border-[#D7EEF2] bg-[#F3FBFD]"
                  }`}
                >
                  <div className="mb-2.5 flex items-center gap-2">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white shadow-sm ${
                        isEvent
                          ? "text-[#7C3AED] ring-1 ring-[#EAE1FC]"
                          : "text-[#0E8A96] ring-1 ring-[#D4ECF0]"
                      }`}
                    >
                      <MapPinIcon className="h-4 w-4" />
                    </span>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      장소
                    </dt>
                  </div>
                  <dd className="text-[0.98rem] font-semibold leading-snug text-[#0F172A]">
                    {item.location}
                  </dd>
                </div>

                <div
                  className={`rounded-2xl border p-4 sm:p-5 ${
                    isEvent
                      ? "border-[#ECE4FC] bg-[#FAF7FF]"
                      : "border-[#D7EEF2] bg-[#F3FBFD]"
                  }`}
                >
                  <div className="mb-2.5 flex items-center gap-2">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white shadow-sm ${
                        isEvent
                          ? "text-[#7C3AED] ring-1 ring-[#EAE1FC]"
                          : "text-[#0E8A96] ring-1 ring-[#D4ECF0]"
                      }`}
                    >
                      <UsersIcon className="h-4 w-4" />
                    </span>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      대상
                    </dt>
                  </div>
                  <dd className="text-[0.98rem] font-semibold leading-snug text-[#0F172A]">
                    {item.target}
                  </dd>
                </div>
              </dl>
            </section>

            {/* 상세 설명 전문 */}
            <section
              aria-labelledby="detail-description-heading"
              className="border-t border-slate-100 pt-8"
            >
              <h2
                id="detail-description-heading"
                className="mb-4 flex items-center gap-2.5 text-xl font-extrabold tracking-[-0.025em] text-[#0F172A]"
              >
                <span
                  className={`inline-block h-5 w-1.5 rounded-full ${
                    isEvent ? "bg-[#7C3AED]" : "bg-[#0E8A96]"
                  }`}
                  aria-hidden="true"
                />
                상세 안내
              </h2>

              <div className="space-y-4 text-[0.98rem] leading-[1.85] text-[#334155]">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* 액션 버튼 */}
            <div className="space-y-3 border-t border-slate-100 pt-7">
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#334155] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFD6F6] hover:bg-[#F4F8FD] hover:text-[#1D56B8]"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                  목록으로 돌아가기
                </Link>

                <a
                  href={item.link}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(5,150,105,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] hover:shadow-[0_12px_24px_-6px_rgba(5,150,105,0.6)]"
                >
                  자세히 보기
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
              {!isExternal && (
                <p className="text-right text-xs text-slate-400">
                  ※ 샘플 데이터로, 추후 실제 원본 사이트 링크로 연결됩니다.
                </p>
              )}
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
