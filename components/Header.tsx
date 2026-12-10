import Image from "next/image";
import Link from "next/link";
import { HeaderNavigation, type HeaderNavItem } from "@/components/HeaderNavigation";
import { Locale, localizePath, normalizePath, text } from "@/lib/content";
import { videosPath } from "@/lib/videos";

type HeaderProps = {
  locale: Locale;
  path: string;
};

export function Header({ locale, path }: HeaderProps) {
  const t = text[locale];
  const currentPath = normalizePath(path);
  const switchPath = localizePath(path, locale === "zh" ? "en" : "zh");
  const quotePath = localizePath("/contact/", locale);
  const links = [
    { href: "/", label: t.nav.home },
    { href: "/products", label: t.nav.products },
    { href: "/applications", label: t.nav.applications },
    { href: "/knowledge-base", label: t.nav.knowledge },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact }
  ];
  const applicationLinks = [
    { href: videosPath, label: locale === "zh" ? "应用视频" : "Application Videos" },
    { href: "/applications", label: locale === "zh" ? "应用图片" : "Application Gallery" }
  ];
  const nav: HeaderNavItem[] = links.map((item) => ({
    href: localizePath(item.href, locale),
    label: item.label,
    current: item.href === "/applications" ? applicationLinks.some((entry) => entry.href === currentPath) : item.href === currentPath,
    ...(item.href === "/applications" ? {
      children: applicationLinks.map((entry) => ({
        href: localizePath(entry.href, locale),
        label: entry.label,
        current: entry.href === currentPath
      }))
    } : {})
  }));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/92 backdrop-blur">
      <div className="container flex min-h-16 items-center justify-between gap-3 sm:gap-5">
        <Link href={localizePath("/", locale)} className="flex min-w-0 items-center gap-3 leading-tight">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-line bg-black text-[10px] font-bold text-steel">
            <Image src="/Logo.webp" alt={t.brand} width={36} height={36} className="h-full w-full rounded object-contain" priority />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-bold">{t.brand}</span>
            <span className="text-xs text-steel">Tissue Culture Containers</span>
          </span>
        </Link>
        <HeaderNavigation
          items={nav}
          path={locale + currentPath}
          navLabel={locale === "zh" ? "主导航" : "Main navigation"}
          menuLabel={locale === "zh" ? "导航菜单" : "Navigation menu"}
          closeMenuLabel={locale === "zh" ? "关闭导航菜单" : "Close navigation menu"}
          mobileQuote={<Link href={quotePath} className="btn btn-primary w-full">{t.actions.requestQuote}</Link>}
        >
          <Link href={switchPath} className="whitespace-nowrap rounded border border-line px-3 py-2 text-sm text-slate-200">
            {locale === "zh" ? "EN" : "中文"}
          </Link>
          <div className="hidden sm:block">
            <Link href={quotePath} className="btn btn-primary whitespace-nowrap">
              {t.actions.requestQuote}
            </Link>
          </div>
        </HeaderNavigation>
      </div>
    </header>
  );
}
