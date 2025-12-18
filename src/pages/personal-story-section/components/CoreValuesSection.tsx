import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

import { Icon } from '@iconify/react';
import { CoreValue } from '../types';

interface CoreValuesSectionProps {
  values: CoreValue[];
}

const CoreValuesSection = ({ values }: CoreValuesSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['100px', '-100px']);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden color-block-secondary">
      {/* Section background with color block */}
      <div className="absolute inset-0 bg-secondary" />
      
      <motion.div 
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16"
        style={{ y }}
      >
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Core Values
          </h2>
          <p className="text-2xl handwritten text-white/90">
            What drives my work
          </p>
        </motion.div>

        {/* Values Grid with Stagger Animation */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values?.map((value, index) => (
            <motion.div
              key={value?.id}
              className="bg-white rounded-2xl p-8 shadow-lg card-hover"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            >
              <div className="flex flex-col h-full">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Icon 
                    icon={value?.icon || 'mdi:sparkles'} 
                    className="w-7 h-7 text-primary"
                  />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {value?.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed flex-grow">
                  {value?.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CoreValuesSection;