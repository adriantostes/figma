import { useState } from 'react';
import { Calendar, Users, TrendingUp, Clock, Filter, Search, ArrowLeft, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface DashboardPageProps {
  onNavigate: (section: string) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedDate, setSelectedDate] = useState('today');
  const [selectedLocation, setSelectedLocation] = useState('all');

  // Mock login
  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  // Mock data
  const stats = [
    { label: 'Agendamentos Hoje', value: '24', change: '+12%', icon: Calendar },
    { label: 'Clientes Atendidos', value: '18', change: '+8%', icon: Users },
    { label: 'Taxa de Ocupação', value: '87%', change: '+5%', icon: TrendingUp },
    { label: 'Tempo Médio', value: '42min', change: '-3min', icon: Clock },
  ];

  const appointments = [
    {
      id: '001',
      time: '09:00',
      client: 'Carlos Silva',
      service: 'Corte Premium',
      barber: 'Ricardo Santos',
      location: 'Jardins',
      status: 'confirmed',
      phone: '(11) 99999-0001',
    },
    {
      id: '002',
      time: '09:30',
      client: 'Pedro Oliveira',
      service: 'Barba Completa',
      barber: 'Felipe Martins',
      location: 'Itaim',
      status: 'confirmed',
      phone: '(11) 99999-0002',
    },
    {
      id: '003',
      time: '10:00',
      client: 'Lucas Almeida',
      service: 'Corte + Barba',
      barber: 'Ricardo Santos',
      location: 'Jardins',
      status: 'in-progress',
      phone: '(11) 99999-0003',
    },
    {
      id: '004',
      time: '10:30',
      client: 'Rafael Costa',
      service: 'Tratamento Capilar',
      barber: 'Lucas Oliveira',
      location: 'Vila Olímpia',
      status: 'confirmed',
      phone: '(11) 99999-0004',
    },
    {
      id: '005',
      time: '11:00',
      client: 'Bruno Santos',
      service: 'Corte Premium',
      barber: 'Felipe Martins',
      location: 'Itaim',
      status: 'completed',
      phone: '(11) 99999-0005',
    },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      confirmed: { label: 'Confirmado', className: 'bg-blue-100 text-blue-700' },
      'in-progress': { label: 'Em Atendimento', className: 'bg-yellow-100 text-yellow-700' },
      completed: { label: 'Concluído', className: 'bg-green-100 text-green-700' },
      cancelled: { label: 'Cancelado', className: 'bg-red-100 text-red-700' },
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.confirmed;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gold rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-black text-xl">RG</span>
            </div>
            <h1 className="mb-2 text-white">Painel Interno</h1>
            <p className="text-white/60">Acesso restrito à equipe Royal Gold</p>
          </div>

          <Card className="p-8 bg-white/5 border-white/10">
            <div className="space-y-4 mb-6">
              <div>
                <label className="text-white/80 mb-2 block">Email</label>
                <Input 
                  type="email" 
                  placeholder="seu.email@royalgold.com"
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
              <div>
                <label className="text-white/80 mb-2 block">Senha</label>
                <Input 
                  type="password" 
                  placeholder="••••••••"
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
            </div>

            <Button 
              onClick={handleLogin}
              className="w-full bg-gold text-black hover:bg-gold-light mb-4"
            >
              Entrar no Painel
            </Button>

            <Button
              variant="ghost"
              onClick={() => onNavigate('home')}
              className="w-full text-white/60 hover:text-gold"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao site
            </Button>
          </Card>

          <p className="text-white/40 text-center mt-6">
            Demo: clique em "Entrar no Painel" para visualizar
          </p>
        </div>
      </div>
    );
  }

  // Dashboard Screen
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-black text-white border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gold rounded-sm flex items-center justify-center">
                <span className="text-black">RG</span>
              </div>
              <div>
                <h2 className="text-white">Painel Interno</h2>
                <p className="text-white/60">Gestão de Agendamentos</p>
              </div>
            </div>
            <Button
              variant="ghost"
              onClick={() => setIsLoggedIn(false)}
              className="text-white/60 hover:text-gold"
            >
              Sair
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
                  </div>
                  <span className="text-green-600">{stat.change}</span>
                </div>
                <div className="text-3xl mb-1 text-black">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </Card>
            );
          })}
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  placeholder="Buscar por cliente, serviço ou barbeiro..."
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedDate} onValueChange={setSelectedDate}>
              <SelectTrigger className="lg:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Hoje</SelectItem>
                <SelectItem value="tomorrow">Amanhã</SelectItem>
                <SelectItem value="week">Esta Semana</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="lg:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Unidades</SelectItem>
                <SelectItem value="jardins">Jardins</SelectItem>
                <SelectItem value="itaim">Itaim</SelectItem>
                <SelectItem value="vila">Vila Olímpia</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Appointments List */}
        <Card>
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-black">Agendamentos</h3>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filtros
              </Button>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="text-center min-w-[60px]">
                      <div className="text-gold">{appointment.time}</div>
                      <div className="text-gray-400 text-sm">{appointment.id}</div>
                    </div>
                    <div>
                      <div className="text-black mb-1">{appointment.client}</div>
                      <div className="text-gray-600 mb-2">{appointment.phone}</div>
                      <div className="flex flex-wrap gap-2 text-sm">
                        <span className="text-gray-500">
                          <strong>Serviço:</strong> {appointment.service}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500">
                          <strong>Barbeiro:</strong> {appointment.barber}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500">
                          <strong>Local:</strong> {appointment.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(appointment.status)}
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
