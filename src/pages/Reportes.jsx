import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { BarChart3, Download, TrendingUp, PieChart } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Reportes = () => {
  const { toast } = useToast();
  const [clientes, setClientes] = useState([]);
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [periodo, setPeriodo] = useState(new Date().toISOString().substring(0, 7));

  useEffect(() => {
    const stored = localStorage.getItem('clientes');
    if (stored) {
      const parsedClientes = JSON.parse(stored);
      setClientes(parsedClientes);
      if (parsedClientes.length > 0) {
        setSelectedCliente(parsedClientes[0].id);
      }
    }
  }, []);

  const reportes = [
    {
      id: '1',
      nombre: 'Estado de Resultados',
      descripcion: 'Reporte de ingresos y gastos del periodo',
      icon: BarChart3,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: '2',
      nombre: 'Balance General',
      descripcion: 'Situación financiera de la empresa',
      icon: PieChart,
      color: 'from-green-500 to-green-600'
    },
    {
      id: '3',
      nombre: 'Flujo de Caja',
      descripcion: 'Movimientos de efectivo del periodo',
      icon: TrendingUp,
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      id: '4',
      nombre: 'Análisis Tributario',
      descripcion: 'Resumen de obligaciones tributarias',
      icon: BarChart3,
      color: 'from-orange-500 to-orange-600'
    },
  ];

  const handleGenerarReporte = (reporte) => {
    const cliente = clientes.find(c => c.id === selectedCliente);
    if (!cliente) {
        toast({ variant: 'destructive', title: "Error", description: "Por favor, selecciona un cliente." });
        return;
    }
    toast({
      title: "📊 Generando reporte...",
      description: `Preparando ${reporte.nombre} para ${cliente.razonSocial} del periodo ${periodo}`,
    });
    setTimeout(() => {
      toast({
        title: "🚧 Función no implementada",
        description: "¡La descarga de reportes estará disponible pronto! 🚀",
      });
    }, 1500)
  };

  return (
    <Layout>
      <Helmet>
        <title>Reportes - Sistema de Contabilidad Perú</title>
        <meta name="description" content="Reportes financieros y tributarios" />
      </Helmet>

      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-slate-900">Reportes Financieros</h1>
          <p className="text-slate-600 mt-2">Genera reportes detallados para tus clientes</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Cliente</label>
              <Select value={selectedCliente} onValueChange={setSelectedCliente}>
                <SelectTrigger><SelectValue placeholder="Seleccionar cliente..." /></SelectTrigger>
                <SelectContent>
                  {clientes.map(c => <SelectItem key={c.id} value={c.id}>{c.razonSocial}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Periodo</label>
              <input type="month" value={periodo} onChange={(e) => setPeriodo(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg"/>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportes.map((reporte, index) => {
            const Icon = reporte.icon;
            return (
              <motion.div
                key={reporte.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 2) }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${reporte.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{reporte.nombre}</h3>
                    <p className="text-sm text-slate-600 mb-4">{reporte.descripcion}</p>
                    <Button
                      onClick={() => handleGenerarReporte(reporte)}
                      className="w-full bg-gradient-to-r from-slate-800 to-slate-900"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Generar Reporte
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default Reportes;