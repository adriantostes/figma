import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { MapPin, Clock, Phone, Navigation, Instagram } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

interface LocationsProps {
  onNavigate: (section: string) => void;
}

export function Locations({ onNavigate }: LocationsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="unidades" ref={ref} className="py-32 bg-black relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <motion.div 
            initial={{ width: 0 }}
            animate={isInView ? { width: 48 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gold mb-8"
          />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <span className="text-gold tracking-[0.2em] text-sm uppercase mb-6 block">Nossa Unidade</span>
              <h2 className="text-white text-4xl md:text-5xl lg:text-6xl">
                Visite nosso <span className="text-gold italic">espaço</span>
              </h2>
            </div>
            <Button 
              onClick={() => onNavigate('agendar')}
              className="bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-black self-start rounded-full px-10 py-6 transition-all hover:scale-105"
            >
              AGENDAR VISITA
            </Button>
          </div>
        </motion.div>

        {/* Location Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-4 h-[600px]">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative rounded-2xl overflow-hidden"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1629881544138-c45fc917eb81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXJiZXJzaG9wJTIwdmludGFnZSUyMGludGVyaW9yfGVufDF8fHx8MTc2MTQzNjA0MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Interior Galileu's 1"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative rounded-2xl overflow-hidden"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758812818698-6ecd792a87da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwYmFyYmVyc2hvcCUyMGhlcml0YWdlJTIwc3R5bGV8ZW58MXx8fHwxNzYxNDM2MDQxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Interior Galileu's 2"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative rounded-2xl overflow-hidden col-span-2"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759134248487-e8baaf31e33e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzaG9wJTIwcHJvZmVzc2lvbmFsJTIwbW9kZXJufGVufDF8fHx8MTc2MTQzNjA0Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Interior Galileu's 3"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
          </div>

          {/* Location Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <h3 className="text-white text-2xl md:text-3xl mb-8">
                Galileu's Barbearia
                <br />
                <span className="text-gold text-xl md:text-2xl">Chapecó - SC</span>
              </h3>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 border border-white/20 group-hover:border-gold flex items-center justify-center rounded-lg transition-colors flex-shrink-0">
                    <MapPin className="w-6 h-6 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-white/90 text-lg">Rua Marquês de Caravelas, 18</p>
                    <p className="text-white/60">Jardim América, Chapecó - SC</p>
                    <p className="text-white/60 text-sm">CEP 89813-280</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 border border-white/20 group-hover:border-gold flex items-center justify-center rounded-lg transition-colors">
                    <Phone className="w-6 h-6 text-gold" strokeWidth={1.5} />
                  </div>
                  <a href="tel:+5549988329351" className="text-white/90 text-lg hover:text-gold transition-colors">
                    (49) 98832-9351
                  </a>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 border border-white/20 group-hover:border-gold flex items-center justify-center rounded-lg transition-colors flex-shrink-0">
                    <Clock className="w-6 h-6 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-white/90 text-lg mb-2">Horário de Funcionamento</p>
                    <p className="text-white/60">Terça a Sábado</p>
                    <p className="text-white/60">9:00 - 12:00 • 13:20 - 20:40</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 border border-white/20 group-hover:border-gold flex items-center justify-center rounded-lg transition-colors">
                    <Instagram className="w-6 h-6 text-gold" strokeWidth={1.5} />
                  </div>
                  <a 
                    href="https://instagram.com/galilleus_barbearia" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 text-lg hover:text-gold transition-colors"
                  >
                    @galilleus_barbearia
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => window.open('https://maps.google.com/?q=Rua+Marquês+de+Caravelas,+18,+Chapecó', '_blank')}
                className="bg-gold text-black hover:bg-yellow-500 rounded-full px-8 py-6 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <Navigation className="w-5 h-5" />
                Ver no Mapa
              </Button>
              
              <Button 
                onClick={() => window.open('https://wa.me/5549988329351', '_blank')}
                className="bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-black rounded-full px-8 py-6 transition-all hover:scale-105"
              >
                WhatsApp
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
