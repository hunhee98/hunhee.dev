import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hunhee.dev"),
  title: {
    default: "이훈희 — AI-Native 엔지니어",
    template: "%s — 이훈희",
  },
  description:
    "아이디어를 빠르게 프로덕트로 만드는 AI-Native 엔지니어 이훈희의 이력서, 프로젝트, 블로그",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "hunhee.dev",
    title: "이훈희 — AI-Native 엔지니어",
    description:
      "아이디어를 빠르게 프로덕트로 만드는 AI-Native 엔지니어 이훈희의 이력서, 프로젝트, 블로그",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="/fonts/pretendard/v1.3.9/pretendardvariable-dynamic-subset.css"
        />
        <link
          rel="stylesheet"
          href="/fonts/suit/v2.0.6/suitvariable-dynamic-subset.css"
        />
      </head>
      <body>
        <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-6">
          <header className="flex items-center justify-between py-10">
            <Link href="/" className="font-serif text-lg font-semibold tracking-tight">
              이훈희
            </Link>
            <nav className="flex items-center gap-5 text-sm text-muted">
              <Link href="/" className="transition-colors hover:text-foreground">
                홈
              </Link>
              <Link href="/blog" className="transition-colors hover:text-foreground">
                블로그
              </Link>
              <a
                href="https://github.com/hunhee98"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                GitHub
              </a>
            </nav>
          </header>
          <main className="flex-1 pb-16">{children}</main>
          <footer className="border-t border-border py-8 text-sm text-muted">
            <div className="flex items-center justify-between">
              <span>© {new Date().getFullYear()} 이훈희</span>
              <a
                href="mailto:hunhee.dev@gmail.com"
                className="transition-colors hover:text-foreground"
              >
                hunhee.dev@gmail.com
              </a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
