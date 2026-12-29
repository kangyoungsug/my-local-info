import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";
import {
  formatKoreanDate,
  formatPeriodText,
  formatShortPeriod,
  getLocalInfoData,
} from "@/lib/local-info";
import type { LocalInfoItem } from "@/types/local-info";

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

function MapPinIcon({ className = "w-4 h-4" }: { className?: string }) {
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

function UsersIcon({ className = "w-4 h-4" }: { className?: string }) {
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

function SparkleIcon({ className = "w-4 h-4" }: { className?: string }) {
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
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
    </svg>
  );
}

function GiftIcon({ className = "w-4 h-4" }: { className?: string }) {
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
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}

function LayersIcon({ className = "w-4 h-4" }: { className?: string }) {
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
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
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

function InfoCard({ item }: { item: LocalInfoItem }) {
  const isEvent = item.category === "행사";
  const periodLabel = formatShortPeriod(item.startDate, item.endDate);
  const detailHref = "/blog/";

  return (
    <Link
      href={detailHref}
      className="group block h-full rounded-[22px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63DC] focus-visible:ring-offset-2"
    >
      <article
        className={`relative flex h-full flex-col overflow-hidden rounded-[22px] bg-white ring-1 transition-all duration-300 ease-out group-hover:-translate-y-1.5 ${
          isEvent
            ? "card-shadow-event ring-[#E7DDFC] group-hover:ring-[#C4B0F5]"
            : "card-shadow-benefit ring-[#D1ECF0] group-hover:ring-[#7CCBD4]"
        }`}
      >
        {/* 상단 포인트 그라데이션 바 */}
        <div
          className={`h-1.5 w-full ${
            isEvent
              ? "bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#C084FC]"
              : "bg-gradient-to-r from-[#0E8A96] via-[#06B6D4] to-[#38BDF8]"
          }`}
          aria-hidden="true"
        />

        {/* 은은한 상단 배경 광택 */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-1.5 h-24 opacity-60 ${
            isEvent
              ? "bg-gradient-to-b from-[#F5F0FF] to-transparent"
              : "bg-gradient-to-b from-[#ECFAFC] to-transparent"
          }`}
          aria-hidden="true"
        />

        <div className="relative flex flex-1 flex-col p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-tight ${
                isEvent
                  ? "bg-[#F3EEFF] text-[#6D28D9] ring-1 ring-inset ring-[#E2D6FA]"
                  : "bg-[#E6F6F8] text-[#0B6F79] ring-1 ring-inset ring-[#C4E7EC]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isEvent ? "bg-[#7C3AED]" : "bg-[#0E8A96]"
                }`}
                aria-hidden="true"
              />
              {item.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100/90 px-3 py-1 text-sm font-bold tabular-nums text-[#0F172A]">
              {periodLabel}
            </span>
          </div>

          <h3 className="mb-2.5 text-[1.2rem] font-bold leading-snug tracking-[-0.025em] text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
            {item.name}
          </h3>

          <p className="mb-6 text-[0.92rem] leading-[1.68] text-[#475569]">
            {item.summary}
          </p>

          <dl
            className={`mt-auto space-y-3 rounded-2xl border p-4 text-[0.87rem] text-[#334155] ${
              isEvent
                ? "border-[#ECE4FC] bg-[#FAF7FF]/90"
                : "border-[#D7EEF2] bg-[#F3FBFD]/90"
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ${
                  isEvent
                    ? "text-[#7C3AED] ring-1 ring-[#EAE1FC]"
                    : "text-[#0E8A96] ring-1 ring-[#D4ECF0]"
                }`}
              >
                <CalendarIcon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  기간
                </dt>
                <dd className="text-base font-bold leading-snug tracking-tight tabular-nums text-[#0F172A] sm:text-[1.05rem]">
                  {formatPeriodText(item.startDate, item.endDate)}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ${
                  isEvent
                    ? "text-[#7C3AED] ring-1 ring-[#EAE1FC]"
                    : "text-[#0E8A96] ring-1 ring-[#D4ECF0]"
                }`}
              >
                <MapPinIcon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  장소
                </dt>
                <dd className="font-medium leading-snug text-[#1E293B]">
                  {item.location}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ${
                  isEvent
                    ? "text-[#7C3AED] ring-1 ring-[#EAE1FC]"
                    : "text-[#0E8A96] ring-1 ring-[#D4ECF0]"
                }`}
              >
                <UsersIcon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  대상
                </dt>
                <dd className="font-medium leading-snug text-[#1E293B]">
                  {item.target}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-5 flex items-center justify-end border-t border-slate-100 pt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#059669] px-4 py-2 text-sm font-semibold tracking-tight text-white shadow-[0_6px_16px_-4px_rgba(5,150,105,0.45)] transition-all duration-200 group-hover:bg-[#047857] group-hover:shadow-[0_10px_20px_-4px_rgba(5,150,105,0.55)]">
              상세 정보 보기
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function Home() {
  const data = getLocalInfoData();
  const events = data.items.filter((item) => item.category === "행사");
  const benefits = data.items.filter((item) => item.category === "혜택");

  const structuredData = [
    ...events.map((item) => ({
      "@context": "https://schema.org",
      "@type": "Event",
      name: item.name,
      startDate: item.startDate,
      endDate: item.endDate,
      location: {
        "@type": "Place",
        name: item.location,
      },
      description: item.summary,
    })),
    ...benefits.map((item) => ({
      "@context": "https://schema.org",
      "@type": "GovernmentService",
      name: item.name,
      description: item.summary,
      provider: {
        "@type": "GovernmentOrganization",
        name: item.name.startsWith("경기도") ? "경기도" : data.region,
      },
    })),
  ];

  return (
    <div className="flex min-h-screen flex-col text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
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
            <a
              href="#events"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-[#F3EEFF] hover:text-[#6D28D9] sm:px-3.5"
            >
              행사·축제
            </a>
            <a
              href="#benefits"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-[#E6F6F8] hover:text-[#0B6F79] sm:px-3.5"
            >
              지원금·혜택
            </a>
            <Link
              href="/blog/"
              className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-[#EBF3FF] hover:text-[#1D56B8] sm:px-3.5"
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
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#60A5FA]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#38BDF8]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-1/3 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[#C4B5FD]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C6DDFC] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#1D56B8] shadow-[0_4px_14px_-4px_rgba(29,99,220,0.2)] backdrop-blur-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3B82F6] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1D63DC]" />
                </span>
                우리 동네 생활 정보 · {data.region}
              </span>

              <h1 className="text-3xl font-extrabold leading-[1.2] tracking-[-0.035em] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
                <span className="bg-gradient-to-r from-[#1D4ED8] via-[#1D63DC] to-[#0891B2] bg-clip-text text-transparent">
                  성남시 생활 정보
                </span>
                를
                <br />
                한눈에 깔끔하게
              </h1>

              <p className="mt-4 max-w-xl text-[0.96rem] leading-[1.7] text-[#475569] sm:text-base">
                이웃과 함께 즐기는 이번 달 행사·축제 소식부터 놓치기 쉬운
                지원금과 혜택까지, 꼭 필요한 동네 정보를 모던하고 알기 쉽게
                정리했습니다.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#events"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1D63DC] to-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(29,99,220,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-8px_rgba(29,99,220,0.65)]"
                >
                  행사·축제 보기
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="#benefits"
                  className="inline-flex items-center gap-2 rounded-full border border-[#BFE2E8] bg-white/90 px-5 py-2.5 text-sm font-semibold text-[#0B6F79] shadow-[0_8px_20px_-8px_rgba(14,138,150,0.28)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                >
                  지원금·혜택 보기
                </a>
              </div>
            </div>

            {/* 우측 요약 통계 카드 */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-5">
              <div className="glass-stat-shadow rounded-2xl border border-white/90 bg-white/80 p-4 backdrop-blur-md">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBF3FF] text-[#1D63DC]">
                  <LayersIcon className="h-4 w-4" />
                </span>
                <p className="text-2xl font-extrabold tracking-tight tabular-nums text-[#0F172A] sm:text-3xl">
                  {data.items.length}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  전체 정보
                </p>
              </div>

              <div className="glass-stat-shadow rounded-2xl border border-white/90 bg-white/80 p-4 backdrop-blur-md">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3EEFF] text-[#7C3AED]">
                  <SparkleIcon className="h-4 w-4" />
                </span>
                <p className="text-2xl font-extrabold tracking-tight tabular-nums text-[#6D28D9] sm:text-3xl">
                  {events.length}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  행사·축제
                </p>
              </div>

              <div className="glass-stat-shadow rounded-2xl border border-white/90 bg-white/80 p-4 backdrop-blur-md">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F6F8] text-[#0E8A96]">
                  <GiftIcon className="h-4 w-4" />
                </span>
                <p className="text-2xl font-extrabold tracking-tight tabular-nums text-[#0B6F79] sm:text-3xl">
                  {benefits.length}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  지원금·혜택
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        {/* 이번 달 행사/축제 */}
        <section
          id="events"
          aria-labelledby="events-heading"
          className="scroll-mt-24"
        >
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-[0_8px_20px_-6px_rgba(124,58,237,0.5)]">
                <SparkleIcon className="h-5 w-5" />
              </span>
              <div>
                <h2
                  id="events-heading"
                  className="text-2xl font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[1.7rem]"
                >
                  이번 달 행사·축제
                </h2>
                <p className="mt-1 text-sm text-[#5A7088]">
                  가족, 친구, 연인과 함께 다녀오기 좋은 성남시 행사 소식입니다.
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-[#F3EEFF] px-3.5 py-1.5 text-xs font-bold tabular-nums text-[#6D28D9] ring-1 ring-inset ring-[#E2D6FA]">
              총 {events.length}건
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {events.map((item) => (
              <InfoCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <AdBanner />

        {/* 지원금/혜택 정보 */}
        <section
          id="benefits"
          aria-labelledby="benefits-heading"
          className="scroll-mt-24"
        >
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0E8A96] to-[#06B6D4] text-white shadow-[0_8px_20px_-6px_rgba(14,138,150,0.5)]">
                <GiftIcon className="h-5 w-5" />
              </span>
              <div>
                <h2
                  id="benefits-heading"
                  className="text-2xl font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[1.7rem]"
                >
                  지원금·혜택 정보
                </h2>
                <p className="mt-1 text-sm text-[#5A7088]">
                  조건에 해당된다면 꼭 챙겨야 할 성남시·경기도 지원 혜택입니다.
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-[#E6F6F8] px-3.5 py-1.5 text-xs font-bold tabular-nums text-[#0B6F79] ring-1 ring-inset ring-[#C4E7EC]">
              총 {benefits.length}건
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {benefits.map((item) => (
              <InfoCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>

      {/* 하단 푸터 */}
      <footer className="mt-auto border-t border-[#D6E4F2] bg-white/75 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-9 text-sm text-[#475569] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <BrandMark />
              <p className="text-[0.98rem] font-bold tracking-[-0.02em] text-[#0F172A]">
                성남시 생활 정보
              </p>
            </div>
            <p>
              데이터 출처:{" "}
              <a
                href="https://www.data.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D56B8] underline decoration-[#9BC0F0] underline-offset-4 transition-colors hover:text-[#154391]"
              >
                {data.source}
              </a>
            </p>
            <p className="text-xs text-slate-500">
              현재 표시되는 정보는 샘플 데이터이며, 추후 공공데이터 API와 자동
              연동될 예정입니다.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#D4E3F3] bg-[#F4F8FD] px-3.5 py-1.5 text-xs font-semibold tabular-nums text-[#334155]">
              <span
                className="h-2 w-2 rounded-full bg-[#10B981]"
                aria-hidden="true"
              />
              마지막 업데이트: {formatKoreanDate(data.lastUpdated)}
            </p>
            <p className="text-xs text-slate-400">© 2026 성남시 생활 정보</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
