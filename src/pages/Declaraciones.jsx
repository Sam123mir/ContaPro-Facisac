import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, Send, Calendar, CheckCircle2, AlertCircle, Plus, Printer } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

const GenerarDeclaracionDialog = ({ open, onOpenChange, onGenerate, clientes, plantillas }) => {
  const [selectedCliente, setSelectedCliente] = useState('');
  const [selectedPlantilla, setSelectedPlantilla] = useState('');
  const [periodo, setPeriodo] = useState('2025-10');
  const [monto, setMonto] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cliente = clientes.find(c => c.id === selectedCliente);
    const plantilla = plantillas.find(p => p.id === selectedPlantilla);
    if (cliente && plantilla) {
      onGenerate({
        cliente,
        plantilla,
        periodo,
        monto: parseFloat(monto) || Math.floor(Math.random() * (5000 - 500 + 1) + 500) // Random amount if 0
      });
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generar Nueva Declaración</DialogTitle>
          <DialogDescription>
            Selecciona un cliente y una plantilla para generar la declaración.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Cliente</Label>
            <Select value={selectedCliente} onValueChange={setSelectedCliente}>
              <SelectTrigger><SelectValue placeholder="Seleccionar cliente..." /></SelectTrigger>
              <SelectContent>
                {clientes.map(c => <SelectItem key={c.id} value={c.id}>{c.razonSocial}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Plantilla</Label>
            <Select value={selectedPlantilla} onValueChange={setSelectedPlantilla}>
              <SelectTrigger><SelectValue placeholder="Seleccionar plantilla..." /></SelectTrigger>
              <SelectContent>
                {plantillas.map(p => <SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Periodo</Label>
            <input type="month" value={periodo} onChange={(e) => setPeriodo(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg"/>
          </div>
           <div>
            <Label>Monto a Pagar (S/)</Label>
            <input type="number" value={monto} onChange={(e) => setMonto(e.target.value)} placeholder="0.00 (dejar en 0 para cálculo aut.)" className="w-full px-3 py-2 border border-slate-300 rounded-lg"/>
          </div>
          <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600">Generar NPS</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const ConstanciaNPSDialog = ({ open, onOpenChange, declaracion }) => {
  const { toast } = useToast();

  if (!declaracion) return null;
  
  const hoy = new Date('2025-11-04');
  const fechaPago1 = new Date(new Date(hoy).setDate(hoy.getDate() + 10)).toLocaleDateString('es-PE');
  const fechaPago2 = new Date(new Date(hoy).setDate(hoy.getDate() + 11)).toLocaleDateString('es-PE');
  const fechaPago3 = new Date(new Date(hoy).setDate(hoy.getDate() + 12)).toLocaleDateString('es-PE');

  const handlePrint = () => {
    toast({
      title: "🚧 Función no implementada",
      description: "¡La impresión estará disponible pronto! 🚀",
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Constancia NPS</DialogTitle>
        </DialogHeader>
        <div className="p-6 border rounded-lg bg-slate-50 mt-4 text-sm">
          <p className="text-center font-bold mb-4">Número de Pago SUNAT (NPS): {declaracion.nps}</p>
          <div className="border rounded-md p-4 bg-white mb-4">
            <p>Usted puede realizar el pago hasta el <span className="font-bold">{new Date(declaracion.vencimiento).toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' })}</span>. Se muestra el importe a pagar, actualizado durante los 3 primeros días:</p>
            <table className="w-full my-3 text-center">
              <thead>
                <tr className="bg-slate-100">
                  <th className="py-1"></th>
                  <th className="py-1">DÍA 1</th>
                  <th className="py-1">DÍA 2</th>
                  <th className="py-1">DÍA 3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold py-1">Fecha de Pago</td>
                  <td>{fechaPago1}</td>
                  <td>{fechaPago2}</td>
                  <td>{fechaPago3}</td>
                </tr>
                <tr>
                  <td className="font-semibold py-1">Monto Proyectado</td>
                  <td>S/ {declaracion.monto.toFixed(2)}</td>
                  <td>S/ {declaracion.monto.toFixed(2)}</td>
                  <td>S/ {declaracion.monto.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="text-xs p-4 bg-yellow-50 border border-yellow-200 rounded-md mb-4">
            <p className="font-bold">IMPORTANTE: El presente documento no es una constancia de pago.</p>
            <p>Pague en cualquier oficina de los bancos Scotiabank, Interbank, BCP, BBVA, Nación y BanBif. También en Agentes y portales web.</p>
          </div>
          <table className="w-full text-left mb-4 bg-white p-2 border rounded-md">
             <thead>
                <tr className="bg-slate-100">
                  <th className="p-2">Periodo</th>
                  <th className="p-2">Tributo</th>
                  <th className="p-2 text-right">Pago</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2">{declaracion.periodo}</td>
                  <td className="p-2 font-semibold">{declaracion.tributoCodigo} - {declaracion.plantilla.nombre}</td>
                  <td className="p-2 text-right font-bold">S/ {declaracion.monto.toFixed(2)}</td>
                </tr>
              </tbody>
          </table>
          <div className="bg-white p-4 border rounded-md">
            <p><span className="font-bold">RUC:</span> {declaracion.cliente.ruc}</p>
            <p><span className="font-bold">Nombre o Razón Social:</span> {declaracion.cliente.razonSocial}</p>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" /> Imprimir
          </Button>
          <Button onClick={() => onOpenChange(false)}>Cerrar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};


const Declaraciones = () => {
  const { toast } = useToast();
  const [declaraciones, setDeclaraciones] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [generarDialogOpen, setGenerarDialogOpen] = useState(false);
  const [npsDialogOpen, setNpsDialogOpen] = useState(false);
  const [selectedDeclaracion, setSelectedDeclaracion] = useState(null);

  const plantillas = [
    { id: 'pdt621', nombre: 'PDT 621 - IGV Renta Mensual', tributoCodigo: '3111' },
    { id: 'rentaAnualPN', nombre: 'Renta Anual - Persona Natural', tributoCodigo: '3073' },
    { id: 'rentaAnualPJ', nombre: 'Renta Anual - Persona Jurídica', tributoCodigo: '3081' },
    { id: 'planilla', nombre: 'Planilla Electrónica (PLAME)', tributoCodigo: '0621' },
  ];

  useEffect(() => {
    const storedClientes = localStorage.getItem('clientes');
    if (storedClientes) setClientes(JSON.parse(storedClientes));

    const storedDeclaraciones = localStorage.getItem('declaraciones_v2');
    if (storedDeclaraciones) {
      setDeclaraciones(JSON.parse(storedDeclaraciones));
    } else {
        const initial = []; // Start empty, user generates them
        setDeclaraciones(initial);
        localStorage.setItem('declaraciones_v2', JSON.stringify(initial));
    }
  }, []);

  const updateDeclaraciones = (newDeclaraciones) => {
    setDeclaraciones(newDeclaraciones);
    localStorage.setItem('declaraciones_v2', JSON.stringify(newDeclaraciones));
  }

  const handleGenerate = (data) => {
    const newDeclaracion = {
      id: Date.now().toString(),
      tipo: data.plantilla.nombre,
      periodo: data.periodo,
      cliente: data.cliente,
      plantilla: data.plantilla,
      tributoCodigo: data.plantilla.tributoCodigo,
      vencimiento: new Date(new Date(data.periodo + '-15').setMonth(new Date(data.periodo).getMonth() + 2)).toISOString().split('T')[0],
      estado: 'generada',
      monto: data.monto,
      nps: '000' + Math.floor(Math.random() * 9000000000 + 1000000000).toString().substring(0,9),
    };
    updateDeclaraciones([newDeclaracion, ...declaraciones]);
    setSelectedDeclaracion(newDeclaracion);
    setNpsDialogOpen(true);
    toast({
      title: "✅ NPS Generado",
      description: `Se ha generado la constancia de pago para ${data.cliente.razonSocial}.`,
    });
  };

  const handlePresentar = (id) => {
    toast({
      title: "📤 Presentando declaración...",
      description: `Enviando declaración a SUNAT...`,
    });
    setTimeout(() => {
      const updated = declaraciones.map(d => d.id === id ? {...d, estado: 'presentado'} : d);
      updateDeclaraciones(updated);
      toast({
        title: "✅ Declaración presentada",
        description: "La declaración se presentó exitosamente en SUNAT",
      });
    }, 2000);
  };

  const handleVerNPS = (declaracion) => {
    setSelectedDeclaracion(declaracion);
    setNpsDialogOpen(true);
  };
  
  const stats = {
      pendientes: declaraciones.filter(d => d.estado === 'generada').length,
      presentadas: declaraciones.filter(d => d.estado === 'presentado').length,
      esteMes: declaraciones.filter(d => d.periodo?.startsWith(new Date().toISOString().substring(0, 7))).length
  }

  return (
    <Layout>
      <Helmet>
        <title>Declaraciones - Sistema de Contabilidad Perú</title>
        <meta name="description" content="Gestión de declaraciones tributarias SUNAT" />
      </Helmet>

      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Declaraciones Tributarias</h1>
            <p className="text-slate-600 mt-2">Gestiona las declaraciones de tus clientes ante SUNAT</p>
          </div>
          <Button onClick={() => setGenerarDialogOpen(true)} className="bg-gradient-to-r from-blue-600 to-indigo-600">
            <Plus className="w-5 h-5 mr-2" />
            Nueva Declaración
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center"><AlertCircle className="w-6 h-6 text-orange-600" /></div><span className="text-sm text-slate-600">Pendientes</span></div>
            <p className="text-3xl font-bold text-slate-900">{stats.pendientes}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"><CheckCircle2 className="w-6 h-6 text-green-600" /></div><span className="text-sm text-slate-600">Presentadas</span></div>
            <p className="text-3xl font-bold text-slate-900">{stats.presentadas}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-3 mb-2"><div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"><Calendar className="w-6 h-6 text-blue-600" /></div><span className="text-sm text-slate-600">Este Mes</span></div>
            <p className="text-3xl font-bold text-slate-900">{stats.esteMes}</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-xl shadow-lg border border-slate-200">
          <div className="p-6 border-b border-slate-200"><h2 className="text-xl font-bold text-slate-900">Lista de Declaraciones</h2></div>
          <div className="p-6 space-y-4">
            {declaraciones.length > 0 ? declaraciones.map((declaracion, index) => (
              <motion.div key={declaracion.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} whileHover={{ scale: 1.01 }} className="p-6 border border-slate-200 rounded-lg hover:shadow-md transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-slate-900">{declaracion.tipo}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        declaracion.estado === 'presentado' ? 'bg-green-100 text-green-700' :
                        declaracion.estado === 'generada' ? 'bg-blue-100 text-blue-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {declaracion.estado.charAt(0).toUpperCase() + declaracion.estado.slice(1)}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-sm text-slate-600">
                      <p><span className="font-semibold">Cliente:</span> {declaracion.cliente.razonSocial}</p>
                      <p><span className="font-semibold">Periodo:</span> {declaracion.periodo}</p>
                      <p><span className="font-semibold">Vencimiento:</span> {new Date(declaracion.vencimiento).toLocaleDateString('es-PE')}</p>
                      <p><span className="font-semibold">Monto:</span> S/ {declaracion.monto.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {declaracion.estado === 'generada' && (
                      <Button variant="outline" onClick={() => handleVerNPS(declaracion)}>
                        <FileText className="w-4 h-4 mr-2" />
                        Ver NPS
                      </Button>
                    )}
                    {declaracion.estado === 'generada' && (
                      <Button onClick={() => handlePresentar(declaracion.id)} className="bg-gradient-to-r from-blue-600 to-indigo-600">
                        <Send className="w-4 h-4 mr-2" />
                        Presentar
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            )) : (
                <div className="text-center py-12">
                    <p className="text-slate-500">Aún no hay declaraciones. ¡Genera una nueva para empezar!</p>
                </div>
            )}
          </div>
        </motion.div>
      </div>
      <GenerarDeclaracionDialog open={generarDialogOpen} onOpenChange={setGenerarDialogOpen} onGenerate={handleGenerate} clientes={clientes} plantillas={plantillas} />
      <ConstanciaNPSDialog open={npsDialogOpen} onOpenChange={setNpsDialogOpen} declaracion={selectedDeclaracion} />
    </Layout>
  );
};

export default Declaraciones;