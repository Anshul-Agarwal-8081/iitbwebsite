import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import audioSynth from '../../utils/audioSynth';

export default function MagneticButton({ 
  children, 
  className = '', 
  range = 40, // Distance of pull
  onClick 
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    // Inside range? Pull towards cursor, otherwise reset
    const distance = Math.hypot(distanceX, distanceY);
    if (distance < range) {
      // Scale dynamic pull based on distance
      const power = (range - distance) / range;
      setPosition({ 
        x: distanceX * 0.45 * power, 
        y: distanceY * 0.45 * power 
      });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    audioSynth.playClick();
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.2 }}
      className={`inline-block cursor-none ${className}`}
    >
      {children}
    </motion.div>
  );
}
