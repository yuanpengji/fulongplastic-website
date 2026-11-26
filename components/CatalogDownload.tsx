import Image from "next/image";
import Link from "next/link";
import { productCatalog } from "@/lib/catalog";
import { type Locale, localizePath, text } from "@/lib/content";

export function CatalogDownload({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const copy = productCatalog[locale];
  const Title = compact ? "h3" : "h2";

  return (
    <div className={compact ? "mt-8 flex flex-col items-start gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between" : "grid items-center gap-6 md:grid-cols-[160px_minmax(0,1fr)] md:gap-8"}>
      <div className={compact ? "flex min-w-0 items-center gap-4" : "contents"}>
        <Image
          src={productCatalog.cover.src}
          alt={copy.coverAlt}
          width={productCatalog.cover.width}
          height={productCatalog.cover.height}
          sizes={compact ? "56px" : "160px"}
          className={compact ? "h-auto w-14 shrink-0 rounded border border-line" : "h-auto w-40 justify-self-center rounded border border-line md:justify-self-start"}
        />
        <div className="min-w-0">
          <Title className={compact ? "text-xl font-bold" : "text-2xl font-bold"}>{compact ? copy.homeTitle : copy.title}</Title>
          <p className={compact ? "mt-2 text-sm leading-6 text-steel" : "mt-3 max-w-3xl leading-7 text-steel"}>
            {compact ? copy.homeDescription : copy.description}
          </p>
          {!compact ? (
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={productCatalog.href} download={productCatalog.fileName} type="application/pdf" className="btn btn-primary">{copy.download}</a>
              <Link href={localizePath("/contact", locale)} className="btn">{text[locale].actions.requestQuote}</Link>
            </div>
          ) : null}
        </div>
      </div>
      {compact ? <a href={productCatalog.href} download={productCatalog.fileName} type="application/pdf" className="btn btn-primary shrink-0">{copy.download}</a> : null}
    </div>
  );
}
