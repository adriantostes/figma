import { useRef } from 'react';
import { Scissors, Sparkles, Droplet, Eye, Star, Wind } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services = [
    {
      icon: Scissors,
      name: 'Corte Premium',
      description: 'Corte personalizado com análise de visagismo e técnicas modernas para realçar seu estilo único',
      duration: '45 min',
    },
    {
      icon: Sparkles,
      name: 'Designer de Barba',
      description: 'Modelagem profissional da barba com acabamento perfeito e produtos premium',
      duration: '30 min',
    },
    {
      icon: Droplet,
      name: 'Barboterapia',
      description: 'Tratamento relaxante exclusivo com produtos importados e técnicas especializadas',
      duration: '60 min',
    },
    {
      icon: Eye,
      name: 'Pigmentação de Sobrancelha',
      description: 'Definição e preenchimento profissional para sobrancelhas marcantes',
      duration: '40 min',
    },
    {
      icon: Wind,
      name: 'Depilação Nariz e Orelha',
      description: 'Remoção delicada e higiênica com produtos especializados para máximo conforto',
      duration: '15 min',
    },
    {
      icon: Star,
      name: 'Combo Completo',
      description: 'Corte + Barba + Acabamento perfeito - A experiência completa Galileu\'s',
      duration: '75 min',
    },
  ];

  return (
    <section id="servicos" ref={ref} className="py-24 md:py-32 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/8 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '10s' }} />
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
            Nossos Serviços
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white text-4xl md:text-5xl lg:text-6xl mb-4"
          >
            Serviços <span className="text-gold italic">exclusivos</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-white/70 text-lg max-w-3xl mx-auto"
          >
            Do clássico ao moderno, cada serviço é uma experiência única
          </motion.p>
        </motion.div>

        {/* Services Grid with Image */}
        <div className="grid lg:grid-cols-2 gap-10 items-start mb-16">
          {/* Services Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid gap-5"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="bg-black border-l-2 border-gold p-6 rounded-lg transition-all group"
                >
                  <div className="flex items-start gap-5">
                    {/* Icon */}
                    <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-gold" strokeWidth={1.5} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-white text-lg mb-2">
                        {service.name}
                      </h3>
                      <p className="text-white/60 text-sm mb-3 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-gold"></div>
                        <span className="text-white/80 text-sm">{service.duration}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative rounded-2xl overflow-hidden h-full min-h-[600px] group"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwZ3Jvb21pbmclMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjE0MzUxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Serviços Premium Galileu's"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="absolute bottom-8 left-8 right-8 bg-black/80 backdrop-blur-xl border border-gold/30 p-6 rounded-xl"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-gold animate-pulse"></div>
                <span className="text-gold text-sm uppercase tracking-wider">Destaque</span>
              </div>
              <h3 className="text-white text-xl mb-2">Produtos Importados Premium</h3>
              <p className="text-white/70 text-sm">
                Utilizamos apenas produtos de alta qualidade importados para garantir os melhores resultados
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
