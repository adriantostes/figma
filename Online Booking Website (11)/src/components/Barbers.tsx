import { useRef } from 'react';
import { Instagram } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Barbers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const barbers = [
    {
      name: 'Rafael Galileu',
      role: 'Barbeiro & Fundador',
      specialty: 'Especialista em cortes clássicos e visagismo',
      image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwZ3Jvb21pbmclMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjE0MzUxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      instagram: '@rafael.galileu',
    },
    {
      name: 'Lucas Martins',
      role: 'Barbeiro Premium',
      specialty: 'Master em barba designer e barboterapia',
      image: 'https://images.unsplash.com/photo-1732314287829-f1da598a5b77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzdHlsaW5nJTIwaGFpciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjE0MzUxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      instagram: '@lucas.barber',
    },
    {
      name: 'Pedro Silva',
      role: 'Barbeiro Especialista',
      specialty: 'Expert em cortes modernos e pigmentação',
      image: 'https://images.unsplash.com/photo-1549663369-22ac6b052faf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBjdXR0aW5nJTIwZmFkZSUyMG1vZGVybnxlbnwxfHx8fDE3NjE0MzUxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      instagram: '@pedro.cuts',
    },
  ];

  return (
    <section id="barbeiros" ref={ref} className="py-24 md:py-32 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/8 rounded-full blur-[100px]" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,215,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,215,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6"
          />
          
          <motion.span 
            initial={{ opacity: 0, letterSpacing: '0.4em' }}
            animate={isInView ? { opacity: 1, letterSpacing: '0.2em' } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-gold text-sm uppercase mb-6 block tracking-[0.2em]"
          >
            Nossa Equipe
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white text-4xl md:text-5xl lg:text-6xl mb-4"
          >
            Os melhores <span className="text-gold italic">barbeiros</span> de Chapecó
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-white/70 text-lg max-w-3xl mx-auto"
          >
            Profissionais especializados em transformar seu visual
          </motion.p>
        </motion.div>

        {/* Barbers Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {barbers.map((barber, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-gold/20 hover:border-gold/40 rounded-2xl overflow-hidden transition-all"
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={barber.image}
                  alt={barber.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                
                {/* Instagram Button */}
                <motion.a
                  href={`https://instagram.com/${barber.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm border border-gold/30 hover:border-gold hover:bg-gold/20 rounded-full flex items-center justify-center transition-all"
                >
                  <Instagram className="w-5 h-5 text-white" />
                </motion.a>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-white text-xl mb-1">{barber.name}</h3>
                <p className="text-gold text-sm mb-3">{barber.role}</p>
                
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {barber.specialty}
                </p>

                <div className="flex items-center gap-2 text-white/40 text-sm">
                  <Instagram className="w-4 h-4" />
                  <span>{barber.instagram}</span>
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
