"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { FAVICONS, DEFAULT_FAVICON } from "./favicon-config";

export default function FaviconSwitcher() {
  const pathname = usePathname();

  useEffect(() => {
    const icon = FAVICONS[pathname] || DEFAULT_FAVICON;
    let link = document.querySelector("link[rel='icon']") as HTMLLinkElement;
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = icon;
  }, [pathname]);

  return null;
}
