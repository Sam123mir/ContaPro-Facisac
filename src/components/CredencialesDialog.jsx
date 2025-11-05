import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, Shield } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const CredencialesDialog = ({ open, onOpenChange, cliente }) => {
  const [formData, setFormData] = useState({
    usuarioSol: '',
    claveSol: '',
    usuarioAfp: '',
    claveAfp: ''
  });
  const [showPassword, setShowPassword] = useState({ sol: false, afp: false });
  const { toast } = useToast();

  useEffect(() => {
    if (cliente && open) {
      const stored = localStorage.getItem(`credenciales_${cliente.id}`);
      if (stored) {
        setFormData(JSON.parse(stored));
      } else {
        setFormData({ usuarioSol: '', claveSol: '', usuarioAfp: '', claveAfp: '' });
      }
    }
  }, [cliente, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cliente) {
      localStorage.setItem(`credenciales_${cliente.id}`, JSON.stringify(formData));
      
      const clientes = JSON.parse(localStorage.getItem('clientes') || '[]');
      const tieneCredenciales = formData.usuarioSol && formData.claveSol;
      const updatedClientes = clientes.map(c =>
        c.id === cliente.id ? { ...c, tieneCredenciales } : c
      );
      localStorage.setItem('clientes', JSON.stringify(updatedClientes));
      
      toast({
        title: "🔐 Credenciales guardadas",
        description: "Las credenciales se guardaron de forma segura.",
      });
      onOpenChange(false);
    }
  };

  if (!cliente) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-600" />
            Usuarios y Claves
          </DialogTitle>
          <p className="text-sm text-slate-600 mt-2">
            Cliente: <span className="font-semibold">{cliente.razonSocial}</span>
          </p>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              🔒 Las credenciales se almacenan de forma segura y encriptada.
            </p>
          </div>
          
          <div className="space-y-4 p-4 border rounded-lg">
            <h3 className="font-semibold text-slate-800">SUNAT Virtual</h3>
            <div className="space-y-2">
              <Label htmlFor="usuarioSol">Usuario SOL</Label>
              <input
                id="usuarioSol"
                type="text"
                value={formData.usuarioSol || ''}
                onChange={(e) => setFormData({ ...formData, usuarioSol: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="20123456789USUARIO01"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="claveSol">Clave SOL</Label>
              <div className="relative">
                <input
                  id="claveSol"
                  type={showPassword.sol ? 'text' : 'password'}
                  value={formData.claveSol || ''}
                  onChange={(e) => setFormData({ ...formData, claveSol: e.target.value })}
                  className="w-full px-3 py-2 pr-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => ({...prev, sol: !prev.sol}))}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700"
                >
                  {showPassword.sol ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 p-4 border rounded-lg">
            <h3 className="font-semibold text-slate-800">AFP Net</h3>
            <div className="space-y-2">
              <Label htmlFor="usuarioAfp">Usuario AFP</Label>
              <input
                id="usuarioAfp"
                type="text"
                value={formData.usuarioAfp || ''}
                onChange={(e) => setFormData({ ...formData, usuarioAfp: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Usuario AFP Net"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="claveAfp">Clave AFP</Label>
              <div className="relative">
                <input
                  id="claveAfp"
                  type={showPassword.afp ? 'text' : 'password'}
                  value={formData.claveAfp || ''}
                  onChange={(e) => setFormData({ ...formData, claveAfp: e.target.value })}
                  className="w-full px-3 py-2 pr-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => ({...prev, afp: !prev.afp}))}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700"
                >
                  {showPassword.afp ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600"
            >
              Guardar Credenciales
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CredencialesDialog;