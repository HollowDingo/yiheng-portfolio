'use client';

import { motion } from 'framer-motion';

const shapes = [
  { size: 60, x: '10%', y: '20%', duration: 8, delay: 0 },
  { size: 80, x: '80%', y: '30%', duration: 10, delay: 1 },
  { size: 40, x: '20%', y: '70%', duration: 12, delay: 2 },
  { size: 100, x: '70%', y: '80%', duration: 9, delay: 0.5 },
  { size: 50, x: '50%', y: '50%', duration: 11, delay: 1.5 },
];

export default function FloatingShapes() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: shape.x,
            top: shape.y,
            width: shape.size,
            height: shape.size,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: 'easeInOut',
          }}
        >
          <div
            className="w-full h-full border-2 rounded-lg"
            style={{
              borderColor: i % 2 === 0 ? 'rgba(0, 245, 255, 0.3)' : 'rgba(181, 55, 242, 0.3)',
              background: `linear-gradient(135deg, ${
                i % 2 === 0 ? 'rgba(0, 245, 255, 0.1)' : 'rgba(181, 55, 242, 0.1)'
              }, transparent)`,
              backdropFilter: 'blur(10px)',
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

