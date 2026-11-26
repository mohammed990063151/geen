"use client";

import { usePathname } from "@/i18n/routing";

export function SiteChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}): React.ReactElement {
  const pathname = usePathname();
  const immersive = pathname === "/";

  if (immersive) {
    return <>{children}</>;
  }

  return (
    <>
      {header}
      {children}
      {footer}
    </>
  );
}
