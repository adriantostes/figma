import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface BookingPageProps {
  onNavigate: (section: string) => void;
}

export function BookingPage({ onNavigate }: BookingPageProps) {
  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-b from-black via-neutral-950 to-black border-b border-gold/20 py-12"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <Button
            variant="ghost"
            onClick={() => onNavigate('home')}
            className="text-gold hover:text-gold-light hover:bg-white/5 mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Voltar para o site
          </Button>
          
          <div className="max-w-4xl">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-gold mb-6"
            />
            <h1 className="text-white text-5xl md:text-6xl mb-6">
              Agende seu <span className="text-gold italic">horário</span>
            </h1>
            <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
              Reserve seu atendimento no App Barber. Escolha o serviço, profissional e horário ideal para você.
            </p>
          </div>
        </div>
      </motion.div>

      {/* App Barber Iframe */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="container mx-auto px-4 lg:px-8 py-12"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {/* Iframe Container */}
          <div className="relative w-full" style={{ paddingBottom: '120%', minHeight: '800px' }}>
            <iframe
              src="https://sites.appbarber.com.br/agendamento/galilleus"
              className="absolute top-0 left-0 w-full h-full"
              style={{ border: 'none' }}
              title="Agendamento App Barber - Galileu's Barbearia"
              allow="payment"
              loading="lazy"
            />
          </div>
        </div>

        {/* Info Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
            <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span className="text-white/70 text-sm">
              Agendamento seguro via App Barber
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
