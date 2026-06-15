import Image from "next/image";
import Link from "next/link";
import { getEntries } from "@/lib/content";

const career = {
  company: "(주)아와소프트",
  role: "소프트웨어 개발자",
  period: "2024.07 ~ 현재",
  items: [
    {
      title: "AI CCTV 모니터링 관제 솔루션 FE/BE 개발",
      period: "2026.03 ~ 현재",
      detail: "",
    },
    {
      title: "중대재해처벌법 컴플라이언스 SaaS 개발",
      period: "2025.03 ~ 2026.03",
      detail: "",
    },
    {
      title: "한국도로공사 고속도로통행료 모바일 앱 개발",
      period: "2024.07 ~ 2025.03",
      detail: "",
    },
    {
      title: "SmartFEMS 시스템 FE/BE 개발",
      period: "2024.08 ~ 2024.10",
      detail: "",
    },
  ],
};

export default function Home() {
  const projects = getEntries("projects");
  const posts = getEntries("blog").slice(0, 3);

  return (
    <div className="flex flex-col gap-16">
      <section className="flex items-start justify-between gap-8 pt-6">
        <div className="flex-1">
          <h1 className="font-serif text-[2.1rem] font-semibold leading-[1.25] tracking-[-0.02em]">
            AI-Native 프로덕트 엔지니어,
            <br />
            이훈희입니다.
          </h1>
          <p className="mt-7 max-w-[34rem] text-[0.95rem] leading-[1.85] text-muted">
            아이디어를 빠르게 프로덕트로 실현합니다. AI 에이전트를 제품 개발
            워크플로우 전반에 도입해, 기획부터 설계·개발·배포·운영까지 직접 수행해
            왔습니다. 나아가 이 방식을 팀 단위로 확장해 반복 업무를 줄이고
            생산성을 높이는 일에 집중하고 있습니다.
          </p>
          <div className="mt-6 flex items-center gap-4 text-sm">
            <a
              href="/이훈희_이력서.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-foreground/80 px-4 py-2 font-medium transition-colors hover:bg-foreground hover:text-background"
            >
              이력서 PDF
            </a>
            <a
              href="mailto:hunhee.dev@gmail.com"
              className="text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              hunhee.dev@gmail.com
            </a>
          </div>
        </div>
        <Image
          src="/profile.png"
          alt="이훈희 프로필 사진"
          width={120}
          height={120}
          priority
          className="mt-1 hidden h-30 w-30 shrink-0 rounded-full border border-border object-cover grayscale sm:block"
        />
      </section>

      <section>
        <h2 className="text-sm font-medium uppercase tracking-wide text-muted">
          경력
        </h2>
        <div className="mt-5">
          <div className="flex items-baseline justify-between">
            <h3 className="font-semibold">{career.company}</h3>
            <span className="text-sm text-muted">{career.period}</span>
          </div>
          <p className="mt-1 text-sm text-muted">{career.role}</p>
          <ul className="mt-5 flex flex-col gap-4 border-l border-border pl-5">
            {career.items.map((item) => (
              <li key={item.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="font-medium">{item.title}</span>
                  <span className="shrink-0 text-sm text-muted">
                    {item.period}
                  </span>
                </div>
                {item.detail && (
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-sm font-medium uppercase tracking-wide text-muted">
          프로젝트
        </h2>
        <div className="mt-5 flex flex-col gap-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group rounded-lg border border-border p-5 transition-colors hover:border-foreground/40"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="font-medium group-hover:underline">
                  {project.meta.title}
                </span>
                <span className="shrink-0 text-sm text-muted">
                  {project.meta.period}
                </span>
              </div>
              {project.meta.description && (
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.meta.description}
                </p>
              )}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wide text-muted">
            최근 글
          </h2>
          <Link href="/blog" className="text-sm text-muted hover:text-foreground">
            전체 보기 →
          </Link>
        </div>
        <ul className="mt-5 flex flex-col gap-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="font-medium group-hover:underline">
                    {post.meta.title}
                  </span>
                  <span className="shrink-0 text-sm text-muted">
                    {post.meta.date}
                  </span>
                </div>
                {post.meta.description && (
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {post.meta.description}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
