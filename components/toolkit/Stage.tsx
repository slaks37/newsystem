"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

export function Stage() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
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
    let view: ReturnType<typeof import("./Emblem").emblem> | undefined;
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
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume();
    });
    const init = async () => {
      if (reduce.matches || removed) return;
      try {
        const { emblem } = await import("./Emblem");
        if (removed || reduce.matches) return;
        view = emblem(canvas);
        resize();
        size.observe(canvas);
        observer.observe(canvas);
      } catch {
        hide();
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
    void init();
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
  }, []);
  return (
    <div className="ns-stage" aria-hidden="true">
      <div className="ns-orbit" />
      <div className="ns-orbit second" />
      <i className="ns-star" />
      <i className="ns-star" />
      <i className="ns-star" />
      <div className="ns-mark">
        <Image
          priority
          unoptimized
          src="/team/mark.webp"
          width={1100}
          height={1100}
          alt=""
        />
        <canvas ref={ref} />
      </div>
      {["openai", "claude-color", "gemini-color", "perplexity-color"].map(
        (name, i) => (
          <span className={"ns-tile tile" + i} key={name}>
            <Image
              unoptimized
              src={"/team/" + name + ".svg"}
              alt=""
              width={56}
              height={56}
            />
          </span>
        ),
      )}
    </div>
  );
}
