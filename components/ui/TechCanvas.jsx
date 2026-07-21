'use client';
import { useEffect, useRef } from 'react';

const COLORS = ['#5266FF', '#22B5DE', '#8B5CF6', '#3E8FFF', '#1ECFB2'];

export default function TechCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    // Nodes
    const nodes = Array.from({ length: 32 }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      r: Math.random() * 2.5 + 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.4 + 0.2,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));

    // Floating "cube" shapes
    const cubes = Array.from({ length: 6 }, (_, i) => ({
      x: 60 + Math.random() * (W() - 120),
      y: 60 + Math.random() * (H() - 120),
      size: 18 + Math.random() * 22,
      color: COLORS[i % COLORS.length],
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.3 + 0.15,
      rotation: Math.random() * Math.PI,
    }));

    let t = 0;
    let raf;

    const drawCube = (x, y, size, color, rotation) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      const a = size;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.55;
      ctx.shadowBlur = 16;
      ctx.shadowColor = color;

      // Front face
      ctx.beginPath();
      ctx.rect(-a / 2, -a / 2, a, a);
      ctx.stroke();

      // 3D depth lines
      const d = a * 0.35;
      ctx.globalAlpha = 0.3;
      // top-right edge
      ctx.beginPath();
      ctx.moveTo(a / 2, -a / 2);
      ctx.lineTo(a / 2 + d, -a / 2 - d);
      ctx.stroke();
      // top-left edge
      ctx.beginPath();
      ctx.moveTo(-a / 2, -a / 2);
      ctx.lineTo(-a / 2 + d, -a / 2 - d);
      ctx.stroke();
      // bottom-right edge
      ctx.beginPath();
      ctx.moveTo(a / 2, a / 2);
      ctx.lineTo(a / 2 + d, a / 2 - d);
      ctx.stroke();
      // Back face (top)
      ctx.beginPath();
      ctx.moveTo(-a / 2 + d, -a / 2 - d);
      ctx.lineTo(a / 2 + d, -a / 2 - d);
      ctx.lineTo(a / 2 + d, a / 2 - d);
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.restore();
    };

    const draw = () => {
      t += 0.008;
      const w = W(), h = H();
      ctx.clearRect(0, 0, w, h);

      // Draw connections between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.25;
            ctx.beginPath();
            ctx.strokeStyle = nodes[i].color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 0.8;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      // Draw cubes
      cubes.forEach(cube => {
        const floatY = Math.sin(t * cube.speed + cube.phase) * 12;
        const rot = cube.rotation + t * 0.08;
        drawCube(cube.x, cube.y + floatY, cube.size, cube.color, rot);
      });

      // Draw nodes
      nodes.forEach(node => {
        // Float motion
        const floatY = Math.sin(t * node.speed + node.phase) * 8;
        // Slow drift
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0) node.x = w;
        if (node.x > w) node.x = 0;
        if (node.y < 0) node.y = h;
        if (node.y > h) node.y = 0;

        const py = node.y + floatY;

        // Outer glow ring
        ctx.beginPath();
        ctx.arc(node.x, py, node.r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = 0.1;
        ctx.fill();
        ctx.globalAlpha = 1;

        // Core
        ctx.beginPath();
        ctx.arc(node.x, py, node.r, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = node.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      raf = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      resize();
      nodes.forEach(n => {
        n.x = Math.random() * W();
        n.y = Math.random() * H();
      });
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />;
}
