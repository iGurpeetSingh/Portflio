import { useEffect, useRef } from 'react';
import './HalftoneReveal.css';

export default function HalftoneReveal({
  src,
  alt = 'Portrait',
  className = '',
  cellSize = 5,
  revealRadius = 76,
}) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !ctx) return undefined;

    const image = new Image();
    image.decoding = 'async';
    image.src = src;
    let frame = 0;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let alive = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      if (!alive || !image.complete || !image.naturalWidth) return;
      ctx.clearRect(0, 0, width, height);
      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      const ox = (width - w) / 2;
      const oy = (height - h) / 2;
      const sample = document.createElement('canvas');
      sample.width = Math.max(1, Math.round(w));
      sample.height = Math.max(1, Math.round(h));
      const sampleCtx = sample.getContext('2d', { willReadFrequently: true });
      if (!sampleCtx) return;
      sampleCtx.drawImage(image, 0, 0, sample.width, sample.height);
      const pixels = sampleCtx.getImageData(0, 0, sample.width, sample.height).data;

      ctx.save();
      ctx.translate(ox, oy);
      for (let y = cellSize / 2; y < h; y += cellSize) {
        for (let x = cellSize / 2; x < w; x += cellSize) {
          const px = Math.min(sample.width - 1, Math.floor(x / w * sample.width));
          const py = Math.min(sample.height - 1, Math.floor(y / h * sample.height));
          const index = (py * sample.width + px) * 4;
          const r = pixels[index], g = pixels[index + 1], b = pixels[index + 2];
          const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
          const radius = Math.max(0.45, (1 - luminance) * cellSize * 0.48);
          ctx.beginPath();
          ctx.fillStyle = `rgb(${r} ${g} ${b})`;
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const pointer = pointerRef.current;
      if (pointer.active) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(pointer.x - ox, pointer.y - oy, revealRadius, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(image, 0, 0, w, h);
        ctx.restore();
      }
      ctx.restore();
    };

    const onMove = event => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true };
      draw();
    };
    const onLeave = () => {
      pointerRef.current.active = false;
      draw();
    };
    image.onload = draw;
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      image.onload = null;
    };
  }, [src, cellSize, revealRadius]);

  return (
    <div className={`halftone-reveal ${className}`} role="img" aria-label={alt}>
      <canvas ref={canvasRef} className="halftone-reveal-canvas" />
    </div>
  );
}
