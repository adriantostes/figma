import { Button } from './ui/button';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import heroImage from 'figma:asset/5437750640ea29f8087cc2683aab4e54effd1249.png';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 0.7]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroImage}
          alt="Galileu's Barbearia"
          className="w-full h-[120%] object-cover"
        />
        {/* Elegant Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="container mx-auto px-4 lg:px-8 relative z-10 text-center pt-24 pb-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          {/* Location Badge - CENTERED ABOVE LOGO */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm border border-white/20 tracking-wide">
              CHAPECÓ-SC
            </div>
          </motion.div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-10"
          >
            <motion.img 
              src="https://raw.githubusercontent.com/user-attachments/assets/6a6cbbb3-a001-dba9-924c-56a6afb36e6c"
              alt="Galileu's Barbearia"
              className="h-24 md:h-32 w-auto mx-auto"
              animate={{
                filter: [
                  'drop-shadow(0 0 15px rgba(255, 215, 0, 0.3))',
                  'drop-shadow(0 0 25px rgba(255, 215, 0, 0.5))',
                  'drop-shadow(0 0 15px rgba(255, 215, 0, 0.3))',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  const textLogo = document.createElement('div');
                  textLogo.className = 'flex flex-col items-center mb-10';
                  textLogo.innerHTML = `
                    <span class="text-4xl md:text-5xl tracking-tight text-white mb-2">Galileu's</span>
                    <span class="text-base md:text-lg tracking-[0.3em] text-gold uppercase">Barbearia</span>
                  `;
                  parent.appendChild(textLogo);
                }
              }}
            />
          </motion.div>

          {/* Main Title */}
          <h1 className="mb-6 tracking-tight">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="block text-4xl md:text-6xl lg:text-7xl text-white mb-3"
            >
              Barbearia clássica
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="block text-4xl md:text-6xl lg:text-7xl text-white"
            >
              para o homem{' '}
              <span className="text-gold italic">moderno</span>
            </motion.span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-white/90 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed px-4"
          >
            Atendimento premium, ambiente retrô e produtos importados diferenciados.
            <br />
            Seu estilo merece o melhor cuidado.
          </motion.p>

          {/* CTA Button - Solid Gold */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mb-8"
          >
            <Button 
              onClick={() => onNavigate('agendar')}
              className="bg-gold text-black hover:bg-yellow-500 px-16 py-6 text-base md:text-lg rounded-full shadow-2xl shadow-gold/30 hover:shadow-gold/50 transition-all hover:scale-105"
            >
              Agendar Agora
            </Button>
          </motion.div>

          {/* Small Text Below Button */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="text-white/60 text-sm uppercase tracking-wider"
          >
            Role para descobrir
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent z-10" />
    </section>
  );
}
