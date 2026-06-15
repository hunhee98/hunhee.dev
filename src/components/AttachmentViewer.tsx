import type { Attachment } from "@/lib/content";

const SITE_ORIGIN = "https://hunhee.dev";

export function AttachmentViewer({ attachment }: { attachment: Attachment }) {
  const label = attachment.label ?? "원본 파일";

  return (
    <section className="mt-12">
      <div className="flex items-baseline justify-between">
        <h2 className="text-sm font-medium uppercase tracking-wide text-muted">
          첨부 자료
        </h2>
        <a
          href={attachment.src}
          download
          className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
        >
          {label} 다운로드
        </a>
      </div>
      <div className="mt-4 overflow-hidden rounded-lg border border-border">
        {attachment.type === "pdf" ? (
          <object
            data={attachment.src}
            type="application/pdf"
            className="h-[75vh] w-full"
          >
            <p className="p-6 text-sm text-muted">
              이 브라우저에서는 PDF 미리보기를 지원하지 않습니다.{" "}
              <a href={attachment.src} className="underline">
                파일을 내려받아
              </a>{" "}
              확인해 주세요.
            </p>
          </object>
        ) : (
          <iframe
            title={label}
            src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
              `${SITE_ORIGIN}${attachment.src}`,
            )}`}
            className="h-[75vh] w-full"
          />
        )}
      </div>
    </section>
  );
}
