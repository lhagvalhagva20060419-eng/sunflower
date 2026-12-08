"use client";

import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping,
  AmbientLight,
  Color,
  DirectionalLight,
  HemisphereLight,
  MathUtils,
  Mesh,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";
import { animationQuality, type GraphicsQuality } from "@/data/personalization";
import { makeModel, type ModelKind } from "./models";

type View = {
  value: number;
  rotation: number;
  reduced: boolean;
  paused: boolean;
};

export type ThreeStageProps = View & {
  kind: ModelKind;
  quality: GraphicsQuality;
};

export default function ThreeStage({
  kind,
  quality,
  value,
  rotation,
  reduced,
  paused,
}: ThreeStageProps) {
  const host = useRef<HTMLDivElement>(null);
  const driver = useRef<(view: View) => void>(null);
  const latest = useRef<View>({ value, rotation, reduced, paused });

  useEffect(() => {
    latest.current = { value, rotation, reduced, paused };
    driver.current?.(latest.current);
  }, [value, rotation, reduced, paused]);

  useEffect(() => {
    const holder = host.current;
    if (!holder) return;

    const canvas = document.createElement("canvas");
    function initializeRenderer() {
      try {
        const context = canvas.getContext("webgl2", {
          antialias: true,
          alpha: true,
          powerPreference: quality === "high" ? "high-performance" : "default",
        });
        if (!context) return;
        try {
          const renderer = new WebGLRenderer({
            canvas,
            context,
            alpha: true,
            antialias: true,
          });
          return { renderer, context };
        } catch {
          context.getExtension("WEBGL_lose_context")?.loseContext();
        }
      } catch {
        // Browser settings may block access to WebGL.
      }
    }

    const session = initializeRenderer();
    if (!session) return;
    const { renderer, context } = session;

    const options = animationQuality[quality];
    const scene = new Scene();
    const isGift = kind === "gift";
    const camera = new PerspectiveCamera(isGift ? 35 : 39, 1, 0.1, 45);
    const model = makeModel(
      kind,
      Math.round(65 * options.particles),
      latest.current.value,
    );

    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.38;
    renderer.setClearColor(new Color(0x0b1820), 0);
    renderer.shadowMap.enabled = options.shadowMap > 0;
    renderer.shadowMap.autoUpdate = false;
    const fill = new HemisphereLight(0xd2e7fa, 0x4d3d31, 1.12);
    const room = new AmbientLight(0xc7d9ef, 0.39);
    const frost = new Color(0xc1dffd);
    const daylight = new Color(0xffe0a0);
    const coldRoom = new Color(0xaccee9);
    const warmRoom = new Color(0xf5d498);
    scene.add(model.root, room, fill);
    const key = new DirectionalLight(frost, 2.9);
    key.position.set(-3, 7, 4.5);
    key.castShadow = renderer.shadowMap.enabled;
    key.shadow.mapSize.set(options.shadowMap, options.shadowMap);
    key.shadow.normalBias = 0.035;
    key.shadow.camera.left = -3;
    key.shadow.camera.right = 3;
    key.shadow.camera.top = 3;
    key.shadow.camera.bottom = -3;
    const rim = new DirectionalLight(0x86b8ef, 2.05);
    rim.position.set(2.5, 4.5, -3);
    scene.add(key, rim, key.target);

    let frame = 0;
    let previous = 0;
    let time = 0;
    let slowFrames = 0;
    let renders = 0;
    let minFrameTime = 14;
    let released = false;
    let view = latest.current;
    let ambience = isGift ? view.value : view.value / 3;

    function frameStage(delta: number, immediate: boolean) {
      const destination = isGift ? view.value : view.value / 3;
      ambience = immediate
        ? destination
        : MathUtils.damp(ambience, destination, 1.5, delta);
      key.color.lerpColors(frost, daylight, ambience);
      key.intensity = 2.65 + ambience * 0.75;
      fill.color.lerpColors(coldRoom, warmRoom, ambience * 0.72);
      fill.intensity = 1.12 + ambience * 0.08;
      rim.intensity = isGift ? 2.25 - ambience * 0.69 : 2.19 - ambience * 0.67;
      const distance =
        (isGift ? 5.82 - ambience * 0.27 : 5.82 - ambience * 0.1) *
        Math.max(1, 0.94 / camera.aspect);
      camera.position.set(
        isGift ? -0.12 + ambience * 0.12 : 0.15 - ambience * 0.24,
        isGift ? 2.35 - ambience * 0.11 : 1.89 + ambience * 0.2,
        distance,
      );
      camera.lookAt(
        0,
        isGift ? 1.05 + ambience * 0.12 : 1.38 + ambience * 0.14,
        0,
      );
    }

    function draw(delta: number, immediate = false) {
      frameStage(delta, immediate);
      model.update({
        time,
        delta,
        value: view.value,
        rotation: view.rotation,
        immediate,
      });
      try {
        if (renderer.shadowMap.enabled && (immediate || renders % 4 === 0)) {
          renderer.shadowMap.needsUpdate = true;
        }
        renderer.render(scene, camera);
        renders++;
      } catch {
        showFallback();
      }
    }

    function tick(now: number) {
      frame = 0;
      if (released) return;
      const gap = previous ? now - previous : 16;
      if (previous && gap < minFrameTime) {
        frame = requestAnimationFrame(tick);
        return;
      }
      previous = now;
      if (quality === "auto" && time > 1.5) {
        slowFrames = gap > 49 ? slowFrames + 1 : Math.max(0, slowFrames - 2);
        if (slowFrames >= 27) {
          showFallback();
          return;
        }
      }
      const dt = Math.min(gap, 55) / 1000;
      time += dt;
      draw(dt);
      if (!released) frame = requestAnimationFrame(tick);
    }

    function resize() {
      if (!holder || released) return;
      const { width, height } = holder.getBoundingClientRect();
      if (!width || !height) return;
      const mobile = width < 510;
      minFrameTime = mobile ? 27 : 14;
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        mobile ? options.mobilePixelRatio : options.pixelRatio,
      );
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      draw(0, view.paused || view.reduced);
    }

    function showFallback(event?: Event) {
      event?.preventDefault();
      dispose();
    }

    const observer = new ResizeObserver(resize);

    function dispose() {
      if (released) return;
      released = true;
      driver.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", showFallback);
      canvas.remove();
      holder?.removeAttribute("data-renderer");
      const geometries = new Set<import("three").BufferGeometry>();
      const materials = new Set<import("three").Material>();
      scene.traverse((object) => {
        if (
          !(object instanceof Mesh) &&
          !("geometry" in object && "material" in object)
        )
          return;
        const renderable = object as Mesh;
        geometries.add(renderable.geometry);
        const used = Array.isArray(renderable.material)
          ? renderable.material
          : [renderable.material];
        for (const material of used) materials.add(material);
      });
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) material.dispose();
      key.shadow.dispose();
      renderer.dispose();
      if (!context.isContextLost()) renderer.forceContextLoss();
    }

    holder.append(canvas);
    canvas.addEventListener("webglcontextlost", showFallback);
    observer.observe(holder);
    resize();
    if (released) return dispose;
    holder.dataset.renderer = "webgl";

    driver.current = (next) => {
      view = next;
      cancelAnimationFrame(frame);
      previous = 0;
      if (view.paused || view.reduced) draw(0, true);
      else frame = requestAnimationFrame(tick);
    };
    driver.current(view);

    return dispose;
  }, [kind, quality]);

  return <div className="scene-canvas" ref={host} aria-hidden="true" />;
}
