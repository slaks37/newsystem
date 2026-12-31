"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  DEFAULT_WEBSITE_CONFIG,
  type HeroVisualConfig,
} from "@/lib/cms/site-config-schema";

export function Stage({
  visual = DEFAULT_WEBSITE_CONFIG.heroVisual,
}: {
  visual?: HeroVisualConfig;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const use3D = visual.mode === "3d-robot";
  const variant = Math.max(0, Math.min(6, visual.robotVariant ?? 0));

  useEffect(() => {
    if (!use3D) return;
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const network = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (network.connection?.saveData) return;
    let removed = false,
      frame = 0,
      visible = false,
      last = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    let view: ReturnType<typeof import("./robot").robot> | undefined;
    const hide = () => canvas.removeAttribute("data-active");
    const paint = (now: number) => {
      if (!view || removed || document.hidden || !visible || reduce.matches)
        return;
      if (now - last > 32) {
        x += (tx - x) * 0.07;
        y += (ty - y) * 0.07;
        view.draw(now * 0.001, x, y);
        last = now;
      }
      frame = requestAnimationFrame(paint);
    };
    const resume = () => {
      cancelAnimationFrame(frame);
      if (
        reduce.matches ||
        !view ||
        canvas.getContext("webgl2")?.isContextLost()
      )
        hide();
      else if (view) {
        canvas.setAttribute("data-active", "");
        frame = requestAnimationFrame(paint);
      }
    };
    const resize = () =>
      view?.resize(
        Math.min(
          940,
          Math.ceil(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
        ),
      );
    const track = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
    };
    const size = new ResizeObserver(resize);
    let loading = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !view) void init();
      else resume();
    });
    const init = async () => {
      if (loading || !visible || reduce.matches || removed) return;
      loading = true;
      try {
        const { robot } = await import("./robot");
        if (removed || reduce.matches || !visible) return;
        view = robot(canvas, variant);
        resize();
        size.observe(canvas);
        resume();
      } catch {
        hide();
      } finally {
        loading = false;
      }
    };
    const motion = () => (view ? resume() : void init());
    const lost = () => {
      cancelAnimationFrame(frame);
      hide();
    };
    canvas.addEventListener("webglcontextlost", lost);
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("pointermove", track, { passive: true });
    reduce.addEventListener("change", motion);
    observer.observe(canvas);
    return () => {
      removed = true;
      cancelAnimationFrame(frame);
      size.disconnect();
      observer.disconnect();
      view?.dispose();
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pointermove", track);
      reduce.removeEventListener("change", motion);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, [use3D, variant]);

  const badges = visual.floatingBadges?.length
    ? visual.floatingBadges.slice(0, 4)
    : DEFAULT_WEBSITE_CONFIG.heroVisual.floatingBadges;

  return (
    <div className="ns-stage" aria-hidden="true">
      {visual.showOrbitRings && (
        <>
          <div className="ns-orbit" />
          <div className="ns-orbit second" />
          <i className="ns-star" />
          <i className="ns-star" />
          <i className="ns-star" />
        </>
      )}
      <div className="ns-mark">
        <Image
          priority
          unoptimized
          src={visual.robotImageUrl || "/team/0.webp"}
          width={1100}
          height={1100}
          alt={visual.robotAlt || ""}
          style={{ objectFit: "contain" }}
        />
        {use3D && <canvas ref={ref} />}
      </div>
      {visual.showFloatingBadges &&
        badges.map((badge, i) => (
          <span className={"ns-tile tile" + i} key={badge.id || i}>
            <Image
              unoptimized
              src={badge.imageUrl}
              alt=""
              width={56}
              height={56}
              style={{ objectFit: "contain" }}
            />
          </span>
        ))}
    </div>
  );
}
