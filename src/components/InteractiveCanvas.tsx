import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  glow: string;
}

export const InteractiveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const checkReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Node colors: cyan, indigo, violet, subtle white
    const colors = [
      { fill: '#22d3ee', glow: 'rgba(34, 211, 238, 0.4)' },
      { fill: '#818cf8', glow: 'rgba(129, 140, 248, 0.4)' },
      { fill: '#a855f7', glow: 'rgba(168, 85, 247, 0.35)' },
      { fill: '#38bdf8', glow: 'rgba(56, 189, 248, 0.4)' },
    ];

    const nodeCount = Math.min(38, Math.floor((width * height) / 9000));
    const nodes: Node[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const palette = colors[i % colors.length];
      const rad = 2 + Math.random() * 2.2;
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (checkReducedMotion ? 0 : 0.6),
        vy: (Math.random() - 0.5) * (checkReducedMotion ? 0 : 0.6),
        radius: rad,
        baseRadius: rad,
        color: palette.fill,
        glow: palette.glow,
      });
    }

    let mouse = { x: -1000, y: -1000, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const maxDistance = 110;
      const mouseMaxDistance = 130;

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.28;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Update and draw nodes
      nodes.forEach((node) => {
        if (!checkReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x <= 0 || node.x >= width) node.vx *= -1;
          if (node.y <= 0 || node.y >= height) node.vy *= -1;

          // Mouse proximity reaction
          if (mouse.active) {
            const mdx = mouse.x - node.x;
            const mdy = mouse.y - node.y;
            const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

            if (mdist < mouseMaxDistance) {
              const force = (1 - mdist / mouseMaxDistance) * 1.5;
              node.x -= (mdx / mdist) * force;
              node.y -= (mdy / mdist) * force;
              node.radius = node.baseRadius + force * 2;
            } else {
              node.radius = Math.max(node.baseRadius, node.radius - 0.05);
            }
          }
        }

        // Draw node glow
        ctx.save();
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = node.glow;
        ctx.fill();

        // Draw node center
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();
        ctx.restore();
      });

      if (!checkReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto cursor-crosshair opacity-75"
      aria-hidden="true"
    />
  );
};
