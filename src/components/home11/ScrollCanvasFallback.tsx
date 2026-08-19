'use client';

import { useEffect, useRef } from 'react';

interface ScrollCanvasFallbackProps {
  progress: number; // 0.0 to 1.0
  currentTime: number; // 0.0 to 10.0
  className?: string;
}

export default function ScrollCanvasFallback({
  progress,
  currentTime,
  className = '',
}: ScrollCanvasFallbackProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Background: Deep luxury slate desk gradient
      const bgGrad = ctx.createRadialGradient(
        width * 0.65,
        height * 0.45,
        50,
        width * 0.5,
        height * 0.5,
        width * 0.8
      );
      bgGrad.addColorStop(0, '#1a1f2c');
      bgGrad.addColorStop(0.5, '#10141e');
      bgGrad.addColorStop(1, '#090b10');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural desk surface grid (slate grain)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Soft architectural morning light beam
      const beamGrad = ctx.createLinearGradient(width * 0.8, 0, width * 0.2, height);
      beamGrad.addColorStop(0, 'rgba(245, 215, 160, 0.12)');
      beamGrad.addColorStop(0.5, 'rgba(212, 175, 55, 0.04)');
      beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(width * 0.4, 0);
      ctx.lineTo(width, 0);
      ctx.lineTo(width * 0.9, height);
      ctx.lineTo(width * 0.2, height);
      ctx.closePath();
      ctx.fill();

      const cx = width * 0.55;
      const cy = height * 0.5;

      // STAGE RENDERING BASED ON currentTime (0.0 to 10.0)
      const t = Math.max(0, Math.min(10.0, currentTime));

      if (t < 2.0) {
        // Stage 1 & 2: Scattered paper slips converging
        const gatherFactor = Math.min(1, Math.max(0, (t - 0.7) / 1.3));
        const numSlips = 10;

        for (let i = 0; i < numSlips; i++) {
          const angle = (i / numSlips) * Math.PI * 2;
          const initialDist = 140 + (i % 3) * 35;
          const currentDist = initialDist * (1 - gatherFactor);

          const px = cx + Math.cos(angle) * currentDist;
          const py = cy + Math.sin(angle) * currentDist * 0.6;
          const rot = (i * 0.35 - 1.2) * (1 - gatherFactor) + (i % 2 === 0 ? 0.02 : -0.02);

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(rot);

          // Paper drop shadow
          ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
          ctx.fillRect(-32, -22, 64, 44);

          // Cotton Ivory Paper Body
          const paperGrad = ctx.createLinearGradient(-35, -25, 35, 25);
          paperGrad.addColorStop(0, '#fdfcf7');
          paperGrad.addColorStop(1, '#f1ede0');
          ctx.fillStyle = paperGrad;
          ctx.fillRect(-35, -25, 70, 50);

          // Embossed texture stripes (blank document texture)
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.06)';
          ctx.lineWidth = 1.5;
          for (let line = -14; line <= 14; line += 7) {
            ctx.beginPath();
            ctx.moveTo(-25, line);
            ctx.lineTo(25, line);
            ctx.stroke();
          }

          // Subtle gold edge rim
          ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
          ctx.lineWidth = 1;
          ctx.strokeRect(-35, -25, 70, 50);

          ctx.restore();
        }
      } else if (t < 3.0) {
        // Stage 3: Geometric Sorting into 2 neat parallel stacks
        const alignFactor = (t - 2.0) / 1.0;
        const stackSpacing = 90 * (1 - alignFactor * 0.3);

        [-1, 1].forEach((dir) => {
          const stackX = cx + dir * stackSpacing;
          const stackY = cy;

          for (let s = 0; s < 5; s++) {
            ctx.save();
            ctx.translate(stackX + s * 1.5, stackY - s * 2.5);

            // Shadow
            ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
            ctx.fillRect(-45, -30, 90, 60);

            // Paper
            ctx.fillStyle = s === 4 ? '#fefdfa' : '#ece8db';
            ctx.fillRect(-45, -30, 90, 60);

            ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
            ctx.lineWidth = 1;
            ctx.strokeRect(-45, -30, 90, 60);

            // Stack label shimmer
            if (s === 4) {
              ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
              ctx.lineWidth = 1.5;
              for (let line = -18; line <= 18; line += 9) {
                ctx.beginPath();
                ctx.moveTo(-32, line);
                ctx.lineTo(32, line);
                ctx.stroke();
              }
            }

            ctx.restore();
          }
        });
      } else if (t < 4.5) {
        // Stage 4: Hero Reconciliation Interlock
        const lockProgress = (t - 3.0) / 1.5;
        const offset = Math.max(0, 60 * (1 - lockProgress));

        // Left stack sliding right
        ctx.save();
        ctx.translate(cx - offset, cy);
        ctx.fillStyle = '#f8f6ee';
        ctx.fillRect(-60, -40, 65, 80);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
        ctx.strokeRect(-60, -40, 65, 80);
        ctx.restore();

        // Right stack sliding left
        ctx.save();
        ctx.translate(cx + offset, cy);
        ctx.fillStyle = '#f3efe3';
        ctx.fillRect(-5, -40, 65, 80);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
        ctx.strokeRect(-5, -40, 65, 80);
        ctx.restore();

        // Glowing interlock seam
        if (lockProgress > 0.4) {
          const seamAlpha = Math.min(1, (lockProgress - 0.4) / 0.6);
          const seamGrad = ctx.createLinearGradient(cx, cy - 50, cx, cy + 50);
          seamGrad.addColorStop(0, 'rgba(212, 175, 55, 0)');
          seamGrad.addColorStop(0.5, `rgba(255, 230, 130, ${seamAlpha * 0.9})`);
          seamGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');

          ctx.strokeStyle = seamGrad;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy - 45);
          ctx.lineTo(cx, cy + 45);
          ctx.stroke();

          // Horizontal light flare
          ctx.fillStyle = `rgba(255, 240, 180, ${seamAlpha * 0.4})`;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 35, 4, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (t < 5.4) {
        // Stage 5: Statutory Audit & Optical Sweep
        const scanProgress = (t - 4.5) / 0.9;
        const scanX = cx - 70 + scanProgress * 140;

        // Unified Reconciled Stack
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(-70, -45, 140, 90);

        ctx.fillStyle = '#fdfbf7';
        ctx.fillRect(-75, -50, 150, 100);

        // Embossed grid
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.lineWidth = 1;
        for (let gx = -60; gx <= 60; gx += 20) {
          ctx.beginPath();
          ctx.moveTo(gx, -40);
          ctx.lineTo(gx, 40);
          ctx.stroke();
        }
        for (let gy = -35; gy <= 35; gy += 15) {
          ctx.beginPath();
          ctx.moveTo(-65, gy);
          ctx.lineTo(65, gy);
          ctx.stroke();
        }
        ctx.restore();

        // Optical Audit Beam
        const beamG = ctx.createLinearGradient(scanX - 15, cy - 60, scanX + 15, cy + 60);
        beamG.addColorStop(0, 'rgba(212, 175, 55, 0)');
        beamG.addColorStop(0.5, 'rgba(255, 235, 150, 0.75)');
        beamG.addColorStop(1, 'rgba(212, 175, 55, 0)');

        ctx.strokeStyle = beamG;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(scanX, cy - 55);
        ctx.lineTo(scanX, cy + 55);
        ctx.stroke();
      } else if (t < 6.5) {
        // Stage 6: The Statutory Approval Seal
        const sealProgress = Math.min(1, (t - 5.4) / 1.1);
        const sealY = cy - 80 * (1 - Math.min(1, sealProgress * 1.5));

        // Base document
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = '#fcfbf6';
        ctx.fillRect(-75, -50, 150, 100);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
        ctx.strokeRect(-75, -50, 150, 100);

        // Debossed impression on paper
        if (sealProgress > 0.6) {
          const debossAlpha = Math.min(1, (sealProgress - 0.6) / 0.4);
          ctx.strokeStyle = `rgba(180, 140, 40, ${debossAlpha * 0.7})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 26, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, 18, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(212, 175, 55, ${debossAlpha * 0.15})`;
          ctx.beginPath();
          ctx.arc(0, 0, 18, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // 3D Machined Brass Seal Head
        if (sealProgress < 0.95) {
          ctx.save();
          ctx.translate(cx, sealY);

          // Seal shadow
          ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
          ctx.beginPath();
          ctx.ellipse(0, 20, 32, 10, 0, 0, Math.PI * 2);
          ctx.fill();

          // Brass Head
          const brassGrad = ctx.createLinearGradient(-30, -30, 30, 30);
          brassGrad.addColorStop(0, '#f9e8a2');
          brassGrad.addColorStop(0.3, '#d4af37');
          brassGrad.addColorStop(0.7, '#aa820a');
          brassGrad.addColorStop(1, '#664d04');
          ctx.fillStyle = brassGrad;
          ctx.beginPath();
          ctx.arc(0, 0, 30, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#fff5c0';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Handle
          ctx.fillStyle = '#1c222d';
          ctx.fillRect(-8, -45, 16, 40);

          ctx.restore();
        }
      } else if (t < 7.6) {
        // Stage 7: Submission Stream (Origami Flight into Light)
        const flyProgress = (t - 6.5) / 1.1;
        const fx = cx + flyProgress * 120;
        const fy = cy - flyProgress * 90;
        const scale = 1 - flyProgress * 0.4;

        ctx.save();
        ctx.translate(fx, fy);
        ctx.scale(scale, scale);
        ctx.rotate(-0.35 * flyProgress);

        // Folded Geometric Envelope
        ctx.fillStyle = '#faf8f2';
        ctx.beginPath();
        ctx.moveTo(-45, -25);
        ctx.lineTo(45, -25);
        ctx.lineTo(0, 20);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#ede8dc';
        ctx.beginPath();
        ctx.moveTo(-45, -25);
        ctx.lineTo(0, 10);
        ctx.lineTo(45, -25);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(212, 175, 55, 0.6)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.restore();

        // Trailing particles
        for (let p = 0; p < 8; p++) {
          const px = fx - p * 15 + Math.sin(p + t) * 6;
          const py = fy + p * 10;
          ctx.fillStyle = `rgba(255, 230, 150, ${Math.max(0, 0.8 - p * 0.1)})`;
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (t < 8.7) {
        // Stage 8: Statutory Acknowledgement Token
        const dropProgress = Math.min(1, (t - 7.6) / 1.1);
        const cardY = cy - 40 * (1 - dropProgress);

        ctx.save();
        ctx.translate(cx, cardY);

        // Titanium Token Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(-65, -35, 130, 70);

        // Brushed Titanium Card Body
        const tiGrad = ctx.createLinearGradient(-60, -35, 60, 35);
        tiGrad.addColorStop(0, '#2f3847');
        tiGrad.addColorStop(0.5, '#445166');
        tiGrad.addColorStop(1, '#1e242e');
        ctx.fillStyle = tiGrad;
        ctx.fillRect(-60, -35, 120, 70);

        // Chamfered Gold Border
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-60, -35, 120, 70);

        // Geometric verification ring
        ctx.strokeStyle = 'rgba(255, 230, 150, 0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      } else {
        // Stage 9: Pristine Financial Clarity
        const finalSettle = (t - 8.7) / 1.3;

        ctx.save();
        ctx.translate(cx, cy);

        // Perfect Ordered File
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.fillRect(-80, -45, 160, 90);

        ctx.fillStyle = '#fdfcf8';
        ctx.fillRect(-80, -48, 160, 96);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-80, -48, 160, 96);

        // Brass Seal at Rest
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(45, 0, 20, 0, Math.PI * 2);
        ctx.stroke();

        // Titanium Token Resting Alongside
        ctx.fillStyle = '#343e4f';
        ctx.fillRect(-55, -20, 60, 40);
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.9)';
        ctx.strokeRect(-55, -20, 60, 40);

        ctx.restore();

        // Warm morning sunrays expanding
        const sunAlpha = Math.min(1, finalSettle);
        const sunGrad = ctx.createRadialGradient(
          width * 0.75,
          height * 0.3,
          20,
          width * 0.75,
          height * 0.3,
          width * 0.6
        );
        sunGrad.addColorStop(0, `rgba(255, 230, 160, ${sunAlpha * 0.25})`);
        sunGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, width, height);
      }
    };

    render();

    // Re-render when currentTime changes
    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [currentTime, progress]);

  return (
    <div className={`relative w-full h-full min-h-[360px] md:min-h-[480px] overflow-hidden rounded-2xl border border-white/10 ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090b10]/90 via-transparent to-transparent md:hidden" />
    </div>
  );
}
