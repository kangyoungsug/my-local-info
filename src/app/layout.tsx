import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "성남시 생활 정보 | 우리 동네 행사·축제 및 지원금 안내",
  description:
    "성남시의 이번 달 행사·축제와 청년·출산 지원금 혜택을 한눈에 확인하는 우리 동네 생활 정보 웹사이트입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
