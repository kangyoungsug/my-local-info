import type { Metadata } from "next";
import Link from "next/link";
import { formatKoreanDate, getLocalInfoData } from "@/lib/local-info";

export const metadata: Metadata = {
  title: "소개 | 성남시 생활 정보",
  description:
    "성남시 주민을 위한 생활 정보 웹사이트의 운영 목적, 공공데이터포털 데이터 출처, AI 콘텐츠 생성 방식을 안내합니다.",
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    title: "소개 | 성남시 생활 정보",
    description:
      "성남시 주민을 위한 생활 정보 웹사이트의 운영 목적, 공공데이터포털 데이터 출처, AI 콘텐츠 생성 방식을 안내합니다.",
    url: "/about/",
    siteName: "성남시 생활 정보",
    locale: "ko_KR",
    type: "website",
  },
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

function DatabaseIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      <path d="M3 12a9 3 0 0 0 18 0" />
    </svg>
  );
}

function SparkleIcon({ className = "w-5 h-5" }: { className?: string }) {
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

function BrandMark() {
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D63DC] to-[#0EA5E9] text-white shadow-[0_6px_16px_-4px_rgba(29,99,220,0.45)]">
      <MapPinIcon className="h-5 w-5" />
    </span>
  );
}

export default function AboutPage() {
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
              className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-[#EBF3FF] hover:text-[#1D56B8] sm:px-3.5"
            >
              블로그
            </Link>
            <Link
              href="/about/"
              aria-current="page"
              className="rounded-full bg-[#EBF3FF] px-3 py-1.5 text-sm font-semibold text-[#1D56B8] ring-1 ring-inset ring-[#C6DDFC] sm:px-3.5"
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

        <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C6DDFC] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#1D56B8] shadow-[0_4px_14px_-4px_rgba(29,99,220,0.2)] backdrop-blur-sm">
            <span
              className="h-2 w-2 rounded-full bg-[#1D63DC]"
              aria-hidden="true"
            />
            사이트 소개
          </span>
          <h1 className="text-3xl font-extrabold leading-[1.2] tracking-[-0.035em] text-[#0F172A] sm:text-4xl">
            성남시 생활 정보 소개
          </h1>
          <p className="mt-3 max-w-2xl text-[0.98rem] leading-[1.7] text-[#475569]">
            우리 동네의 행사·축제와 놓치기 쉬운 지원금·혜택 정보를 한눈에
            확인할 수 있도록 투명한 기준으로 정리해 전해드립니다.
          </p>
        </div>
      </header>

      {/* 본문 */}
      <main className="mx-auto w-full max-w-4xl flex-1 space-y-6 px-4 py-12 sm:px-6 sm:py-16">
        <section className="card-shadow-benefit rounded-[24px] bg-white p-6 ring-1 ring-[#DAE6F5] sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF3FF] text-[#1D63DC]">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-extrabold tracking-[-0.025em] text-[#0F172A]">
              사이트 운영 목적
            </h2>
          </div>
          <p className="text-[0.96rem] leading-[1.8] text-[#475569]">
            <strong>성남시 생활 정보</strong>는 지역 주민이 흩어져 있는 행사,
            축제, 지원금, 공공서비스 혜택을 쉽게 찾고 활용할 수 있도록 돕기
            위해 운영됩니다. 복잡한 공고 문서를 한눈에 이해할 수 있는 카드와
            블로그 형식으로 정리하여 일상 속 실질적인 편의를 제공하는 것이
            목표입니다.
          </p>
        </section>

        <section className="card-shadow-benefit rounded-[24px] bg-white p-6 ring-1 ring-[#D1ECF0] sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F6F8] text-[#0E8A96]">
              <DatabaseIcon className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-extrabold tracking-[-0.025em] text-[#0F172A]">
              데이터 출처
            </h2>
          </div>
          <p className="text-[0.96rem] leading-[1.8] text-[#475569]">
            이 웹사이트에서 제공하는 지역 행사·지원금·공공서비스 정보는
            대한민국{" "}
            <a
              href="https://www.data.go.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1D56B8] underline decoration-[#9BC0F0] underline-offset-4 hover:text-[#154391]"
            >
              공공데이터포털(data.go.kr)
            </a>
            의 공개 데이터를 기반으로 수집됩니다. 세부 신청 자격, 마감 일정,
            제출 서류 등은 기관 사정에 따라 변경될 수 있으므로, 반드시 각 글과
            항목에 안내된 공식 원문 링크를 통해 최종 내용을 확인해 주세요.
          </p>
        </section>

        <section className="card-shadow-event rounded-[24px] bg-white p-6 ring-1 ring-[#E7DDFC] sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EEFF] text-[#7C3AED]">
              <SparkleIcon className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-extrabold tracking-[-0.025em] text-[#0F172A]">
              콘텐츠 생성 방식
            </h2>
          </div>
          <p className="text-[0.96rem] leading-[1.8] text-[#475569]">
            블로그의 안내 글은 공공데이터포털에서 수집한 원문 정보를 바탕으로
            <strong> 생성형 AI</strong>를 활용해 주민들이 이해하기 쉬운 형태로
            요약·정리하여 작성합니다. AI가 작성한 콘텐츠는 일부 표현이나 세부
            항목에서 차이가 발생할 수 있으므로, 실제 신청이나 방문 전에는
            공식 출처 페이지의 원문을 함께 확인해 주시기 바랍니다.
          </p>
        </section>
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
