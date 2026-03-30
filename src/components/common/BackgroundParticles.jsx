import React, { useEffect, useRef } from 'react';

const BackgroundParticles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let w, h, dpr;
    let dots = [];

    // 📱 Responsive particle count
    const getParticleCount = () => {
      if (window.innerWidth < 480) return 30;
      if (window.innerWidth < 768) return 45;
      return 70;
    };

    const resize = () => {
      dpr = window.devicePixelRatio || 1;

      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initDots();
    };

    window.addEventListener('resize', resize);

    const initDots = () => {
      dots = [];
      const count = getParticleCount();

      for (let i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 2 + 0.6,
          speedX: (Math.random() - 0.5) * 0.6, // ⚡ increased speed
          speedY: (Math.random() - 0.5) * 0.6,
        });
      }
    };

    resize();

    const animate = () => {
      // 🖤 deep black
      ctx.fillStyle = 'rgba(5,5,10,1)';
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      dots.forEach((dot, i) => {
        dot.x += dot.speedX;
        dot.y += dot.speedY;

        // wrap
        if (dot.x > window.innerWidth) dot.x = 0;
        else if (dot.x < 0) dot.x = window.innerWidth;
        if (dot.y > window.innerHeight) dot.y = 0;
        else if (dot.y < 0) dot.y = window.innerHeight;

        // ✨ stronger glow
        const glow = ctx.createRadialGradient(
          dot.x,
          dot.y,
          0,
          dot.x,
          dot.y,
          dot.size * 10
        );

        glow.addColorStop(0, 'rgba(0,210,255,1)');
        glow.addColorStop(0.3, 'rgba(0,210,255,0.5)');
        glow.addColorStop(1, 'rgba(0,210,255,0)');

        ctx.beginPath();
        ctx.fillStyle = glow;
        ctx.arc(dot.x, dot.y, dot.size * 3, 0, Math.PI * 2);
        ctx.fill();

        // 🔗 connections
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dot.x - dots[j].x;
          const dy = dot.y - dots[j].y;

          const distSq = dx * dx + dy * dy;

          if (distSq < 12000) { // একটু বেশি range
            const opacity = 1 - distSq / 12000;

            ctx.strokeStyle = `rgba(0,210,255,${opacity * 0.4})`;
            ctx.lineWidth = 0.7;

            ctx.shadowBlur = 10;
            ctx.shadowColor = 'rgba(0,210,255,0.6)';

            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();

            ctx.shadowBlur = 0;
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 -z-10 w-full h-full opacity-85"
    />
  );
};

export default BackgroundParticles;