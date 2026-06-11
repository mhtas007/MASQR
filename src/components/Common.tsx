import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className = "", id }: SectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`py-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full ${className}`}
    >
      {children}
    </motion.section>
  );
}

export function GlassCard({ children, className = "", key }: { children: ReactNode; className?: string; key?: any }) {
  return (
    <div key={key} className={`glass-card rounded-2xl p-6 md:p-8 hover:bg-white/[0.07] transition-all duration-500 glow-ambient ${className}`}>
      {children}
    </div>
  );
}
