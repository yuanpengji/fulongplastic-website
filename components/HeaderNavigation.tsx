"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export type HeaderNavItem = {
  href: string;
  label: string;
  current: boolean;
  children?: { href: string; label: string; current: boolean }[];
};

type HeaderNavigationProps = {
  items: HeaderNavItem[];
  path: string;
  navLabel: string;
  menuLabel: string;
  closeMenuLabel: string;
  children: ReactNode;
  mobileQuote: ReactNode;
};

export function HeaderNavigation({ items, path, navLabel, menuLabel, closeMenuLabel, children, mobileQuote }: HeaderNavigationProps) {
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileApplicationsOpen, setMobileApplicationsOpen] = useState(false);
  const desktopGroup = useRef<HTMLLIElement>(null);
  const desktopButton = useRef<HTMLButtonElement>(null);
  const mobileGroup = useRef<HTMLDivElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const id = useId();

  function closeMenus() {
    setDesktopOpen(false);
    setMobileOpen(false);
    setMobileApplicationsOpen(false);
  }

  useEffect(() => { closeMenus(); }, [path]);

  useEffect(() => {
    function outside(event: PointerEvent) {
      const target = event.target as Node;
      if (!desktopGroup.current?.contains(target)) setDesktopOpen(false);
      if (!mobileGroup.current?.contains(target)) {
        setMobileOpen(false);
        setMobileApplicationsOpen(false);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (desktopOpen) {
        event.preventDefault();
        setDesktopOpen(false);
        desktopButton.current?.focus();
      } else if (mobileOpen) {
        event.preventDefault();
        closeMenus();
        mobileButton.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [desktopOpen, mobileOpen]);

  function focusDesktopItem(last = false) {
    setDesktopOpen(true);
    window.requestAnimationFrame(() => {
      const links = desktopGroup.current?.querySelectorAll<HTMLAnchorElement>("a");
      if (links?.length) links[last ? links.length - 1 : 0].focus();
    });
  }

  const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint";

  return (
    <>
      <nav aria-label={navLabel} className="hidden shrink-0 text-sm text-slate-200 xl:block">
        <ul className="flex items-center gap-5">
          {items.map((item) => item.children ? (
            <li key={item.href} ref={desktopGroup} className="relative" onMouseEnter={() => setDesktopOpen(true)} onMouseLeave={() => { if (!desktopGroup.current?.contains(document.activeElement)) setDesktopOpen(false); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDesktopOpen(false); }}>
              <button ref={desktopButton} type="button" aria-expanded={desktopOpen} aria-controls={`${id}-desktop-applications`} className={`flex items-center gap-1.5 whitespace-nowrap rounded py-2 hover:text-mint ${focusClass}${item.current ? " text-mint" : ""}`} onClick={() => setDesktopOpen((open) => !open)} onKeyDown={(event) => { if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); focusDesktopItem(event.key === "ArrowUp"); } }}>
                {item.label}<span aria-hidden="true" className={desktopOpen ? "rotate-180" : ""}>&#9662;</span>
              </button>
              {desktopOpen ? (
                <div id={`${id}-desktop-applications`} className="absolute left-0 top-full z-50 min-w-56 pt-2">
                  <ul className="panel grid gap-1 p-2">
                    {item.children.map((entry) => <li key={entry.href}><Link href={entry.href} aria-current={entry.current ? "page" : undefined} onClick={closeMenus} className={`block whitespace-nowrap rounded px-3 py-2 hover:bg-white/5 hover:text-mint ${focusClass}${entry.current ? " text-mint" : ""}`}>{entry.label}</Link></li>)}
                  </ul>
                </div>
              ) : null}
            </li>
          ) : (
            <li key={item.href}><Link href={item.href} aria-current={item.current ? "page" : undefined} onClick={closeMenus} className={`whitespace-nowrap rounded hover:text-mint ${focusClass}${item.current ? " text-mint" : ""}`}>{item.label}</Link></li>
          ))}
        </ul>
      </nav>
      <div className="flex shrink-0 items-center gap-2" onClickCapture={(event) => { if ((event.target as Element).closest("a")) closeMenus(); }}>
        {children}
        <div ref={mobileGroup} className="relative xl:hidden">
          <button ref={mobileButton} type="button" aria-label={mobileOpen ? closeMenuLabel : menuLabel} aria-expanded={mobileOpen} aria-controls={`${id}-mobile-navigation`} className={`grid h-10 w-10 place-content-center gap-1 rounded border border-line text-slate-200 hover:text-mint ${focusClass}`} onClick={() => { if (!mobileOpen) setMobileApplicationsOpen(items.some((item) => item.children && item.current)); setMobileOpen((open) => !open); }}>
            <span aria-hidden="true" className="h-px w-4 bg-current" /><span aria-hidden="true" className="h-px w-4 bg-current" /><span aria-hidden="true" className="h-px w-4 bg-current" />
          </button>
          {mobileOpen ? (
            <nav id={`${id}-mobile-navigation`} aria-label={navLabel} className="panel absolute right-0 top-full z-50 mt-2 w-64 max-w-[calc(100vw_-_2rem)] p-2 text-sm text-slate-200">
              <ul className="grid gap-1">
                {items.map((item) => item.children ? (
                  <li key={item.href}>
                    <button type="button" aria-expanded={mobileApplicationsOpen} aria-controls={`${id}-mobile-applications`} className={`flex w-full items-center justify-between rounded px-3 py-2 text-left hover:bg-white/5 hover:text-mint ${focusClass}${item.current ? " text-mint" : ""}`} onClick={() => setMobileApplicationsOpen((open) => !open)}>{item.label}<span aria-hidden="true" className={mobileApplicationsOpen ? "rotate-180" : ""}>&#9662;</span></button>
                    {mobileApplicationsOpen ? <ul id={`${id}-mobile-applications`} className="ml-3 grid gap-1 border-l border-line pl-2">{item.children.map((entry) => <li key={entry.href}><Link href={entry.href} aria-current={entry.current ? "page" : undefined} onClick={closeMenus} className={`block rounded px-3 py-2 hover:bg-white/5 hover:text-mint ${focusClass}${entry.current ? " text-mint" : ""}`}>{entry.label}</Link></li>)}</ul> : null}
                  </li>
                ) : (
                  <li key={item.href}><Link href={item.href} aria-current={item.current ? "page" : undefined} onClick={closeMenus} className={`block rounded px-3 py-2 hover:bg-white/5 hover:text-mint ${focusClass}${item.current ? " text-mint" : ""}`}>{item.label}</Link></li>
                ))}
              </ul>
              <div className="mt-1 px-1 pb-1 sm:hidden">{mobileQuote}</div>
            </nav>
          ) : null}
        </div>
      </div>
    </>
  );
}
