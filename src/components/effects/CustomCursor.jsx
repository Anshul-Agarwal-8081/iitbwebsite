import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Motion values for high performance framer animations
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 20, stiffness: 250, mass: 0.5 };
  const trailX = useSpring(cursorX, springConfig);
  const trailY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    // Watch for hovering interactive items
    const handleMouseOver = (e) => {
      const target = e.target;
      // Check if target is clickable
      const isClickable = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.closest('.clickable') ||
        target.classList.contains('clickable') ||
        target.getAttribute('role') === 'button';

      setIsHovered(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Inner Dot cursor */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-white z-[10001] pointer-events-none mix-blend-difference -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
      {/* Spring outer trail */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border z-[10000] pointer-events-none -translate-x-1/2 -translate-y-1/2"
        animate={{
          width: isHovered ? 48 : 24,
          height: isHovered ? 48 : 24,
          borderColor: isHovered ? '#ff007f' : '#00f3ff',
          backgroundColor: isHovered ? 'rgba(255, 0, 127, 0.05)' : 'rgba(0, 243, 255, 0.0)',
          boxShadow: isHovered 
            ? '0 0 15px rgba(255, 0, 127, 0.3)' 
            : '0 0 10px rgba(0, 243, 255, 0.1)',
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25, mass: 0.1 }}
        style={{
          x: trailX,
          y: trailY,
        }}
      />
    </>
  );
}
