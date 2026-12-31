import { useEffect, useRef } from "react";

/**
 * Lightweight 3D perspective starfield with purple fog depth (#5d3fd3),
 * pointer parallax, mobile particle reduction, and prefers-reduced-motion support.
 */
const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReduced = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = null;

    let mouseX = 0;
    let mouseY = 0;
    let camX = 0;
    let camY = 0;
    let rotX = 0;
    let rotY = 0;

    const isMobile = () => window.innerWidth < 768;

    const createStars = () => {
      const count = isMobile() ? 320 : 1100;
      const spread = 1800;
      const list = [];
      for (let i = 0; i < count; i++) {
        list.push({
          x: Math.random() * spread - spread / 2,
          y: Math.random() * spread - spread / 2,
          z: Math.random() * spread - spread / 2,
        });
      }
      return list;
    };

    let stars = createStars();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars();
      if (prefersReduced) {
        drawFrame(false);
      }
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle deep cosmic purple ambient fog (#5d3fd3) matching original scene fog
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        40,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.75
      );
      bgGrad.addColorStop(0, "rgba(93, 63, 211, 0.14)");
      bgGrad.addColorStop(0.55, "rgba(45, 22, 105, 0.06)");
      bgGrad.addColorStop(1, "rgba(6, 6, 11, 0)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      if (animate) {
        camX += (mouseX * 140 - camX) * 0.025;
        camY += (-mouseY * 140 - camY) * 0.025;
        rotX += 0.00055;
        rotY += 0.0011;
      }

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const fov = 520;
      const cameraZ = 520;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const fogDensity = 0.00095;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Rotate around Y then X
        const x1 = s.x * cosY - s.z * sinY;
        const z1 = s.z * cosY + s.x * sinY;
        const y2 = s.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + s.y * sinX;

        const dz = z2 + cameraZ;
        if (dz <= 10) continue;

        const scale = fov / dz;
        const sx = cx + (x1 - camX) * scale;
        const sy = cy + (y2 - camY) * scale;

        if (sx < -4 || sx > width + 4 || sy < -4 || sy > height + 4) continue;

        // Exponential fog attenuation matching FogExp2(0x5d3fd3, 0.001)
        const fogFactor = Math.exp(-Math.pow(fogDensity * dz, 2));
        const alpha = Math.max(0.12, Math.min(0.95, fogFactor));
        const size = Math.max(0.8, Math.min(2.3, scale * 1.45));

        if (fogFactor < 0.55) {
          // Distant stars tint toward electric violet (#a78bfa / #5d3fd3)
          ctx.fillStyle = `rgba(167, 139, 250, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        }

        ctx.fillRect(sx, sy, size, size);
      }
    };

    const loop = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      animationFrameId = window.requestAnimationFrame(loop);
    };

    const handlePointerMove = (e) => {
      if (prefersReduced || isMobile()) return;
      mouseX = e.clientX / width - 0.5;
      mouseY = e.clientY / height - 0.5;
    };

    const handleMotionChange = (e) => {
      prefersReduced = e.matches;
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (prefersReduced) {
        drawFrame(false);
      } else {
        loop();
      }
    };

    resize();
    if (prefersReduced) {
      drawFrame(false);
    } else {
      loop();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default ParticleCanvas;
