import React, { useRef } from 'react';
import { motion } from 'motion/react';

export default function Test() {
  const carouselRef = useRef(null);

  return (
    <div ref={carouselRef} style={{ width: '300px', overflow: 'hidden' }}>
      <motion.div 
        drag="x" 
        dragConstraints={carouselRef}
        style={{ display: 'flex', width: '600px' }}
      >
        <div style={{ width: '200px' }}>1</div>
        <div style={{ width: '200px' }}>2</div>
        <div style={{ width: '200px' }}>3</div>
      </motion.div>
    </div>
  )
}
