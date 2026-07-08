import React, { useEffect, useRef } from 'react';

export default function NoiseOverlay() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set small canvas for repeating grain pattern
    canvas.width = 120;
    canvas.height = 120;

    const imgData = ctx.createImageData(canvas.width, canvas.height);
    const buffer32 = new Uint32Array(imgData.data.buffer);
    let animId;

    const noise = () => {
      const len = buffer32.length;
      for (let i = 0; i < len; i++) {
        // Generate random opacity gray pixels
        const val = Math.floor(Math.random() * 255);
        // Combine val, val, val, alpha=18 (very faint grain overlay)
        buffer32[i] = (14 << 24) | (val << 16) | (val << 8) | val;
      }
      ctx.putImageData(imgData, 0, 0);
      animId = requestAnimationFrame(noise);
    };

    noise();

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <>
      {/* Repeating noise grain pattern */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[9996] pointer-events-none opacity-[0.25] mix-blend-overlay"
        style={{
          backgroundSize: '120px 120px',
        }}
      />
      {/* CRT Scanline Filter */}
      <div className="fixed inset-0 z-[9997] pointer-events-none opacity-[0.06] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px]" />
      {/* HUD Vignette shadow */}
      <div className="fixed inset-0 z-[9995] pointer-events-none box-shadow-[inset_0_0_100px_rgba(0,0,0,0.8),_inset_0_0_50px_rgba(0,243,255,0.02)]" />
    </>
  );
}
