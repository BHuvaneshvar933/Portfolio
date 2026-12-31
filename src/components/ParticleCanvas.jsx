import { useEffect, useRef } from "react";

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
    let pointerX = 0;
    let pointerY = 0;

    const isMobile = () => window.innerWidth < 768;

    const createParticles = () => {
      // Substantially fewer particles on mobile for battery & frame-rate performance
      const count = isMobile() ? 32 : 85;
      const items = [];
      for (let i = 0; i < count; i++) {
        const isAccent = i % 4 === 0;
        items.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.4 + 0.5,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          depth: Math.random() * 0.6 + 0.4,
          alpha: Math.random() * 0.45 + 0.18,
          color: isAccent ? "192, 132, 252" : "226, 232, 240",
        });
      }
      return items;
    };

    let particles = createParticles();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles();
      if (prefersReduced) {
        drawFrame(false);
      }
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const offsetX = animate ? pointerX * 14 * p.depth : 0;
        const offsetY = animate ? pointerY * 14 * p.depth : 0;

        ctx.beginPath();
        ctx.arc(p.x + offsetX, p.y + offsetY, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }
    };

    const loop = () => {
      drawFrame(true);
      animationFrameId = window.requestAnimationFrame(loop);
    };

    const handlePointerMove = (e) => {
      if (prefersReduced || isMobile()) return;
      pointerX = e.clientX / width - 0.5;
      pointerY = e.clientY / height - 0.5;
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
