"use client";

import { useEffect } from "react";

/* Rolagem suave com easing pra todos os links de âncora (#secao). */
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function SmoothScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement).closest?.(
        'a[href*="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const raw = anchor.getAttribute("href");
      if (!raw || !raw.includes("#")) return;
      const hashStart = raw.indexOf("#");
      const pathPart = raw.slice(0, hashStart);
      const hash = raw.slice(hashStart);
      if (hash.length < 2) return;

      // se o link aponta pra outra rota (ex.: /#inicio a partir de /projetos),
      // não intercepta: o Next navega e o navegador pousa na âncora certa
      if (pathPart && pathPart !== window.location.pathname) return;

      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();

      const start = window.scrollY;
      const headerEl = document.querySelector("header");
      const headerH = headerEl ? headerEl.offsetHeight : 0;
      const end = start + target.getBoundingClientRect().top - headerH;
      const distance = end - start;

      if (distance === 0) {
        history.replaceState(null, "", hash);
        return;
      }

      // duração proporcional à distância: 420ms no mínimo, 1,1s no máximo
      const duration = Math.min(1100, 420 + Math.abs(distance) * 0.35);
      const t0 = performance.now();

      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        window.scrollTo(0, start + distance * easeInOutCubic(p));
        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          history.replaceState(null, "", hash);
        }
      };
      requestAnimationFrame(step);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
