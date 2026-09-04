"use client";

import { useEffect, useRef } from "react";

// تعریف نوع برای شیء turnstile در ویندو
declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: any) => string;
      remove: (widgetId: string) => void;
    };
  }
}

export function TurnstileWidget({ onVerify }: { onVerify: (token: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    // رندر دستی کپچا وقتی کامپوننت لود شد
    if (window.turnstile && containerRef.current) {
      widgetId.current = window.turnstile.render(containerRef.current, {
        sitekey: "0x4AAAAAACEriMugU5KzEQy4",
        callback: (token: string) => {
          onVerify(token);
        },
      });
    }
    
    // پاکسازی وقتی کامپوننت از صفحه حذف شد
    return () => {
      if (window.turnstile && widgetId.current) {
        window.turnstile.remove(widgetId.current);
      }
    };
  }, [onVerify]);

  return <div ref={containerRef}></div>;
}