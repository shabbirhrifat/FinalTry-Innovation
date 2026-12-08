"use client";

import { useEffect } from "react";

const pendingAttribute = "data-deferred-project-background";

export default function DeferredProjectPreviews() {
  useEffect(() => {
    const previews = document.querySelectorAll(`[${pendingAttribute}]`);
    if (!("IntersectionObserver" in window)) {
      previews.forEach((preview) => preview.removeAttribute(pendingAttribute));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.removeAttribute(pendingAttribute);
        observer.unobserve(target);
      }
    }, { rootMargin: "640px 0px" });

    previews.forEach((preview) => observer.observe(preview));
    return () => observer.disconnect();
  }, []);

  return null;
}
