import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ClienteDialog = ({ open, onOpenChange, cliente, onSave }) => {
  const [formData, setFormData] = useState({
    ruc: '',
    razonSocial: '',
    regimenTributario: '',
    pagosACobrar: '',
    email: '',
    telefono: ''
  });

  useEffect(() => {
    if (cliente) {
      setFormData({
        ruc: cliente.ruc || '',
        razonSocial: cliente.razonSocial || '',
        regimenTributario: cliente.regimenTributario || '',
        pagosACobrar: cliente.pagosACobrar || '',
        email: cliente.email || '',
        telefono: cliente.telefono || ''
      });
    } else {
      setFormData({
        ruc: '',
        razonSocial: '',
        regimenTributario: '',
        pagosACobrar: '',
        email: '',
        telefono: ''
      });
    }
  }, [cliente, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {cliente ? 'Editar Cliente' : 'Nuevo Cliente'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ruc">RUC</Label>
              <input
                id="ruc"
                type="text"
                value={formData.ruc}
                onChange={(e) => setFormData({ ...formData, ruc: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="20123456789"
                required
                maxLength="11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="razonSocial">Razón Social</Label>
              <input
                id="razonSocial"
                type="text"
                value={formData.razonSocial}
                onChange={(e) => setFormData({ ...formData, razonSocial: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Empresa SAC"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="regimenTributario">Régimen Tributario</Label>
              <Select
                value={formData.regimenTributario}
                onValueChange={(value) => setFormData({ ...formData, regimenTributario: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar régimen" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mype Tributario">Mype Tributario</SelectItem>
                  <SelectItem value="Régimen General">Régimen General</SelectItem>
                  <SelectItem value="Régimen Especial">Régimen Especial</SelectItem>
                  <SelectItem value="Nuevo RUS">Nuevo RUS</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pagosACobrar">Pagos a Cobrar (S/)</Label>
              <input
                id="pagosACobrar"
                type="number"
                value={formData.pagosACobrar}
                onChange={(e) => setFormData({ ...formData, pagosACobrar: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="800"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="contacto@empresa.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="telefono">Teléfono</Label>
              <input
                id="telefono"
                type="tel"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="987654321"
              />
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
              {cliente ? 'Actualizar' : 'Guardar'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ClienteDialog;