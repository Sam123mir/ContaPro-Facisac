import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const LibrosContables = () => {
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

  const libros = [
    { id: 'ventas', nombre: 'Registro de Ventas', codigo: '14.1' },
    { id: 'compras', nombre: 'Registro de Compras', codigo: '8.1' },
    { id: 'diario', nombre: 'Libro Diario', codigo: '5.1' },
    { id: 'mayor', nombre: 'Libro Mayor', codigo: '6.1' },
    { id: 'inventarios', nombre: 'Inventarios y Balances', codigo: '3.1' },
  ];

  const handleGenerarLibro = (libro) => {
    const cliente = clientes.find(c => c.id === selectedCliente);
    if (!cliente) {
        toast({ variant: 'destructive', title: "Error", description: "Por favor, selecciona un cliente." });
        return;
    }
    toast({
      title: "📊 Generando libro...",
      description: `Generando ${libro.nombre} para ${cliente.razonSocial} del periodo ${periodo}.`,
    });
  };

  const handleExportar = (libro) => {
    toast({
      title: "🚧 Función no implementada",
      description: "¡La exportación estará disponible pronto! 🚀",
    });
  };

  return (
    <Layout>
      <Helmet>
        <title>Libros Contables - Sistema de Contabilidad Perú</title>
        <meta name="description" content="Gestión de libros electrónicos contables según normativa SUNAT" />
      </Helmet>

      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-slate-900">Libros Contables</h1>
          <p className="text-slate-600 mt-2">Gestión de libros electrónicos según PLE - SUNAT</p>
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

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-xl shadow-lg border border-slate-200">
          <Tabs defaultValue="ventas" className="w-full">
            <div className="border-b border-slate-200 px-6 pt-6">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 gap-2">
                {libros.map((libro) => (
                  <TabsTrigger key={libro.id} value={libro.id} className="text-sm">
                    {libro.nombre}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {libros.map((libro) => (
              <TabsContent key={libro.id} value={libro.id} className="p-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">{libro.nombre}</h2>
                      <p className="text-slate-600 mt-1">Código PLE: {libro.codigo}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleGenerarLibro(libro)} className="bg-gradient-to-r from-blue-600 to-indigo-600">
                        <FileText className="w-4 h-4 mr-2" /> Generar .txt
                      </Button>
                      <Button variant="outline" onClick={() => handleExportar(libro)}>
                        <Download className="w-4 h-4 mr-2" /> Exportar
                      </Button>
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded-lg p-6">
                    <h3 className="font-semibold text-slate-900 mb-4">Vista Previa de Registros</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-4 py-3 text-left font-semibold text-slate-700">Fecha</th>
                            <th className="px-4 py-3 text-left font-semibold text-slate-700">Documento</th>
                            <th className="px-4 py-3 text-left font-semibold text-slate-700">Cliente/Proveedor</th>
                            <th className="px-4 py-3 text-right font-semibold text-slate-700">Monto</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                           {selectedCliente ? (
                            <>
                              <tr className="hover:bg-slate-50">
                                <td className="px-4 py-3">{periodo}-05</td>
                                <td className="px-4 py-3">F001-00123</td>
                                <td className="px-4 py-3">CLIENTE DE MUESTRA 1</td>
                                <td className="px-4 py-3 text-right">S/ 1,250.00</td>
                              </tr>
                              <tr className="hover:bg-slate-50">
                                <td className="px-4 py-3">{periodo}-08</td>
                                <td className="px-4 py-3">F001-00124</td>
                                <td className="px-4 py-3">OTRO CLIENTE SAC</td>
                                <td className="px-4 py-3 text-right">S/ 890.00</td>
                              </tr>
                            </>
                           ) : (
                            <tr>
                               <td colSpan="4" className="text-center py-8 text-slate-500">Selecciona un cliente para ver los registros.</td>
                            </tr>
                           )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </Layout>
  );
};

export default LibrosContables;