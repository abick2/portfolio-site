"use client";

import { usePathname } from "next/navigation";

/** The site nav and footer, dropped under /lab so each experiment owns the whole page. */
export default function SiteChrome({
  nav,
  footer,
  children,
}: {
  nav: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/lab")) return <>{children}</>;

  return (
    <>
      {nav}
      {children}
      {footer}
    </>
  );
}
