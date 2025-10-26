import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1629881544138-c45fc917eb81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXJiZXJzaG9wJTIwdmludGFnZSUyMGludGVyaW9yfGVufDF8fHx8MTc2MTQzNjA0MHww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Ambiente Premium',
    },
    {
      src: 'https://images.unsplash.com/photo-1758812818698-6ecd792a87da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwYmFyYmVyc2hvcCUyMGhlcml0YWdlJTIwc3R5bGV8ZW58MXx8fHwxNzYxNDM2MDQxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Estilo Clássico',
    },
    {
      src: 'https://images.unsplash.com/photo-1759134248487-e8baaf31e33e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzaG9wJTIwcHJvZmVzc2lvbmFsJTIwbW9kZXJufGVufDF8fHx8MTc2MTQzNjA0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Profissionalismo',
    },
    {
      src: 'https://images.unsplash.com/photo-1759134155377-4207d89b39ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW5zJTIwZ3Jvb21pbmclMjBsdXh1cnl8ZW58MXx8fHwxNzYxNDM2MDQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Grooming Premium',
    },
  ];

  return (
    <section id="galeria" className="py-24 md:py-32 bg-black relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white/60 text-sm uppercase tracking-wider mb-6 block"
          >
            Nosso Espaço
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white text-4xl md:text-5xl lg:text-6xl mb-4"
          >
            Conheça nossa barbearia
          </motion.h2>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto"
        >
          {images.map((image, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-2xl aspect-square"
            >
              {/* Image */}
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
              
              {/* Simple Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
            </motion.div>
          ))}
        </motion.div>

        {/* Address */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-white/40 text-sm">
            Rua Marquês de Caravelas, 18 • Jardim América • Chapecó-SC
          </p>
        </motion.div>
      </div>
    </section>
  );
}
