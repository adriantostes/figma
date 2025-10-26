import { Award, Users, Clock, Star } from 'lucide-react';
import { Button } from './ui/button';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import conceptImage from 'figma:asset/af19ef02ff1fd64d587bc3715f96ff20128c1d21.png';

interface ConceptProps {
  onNavigate: (section: string) => void;
}

export function Concept({ onNavigate }: ConceptProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { icon: Award, number: '8+', label: 'Anos de Experiência' },
    { icon: Users, number: '5000+', label: 'Clientes Satisfeitos' },
    { icon: Clock, number: '100%', label: 'Pontualidade' },
    { icon: Star, number: '5.0', label: 'Avaliação Média' },
  ];

  return (
    <section id="conceito" ref={ref} className="py-24 md:py-32 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px]" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,215,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,215,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 48 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-gold mb-8"
            />
            
            <motion.span 
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gold tracking-[0.2em] text-sm uppercase mb-6 block"
            >
              O Conceito Galileu's
            </motion.span>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-white text-4xl md:text-5xl lg:text-6xl mb-6"
            >
              Tradição que encontra a{' '}
              <span className="text-gold italic">modernidade</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-white/70 text-lg mb-8 leading-relaxed"
            >
              Na Galileu's Barbearia, unimos o clássico ao contemporâneo. Localizada no coração 
              do Jardim América em Chapecó, oferecemos uma experiência única com ambiente retrô, 
              produtos importados diferenciados e atendimento premium. Do visagismo ao acabamento 
              final, cada detalhe é pensado para destacar o melhor do seu estilo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mb-10"
            >
              <Button 
                onClick={() => onNavigate('agendar')}
                className="bg-gold text-black hover:bg-yellow-500 px-10 py-6 text-base rounded-full transition-all hover:scale-105 shadow-xl shadow-gold/30"
              >
                AGENDAR AGORA
              </Button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -3 }}
                    className="bg-white/5 backdrop-blur-sm border border-gold/20 p-5 rounded-xl hover:border-gold/40 hover:bg-white/10 transition-all group"
                  >
                    <Icon className="w-7 h-7 text-gold mb-3" strokeWidth={1.5} />
                    <div className="text-gold text-3xl mb-1">{stat.number}</div>
                    <div className="text-white/70 text-sm">{stat.label}</div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={conceptImage}
                alt="Galileu's Barbearia Interior"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Floating Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute -bottom-6 -left-6 bg-black border-2 border-gold p-6 rounded-xl backdrop-blur-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center">
                  <Star className="w-8 h-8 text-black fill-black" />
                </div>
                <div>
                  <div className="text-white text-2xl">Premium</div>
                  <div className="text-gold text-sm">Atendimento VIP</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
