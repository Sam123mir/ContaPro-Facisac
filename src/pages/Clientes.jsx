import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Key, ExternalLink, DollarSign } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import ClienteDialog from '@/components/ClienteDialog';
import CredencialesDialog from '@/components/CredencialesDialog';

const Clientes = () => {
  const [clientes, setClientes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [credencialesOpen, setCredencialesOpen] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem('clientes');
    if (stored) {
      setClientes(JSON.parse(stored));
    } else {
      const initialClientes = [
        {
          id: '1',
          ruc: '20123456789',
          razonSocial: 'Empresa ABC SAC',
          regimenTributario: 'Mype Tributario',
          pagosACobrar: '800',
          email: 'contacto@empresaabc.com',
          telefono: '987654321',
          tieneCredenciales: true
        },
        {
          id: '2',
          ruc: '20987654321',
          razonSocial: 'Comercial XYZ EIRL',
          regimenTributario: 'Régimen General',
          pagosACobrar: '1200',
          email: 'info@comercialxyz.com',
          telefono: '912345678',
          tieneCredenciales: false
        }
      ];
      setClientes(initialClientes);
      localStorage.setItem('clientes', JSON.stringify(initialClientes));
    }
  }, []);

  const handleSaveCliente = (clienteData) => {
    let updatedClientes;
    const ultimoDigito = clienteData.ruc ? clienteData.ruc.slice(-1) : '';
    const dataToSave = { ...clienteData, ultimoDigito };

    if (selectedCliente) {
      updatedClientes = clientes.map(c => 
        c.id === selectedCliente.id ? { ...c, ...dataToSave } : c
      );
      toast({
        title: "✅ Cliente actualizado",
        description: "Los datos del cliente se actualizaron correctamente.",
      });
    } else {
      const newCliente = { ...dataToSave, id: Date.now().toString(), tieneCredenciales: false };
      updatedClientes = [...clientes, newCliente];
      toast({
        title: "✅ Cliente agregado",
        description: "El nuevo cliente se agregó correctamente.",
      });
    }
    setClientes(updatedClientes);
    localStorage.setItem('clientes', JSON.stringify(updatedClientes));
    setDialogOpen(false);
    setSelectedCliente(null);
  };

  const handleDeleteCliente = (id) => {
    const updatedClientes = clientes.filter(c => c.id !== id);
    setClientes(updatedClientes);
    localStorage.setItem('clientes', JSON.stringify(updatedClientes));
    toast({
      title: "🗑️ Cliente eliminado",
      description: "El cliente se eliminó correctamente.",
    });
  };

  const handleConectarSunat = (cliente) => {
    toast({
      title: "🔄 Conectando a SUNAT...",
      description: `Iniciando conexión automática para ${cliente.razonSocial}`,
    });
    setTimeout(() => {
      toast({
        title: "✅ Conexión exitosa",
        description: "Datos sincronizados correctamente desde SUNAT.",
      });
    }, 2000);
  };

  const filteredClientes = clientes.filter(c =>
    c.razonSocial.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.ruc.includes(searchTerm)
  );

  return (
    <Layout>
      <Helmet>
        <title>Clientes - Sistema de Contabilidad Perú</title>
        <meta name="description" content="Gestión de clientes y credenciales SUNAT" />
      </Helmet>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Clientes</h1>
            <p className="text-slate-600 mt-2">Gestiona tus clientes y sus credenciales</p>
          </div>
          <Button
            onClick={() => {
              setSelectedCliente(null);
              setDialogOpen(true);
            }}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          >
            <Plus className="w-5 h-5 mr-2" />
            Nuevo Cliente
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
        >
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar por RUC o razón social..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="space-y-4">
            {filteredClientes.map((cliente, index) => (
              <motion.div
                key={cliente.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.01 }}
                className="p-6 border border-slate-200 rounded-lg hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-slate-900">{cliente.razonSocial}</h3>
                      {cliente.tieneCredenciales && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                          Credenciales OK
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-2 text-sm text-slate-600">
                      <p><span className="font-semibold">RUC:</span> {cliente.ruc} <span className="font-bold text-blue-600">({cliente.ultimoDigito})</span></p>
                      <p><span className="font-semibold">Régimen:</span> {cliente.regimenTributario}</p>
                      <p className="flex items-center gap-1"><DollarSign className="w-3 h-3 text-green-600" /><span className="font-semibold">A Cobrar:</span> S/ {cliente.pagosACobrar}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleConectarSunat(cliente)}
                      className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-600"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        setSelectedCliente(cliente);
                        setCredencialesOpen(true);
                      }}
                      className="hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-600"
                    >
                      <Key className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        setSelectedCliente(cliente);
                        setDialogOpen(true);
                      }}
                      className="hover:bg-green-50 hover:text-green-600 hover:border-green-600"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDeleteCliente(cliente.id)}
                      className="hover:bg-red-50 hover:text-red-600 hover:border-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredClientes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">No se encontraron clientes</p>
            </div>
          )}
        </motion.div>
      </div>

      <ClienteDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        cliente={selectedCliente}
        onSave={handleSaveCliente}
      />

      <CredencialesDialog
        open={credencialesOpen}
        onOpenChange={setCredencialesOpen}
        cliente={selectedCliente}
      />
    </Layout>
  );
};

export default Clientes;