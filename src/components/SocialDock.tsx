import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from 'motion/react';
import { Instagram, Linkedin, Facebook, MessageCircle } from 'lucide-react';

function DockIcon({
  mouseX,
  href,
  ariaLabel,
  className,
  children,
}: {
  mouseX: MotionValue;
  href: string;
  ariaLabel: string;
  className: string;
  children: (scale: MotionValue<number>) => React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return typeof val === "number" ? val - bounds.x - bounds.width / 2 : 0;
  });

  // Calculate width from 40 to 64 based on distance
  const widthSync = useTransform(distance, [-100, 0, 100], [40, 64, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 200, damping: 15 });
  
  // Calculate a scale value to pass to children (from 1 to 1.5)
  const scaleSync = useTransform(distance, [-100, 0, 100], [1, 1.5, 1]);
  const scale = useSpring(scaleSync, { mass: 0.1, stiffness: 200, damping: 15 });

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      style={{ width, height: width }}
      className={`relative flex items-center justify-center rounded-full border border-white/8 bg-white/[0.02] backdrop-blur-sm transition-colors duration-300 ${className}`}
    >
      {children(scale)}
    </motion.a>
  );
}

export function SocialDock() {
  const mouseX = useMotionValue(Infinity);

  return (
    <div 
      className="flex items-center gap-3.5 h-[80px] -ml-2 pl-2"
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
    >
      <DockIcon
        mouseX={mouseX}
        href="https://www.instagram.com/neyza.xyz?igsh=MTd0bnY5Mm5udDU5MQ=="
        ariaLabel="Visit our Instagram page"
        className="text-[#A7A7A7] hover:text-white hover:border-[#c479ff] hover:bg-[#c479ff] hover:shadow-[0_0_12px_rgba(196,121,255,0.4)]"
      >
        {(scale) => (
          <motion.div style={{ scale }}>
            <Instagram className="w-4.5 h-4.5" />
          </motion.div>
        )}
      </DockIcon>

      <DockIcon
        mouseX={mouseX}
        href="https://www.linkedin.com/company/neyza.xyz/?viewAsMember=true"
        ariaLabel="Visit our LinkedIn page"
        className="text-[#A7A7A7] hover:text-white hover:border-[#0048ff] hover:bg-[#0048ff] hover:shadow-[0_0_12px_rgba(0,72,255,0.4)]"
      >
        {(scale) => (
          <motion.div style={{ scale }}>
            <Linkedin className="w-4.5 h-4.5" />
          </motion.div>
        )}
      </DockIcon>

      <DockIcon
        mouseX={mouseX}
        href="https://www.facebook.com/share/1Bo92Fw92E/"
        ariaLabel="Visit our Facebook page"
        className="text-[#A7A7A7] hover:text-white hover:border-[#1877F2] hover:bg-[#1877F2] hover:shadow-[0_0_12px_rgba(24,119,242,0.4)]"
      >
        {(scale) => (
          <motion.div style={{ scale }}>
            <Facebook className="w-4.5 h-4.5" />
          </motion.div>
        )}
      </DockIcon>

      <DockIcon
        mouseX={mouseX}
        href="#"
        ariaLabel="Visit our X page"
        className="text-[#A7A7A7] hover:text-white hover:border-white/50 hover:bg-white/10 hover:shadow-[0_0_12px_rgba(255,255,255,0.4)]"
      >
        {(scale) => (
          <motion.div style={{ scale }}>
            <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </motion.div>
        )}
      </DockIcon>

      <DockIcon
        mouseX={mouseX}
        href="https://wa.me/message/5NDBWD4SQBYEH1"
        ariaLabel="Chat with us on WhatsApp"
        className="text-[#A7A7A7] hover:text-white hover:border-[#25D366] hover:bg-[#25D366] hover:shadow-[0_0_12px_rgba(37,211,102,0.4)]"
      >
        {(scale) => (
          <motion.div style={{ scale }}>
            <MessageCircle className="w-4.5 h-4.5" />
          </motion.div>
        )}
      </DockIcon>
    </div>
  );
}
