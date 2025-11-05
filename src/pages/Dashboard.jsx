import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { 
  Users, 
  FileText, 
  TrendingUp, 
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock
} from 'lucide-react';
import Layout from '@/components/Layout';

const Dashboard = () => {
    const [stats, setStats] = useState([]);
    const [recentActivity, setRecentActivity] = useState([]);
    const [upcomingDeadlines, setUpcomingDeadlines] = useState([]);

    useEffect(() => {
        // Cargar datos de clientes para calcular estadísticas
        const clientes = JSON.parse(localStorage.getItem('clientes')) || [];
        const declaraciones = JSON.parse(localStorage.getItem('declaraciones')) || getInitialDeclaraciones();
        
        const clientesActivos = clientes.length;
        const declaracionesPendientes = declaraciones.filter(d => d.estado === 'pendiente').length;

        // Cronograma de vencimientos SUNAT (simplificado)
        const today = new Date('2025-11-04');
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();
        
        let deadlines = [];
        clientes.forEach(cliente => {
            if(cliente.ultimoDigito) {
                const ultimoDigito = parseInt(cliente.ultimoDigito);
                let diaVencimiento = 12 + Math.floor(ultimoDigito / 2);
                if (ultimoDigito === 0) diaVencimiento = 12;
                if (ultimoDigito === 1) diaVencimiento = 13;
                if ([8, 9].includes(ultimoDigito)) diaVencimiento = 17;

                // Ajustar si el día de vencimiento ya pasó este mes, mostrar el del siguiente mes.
                let dateVencimiento = new Date(currentYear, currentMonth, diaVencimiento);
                 if (dateVencimiento < today) {
                    dateVencimiento = new Date(currentYear, currentMonth + 1, diaVencimiento);
                }

                deadlines.push({
                    task: 'PDT 621 - IGV Renta',
                    client: cliente.razonSocial,
                    date: dateVencimiento.toISOString().split('T')[0]
                });
            }
        });
        
        deadlines.sort((a,b) => new Date(a.date) - new Date(b.date));
        setUpcomingDeadlines(deadlines.slice(0,3));

        setStats([
            { 
              icon: Users, 
              label: 'Clientes Activos', 
              value: clientesActivos, 
              change: '+3 este mes',
              color: 'from-blue-500 to-blue-600'
            },
            { 
              icon: FileText, 
              label: 'Declaraciones Pendientes', 
              value: declaracionesPendientes, 
              change: `Vencen pronto`,
              color: 'from-orange-500 to-orange-600'
            },
            { 
              icon: CheckCircle2, 
              label: 'Declaraciones Completadas', 
              value: declaraciones.filter(d => d.estado === 'presentado').length, 
              change: 'Este año',
              color: 'from-green-500 to-green-600'
            },
            { 
              icon: TrendingUp, 
              label: 'Ingresos del Mes', 
              value: `S/ ${clientes.reduce((acc, c) => acc + (parseFloat(c.pagosACobrar) || 0), 0).toLocaleString('es-PE')}`, 
              change: 'Facturación total',
              color: 'from-indigo-500 to-indigo-600'
            },
          ]);

        setRecentActivity([
            { 
              client: 'Empresa ABC SAC', 
              action: 'Declaración PDT 621 presentada', 
              time: 'Hace 2 horas',
              status: 'success'
            },
            { 
              client: 'Comercial XYZ EIRL', 
              action: 'Libro de ventas actualizado', 
              time: 'Hace 4 horas',
              status: 'info'
            },
            { 
              client: 'Servicios DEF SAC', 
              action: 'Pendiente: Declaración IGV', 
              time: 'Vence mañana',
              status: 'warning'
            },
          ]);

    }, []);

    const getInitialDeclaraciones = () => {
      const initial = [
          { id: '1', tipo: 'PDT 621 - IGV Renta', periodo: '2025-10', cliente: 'Empresa ABC SAC', vencimiento: '2025-11-12', estado: 'pendiente', monto: 'S/ 3,450' },
          { id: '2', tipo: 'PDT 621 - IGV Renta', periodo: '2025-09', cliente: 'Comercial XYZ EIRL', vencimiento: '2025-10-12', estado: 'presentado', monto: 'S/ 2,100' },
          { id: '3', tipo: 'PDT 0621 - Planilla Electrónica', periodo: '2025-10', cliente: 'Servicios DEF SAC', vencimiento: '2025-11-15', estado: 'pendiente', monto: 'S/ 5,670' },
      ];
      localStorage.setItem('declaraciones', JSON.stringify(initial));
      return initial;
  };
    
  return (
    <Layout>
      <Helmet>
        <title>Dashboard - ContaPro</title>
        <meta name="description" content="Panel de control principal para gestión contable en Perú" />
      </Helmet>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-2">Resumen de tu actividad contable.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-slate-600 mb-2">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
                    <p className="text-xs text-slate-500">{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">Actividad Reciente</h2>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'success' ? 'bg-green-500' :
                    activity.status === 'warning' ? 'bg-orange-500' :
                    'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{activity.client}</p>
                    <p className="text-sm text-slate-600">{activity.action}</p>
                    <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-6 h-6 text-orange-600" />
              <h2 className="text-xl font-bold text-slate-900">Próximos Vencimientos</h2>
            </div>
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 transition-colors border border-slate-200"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{deadline.task}</p>
                    <p className="text-sm text-slate-600">{deadline.client}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-orange-600">{new Date(deadline.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;